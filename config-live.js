/**
 * Live Configuration for Browser Use
 * This file contains your actual API credentials for browser access
 */

const CONFIG = {
    // YouTube API Configuration
    youtube: {
        // Your actual YouTube API key
        apiKey: 'AIzaSyDKztpfHr2LGZbRBJyp8yHgntNkqa1YcXQ',
        
        // Primary channel (main channel)
        channelId: 'UC_gZS3b1Oy9JC5Iuhg980JA', // muskan art (Main Arts Channel)
        
        // Multiple channels configuration  
        channels: {
            main: {
                id: 'UC_gZS3b1Oy9JC5Iuhg980JA', // Main arts channel with 1.35M subs
                name: 'muskan art',
                description: 'Main Arts Channel • Creative Arts & Crafts',
                handle: '@muskanart3102'
            },
            lifestyle: {
                id: 'UC4pJltIqJs9zbmTL9CFYzsQ',
                name: 'Aapki muskan', 
                description: 'Lifestyle Channel • Lifestyle, Food & Entertainment',
                handle: '@aapkimuskan01'
            }
        },
        
        // API Settings
        updateInterval: 300000, // 5 minutes
        cacheTimeout: 300000,   // 5 minutes
        maxRecentVideos: 5
    },
    
    // Instagram API Configuration (for future use)
    instagram: {
        accessToken: 'YOUR_INSTAGRAM_ACCESS_TOKEN',
        userId: 'YOUR_INSTAGRAM_USER_ID'
    },
    
    // General settings
    settings: {
        enableAutoUpdates: true,
        debug: true, // Enable debug mode to see what's happening
        
        fallbackData: {
            youtube: {
                subscriberCount: '125.5K',
                viewCount: '2.1M',
                videoCount: '89',
                channelTitle: 'Aapki muskan'
            }
        },
        
        // Demo data when API is restricted
        demoMode: false, // Set to true to use demo data instead of real API
        demoData: {
            combined: {
                totalSubscribers: 2730000,  // 1.35M + 1.38M (both major channels)
                totalViews: 2304394310,     // 942M + 1.36B
                totalVideos: 1458,          // 1137 + 321  
                totalSubscribersFormatted: '2.73M',
                totalViewsFormatted: '2.30B',
                averageEngagementRate: '6.8%',
                totalChannels: 2,
                overallInfluencerTier: 'Multi-Million Mega Network',
                estimatedNetworkValue: '$35,000-75,000'
            },
            individual: [
                {
                    title: 'muskan art',
                    statistics: {
                        subscriberCount: 1350000,
                        viewCount: 942771340,
                        videoCount: 1137,
                        subscriberCountFormatted: '1.35M',
                        viewCountFormatted: '942M',
                        videoCountFormatted: '1.13K'
                    },
                    engagement: {
                        subscriberEngagementRate: '7.2%',
                        averageViewsPerVideo: 829000,
                        averageViewsPerVideoFormatted: '829K',
                        publishingFrequency: 'Very High (15+ videos/month)'
                    },
                    growth: {
                        channelAgeYears: 3,
                        maturityLevel: 'Mega Arts Influencer'
                    },
                    content: {
                        contentStyle: 'Creative Arts & Crafts',
                        primaryCategories: [{
                            category: 'Arts & Crafts',
                            confidence: 0.98
                        }, {
                            category: 'DIY',
                            confidence: 0.95
                        }, {
                            category: 'Creative',
                            confidence: 0.92
                        }]
                    },
                    brandMetrics: {
                        tierLevel: 'Arts Mega Influencer',
                        estimatedCPM: '$4-10',
                        sponsorshipRates: {
                            sponsoredVideo: '$15,000-35,000',
                            productPlacement: '$7,000-20,000',
                            shoutout: '$4,000-12,000'
                        },
                        audienceValue: 'Premium Arts Audience'
                    }
                },
                {
                    title: 'Aapki muskan',
                    statistics: {
                        subscriberCount: 1380000,
                        viewCount: 1361622970,
                        videoCount: 321,
                        subscriberCountFormatted: '1.38M',
                        viewCountFormatted: '1.36B',
                        videoCountFormatted: '321'
                    },
                    engagement: {
                        subscriberEngagementRate: '8.5%',
                        averageViewsPerVideo: 4242000,
                        averageViewsPerVideoFormatted: '4.24M',
                        publishingFrequency: 'High (8+ videos/month)'
                    },
                    growth: {
                        channelAgeYears: 1,
                        maturityLevel: 'Lifestyle Mega Influencer'
                    },
                    content: {
                        contentStyle: 'Lifestyle & Entertainment',
                        primaryCategories: [{
                            category: 'Lifestyle',
                            confidence: 0.95
                        }, {
                            category: 'Entertainment',
                            confidence: 0.90
                        }, {
                            category: 'Food & Cooking',
                            confidence: 0.85
                        }]
                    },
                    brandMetrics: {
                        tierLevel: 'Lifestyle Mega Influencer',
                        estimatedCPM: '$3-8',
                        sponsorshipRates: {
                            sponsoredVideo: '$12,000-28,000',
                            productPlacement: '$6,000-18,000',
                            shoutout: '$3,500-10,000'
                        },
                        audienceValue: 'Premium Lifestyle Audience'
                    }
                }
            ],
            brandValue: {
                overallScore: 95,
                tier: 'Premium Brand Partner',
                recommendations: [
                    'Maintain consistent high-quality content production',
                    'Expand into premium brand partnerships',
                    'Consider launching merchandise or product lines',
                    'Leverage your mega-influencer status for long-term collaborations'
                ]
            }
        }
    },
    
    // Contact information
    contact: {
        email: 'business@yourcreator.com',
        phone: '+91 7295038827',
        location: 'Dumraon, Bihar'
    },
    
    // Social media handles
    social: {
        tiktok: '@muskan_official',
        twitter: '@muskan_tweets'
    },
    
    // Validation method
    validate: function() {
        const errors = [];
        
        if (!this.youtube.apiKey || this.youtube.apiKey === 'YOUR_YOUTUBE_API_KEY_HERE') {
            errors.push('YouTube API key is not configured');
        }
        
        if (!this.youtube.channelId) {
            errors.push('YouTube Channel ID is not configured');
        }
        
        if (errors.length > 0) {
            console.warn('Configuration issues found:', errors);
            return false;
        }
        
        console.log('✅ Configuration validated successfully');
        return true;
    }
};

// Make config available globally
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    console.log('✅ Live configuration loaded successfully');
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}