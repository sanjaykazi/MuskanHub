/**
 * Instagram Data Manager
 * Handles static Instagram data updates using environment configuration
 */

class InstagramManager {
    constructor() {
        this.isInitialized = false;
        this.updateInterval = null;
        this.init();
    }

    /**
     * Initialize Instagram Manager
     */
    init() {
        console.log('🎯 Initializing Instagram Manager...');
        
        // Wait for DOM and ENV_CONFIG to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setup();
            });
        } else {
            this.setup();
        }
    }

    /**
     * Setup Instagram data after DOM is ready
     */
    setup() {
        // Listen for env loaded event
        window.addEventListener('envLoaded', (event) => {
            console.log('🚀 Environment loaded, initializing Instagram from .env...');
            
            // Initialize ENV_CONFIG with data from .env
            if (window.ENV_CONFIG && typeof window.ENV_CONFIG.initFromEnv === 'function') {
                window.ENV_CONFIG.initFromEnv(event.detail);
            }
            
            this.loadInstagramData();
            this.isInitialized = true;
            console.log('✅ Instagram Manager initialized successfully with .env data');
        });
        
        // Try to load env data
        if (window.envLoader && !window.envLoader.isLoaded()) {
            console.log('💼 Loading environment variables...');
            window.envLoader.load();
        } else if (window.envLoader && window.envLoader.isLoaded()) {
            // If already loaded, initialize immediately
            const envData = window.envLoader.getAll();
            if (window.ENV_CONFIG && typeof window.ENV_CONFIG.initFromEnv === 'function') {
                window.ENV_CONFIG.initFromEnv(envData);
            }
            this.loadInstagramData();
            this.isInitialized = true;
            console.log('✅ Instagram Manager initialized with existing .env data');
        } else {
            console.warn('⚠️ EnvLoader not available, using fallback data');
            this.loadFallbackData();
        }
    }

    /**
     * Load and display Instagram data from environment configuration
     */
    loadInstagramData() {
        console.log('📸 Loading Instagram data from environment config...');
        
        try {
            // Update Instagram follower counts
            this.updateFollowerCounts();
            
            // Update Instagram posts
            this.updateInstagramPosts();
            
            // Update other social media stats
            this.updateOtherSocialStats();
            
            // Set up periodic updates if enabled
            if (window.ENV_CONFIG.settings.showLiveIndicators) {
                this.setupPeriodicUpdates();
            }
            
            console.log('✅ Instagram data loaded successfully');
            
        } catch (error) {
            console.error('❌ Error loading Instagram data:', error);
        }
    }

    /**
     * Update Instagram follower counts
     */
    updateFollowerCounts() {
        const instagramAccounts = window.ENV_CONFIG.instagram;
        
        Object.keys(instagramAccounts).forEach(accountKey => {
            const account = instagramAccounts[accountKey];
            const followerElements = document.querySelectorAll(`[data-instagram="${accountKey}"]`);
            
            followerElements.forEach(element => {
                const formattedCount = window.ENV_CONFIG.formatFollowerCount(account.followers);
                element.textContent = formattedCount;
                
                // Add some visual feedback for the update
                element.classList.add('updated');
                setTimeout(() => element.classList.remove('updated'), 600);
            });
            
            console.log(`📊 Updated ${accountKey}: ${account.followers.toLocaleString()} followers`);
        });
    }

    /**
     * Update Instagram posts
     */
    updateInstagramPosts() {
        const instagramContainer = document.getElementById('instagram');
        if (!instagramContainer) return;

        const posts = window.ENV_CONFIG.instagramPosts;
        
        const postsHTML = posts.map(post => `
            <div class="post-card">
                <img src="${post.image}" alt="${post.alt}">
                <div class="post-overlay">
                    <div class="post-stats">
                        <span><i class="fas fa-heart"></i> ${window.ENV_CONFIG.formatFollowerCount(post.likes)}</span>
                        <span><i class="fas fa-comment"></i> ${window.ENV_CONFIG.formatNumber(post.comments)}</span>
                    </div>
                </div>
            </div>
        `).join('');

        instagramContainer.innerHTML = postsHTML;
        console.log('📷 Updated Instagram posts from environment config');
    }

    /**
     * Update other social media stats
     */
    updateOtherSocialStats() {
        const otherSocial = window.ENV_CONFIG.otherSocial;
        
        // Update TikTok followers
        const tiktokElements = document.querySelectorAll('.tiktok-link .follower-count');
        tiktokElements.forEach(element => {
            element.textContent = window.ENV_CONFIG.formatFollowerCount(otherSocial.tiktok.followers) + ' followers';
        });

        // Update Twitter followers  
        const twitterElements = document.querySelectorAll('.twitter-link .follower-count');
        twitterElements.forEach(element => {
            element.textContent = window.ENV_CONFIG.formatFollowerCount(otherSocial.twitter.followers) + ' followers';
        });

        console.log('📱 Updated other social media stats');
    }

    /**
     * Setup periodic updates for live feel (optional)
     */
    setupPeriodicUpdates() {
        // Clear any existing interval
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }

        // Set up new interval for subtle updates
        this.updateInterval = setInterval(() => {
            this.addLiveEffect();
        }, window.ENV_CONFIG.settings.updateInterval);

        console.log('⏰ Set up periodic live effects');
    }

    /**
     * Add live effect (small visual updates to make it feel dynamic)
     */
    addLiveEffect() {
        // Add a subtle animation to live indicators
        const liveIndicators = document.querySelectorAll('.instagram-username, .live-indicator');
        liveIndicators.forEach(indicator => {
            indicator.classList.add('pulse');
            setTimeout(() => indicator.classList.remove('pulse'), 1000);
        });
    }

    /**
     * Manual refresh function
     */
    refresh() {
        console.log('🔄 Manual Instagram data refresh requested...');
        this.loadInstagramData();
    }

    /**
     * Update specific account follower count
     */
    updateAccount(accountKey, newFollowerCount) {
        if (window.ENV_CONFIG.instagram[accountKey]) {
            window.ENV_CONFIG.instagram[accountKey].followers = newFollowerCount;
            this.updateFollowerCounts();
            console.log(`✅ Updated ${accountKey} to ${newFollowerCount.toLocaleString()} followers`);
        }
    }

    /**
     * Get current stats
     */
    getCurrentStats() {
        const stats = {};
        Object.keys(window.ENV_CONFIG.instagram).forEach(key => {
            stats[key] = window.ENV_CONFIG.instagram[key].followers;
        });
        return stats;
    }

    /**
     * Load fallback data when .env is not available
     */
    loadFallbackData() {
        console.log('⚠️ Loading fallback Instagram data...');
        
        // Set fallback data directly
        if (!window.ENV_CONFIG) {
            window.ENV_CONFIG = {};
        }
        
        window.ENV_CONFIG.instagram = {
            muskan_arts_0: {
                username: 'muskan_arts_0',
                displayName: 'Muskan Arts',
                description: 'Creative Arts & Crafts',
                followers: 1888716,
                profileImage: 'images/muskan_arts_0.jpg',
                isLive: true,
                category: 'Arts & Crafts'
            },
            art_by_musu_: {
                username: 'art_by_musu_',
                displayName: 'Art By Musu',
                description: 'Artistic Creations & Crafts',
                followers: 1494,
                profileImage: 'images/art_by_musu_.jpg',
                isLive: true,
                category: 'Art & Design'
            }
        };
        
        window.ENV_CONFIG.settings = {
            formatNumbers: true,
            useAbbreviatedNumbers: false,
            showLiveIndicators: true,
            updateInterval: 30000
        };
        
        window.ENV_CONFIG.formatNumber = function(num) {
            if (this.settings.formatNumbers) {
                return num.toLocaleString();
            }
            return num.toString();
        };
        
        window.ENV_CONFIG.formatFollowerCount = function(num) {
            if (this.settings.useAbbreviatedNumbers) {
                if (num >= 1000000) {
                    return (num / 1000000).toFixed(1) + 'M';
                } else if (num >= 1000) {
                    return (num / 1000).toFixed(1) + 'K';
                }
            }
            return this.formatNumber(num);
        };
        
        this.loadInstagramData();
        this.isInitialized = true;
        console.log('✅ Instagram Manager initialized with fallback data');
    }
    
    /**
     * Cleanup
     */
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        console.log('🧹 Instagram Manager destroyed');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('📸 Starting Instagram Manager initialization...');
    window.instagramManager = new InstagramManager();
    
    // Add global helper functions
    window.updateInstagramFollowers = function(accountKey, count) {
        if (window.instagramManager) {
            window.instagramManager.updateAccount(accountKey, count);
        }
    };
    
    window.refreshInstagramData = function() {
        if (window.instagramManager) {
            window.instagramManager.refresh();
        }
    };
    
    window.getInstagramStats = function() {
        if (window.instagramManager) {
            return window.instagramManager.getCurrentStats();
        }
    };
});

// Add CSS for visual effects
const style = document.createElement('style');
style.textContent = `
    .updated {
        animation: update-flash 0.6s ease;
    }
    
    @keyframes update-flash {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); background-color: rgba(255, 255, 255, 0.2); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse-effect 1s ease;
    }
    
    @keyframes pulse-effect {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
`;
document.head.appendChild(style);