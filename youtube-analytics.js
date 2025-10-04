/**
 * Advanced YouTube Analytics for Brand Partnerships
 * Provides detailed metrics and insights for promotional opportunities
 */

class YouTubeAnalytics {
    constructor(apiInstance) {
        this.api = apiInstance;
        this.analytics = {};
    }

    /**
     * Get comprehensive channel analytics for promotions
     */
    async getPromotionalAnalytics(channelIds) {
        try {
            console.log('📊 Fetching promotional analytics...');
            
            const channelIdsString = Array.isArray(channelIds) ? channelIds.join(',') : channelIds;
            
            // Get detailed channel information
            const channelData = await this.api.makeRequest('channels', {
                part: 'statistics,snippet,brandingSettings,contentDetails,topicDetails,status',
                id: channelIdsString
            });

            if (!channelData.items || channelData.items.length === 0) {
                throw new Error('No channel data found');
            }

            const analytics = [];

            for (const channel of channelData.items) {
                const channelAnalytics = await this.analyzeChannel(channel);
                analytics.push(channelAnalytics);
            }

            // Calculate combined metrics
            const combinedMetrics = this.calculateCombinedMetrics(analytics);

            return {
                individual: analytics,
                combined: combinedMetrics,
                brandValue: this.calculateBrandValue(combinedMetrics),
                lastUpdated: new Date().toISOString()
            };

        } catch (error) {
            console.error('Failed to fetch promotional analytics:', error);
            return null;
        }
    }

    /**
     * Analyze individual channel for promotional value
     */
    async analyzeChannel(channel) {
        const stats = channel.statistics;
        const snippet = channel.snippet;
        
        // Get recent videos for engagement analysis
        const recentVideos = await this.getRecentVideosAnalysis(channel.id);
        
        // Calculate engagement metrics
        const engagementMetrics = this.calculateEngagementMetrics(stats, recentVideos);
        
        // Determine niche and content categories
        const contentAnalysis = this.analyzeContentCategories(snippet, channel.topicDetails);
        
        return {
            channelId: channel.id,
            title: snippet.title,
            description: snippet.description,
            customUrl: snippet.customUrl,
            publishedAt: snippet.publishedAt,
            country: snippet.country,
            
            // Core Statistics
            statistics: {
                subscriberCount: parseInt(stats.subscriberCount || 0),
                viewCount: parseInt(stats.viewCount || 0),
                videoCount: parseInt(stats.videoCount || 0),
                subscriberCountFormatted: this.api.formatCount(stats.subscriberCount),
                viewCountFormatted: this.api.formatCount(stats.viewCount),
                videoCountFormatted: this.api.formatCount(stats.videoCount)
            },
            
            // Engagement Metrics
            engagement: engagementMetrics,
            
            // Content Analysis
            content: contentAnalysis,
            
            // Channel Age & Growth
            growth: this.calculateGrowthMetrics(snippet.publishedAt, stats),
            
            // Brand Partnership Value
            brandMetrics: this.calculateBrandMetrics(stats, engagementMetrics),
            
            // Recent Performance
            recentPerformance: recentVideos.summary
        };
    }

    /**
     * Get recent videos with detailed analytics
     */
    async getRecentVideosAnalysis(channelId, maxResults = 10) {
        try {
            // Get recent videos
            const searchData = await this.api.makeRequest('search', {
                part: 'snippet',
                channelId: channelId,
                order: 'date',
                type: 'video',
                maxResults: maxResults
            });

            if (!searchData.items || searchData.items.length === 0) {
                return { videos: [], summary: {} };
            }

            // Get detailed stats for these videos
            const videoIds = searchData.items.map(item => item.id.videoId).join(',');
            const videoStats = await this.api.makeRequest('videos', {
                part: 'statistics,contentDetails,snippet',
                id: videoIds
            });

            const videos = searchData.items.map((item, index) => {
                const stats = videoStats.items[index]?.statistics || {};
                const details = videoStats.items[index]?.contentDetails || {};
                const videoSnippet = videoStats.items[index]?.snippet || item.snippet;
                
                return {
                    videoId: item.id.videoId,
                    title: item.snippet.title,
                    publishedAt: item.snippet.publishedAt,
                    thumbnails: item.snippet.thumbnails,
                    
                    statistics: {
                        viewCount: parseInt(stats.viewCount || 0),
                        likeCount: parseInt(stats.likeCount || 0),
                        commentCount: parseInt(stats.commentCount || 0),
                        
                        viewCountFormatted: this.api.formatCount(stats.viewCount || 0),
                        likeCountFormatted: this.api.formatCount(stats.likeCount || 0),
                        commentCountFormatted: this.api.formatCount(stats.commentCount || 0)
                    },
                    
                    engagement: {
                        engagementRate: this.calculateVideoEngagementRate(stats),
                        likesPerView: stats.viewCount > 0 ? (stats.likeCount / stats.viewCount * 100).toFixed(2) : 0,
                        commentsPerView: stats.viewCount > 0 ? (stats.commentCount / stats.viewCount * 100).toFixed(2) : 0
                    },
                    
                    duration: this.api.formatDuration(details.duration),
                    url: `https://www.youtube.com/watch?v=${item.id.videoId}`
                };
            });

            // Calculate summary metrics
            const summary = this.calculateVideoSummaryMetrics(videos);

            return { videos, summary };

        } catch (error) {
            console.error('Failed to get recent videos analysis:', error);
            return { videos: [], summary: {} };
        }
    }

    /**
     * Calculate engagement metrics for promotional value
     */
    calculateEngagementMetrics(stats, recentVideos) {
        const subscribers = parseInt(stats.subscriberCount || 0);
        const views = parseInt(stats.viewCount || 0);
        const videos = parseInt(stats.videoCount || 0);

        // Average views per video
        const avgViewsPerVideo = videos > 0 ? Math.round(views / videos) : 0;
        
        // Subscriber engagement rate (based on recent videos)
        const avgRecentViews = recentVideos.summary.averageViews || 0;
        const subscriberEngagementRate = subscribers > 0 ? 
            ((avgRecentViews / subscribers) * 100).toFixed(2) : 0;

        return {
            averageViewsPerVideo: avgViewsPerVideo,
            averageViewsPerVideoFormatted: this.api.formatCount(avgViewsPerVideo),
            subscriberEngagementRate: `${subscriberEngagementRate}%`,
            
            // Video publishing frequency
            publishingFrequency: this.calculatePublishingFrequency(stats, videos),
            
            // Growth indicators
            viewsPerSubscriber: subscribers > 0 ? (views / subscribers).toFixed(1) : 0,
            
            // Recent performance
            recentEngagementRate: recentVideos.summary.averageEngagementRate || 0
        };
    }

    /**
     * Calculate video engagement rate
     */
    calculateVideoEngagementRate(stats) {
        const views = parseInt(stats.viewCount || 0);
        const likes = parseInt(stats.likeCount || 0);
        const comments = parseInt(stats.commentCount || 0);
        
        if (views === 0) return 0;
        
        const engagementRate = ((likes + comments) / views * 100);
        return engagementRate.toFixed(2);
    }

    /**
     * Calculate summary metrics for recent videos
     */
    calculateVideoSummaryMetrics(videos) {
        if (videos.length === 0) return {};

        const totalViews = videos.reduce((sum, video) => sum + video.statistics.viewCount, 0);
        const totalLikes = videos.reduce((sum, video) => sum + video.statistics.likeCount, 0);
        const totalComments = videos.reduce((sum, video) => sum + video.statistics.commentCount, 0);

        const averageViews = Math.round(totalViews / videos.length);
        const averageLikes = Math.round(totalLikes / videos.length);
        const averageComments = Math.round(totalComments / videos.length);

        // Calculate average engagement rate
        const engagementRates = videos.map(v => parseFloat(v.engagement.engagementRate));
        const averageEngagementRate = engagementRates.length > 0 ? 
            (engagementRates.reduce((sum, rate) => sum + rate, 0) / engagementRates.length).toFixed(2) : 0;

        return {
            totalVideosAnalyzed: videos.length,
            averageViews,
            averageLikes,
            averageComments,
            averageEngagementRate: `${averageEngagementRate}%`,
            
            // Formatted versions
            averageViewsFormatted: this.api.formatCount(averageViews),
            averageLikesFormatted: this.api.formatCount(averageLikes),
            averageCommentsFormatted: this.api.formatCount(averageComments),
            
            // Performance indicators
            consistency: this.calculateConsistencyScore(videos),
            topPerformingVideo: this.findTopPerformingVideo(videos)
        };
    }

    /**
     * Analyze content categories and niches
     */
    analyzeContentCategories(snippet, topicDetails) {
        const categories = [];
        
        // Extract from description keywords
        const description = snippet.description?.toLowerCase() || '';
        const title = snippet.title?.toLowerCase() || '';
        
        // Common content categories for creators
        const categoryKeywords = {
            'Beauty & Makeup': ['beauty', 'makeup', 'skincare', 'cosmetics', 'tutorial'],
            'Lifestyle': ['lifestyle', 'daily', 'routine', 'life', 'vlog'],
            'Fashion': ['fashion', 'style', 'outfit', 'clothing', 'trends'],
            'Food & Cooking': ['cooking', 'recipe', 'food', 'kitchen', 'meal'],
            'Travel': ['travel', 'trip', 'vacation', 'destination', 'adventure'],
            'Entertainment': ['entertainment', 'fun', 'comedy', 'funny', 'challenge'],
            'Education': ['tutorial', 'how to', 'learn', 'education', 'guide'],
            'Health & Fitness': ['fitness', 'workout', 'health', 'exercise', 'wellness']
        };

        // Check categories
        for (const [category, keywords] of Object.entries(categoryKeywords)) {
            const matches = keywords.filter(keyword => 
                description.includes(keyword) || title.includes(keyword)
            ).length;
            
            if (matches > 0) {
                categories.push({
                    category,
                    relevance: matches,
                    confidence: Math.min(matches * 0.2, 1.0)
                });
            }
        }

        return {
            primaryCategories: categories.slice(0, 3),
            allCategories: categories,
            contentStyle: this.determineContentStyle(description, title)
        };
    }

    /**
     * Calculate growth and longevity metrics
     */
    calculateGrowthMetrics(publishedAt, stats) {
        const channelAge = this.calculateChannelAge(publishedAt);
        const subscribers = parseInt(stats.subscriberCount || 0);
        const views = parseInt(stats.viewCount || 0);
        const videos = parseInt(stats.videoCount || 0);

        return {
            channelAgeYears: channelAge.years,
            channelAgeMonths: channelAge.months,
            subscribersPerYear: channelAge.years > 0 ? Math.round(subscribers / channelAge.years) : 0,
            videosPerMonth: channelAge.months > 0 ? Math.round(videos / channelAge.months) : 0,
            viewsPerMonth: channelAge.months > 0 ? Math.round(views / channelAge.months) : 0,
            
            // Growth indicators
            maturityLevel: this.determineMaturityLevel(channelAge.years, subscribers),
            consistencyScore: this.calculateConsistencyScore(null, channelAge.months, videos)
        };
    }

    /**
     * Calculate brand partnership value metrics
     */
    calculateBrandMetrics(stats, engagementMetrics) {
        const subscribers = parseInt(stats.subscriberCount || 0);
        const avgViews = engagementMetrics.averageViewsPerVideo;
        
        // Estimated CPM ranges for different subscriber tiers
        const estimatedCPM = this.getEstimatedCPM(subscribers);
        const estimatedRates = this.calculateEstimatedRates(subscribers, avgViews);

        return {
            tierLevel: this.getInfluencerTier(subscribers),
            estimatedCPM,
            sponsorshipRates: estimatedRates,
            brandFitScore: this.calculateBrandFitScore(stats, engagementMetrics),
            audienceValue: this.calculateAudienceValue(subscribers, avgViews)
        };
    }

    /**
     * Calculate combined metrics across all channels
     */
    calculateCombinedMetrics(analytics) {
        const totalSubscribers = analytics.reduce((sum, channel) => 
            sum + channel.statistics.subscriberCount, 0);
        const totalViews = analytics.reduce((sum, channel) => 
            sum + channel.statistics.viewCount, 0);
        const totalVideos = analytics.reduce((sum, channel) => 
            sum + channel.statistics.videoCount, 0);

        const avgEngagement = analytics.reduce((sum, channel) => 
            sum + parseFloat(channel.engagement.subscriberEngagementRate || 0), 0) / analytics.length;

        return {
            totalChannels: analytics.length,
            totalSubscribers,
            totalViews,
            totalVideos,
            totalSubscribersFormatted: this.api.formatCount(totalSubscribers),
            totalViewsFormatted: this.api.formatCount(totalViews),
            
            averageEngagementRate: `${avgEngagement.toFixed(2)}%`,
            averageViewsPerVideo: Math.round(totalViews / totalVideos),
            
            // Cross-channel metrics
            crossChannelReach: this.calculateCrossChannelReach(analytics),
            diversificationScore: this.calculateDiversificationScore(analytics),
            
            // Overall brand value
            overallInfluencerTier: this.getInfluencerTier(totalSubscribers),
            estimatedNetworkValue: this.calculateNetworkValue(analytics)
        };
    }

    /**
     * Calculate overall brand value score
     */
    calculateBrandValue(combinedMetrics) {
        const factors = {
            subscriberCount: Math.min(combinedMetrics.totalSubscribers / 100000, 10), // Max 10 points
            engagement: parseFloat(combinedMetrics.averageEngagementRate) * 2, // Max varies
            consistency: combinedMetrics.diversificationScore * 3, // Max 15 points
            reach: Math.min(combinedMetrics.crossChannelReach, 5) // Max 5 points
        };

        const totalScore = Object.values(factors).reduce((sum, score) => sum + score, 0);
        const maxPossible = 35; // Theoretical maximum
        const brandScore = Math.min(Math.round((totalScore / maxPossible) * 100), 100);

        return {
            overallScore: brandScore,
            tier: this.getBrandValueTier(brandScore),
            factors,
            recommendations: this.getBrandValueRecommendations(brandScore, factors)
        };
    }

    // Helper methods for calculations
    calculateChannelAge(publishedAt) {
        const created = new Date(publishedAt);
        const now = new Date();
        const diffTime = Math.abs(now - created);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return {
            days: diffDays,
            months: Math.floor(diffDays / 30),
            years: Math.floor(diffDays / 365)
        };
    }

    getInfluencerTier(subscribers) {
        if (subscribers >= 1000000) return 'Mega Influencer';
        if (subscribers >= 100000) return 'Macro Influencer';
        if (subscribers >= 10000) return 'Mid-Tier Influencer';
        if (subscribers >= 1000) return 'Micro Influencer';
        return 'Nano Influencer';
    }

    getEstimatedCPM(subscribers) {
        // Industry standard CPM rates by tier
        if (subscribers >= 1000000) return '$3-8';
        if (subscribers >= 100000) return '$2-6';
        if (subscribers >= 10000) return '$1-4';
        if (subscribers >= 1000) return '$0.50-3';
        return '$0.25-1';
    }

    calculateEstimatedRates(subscribers, avgViews) {
        // Rough industry estimates for sponsored content
        const baseRate = Math.max(subscribers * 0.01, avgViews * 0.02);
        
        return {
            sponsoredVideo: `$${Math.round(baseRate)}-${Math.round(baseRate * 2)}`,
            productPlacement: `$${Math.round(baseRate * 0.5)}-${Math.round(baseRate)}`,
            shoutout: `$${Math.round(baseRate * 0.3)}-${Math.round(baseRate * 0.7)}`
        };
    }

    calculateBrandFitScore(stats, engagement) {
        // Simplified brand fit calculation
        const factors = [
            Math.min(parseInt(stats.subscriberCount) / 10000, 10),
            parseFloat(engagement.subscriberEngagementRate) * 2,
            Math.min(engagement.averageViewsPerVideo / 1000, 10)
        ];
        
        return Math.round(factors.reduce((sum, f) => sum + f, 0) / 3);
    }

    // Additional helper methods...
    calculateConsistencyScore(videos, months = null, totalVideos = null) {
        if (videos && videos.length > 0) {
            // Calculate based on video performance variation
            const viewCounts = videos.map(v => v.statistics.viewCount);
            const avg = viewCounts.reduce((sum, count) => sum + count, 0) / viewCounts.length;
            const variance = viewCounts.reduce((sum, count) => sum + Math.pow(count - avg, 2), 0) / viewCounts.length;
            const coefficient = Math.sqrt(variance) / avg;
            return Math.max(0, Math.round((1 - coefficient) * 100));
        } else if (months && totalVideos) {
            // Calculate based on publishing frequency consistency
            const videosPerMonth = totalVideos / months;
            return videosPerMonth >= 1 ? 85 : Math.round(videosPerMonth * 85);
        }
        return 50; // Default moderate score
    }

    findTopPerformingVideo(videos) {
        if (videos.length === 0) return null;
        
        return videos.reduce((top, video) => 
            video.statistics.viewCount > top.statistics.viewCount ? video : top
        );
    }

    determineContentStyle(description, title) {
        // Analyze content style from text
        if (description.includes('tutorial') || title.includes('how to')) return 'Educational';
        if (description.includes('vlog') || description.includes('daily')) return 'Lifestyle/Vlog';
        if (description.includes('review') || description.includes('unboxing')) return 'Product Review';
        if (description.includes('challenge') || description.includes('tag')) return 'Entertainment';
        return 'Mixed Content';
    }

    determineMaturityLevel(years, subscribers) {
        if (years >= 5 && subscribers >= 100000) return 'Established Creator';
        if (years >= 3 && subscribers >= 10000) return 'Growing Creator';
        if (years >= 1 && subscribers >= 1000) return 'Developing Creator';
        return 'New Creator';
    }

    calculateCrossChannelReach(analytics) {
        // Simplified cross-channel reach calculation
        return analytics.length > 1 ? analytics.length * 1.5 : 1;
    }

    calculateDiversificationScore(analytics) {
        // Score based on number of channels and content variety
        return Math.min(analytics.length * 2, 5);
    }

    calculateNetworkValue(analytics) {
        const totalValue = analytics.reduce((sum, channel) => {
            const baseValue = channel.statistics.subscriberCount * 0.1;
            const engagementMultiplier = parseFloat(channel.engagement.subscriberEngagementRate) * 0.01;
            return sum + (baseValue * (1 + engagementMultiplier));
        }, 0);
        
        return `$${Math.round(totalValue)}-${Math.round(totalValue * 2)}`;
    }

    getBrandValueTier(score) {
        if (score >= 90) return 'Premium Brand Partner';
        if (score >= 75) return 'Established Influencer';
        if (score >= 60) return 'Growing Creator';
        if (score >= 45) return 'Emerging Talent';
        return 'Developing Creator';
    }

    getBrandValueRecommendations(score, factors) {
        const recommendations = [];
        
        if (factors.subscriberCount < 5) {
            recommendations.push('Focus on growing subscriber base through consistent content');
        }
        if (factors.engagement < 10) {
            recommendations.push('Improve engagement by responding to comments and creating interactive content');
        }
        if (factors.consistency < 10) {
            recommendations.push('Maintain regular upload schedule across all channels');
        }
        if (factors.reach < 3) {
            recommendations.push('Consider expanding to additional platforms or niches');
        }
        
        return recommendations;
    }

    calculatePublishingFrequency(stats, videos) {
        // Simplified frequency calculation
        const avgPerMonth = videos / 12; // Assuming channel is at least 1 year old
        if (avgPerMonth >= 8) return 'Very High (8+ videos/month)';
        if (avgPerMonth >= 4) return 'High (4-8 videos/month)';
        if (avgPerMonth >= 2) return 'Moderate (2-4 videos/month)';
        if (avgPerMonth >= 1) return 'Regular (1-2 videos/month)';
        return 'Occasional (<1 video/month)';
    }

    calculateAudienceValue(subscribers, avgViews) {
        const engagementRatio = avgViews / subscribers;
        if (engagementRatio > 0.1) return 'Very High';
        if (engagementRatio > 0.05) return 'High';
        if (engagementRatio > 0.02) return 'Good';
        if (engagementRatio > 0.01) return 'Average';
        return 'Needs Improvement';
    }
}

// Make available globally
window.YouTubeAnalytics = YouTubeAnalytics;