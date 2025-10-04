/**
 * YouTube UI Integration
 * Handles updating HTML elements with data from YouTube API
 */

class YouTubeUI {
    constructor() {
        this.selectors = {
            // Subscriber count elements
            subscriberCount: '#youtube-subscriber-count, .subscriber-count, [data-youtube="subscribers"]',
            
            // View count elements
            viewCount: '#youtube-view-count, .view-count, [data-youtube="views"]',
            
            // Video count elements
            videoCount: '#youtube-video-count, .video-count, [data-youtube="videos"]',
            
            // Channel title elements
            channelTitle: '#youtube-channel-title, .channel-title, [data-youtube="title"]',
            
            // Live status elements
            liveStatus: '#youtube-live-status, .live-status, [data-youtube="live"]',
            
            // Recent videos container
            recentVideos: '#youtube-recent-videos, .recent-videos, [data-youtube="recent-videos"]',
            
            // Loading indicators
            loading: '.youtube-loading, [data-youtube="loading"]',
            
            // Error displays
            error: '.youtube-error, [data-youtube="error"]'
        };
        
        this.isInitialized = false;
        this.setupEventListeners();
    }

    /**
     * Setup event listeners for YouTube data updates
     */
    setupEventListeners() {
        // Listen for YouTube data updates
        window.addEventListener('youtubeDataUpdated', (event) => {
            this.updateUI(event.detail);
        });

        // Listen for DOM content loaded to initialize
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initialize();
            });
        } else {
            this.initialize();
        }
    }

    /**
     * Initialize UI components
     */
    async initialize() {
        if (this.isInitialized) return;
        
        console.log('Initializing YouTube UI...');
        
        // Show loading state initially
        this.showLoading();
        
        try {
            // Check if CONFIG is available (loaded from config-live.js)
            if (!window.CONFIG) {
                throw new Error('Configuration not loaded');
            }
            
            console.log('✅ Configuration found:', window.CONFIG);
            
            // Initialize YouTube API if configuration is valid
            if (window.CONFIG.validate()) {
                const { apiKey, channelId, channels } = window.CONFIG.youtube;
                const channelConfig = {
                    channelId,
                    channels
                };
                console.log('🚀 Initializing YouTube Manager with:', channelConfig);
                window.youtubeManager.init(apiKey, channelConfig);
            } else {
                this.showError('YouTube API configuration is missing or invalid.');
            }
        } catch (error) {
            console.error('Failed to initialize YouTube UI:', error);
            this.showError('Failed to load configuration: ' + error.message);
        }
        
        this.isInitialized = true;
    }

    /**
     * Update UI with YouTube data
     */
    updateUI(data) {
        console.log('Updating YouTube UI with data:', data);
        
        // Hide loading indicators
        this.hideLoading();
        
        if (data.error) {
            this.showError(`YouTube API Error: ${data.error}`);
            return;
        }

        // Update statistics (use combined data if available)
        this.updateStats(data.stats, data.combined);
        
        // Update live status
        this.updateLiveStatus(data.liveStatus);
        
        // Update recent videos
        this.updateRecentVideos(data.videos);
        
        // DISABLED: Multi-channel display handled by YouTube Data Manager
        // if (data.combined && data.combined.individual) {
        //     this.updateMultiChannelDisplay(data.combined.individual);
        // }
        
        // Hide any previous errors
        this.hideError();
        
        // Update last updated timestamp
        this.updateLastUpdated(data.lastUpdated);
    }

    /**
     * Update channel statistics
     */
    updateStats(stats, combinedData = null) {
        if (!stats) return;
        
        // Use combined data if available, otherwise use primary channel stats
        const displayStats = combinedData?.combined || stats;
        
        // Update subscriber count
        this.updateElements(this.selectors.subscriberCount, displayStats.subscriberCount);
        
        // Update view count
        this.updateElements(this.selectors.viewCount, displayStats.viewCount);
        
        // Update video count
        this.updateElements(this.selectors.videoCount, displayStats.videoCount);
        
        // Update channel title (use primary channel title)
        this.updateElements(this.selectors.channelTitle, stats.title);
        
        // Update any elements with data attributes
        this.updateDataAttributes(displayStats, combinedData);
    }

    /**
     * Update live streaming status
     */
    updateLiveStatus(liveStatus) {
        const elements = document.querySelectorAll(this.selectors.liveStatus);
        
        elements.forEach(element => {
            if (liveStatus.isLive) {
                element.innerHTML = `
                    <span class="live-indicator">
                        <span class="live-dot"></span>
                        LIVE
                    </span>
                    <a href="${liveStatus.url}" target="_blank" class="live-title">
                        ${liveStatus.title}
                    </a>
                `;
                element.classList.add('is-live');
            } else {
                element.innerHTML = '<span class="offline-indicator">Offline</span>';
                element.classList.remove('is-live');
            }
        });
    }

    /**
     * Update recent videos section
     */
    updateRecentVideos(videos) {
        const containers = document.querySelectorAll(this.selectors.recentVideos);
        
        containers.forEach(container => {
            if (!videos || videos.length === 0) {
                container.innerHTML = '<p>No recent videos found.</p>';
                return;
            }
            
            const videosHTML = videos.map(video => this.createVideoCard(video)).join('');
            container.innerHTML = `
                <div class="youtube-videos-grid">
                    ${videosHTML}
                </div>
            `;
        });
    }

    /**
     * Create video card HTML
     */
    createVideoCard(video) {
        const publishedDate = new Date(video.publishedAt).toLocaleDateString();
        const thumbnail = video.thumbnails.medium ? video.thumbnails.medium.url : video.thumbnails.default.url;
        
        return `
            <div class="video-card" data-video-id="${video.videoId}">
                <a href="${video.url}" target="_blank" class="video-link">
                    <div class="video-thumbnail">
                        <img src="${thumbnail}" alt="${this.escapeHtml(video.title)}" loading="lazy">
                        <span class="video-duration">${video.duration}</span>
                    </div>
                    <div class="video-info">
                        <h4 class="video-title">${this.truncateText(video.title, 60)}</h4>
                        <div class="video-stats">
                            <span class="video-views">${video.viewCount} views</span>
                            <span class="video-date">${publishedDate}</span>
                        </div>
                    </div>
                </a>
            </div>
        `;
    }

    /**
     * Update elements with new content
     */
    updateElements(selector, content) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = content;
            } else {
                element.textContent = content;
            }
        });
    }

    /**
     * Update elements with data attributes
     */
    updateDataAttributes(stats, combinedData = null) {
        const elements = document.querySelectorAll('[data-youtube]');
        elements.forEach(element => {
            const dataType = element.getAttribute('data-youtube');
            let value = '';
            
            switch (dataType) {
                case 'subscribers':
                    value = stats.subscriberCount;
                    break;
                case 'views':
                    value = stats.viewCount;
                    break;
                case 'videos':
                    value = stats.videoCount;
                    break;
                case 'title':
                    value = stats.title;
                    break;
                case 'subscribers-raw':
                    value = stats.subscriberCountRaw;
                    break;
                case 'views-raw':
                    value = stats.viewCountRaw;
                    break;
                case 'videos-raw':
                    value = stats.videoCountRaw;
                    break;
                case 'total-subscribers':
                    value = combinedData?.combined?.subscriberCount || stats.subscriberCount;
                    break;
                case 'channel-count':
                    value = combinedData?.channelCount || 1;
                    break;
            }
            
            if (value !== '') {
                element.textContent = value;
            }
        });
    }

    /**
     * Update multi-channel display with individual channel stats
     * DISABLED: This function conflicts with YouTube Data Manager
     * YouTube Data Manager handles the multi-channel display with better styling
     */
    updateMultiChannelDisplay(channelDetails) {
        console.log('⚠️ YouTube UI updateMultiChannelDisplay called but disabled to prevent conflicts');
        console.log('🎨 YouTube Data Manager will handle multi-channel display instead');
        // Function disabled to prevent conflict with YouTube Data Manager
        return;
    }

    /**
     * Show loading state
     */
    showLoading() {
        const loadingElements = document.querySelectorAll(this.selectors.loading);
        loadingElements.forEach(element => {
            element.style.display = 'block';
            element.innerHTML = `
                <div class="youtube-loader">
                    <div class="loader-spinner"></div>
                    <span>Loading YouTube data...</span>
                </div>
            `;
        });
    }

    /**
     * Hide loading state
     */
    hideLoading() {
        const loadingElements = document.querySelectorAll(this.selectors.loading);
        loadingElements.forEach(element => {
            element.style.display = 'none';
        });
    }

    /**
     * Show error message
     */
    showError(message) {
        const errorElements = document.querySelectorAll(this.selectors.error);
        errorElements.forEach(element => {
            element.style.display = 'block';
            element.innerHTML = `
                <div class="youtube-error-message">
                    <span class="error-icon">⚠️</span>
                    <span>${this.escapeHtml(message)}</span>
                    <button onclick="window.youtubeManager.refresh()" class="retry-button">
                        Retry
                    </button>
                </div>
            `;
        });
    }

    /**
     * Hide error message
     */
    hideError() {
        const errorElements = document.querySelectorAll(this.selectors.error);
        errorElements.forEach(element => {
            element.style.display = 'none';
        });
    }

    /**
     * Update last updated timestamp
     */
    updateLastUpdated(timestamp) {
        const elements = document.querySelectorAll('[data-youtube="last-updated"]');
        const date = new Date(timestamp);
        const formattedTime = date.toLocaleTimeString();
        
        elements.forEach(element => {
            element.textContent = `Last updated: ${formattedTime}`;
            element.title = date.toLocaleString();
        });
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, (m) => map[m]);
    }

    /**
     * Truncate text to specified length
     */
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength) + '...';
    }

    /**
     * Manual refresh trigger
     */
    refresh() {
        this.showLoading();
        if (window.youtubeManager) {
            window.youtubeManager.refresh();
        }
    }

    /**
     * Add custom CSS for YouTube UI components
     */
    addStyles() {
        const styles = `
            <style id="youtube-ui-styles">
                .youtube-videos-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                
                .video-card {
                    background: #fff;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                
                .video-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
                }
                
                .video-link {
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }
                
                .video-thumbnail {
                    position: relative;
                    width: 100%;
                    padding-bottom: 56.25%; /* 16:9 aspect ratio */
                    overflow: hidden;
                }
                
                .video-thumbnail img {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .video-duration {
                    position: absolute;
                    bottom: 8px;
                    right: 8px;
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: 500;
                }
                
                .video-info {
                    padding: 15px;
                }
                
                .video-title {
                    font-size: 16px;
                    font-weight: 600;
                    margin: 0 0 8px 0;
                    line-height: 1.3;
                    color: #333;
                }
                
                .video-stats {
                    display: flex;
                    justify-content: space-between;
                    font-size: 14px;
                    color: #666;
                }
                
                .live-indicator {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: #ff0000;
                    color: white;
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: bold;
                    text-transform: uppercase;
                }
                
                .live-dot {
                    width: 8px;
                    height: 8px;
                    background: white;
                    border-radius: 50%;
                    animation: pulse 2s infinite;
                }
                
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.5; }
                    100% { opacity: 1; }
                }
                
                .youtube-loader {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    justify-content: center;
                    padding: 20px;
                }
                
                .loader-spinner {
                    width: 20px;
                    height: 20px;
                    border: 2px solid #f3f3f3;
                    border-top: 2px solid #ff0000;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                .youtube-error-message {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: #fee;
                    border: 1px solid #fcc;
                    border-radius: 8px;
                    padding: 12px;
                    color: #c33;
                }
                
                .retry-button {
                    background: #ff0000;
                    color: white;
                    border: none;
                    padding: 6px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 12px;
                }
                
                .retry-button:hover {
                    background: #cc0000;
                }
                
                @media (max-width: 768px) {
                    .youtube-videos-grid {
                        grid-template-columns: 1fr;
                        gap: 15px;
                    }
                }
            </style>
        `;
        
        if (!document.getElementById('youtube-ui-styles')) {
            document.head.insertAdjacentHTML('beforeend', styles);
        }
    }
}

// Initialize YouTube UI when script loads
const youtubeUI = new YouTubeUI();

// Add styles
document.addEventListener('DOMContentLoaded', () => {
    youtubeUI.addStyles();
});

// Make available globally
window.youtubeUI = youtubeUI;