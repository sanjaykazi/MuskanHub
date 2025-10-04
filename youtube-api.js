/**
 * YouTube API v3 Integration
 * Fetches channel statistics, videos, and live streaming data
 */

class YouTubeAPI {
    constructor(apiKey, channelId) {
        this.apiKey = apiKey;
        this.channelId = channelId;
        this.baseURL = 'https://www.googleapis.com/youtube/v3';
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    /**
     * Make API request with caching
     */
    async makeRequest(endpoint, params = {}) {
        const cacheKey = `${endpoint}_${JSON.stringify(params)}`;
        const cached = this.cache.get(cacheKey);
        
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }

        try {
            const url = new URL(`${this.baseURL}/${endpoint}`);
            url.searchParams.append('key', this.apiKey);
            
            Object.entries(params).forEach(([key, value]) => {
                url.searchParams.append(key, value);
            });

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`YouTube API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            
            // Cache the response
            this.cache.set(cacheKey, {
                data,
                timestamp: Date.now()
            });

            return data;
        } catch (error) {
            console.error('YouTube API request failed:', error);
            
            // Return cached data if available, even if expired
            if (cached) {
                console.warn('Using expired cache data due to API failure');
                return cached.data;
            }
            
            throw error;
        }
    }

    /**
     * Get channel statistics
     */
    async getChannelStats() {
        try {
            const data = await this.makeRequest('channels', {
                part: 'statistics,snippet,brandingSettings',
                id: this.channelId
            });

            if (!data.items || data.items.length === 0) {
                throw new Error('Channel not found');
            }

            const channel = data.items[0];
            return {
                subscriberCount: this.formatCount(channel.statistics.subscriberCount),
                viewCount: this.formatCount(channel.statistics.viewCount),
                videoCount: this.formatCount(channel.statistics.videoCount),
                title: channel.snippet.title,
                description: channel.snippet.description,
                thumbnails: channel.snippet.thumbnails,
                customUrl: channel.snippet.customUrl,
                publishedAt: channel.snippet.publishedAt,
                country: channel.snippet.country,
                subscriberCountRaw: parseInt(channel.statistics.subscriberCount),
                viewCountRaw: parseInt(channel.statistics.viewCount),
                videoCountRaw: parseInt(channel.statistics.videoCount)
            };
        } catch (error) {
            console.error('Failed to fetch channel stats:', error);
            return this.getDefaultChannelStats();
        }
    }

    /**
     * Get recent videos from the channel
     */
    async getRecentVideos(maxResults = 5) {
        try {
            const data = await this.makeRequest('search', {
                part: 'snippet',
                channelId: this.channelId,
                order: 'date',
                type: 'video',
                maxResults: maxResults
            });

            if (!data.items) {
                return [];
            }

            // Get video statistics for each video
            const videoIds = data.items.map(item => item.id.videoId).join(',');
            const statsData = await this.makeRequest('videos', {
                part: 'statistics,contentDetails',
                id: videoIds
            });

            return data.items.map((item, index) => {
                const stats = statsData.items[index]?.statistics || {};
                const contentDetails = statsData.items[index]?.contentDetails || {};
                
                return {
                    videoId: item.id.videoId,
                    title: item.snippet.title,
                    description: item.snippet.description,
                    publishedAt: item.snippet.publishedAt,
                    thumbnails: item.snippet.thumbnails,
                    channelTitle: item.snippet.channelTitle,
                    viewCount: this.formatCount(stats.viewCount || 0),
                    likeCount: this.formatCount(stats.likeCount || 0),
                    commentCount: this.formatCount(stats.commentCount || 0),
                    duration: this.formatDuration(contentDetails.duration),
                    url: `https://www.youtube.com/watch?v=${item.id.videoId}`
                };
            });
        } catch (error) {
            console.error('Failed to fetch recent videos:', error);
            return [];
        }
    }

    /**
     * Check if channel is currently live streaming
     */
    async getLiveStreamStatus() {
        try {
            const data = await this.makeRequest('search', {
                part: 'snippet',
                channelId: this.channelId,
                eventType: 'live',
                type: 'video',
                maxResults: 1
            });

            const isLive = data.items && data.items.length > 0;
            
            if (isLive) {
                const liveVideo = data.items[0];
                return {
                    isLive: true,
                    liveVideoId: liveVideo.id.videoId,
                    title: liveVideo.snippet.title,
                    thumbnail: liveVideo.snippet.thumbnails.medium.url,
                    url: `https://www.youtube.com/watch?v=${liveVideo.id.videoId}`
                };
            }

            return { isLive: false };
        } catch (error) {
            console.error('Failed to check live stream status:', error);
            return { isLive: false };
        }
    }

    /**
     * Get channel's live subscriber count (requires special API access)
     */
    async getLiveSubscriberCount() {
        try {
            // This requires real-time reporting API access
            const stats = await this.getChannelStats();
            return stats.subscriberCountRaw;
        } catch (error) {
            console.error('Failed to get live subscriber count:', error);
            return 0;
        }
    }

    /**
     * Format large numbers with K, M, B suffixes
     */
    formatCount(count) {
        if (!count) return '0';
        
        const num = parseInt(count);
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1) + 'B';
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    /**
     * Format ISO 8601 duration to readable format
     */
    formatDuration(duration) {
        if (!duration) return '0:00';
        
        const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
        if (!match) return '0:00';
        
        const hours = parseInt(match[1]) || 0;
        const minutes = parseInt(match[2]) || 0;
        const seconds = parseInt(match[3]) || 0;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    /**
     * Default fallback data when API fails
     */
    getDefaultChannelStats() {
        return {
            subscriberCount: '0',
            viewCount: '0',
            videoCount: '0',
            title: 'Channel',
            description: 'YouTube Channel',
            subscriberCountRaw: 0,
            viewCountRaw: 0,
            videoCountRaw: 0
        };
    }

    /**
     * Initialize and update all channel data
     */
    async initializeChannelData() {
        try {
            const [stats, videos, liveStatus] = await Promise.all([
                this.getChannelStats(),
                this.getRecentVideos(5),
                this.getLiveStreamStatus()
            ]);

            return {
                stats,
                videos,
                liveStatus,
                lastUpdated: new Date().toISOString()
            };
        } catch (error) {
            console.error('Failed to initialize channel data:', error);
            return {
                stats: this.getDefaultChannelStats(),
                videos: [],
                liveStatus: { isLive: false },
                lastUpdated: new Date().toISOString(),
                error: error.message
            };
        }
    }

    /**
     * Get combined statistics from multiple channels
     */
    async getCombinedChannelStats(channelIds) {
        try {
            const channelIdsString = Array.isArray(channelIds) ? channelIds.join(',') : channelIds;
            
            const data = await this.makeRequest('channels', {
                part: 'statistics,snippet',
                id: channelIdsString
            });

            if (!data.items || data.items.length === 0) {
                throw new Error('Channels not found');
            }

            // Calculate combined statistics
            let totalSubscribers = 0;
            let totalViews = 0;
            let totalVideos = 0;
            const channelDetails = [];

            data.items.forEach(channel => {
                const stats = {
                    channelId: channel.id,
                    title: channel.snippet.title,
                    subscriberCount: parseInt(channel.statistics.subscriberCount || 0),
                    viewCount: parseInt(channel.statistics.viewCount || 0),
                    videoCount: parseInt(channel.statistics.videoCount || 0),
                    thumbnails: channel.snippet.thumbnails
                };
                
                totalSubscribers += stats.subscriberCount;
                totalViews += stats.viewCount;
                totalVideos += stats.videoCount;
                
                channelDetails.push({
                    ...stats,
                    subscriberCountFormatted: this.formatCount(stats.subscriberCount),
                    viewCountFormatted: this.formatCount(stats.viewCount),
                    videoCountFormatted: this.formatCount(stats.videoCount)
                });
            });

            return {
                combined: {
                    subscriberCount: this.formatCount(totalSubscribers),
                    viewCount: this.formatCount(totalViews),
                    videoCount: this.formatCount(totalVideos),
                    subscriberCountRaw: totalSubscribers,
                    viewCountRaw: totalViews,
                    videoCountRaw: totalVideos
                },
                individual: channelDetails,
                channelCount: channelDetails.length
            };
        } catch (error) {
            console.error('Failed to fetch combined channel stats:', error);
            return {
                combined: this.getDefaultChannelStats(),
                individual: [],
                channelCount: 0
            };
        }
    }
}

/**
 * YouTube API Manager - Global instance
 */
class YouTubeManager {
    constructor() {
        this.api = null;
        this.config = {
            apiKey: '', // Will be set from config
            channelId: '', // Will be set from config
            updateInterval: 5 * 60 * 1000 // 5 minutes
        };
        this.updateTimer = null;
        this.data = null;
    }

    /**
     * Initialize with API key and channel configuration
     */
    init(apiKey, channelConfig) {
        this.config.apiKey = apiKey;
        
        // Support both single channel ID and multiple channels
        if (typeof channelConfig === 'string') {
            this.config.channelId = channelConfig;
            this.config.channels = null;
        } else if (channelConfig.channelId) {
            this.config.channelId = channelConfig.channelId;
            this.config.channels = channelConfig.channels || null;
        }
        
        this.api = new YouTubeAPI(apiKey, this.config.channelId);
        
        // Initial data fetch
        this.updateData();
        
        // Set up periodic updates
        this.startPeriodicUpdates();
        
        return this;
    }

    /**
     * Update channel data
     */
    async updateData() {
        if (!this.api) {
            console.error('YouTube API not initialized');
            return;
        }

        try {
            console.log('Updating YouTube channel data...');
            
            // Check if demo mode is enabled (for API restrictions)
            if (window.CONFIG && window.CONFIG.settings.demoMode) {
                console.log('🎭 Demo mode active - using sample data');
                this.data = {
                    stats: {
                        subscriberCount: window.CONFIG.settings.demoData.combined.totalSubscribersFormatted,
                        viewCount: window.CONFIG.settings.demoData.combined.totalViewsFormatted,
                        videoCount: window.CONFIG.settings.demoData.combined.totalVideos,
                        title: 'Aapki muskan'
                    },
                    combined: window.CONFIG.settings.demoData.combined,
                    individual: window.CONFIG.settings.demoData.individual,
                    brandValue: window.CONFIG.settings.demoData.brandValue,
                    liveStatus: { isLive: false },
                    videos: [],
                    hasMultipleChannels: true,
                    lastUpdated: new Date().toISOString(),
                    demoMode: true
                };
                
                // Trigger custom event for UI updates
                window.dispatchEvent(new CustomEvent('youtubeDataUpdated', {
                    detail: this.data
                }));
                
                console.log('✅ Demo data loaded successfully');
                return;
            }
            
            // Try real API data
            const primaryData = await this.api.initializeChannelData();
            
            // If multiple channels are configured, get combined stats
            let combinedData = null;
            if (this.config.channels) {
                const channelIds = Object.values(this.config.channels).map(ch => ch.id);
                combinedData = await this.api.getCombinedChannelStats(channelIds);
            }
            
            this.data = {
                ...primaryData,
                combined: combinedData,
                hasMultipleChannels: !!this.config.channels
            };
            
            // Trigger custom event for UI updates
            window.dispatchEvent(new CustomEvent('youtubeDataUpdated', {
                detail: this.data
            }));
            
            console.log('YouTube data updated successfully', this.data);
        } catch (error) {
            console.error('Failed to update YouTube data:', error);
            
            // Fall back to demo data if API fails
            if (window.CONFIG && window.CONFIG.settings.demoData) {
                console.log('⚠️ API failed, falling back to demo data');
                this.data = {
                    stats: {
                        subscriberCount: window.CONFIG.settings.demoData.combined.totalSubscribersFormatted,
                        viewCount: window.CONFIG.settings.demoData.combined.totalViewsFormatted,
                        videoCount: window.CONFIG.settings.demoData.combined.totalVideos,
                        title: 'Aapki muskan'
                    },
                    combined: window.CONFIG.settings.demoData.combined,
                    liveStatus: { isLive: false },
                    videos: [],
                    hasMultipleChannels: true,
                    lastUpdated: new Date().toISOString(),
                    error: 'API restricted - showing demo data'
                };
                
                // Trigger custom event for UI updates
                window.dispatchEvent(new CustomEvent('youtubeDataUpdated', {
                    detail: this.data
                }));
            }
        }
    }

    /**
     * Start periodic data updates
     */
    startPeriodicUpdates() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
        }
        
        this.updateTimer = setInterval(() => {
            this.updateData();
        }, this.config.updateInterval);
    }

    /**
     * Stop periodic updates
     */
    stopPeriodicUpdates() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
        }
    }

    /**
     * Get current data
     */
    getData() {
        return this.data;
    }

    /**
     * Force refresh data
     */
    async refresh() {
        if (this.api) {
            this.api.cache.clear(); // Clear cache
            await this.updateData();
        }
    }
}

// Global YouTube manager instance
window.youtubeManager = new YouTubeManager();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { YouTubeAPI, YouTubeManager };
}