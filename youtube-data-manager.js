/**
 * YouTube Data Manager with Caching and Hourly Updates
 * Manages real-time YouTube data with API rate limiting protection
 */

class YouTubeDataManager {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 60 * 60 * 1000; // 1 hour in milliseconds
        this.updateInterval = 60 * 60 * 1000; // 1 hour
        this.apiKey = '';
        this.channels = {};
        this.lastUpdate = null;
        this.updateTimer = null;
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing YouTube Data Manager...');
        
        // Immediately override any existing values
        this.aggressiveOverride();
        
        // Load configuration
        if (window.CONFIG) {
            this.apiKey = window.CONFIG.youtube.apiKey;
            this.channels = window.CONFIG.youtube.channels;
            console.log('✅ Configuration loaded');
        } else {
            console.error('❌ Configuration not available');
            return;
        }

        // Show loading state immediately
        this.showLoading();
        
        try {
            // Load initial data immediately with proper error handling
            await this.loadAllChannelData();
            console.log('✅ Initial data load completed successfully');
        } catch (error) {
            console.error('❌ Initial data load failed:', error);
            // Try again after a short delay
            setTimeout(() => {
                console.log('🔄 Retrying initial data load...');
                this.loadAllChannelData();
            }, 2000);
        }
        
        // Set up automatic updates every hour
        this.startAutoUpdates();
        
        // Set up monitoring to catch conflicts
        this.startConflictMonitoring();
    }

    /**
     * Load data for all channels with caching
     */
    async loadAllChannelData() {
        console.log('📊 Loading channel data...');
        
        const channelIds = Object.values(this.channels).map(ch => ch.id);
        const allData = [];
        
        for (const channelId of channelIds) {
            try {
                const data = await this.getChannelData(channelId);
                if (data) {
                    allData.push(data);
                }
            } catch (error) {
                console.error(`Error loading data for channel ${channelId}:`, error);
            }
        }
        
        // Load most viewed videos from all channels
        const mostViewedVideos = await this.getMostViewedVideos(channelIds);
        
        // Calculate combined statistics
        const combined = this.calculateCombinedStats(allData);
        
        // Update UI
        this.updateUI(combined, allData, mostViewedVideos);
        
        this.lastUpdate = new Date();
        console.log('✅ All channel data loaded successfully');
        
        return { combined, individual: allData, mostViewedVideos };
    }

    /**
     * Get channel data with caching
     */
    async getChannelData(channelId) {
        const cacheKey = `channel_${channelId}`;
        const cached = this.cache.get(cacheKey);
        
        // Check if we have valid cached data
        if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
            console.log(`💾 Using cached data for ${channelId}`);
            return cached.data;
        }
        
        // Fetch fresh data from API
        console.log(`🌐 Fetching fresh data for ${channelId}`);
        
        try {
            const response = await fetch(
                `https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&id=${channelId}&key=${this.apiKey}`
            );
            
            if (!response.ok) {
                throw new Error(`API request failed: ${response.status} ${response.statusText}`);
            }
            
            const result = await response.json();
            
            if (result.error) {
                throw new Error(`YouTube API Error: ${result.error.message}`);
            }
            
            if (result.items && result.items.length > 0) {
                const channelData = result.items[0];
                const processedData = this.processChannelData(channelData);
                
                console.log(`✅ Successfully loaded data for ${processedData.title}:`, {
                    subscribers: processedData.statistics.subscriberCount,
                    hasThumb: !!processedData.thumbnails?.medium?.url
                });
                
                // Cache the data
                this.cache.set(cacheKey, {
                    data: processedData,
                    timestamp: Date.now()
                });
                
                return processedData;
            } else {
                throw new Error(`No channel data found for ID: ${channelId}`);
            }
        } catch (error) {
            console.error(`Failed to fetch data for ${channelId}:`, error);
            
            // Return cached data if available, even if expired
            if (cached) {
                console.log(`⚠️ Using expired cached data for ${channelId}`);
                return cached.data;
            }
        }
        
        return null;
    }

    /**
     * Process raw channel data into formatted structure
     */
    processChannelData(channelData) {
        const stats = channelData.statistics;
        const snippet = channelData.snippet;
        
        const subscriberCount = parseInt(stats.subscriberCount || 0);
        const viewCount = parseInt(stats.viewCount || 0);
        const videoCount = parseInt(stats.videoCount || 0);
        
        return {
            id: channelData.id,
            title: snippet.title,
            handle: snippet.customUrl,
            description: snippet.description,
            publishedAt: snippet.publishedAt,
            thumbnails: snippet.thumbnails,
            statistics: {
                subscriberCount,
                viewCount,
                videoCount,
                // Raw exact numbers without any formatting
                subscriberCountFormatted: subscriberCount.toString(),
                viewCountFormatted: viewCount.toString(),
                videoCountFormatted: videoCount.toString()
            }
        };
    }

    /**
     * Calculate combined statistics from all channels
     */
    calculateCombinedStats(channelsData) {
        const totals = channelsData.reduce((acc, channel) => {
            acc.subscribers += channel.statistics.subscriberCount;
            acc.views += channel.statistics.viewCount;
            acc.videos += channel.statistics.videoCount;
            return acc;
        }, { subscribers: 0, views: 0, videos: 0 });

        return {
            totalSubscribers: totals.subscribers,
            totalViews: totals.views,
            totalVideos: totals.videos,
            totalChannels: channelsData.length,
            // Raw exact numbers without any formatting
            totalSubscribersFormatted: totals.subscribers.toString(),
            totalViewsFormatted: totals.views.toString(),
            totalVideosFormatted: totals.videos.toString(),
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Format large numbers into readable short format (K, M, B)
     */
    formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1) + 'B';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
    
    /**
     * Format large numbers with better formatting for channel cards
     */
    formatLargeNumber(num) {
        if (num >= 1000000000) {
            const billions = (num / 1000000000);
            return billions >= 10 ? billions.toFixed(1) + 'B' : billions.toFixed(2) + 'B';
        } else if (num >= 1000000) {
            const millions = (num / 1000000);
            return millions >= 10 ? millions.toFixed(1) + 'M' : millions.toFixed(2) + 'M';
        } else if (num >= 100000) {
            return (num / 1000).toFixed(0) + 'K';
        } else if (num >= 1000) {
            const thousands = (num / 1000);
            return thousands >= 10 ? thousands.toFixed(1) + 'K' : thousands.toFixed(2) + 'K';
        }
        return num.toLocaleString();
    }

    /**
     * Get most viewed videos from all channels
     */
    async getMostViewedVideos(channelIds) {
        console.log('🎆 Fetching most viewed videos from all channels...');
        
        const allVideos = [];
        
        for (const channelId of channelIds) {
            try {
                // Search for videos from this channel, ordered by view count
                const response = await fetch(
                    `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&type=video&order=viewCount&maxResults=20&key=${this.apiKey}`
                );
                
                if (!response.ok) {
                    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
                }
                
                const searchResult = await response.json();
                
                if (searchResult.error) {
                    throw new Error(`YouTube API Error: ${searchResult.error.message}`);
                }
                
                if (searchResult.items && searchResult.items.length > 0) {
                    // Get detailed video statistics
                    const videoIds = searchResult.items.map(item => item.id.videoId).join(',');
                    const statsResponse = await fetch(
                        `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails,snippet&id=${videoIds}&key=${this.apiKey}`
                    );
                    
                    if (statsResponse.ok) {
                        const statsResult = await statsResponse.json();
                        if (statsResult.items) {
                            statsResult.items.forEach(video => {
                                allVideos.push({
                                    videoId: video.id,
                                    title: video.snippet.title,
                                    thumbnail: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium?.url,
                                    viewCount: parseInt(video.statistics.viewCount || 0),
                                    duration: this.parseDuration(video.contentDetails.duration),
                                    publishedAt: video.snippet.publishedAt,
                                    channelTitle: video.snippet.channelTitle,
                                    url: `https://www.youtube.com/watch?v=${video.id}`
                                });
                            });
                        }
                    }
                }
                
            } catch (error) {
                console.error(`Error fetching videos from channel ${channelId}:`, error);
            }
        }
        
        // Sort by view count (descending) and take top 6
        const sortedVideos = allVideos
            .sort((a, b) => b.viewCount - a.viewCount)
            .slice(0, 6);
        
        console.log(`✅ Found ${sortedVideos.length} most viewed videos`);
        sortedVideos.forEach((video, i) => {
            console.log(`${i + 1}. "${video.title}" - ${video.viewCount.toLocaleString()} views`);
        });
        
        return sortedVideos;
    }
    
    /**
     * Parse YouTube duration format (PT4M13S) to readable format
     */
    parseDuration(duration) {
        const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
        if (!match) return '0:00';
        
        const hours = (match[1] || '').replace('H', '');
        const minutes = (match[2] || '').replace('M', '');
        const seconds = (match[3] || '').replace('S', '');
        
        if (hours) {
            return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        } else {
            return `${minutes || '0'}:${seconds.padStart(2, '0')}`;
        }
    }
    
    /**
     * Update UI with fresh data
     */
    updateUI(combinedData, channelsData, mostViewedVideos) {
        console.log('🎨 Starting UI update with data:', {
            totalSubscribers: combinedData.totalSubscribers,
            totalSubscribersFormatted: combinedData.totalSubscribersFormatted,
            totalViews: combinedData.totalViews,
            totalVideos: combinedData.totalVideos,
            channelCount: channelsData.length
        });
        
        // Store the correct value for conflict monitoring
        this.lastKnownCorrectValue = combinedData.totalSubscribersFormatted;
        
        // Update combined statistics
        this.updateElement('[data-youtube="total-subscribers"]', combinedData.totalSubscribersFormatted);
        this.updateElement('[data-youtube="views"]', combinedData.totalViewsFormatted);
        this.updateElement('[data-youtube="videos"]', combinedData.totalVideosFormatted);
        this.updateElement('[data-youtube="channel-count"]', combinedData.totalChannels);

        // Update last updated timestamp
        const lastUpdatedText = `Last updated: ${new Date().toLocaleTimeString()}`;
        this.updateElement('[data-youtube="last-updated"]', lastUpdatedText);

        // Update individual channel cards only if we have valid data
        if (channelsData && channelsData.length > 0) {
            this.updateMultiChannelDisplay(channelsData);
        } else {
            console.warn('⚠️ No valid channel data available for individual display');
        }
        
        // Update most viewed videos if available
        if (mostViewedVideos && mostViewedVideos.length > 0) {
            this.updateMostViewedVideos(mostViewedVideos);
        }

        // Hide loading indicators and show content
        this.hideLoading();
        
        console.log('🎨 UI updated successfully');
    }

    /**
     * Update individual channel display
     */
    updateMultiChannelDisplay(channelsData) {
        const container = document.querySelector('[data-youtube="multi-channel"]');
        if (!container) {
            console.warn('⚠️ Multi-channel container not found');
            return;
        }
        
        if (!channelsData || channelsData.length === 0) {
            console.warn('⚠️ No channel data provided for display');
            container.innerHTML = `
                <div class="no-data-message" style="
                    text-align: center;
                    padding: 2rem;
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 1rem;
                ">
                    No channel data available
                </div>
            `;
            return;
        }
        
        console.log('🎨 Updating individual channel display with', channelsData.length, 'channels');
        channelsData.forEach((channel, i) => {
            console.log(`Channel ${i+1}: ${channel.title} - ${channel.statistics.subscriberCount} subs`);
        });

        const channelCards = channelsData.map(channel => `
            <div class="individual-channel-card">
                <div class="channel-header">
                    <div class="channel-avatar">
                        <img src="${channel.thumbnails?.medium?.url || 'https://via.placeholder.com/80x80/667eea/ffffff?text=YT'}" 
                             alt="${channel.title}" 
                             class="channel-image">
                    </div>
                    <div class="channel-info">
                        <h5 class="channel-name">${channel.title}</h5>
                        <p class="channel-handle">${channel.handle || '@' + channel.title.toLowerCase().replace(/\s+/g, '')}</p>
                    </div>
                </div>
                
                <div class="channel-stats-grid">
                    <div class="stat-item">
                        <div class="stat-number" data-number="${channel.statistics.subscriberCount}">${channel.statistics.subscriberCount.toLocaleString()}</div>
                        <div class="stat-label">Subscribers</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-number" data-number="${channel.statistics.viewCount}">${channel.statistics.viewCount.toLocaleString()}</div>
                        <div class="stat-label">Views</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-number" data-number="${channel.statistics.videoCount}">${channel.statistics.videoCount.toLocaleString()}</div>
                        <div class="stat-label">Videos</div>
                    </div>
                </div>
                
                <div class="channel-footer">
                    <small class="channel-description">YouTube Channel • ${channel.statistics.subscriberCount >= 1000000 ? 'Mega Influencer' : channel.statistics.subscriberCount >= 100000 ? 'Major Influencer' : 'Content Creator'}</small>
                </div>
            </div>
        `).join('');

        container.innerHTML = channelCards;
        
        // Apply dynamic font sizing after rendering
        this.applyDynamicFontSizing();
    }
    
    /**
     * Update most viewed videos section
     */
    updateMostViewedVideos(videos) {
        const youtubeTab = document.getElementById('youtube');
        if (!youtubeTab || !videos || videos.length === 0) {
            console.warn('⚠️ Cannot update most viewed videos - missing container or videos');
            return;
        }
        
        console.log('🎆 Updating most viewed videos section with actual channel data');
        
        const videosHTML = videos.map((video, index) => {
            const publishedDate = new Date(video.publishedAt);
            const timeAgo = this.getTimeAgo(publishedDate);
            
            return `
                <div class="video-card" data-views="${video.viewCount}">
                    <a href="${video.url}" target="_blank" class="video-link">
                        <div class="video-thumbnail">
                            <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                            <div class="play-button">
                                <i class="fas fa-play"></i>
                            </div>
                            <div class="video-duration">${video.duration}</div>
                        </div>
                        <div class="video-info">
                            <h4>${this.truncateTitle(video.title, 60)}</h4>
                            <div class="video-stats">
                                <span class="video-views">${video.viewCount.toLocaleString()} views</span>
                                <span class="video-date">${timeAgo}</span>
                            </div>
                        </div>
                    </a>
                </div>
            `;
        }).join('');
        
        youtubeTab.innerHTML = `
            <div class="most-viewed-header">
                <p style="text-align: center; color: #666; margin-bottom: 2rem; font-size: 1.1rem;">
                    🎆 My most viewed videos from both YouTube channels
                </p>
            </div>
            ${videosHTML}
        `;
        
        console.log('✅ Most viewed videos section updated successfully');
    }
    
    /**
     * Get time ago string from date
     */
    getTimeAgo(date) {
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };
        
        for (const [unit, seconds] of Object.entries(intervals)) {
            const interval = Math.floor(diffInSeconds / seconds);
            if (interval >= 1) {
                return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;
            }
        }
        
        return 'Just now';
    }
    
    /**
     * Truncate video title
     */
    truncateTitle(title, maxLength) {
        if (title.length <= maxLength) return title;
        return title.substring(0, maxLength).trim() + '...';
    }

    /**
     * Update element with new content
     */
    updateElement(selector, content) {
        const elements = document.querySelectorAll(selector);
        console.log(`🔍 Updating selector: ${selector} with content: ${content}`);
        console.log(`Found ${elements.length} elements with selector: ${selector}`);
        
        elements.forEach((element, index) => {
            if (element) {
                console.log(`✅ Updating element ${index + 1}: ${element.tagName} - Previous content: "${element.textContent}"`);
                element.textContent = content;
                element.classList.remove('loading');
                
                // Add update animation
                element.classList.add('updated');
                setTimeout(() => element.classList.remove('updated'), 600);
                console.log(`✅ Element ${index + 1} updated successfully`);
            } else {
                console.warn(`⚠️ Element ${index + 1} is null or undefined`);
            }
        });
        
        if (elements.length === 0) {
            console.error(`❌ No elements found with selector: ${selector}`);
        }
    }

    /**
     * Hide loading indicators
     */
    hideLoading() {
        const loadingElements = document.querySelectorAll('.youtube-loading');
        loadingElements.forEach(el => el.style.display = 'none');
        
        const errorElements = document.querySelectorAll('.youtube-error');
        errorElements.forEach(el => el.style.display = 'none');
    }

    /**
     * Start automatic updates every hour
     */
    startAutoUpdates() {
        console.log('⏰ Starting automatic hourly updates...');
        
        this.updateTimer = setInterval(() => {
            console.log('🔄 Performing scheduled update...');
            this.loadAllChannelData();
        }, this.updateInterval);
    }

    /**
     * Manual refresh trigger
     */
    async refresh() {
        console.log('🔄 Manual refresh triggered...');
        this.showLoading();
        await this.loadAllChannelData();
    }

    /**
     * Show loading indicators
     */
    showLoading() {
        const loadingElements = document.querySelectorAll('.youtube-loading');
        loadingElements.forEach(el => el.style.display = 'flex');
        
        // Add loading class to stat values
        const statValues = document.querySelectorAll('.stat-value');
        statValues.forEach(el => {
            el.classList.add('loading');
            el.textContent = 'Loading...';
        });
        
        // Show loading state for individual channel container
        const multiChannelContainer = document.querySelector('[data-youtube="multi-channel"]');
        if (multiChannelContainer) {
            multiChannelContainer.innerHTML = `
                <div class="channel-loading-state" style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 3rem;
                    color: rgba(255, 255, 255, 0.8);
                    font-size: 1.1rem;
                    gap: 0.5rem;
                ">
                    <div class="loader-spinner" style="
                        width: 24px;
                        height: 24px;
                        border: 2px solid rgba(255, 255, 255, 0.3);
                        border-top: 2px solid white;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                    "></div>
                    Loading channel data...
                </div>
            `;
        }
    }

    /**
     * Get cache status for debugging
     */
    getCacheStatus() {
        const status = {};
        for (const [key, value] of this.cache.entries()) {
            const age = Date.now() - value.timestamp;
            const isExpired = age > this.cacheTimeout;
            status[key] = {
                age: Math.round(age / 1000 / 60), // minutes
                expired: isExpired,
                data: value.data.title
            };
        }
        return status;
    }

    /**
     * Aggressively override any existing hero stats values
     */
    aggressiveOverride() {
        console.log('🔪 AGGRESSIVE OVERRIDE: Clearing any existing hero stats...');
        
        const heroElements = document.querySelectorAll('[data-youtube="total-subscribers"]');
        heroElements.forEach((el, i) => {
            console.log(`🔄 Clearing element ${i+1}: "${el.textContent}" -> "Loading..."`);
            el.textContent = 'Loading...';
        });
    }
    
    /**
     * Monitor for conflicts - detect if something else is changing our values
     */
    startConflictMonitoring() {
        console.log('🕵️ Starting conflict monitoring...');
        
        const heroElements = document.querySelectorAll('[data-youtube="total-subscribers"]');
        
        heroElements.forEach((element, index) => {
            // Set up a MutationObserver to detect changes
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList' || mutation.type === 'characterData') {
                        const newValue = element.textContent;
                        console.log(`🔍 MUTATION DETECTED on hero element ${index+1}: "${newValue}"`);
                        
                        // If something sets it to 80K+ or similar, flag it
                        if (newValue.includes('80') || newValue.includes('8') || (newValue.includes('K') && !newValue.includes('Loading'))) {
                            console.error(`❌ CONFLICT DETECTED! Something set hero stats to: "${newValue}"`);
                            console.error(`❌ This is overriding our YouTube Data Manager!`);
                            console.trace('CONFLICT SOURCE:');
                            
                            // Override it back immediately
                            setTimeout(() => {
                                console.log('🔄 Re-asserting correct value...');
                                if (this.lastKnownCorrectValue) {
                                    element.textContent = this.lastKnownCorrectValue;
                                }
                            }, 100);
                        }
                    }
                });
            });
            
            observer.observe(element, {
                childList: true,
                subtree: true,
                characterData: true
            });
        });
    }
    
    /**
     * Apply dynamic font sizing based on number length
     */
    applyDynamicFontSizing() {
        const statNumbers = document.querySelectorAll('.individual-channel-card .stat-number');
        
        statNumbers.forEach(element => {
            const number = element.getAttribute('data-number');
            const numberLength = number.length;
            
            // Calculate font size based on number length
            let fontSize;
            if (numberLength <= 3) {
                fontSize = '1.6rem'; // Small numbers like "321"
            } else if (numberLength <= 6) {
                fontSize = '1.4rem'; // Medium numbers like "1,380"
            } else if (numberLength <= 9) {
                fontSize = '1.2rem'; // Large numbers like "1,380,000"
            } else {
                fontSize = '1rem'; // Very large numbers like "1,361,622,970"
            }
            
            element.style.fontSize = fontSize;
            
            // Ensure it still fits on one line by checking if it overflows
            this.adjustForOverflow(element);
        });
    }
    
    /**
     * Adjust font size if number overflows its container
     */
    adjustForOverflow(element) {
        const container = element.parentElement;
        const containerWidth = container.offsetWidth - 20; // Account for padding
        
        // Create a temporary element to measure text width
        const temp = document.createElement('div');
        temp.style.visibility = 'hidden';
        temp.style.position = 'absolute';
        temp.style.fontSize = window.getComputedStyle(element).fontSize;
        temp.style.fontWeight = window.getComputedStyle(element).fontWeight;
        temp.style.fontFamily = window.getComputedStyle(element).fontFamily;
        temp.textContent = element.textContent;
        document.body.appendChild(temp);
        
        const textWidth = temp.offsetWidth;
        document.body.removeChild(temp);
        
        // If text is too wide, reduce font size
        if (textWidth > containerWidth) {
            const currentSize = parseFloat(window.getComputedStyle(element).fontSize);
            const newSize = (containerWidth / textWidth) * currentSize * 0.9; // 0.9 for some margin
            element.style.fontSize = Math.max(newSize, 12) + 'px'; // Minimum 12px
        }
    }
    
    /**
     * Cleanup resources
     */
    destroy() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
        }
        this.cache.clear();
        console.log('🧹 YouTube Data Manager destroyed');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎯 DOM Content Loaded - Starting YouTube Data Manager initialization');
    
    // Function to initialize YouTube Data Manager
    function initializeYouTubeDataManager() {
        console.log('🚀 Attempting to initialize YouTube Data Manager...');
        if (window.CONFIG) {
            console.log('✅ CONFIG found, creating YouTubeDataManager');
            window.youtubeDataManager = new YouTubeDataManager();
            
            // Add manual test function
            window.testYouTubeUpdate = function() {
                console.log('🧪 Manual test - checking elements...');
                const heroSubs = document.querySelector('.hero [data-youtube="total-subscribers"]');
                const heroVideos = document.querySelector('.hero [data-youtube="videos"]');
                const allSubs = document.querySelectorAll('[data-youtube="total-subscribers"]');
                
                console.log('Hero subscriber element:', heroSubs);
                console.log('Hero videos element:', heroVideos);
                console.log('All subscriber elements count:', allSubs.length);
                
                allSubs.forEach((el, i) => {
                    console.log(`Element ${i+1}:`, el, 'Current text:', el.textContent);
                });
                
                // Force update with test data
                if (window.youtubeDataManager) {
                    console.log('🔄 Forcing data refresh...');
                    window.youtubeDataManager.refresh();
                }
            };
            return true;
        } else {
            console.warn('⚠️ CONFIG not found, will retry...');
            return false;
        }
    }
    
    // Try to initialize with multiple retry attempts
    let retryCount = 0;
    const maxRetries = 5;
    
    function tryInitialize() {
        retryCount++;
        console.log(`🔄 Initialization attempt ${retryCount}/${maxRetries}`);
        
        if (initializeYouTubeDataManager()) {
            console.log('✅ YouTube Data Manager initialized successfully!');
            return;
        }
        
        if (retryCount < maxRetries) {
            const delay = retryCount * 500; // Progressive delay
            console.log(`⏳ Retrying in ${delay}ms...`);
            setTimeout(tryInitialize, delay);
        } else {
            console.error('❌ Failed to initialize YouTube Data Manager after all retries');
        }
    }
    
    // Start initialization
    tryInitialize();
});

// Add CSS for updated animation and individual channel cards
const style = document.createElement('style');
style.textContent = `
    .stat-value.updated {
        animation: stat-update 0.6s ease;
    }
    
    @keyframes stat-update {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    /* Individual Channel Cards - Matching Website Design */
    .individual-channel-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 1.5rem;
        border: 2px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        color: white;
        margin-bottom: 1.5rem;
    }
    
    .individual-channel-card:hover {
        transform: translateY(-5px);
        border-color: rgba(255, 255, 255, 0.4);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }
    
    .channel-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .channel-avatar {
        flex-shrink: 0;
    }
    
    .channel-image {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid rgba(255, 255, 255, 0.3);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        transition: transform 0.3s ease;
    }
    
    .channel-image:hover {
        transform: scale(1.05);
    }
    
    .channel-info {
        flex: 1;
    }
    
    .channel-name {
        color: white;
        margin: 0 0 0.3rem 0;
        font-size: 1.2rem;
        font-weight: 600;
        line-height: 1.2;
    }
    
    .channel-handle {
        margin: 0;
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.9rem;
        opacity: 0.9;
    }
    
    .channel-stats-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .stat-item {
        text-align: center;
        transition: transform 0.3s ease;
    }
    
    .stat-item:hover {
        transform: translateY(-2px);
    }
    
    .stat-number {
        font-size: 1.4rem; /* Default size, will be adjusted by JavaScript */
        font-weight: 700;
        background: linear-gradient(45deg, #ff6b6b, #feca57);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 0.3rem;
        line-height: 1.2;
        white-space: nowrap;
        text-align: center;
        max-width: 100%;
        display: block;
        transition: font-size 0.3s ease;
    }
    
    .stat-label {
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.8);
        opacity: 0.8;
        font-weight: 500;
    }
    
    .channel-footer {
        text-align: center;
    }
    
    .channel-description {
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.9rem;
        font-weight: 400;
        opacity: 0.9;
    }
    
    /* Multi-channel container grid */
    .multi-channel-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 1.5rem;
        margin-top: 1.5rem;
    }
    
    /* Loading animations */
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .individual-channel-card {
            padding: 1.2rem;
        }
        
        .channel-stats-grid {
            gap: 0.8rem;
        }
        
        .stat-number {
            /* Font size will be dynamically adjusted by JavaScript */
            max-font-size: 1.2rem;
        }
        
        .channel-image {
            width: 50px;
            height: 50px;
        }
        
        .channel-name {
            font-size: 1.1rem;
        }
    }
`;
document.head.appendChild(style);
