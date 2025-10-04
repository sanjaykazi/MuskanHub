/**
 * Environment Configuration for Static Social Media Data
 * Update these values to change Instagram follower counts and other static data
 */

const ENV_CONFIG = {
    // Initialize empty - will be populated from .env file
    instagram: {},
    
    // Method to initialize from environment variables
    initFromEnv: function(envData) {
        console.log('🚀 Initializing Instagram config from .env data...');
        
        this.instagram = {
            // Account 1: @muskan_arts_0 (Main Arts Account)
            muskan_arts_0: {
                username: envData.INSTAGRAM_MUSKAN_ARTS_0_USERNAME || 'muskan_arts_0',
                displayName: envData.INSTAGRAM_MUSKAN_ARTS_0_DISPLAY_NAME || 'Muskan Arts',
                description: envData.INSTAGRAM_MUSKAN_ARTS_0_DESCRIPTION || 'Creative Arts & Crafts',
                followers: parseInt(envData.INSTAGRAM_MUSKAN_ARTS_0_FOLLOWERS) || 1888716,
                profileImage: envData.INSTAGRAM_MUSKAN_ARTS_0_IMAGE || 'images/muskan_arts_0.jpg',
                isLive: envData.INSTAGRAM_SHOW_LIVE_INDICATORS !== false,
                category: 'Arts & Crafts'
            },
            
            // Account 2: @art_by_musu_ (Secondary Art Account)
            art_by_musu_: {
                username: envData.INSTAGRAM_ART_BY_MUSU_USERNAME || 'art_by_musu_',
                displayName: envData.INSTAGRAM_ART_BY_MUSU_DISPLAY_NAME || 'Art By Musu',
                description: envData.INSTAGRAM_ART_BY_MUSU_DESCRIPTION || 'Artistic Creations & Crafts',
                followers: parseInt(envData.INSTAGRAM_ART_BY_MUSU_FOLLOWERS) || 1494,
                profileImage: envData.INSTAGRAM_ART_BY_MUSU_IMAGE || 'images/art_by_musu_.jpg',
                isLive: envData.INSTAGRAM_SHOW_LIVE_INDICATORS !== false,
                category: 'Art & Design'
            }
        };
        
        // Update settings from .env
        this.settings.formatNumbers = envData.INSTAGRAM_FORMAT_NUMBERS !== false;
        this.settings.useAbbreviatedNumbers = envData.INSTAGRAM_USE_ABBREVIATED_NUMBERS === true;
        this.settings.showLiveIndicators = envData.INSTAGRAM_SHOW_LIVE_INDICATORS !== false;
        
        console.log('✅ Instagram config initialized with follower counts:');
        console.log(`  @muskan_arts_0: ${this.instagram.muskan_arts_0.followers.toLocaleString()} followers`);
        console.log(`  @art_by_musu_: ${this.instagram.art_by_musu_.followers.toLocaleString()} followers`);
        
        return this;
    },
    
    // Instagram Posts Configuration
    instagramPosts: [
        {
            image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop',
            likes: 15200,
            comments: 234,
            alt: 'Instagram Post 1'
        },
        {
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
            likes: 12800,
            comments: 189,
            alt: 'Instagram Post 2'
        },
        {
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop',
            likes: 18500,
            comments: 312,
            alt: 'Instagram Post 3'
        },
        {
            image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=400&fit=crop',
            likes: 22100,
            comments: 445,
            alt: 'Instagram Post 4'
        },
        {
            image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=400&fit=crop',
            likes: 16700,
            comments: 298,
            alt: 'Instagram Post 5'
        },
        {
            image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=400&fit=crop',
            likes: 19300,
            comments: 367,
            alt: 'Instagram Post 6'
        }
    ],
    
    // Other Social Media Stats (for future use)
    otherSocial: {
        tiktok: {
            followers: 400000,
            username: '@muskan_official'
        },
        twitter: {
            followers: 75000,
            username: '@muskan_tweets'
        }
    },
    
    // General Settings
    settings: {
        // Format numbers with commas
        formatNumbers: true,
        // Show abbreviated numbers (K, M) or full numbers
        useAbbreviatedNumbers: false,
        // Auto-update interval (for any dynamic content)
        updateInterval: 30000, // 30 seconds
        // Show live indicators
        showLiveIndicators: true
    }
};

// Helper functions for formatting
ENV_CONFIG.formatNumber = function(num) {
    if (this.settings.formatNumbers) {
        return num.toLocaleString();
    }
    return num.toString();
};

ENV_CONFIG.formatFollowerCount = function(num) {
    if (this.settings.useAbbreviatedNumbers) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
    }
    return this.formatNumber(num);
};

// Make config available globally
if (typeof window !== 'undefined') {
    window.ENV_CONFIG = ENV_CONFIG;
    console.log('✅ Environment configuration loaded successfully');
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ENV_CONFIG;
}