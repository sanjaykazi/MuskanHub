/**
 * Environment Variables Loader
 * Loads configuration from .env file for client-side use
 */

class EnvLoader {
    constructor() {
        this.env = {};
        this.loaded = false;
    }

    /**
     * Load environment variables from .env file
     */
    async load() {
        try {
            const response = await fetch('.env');
            if (!response.ok) {
                throw new Error(`Failed to load .env file: ${response.status}`);
            }
            
            const envContent = await response.text();
            this.parse(envContent);
            this.loaded = true;
            
            console.log('✅ Environment variables loaded successfully');
            
            // Dispatch event for other components
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('envLoaded', {
                    detail: this.env
                }));
            }
            
            return this.env;
        } catch (error) {
            console.error('❌ Failed to load .env file:', error.message);
            console.warn('🔄 Using fallback configuration');
            this.loadFallback();
            return this.env;
        }
    }

    /**
     * Parse .env file content
     */
    parse(content) {
        const lines = content.split('\n');
        
        lines.forEach(line => {
            // Skip empty lines and comments
            line = line.trim();
            if (!line || line.startsWith('#')) {
                return;
            }
            
            // Parse KEY=VALUE format
            const [key, ...valueParts] = line.split('=');
            if (key && valueParts.length > 0) {
                let value = valueParts.join('=').trim();
                
                // Remove quotes if present
                if ((value.startsWith('"') && value.endsWith('"')) || 
                    (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                
                // Convert boolean strings
                if (value.toLowerCase() === 'true') {
                    value = true;
                } else if (value.toLowerCase() === 'false') {
                    value = false;
                } else if (!isNaN(value) && value !== '') {
                    // Convert numeric strings
                    value = Number(value);
                }
                
                this.env[key] = value;
            }
        });
    }

    /**
     * Fallback configuration when .env file is not available
     */
    loadFallback() {
        this.env = {
            // YouTube API Configuration
            YOUTUBE_API_KEY: 'YOUR_YOUTUBE_API_KEY_HERE',
            YOUTUBE_MAIN_CHANNEL_ID: 'UC4pJltIqJs9zbmTL9CFYzsQ',
            YOUTUBE_BEAUTY_CHANNEL_ID: 'UC_gZS3b1Oy9JC5Iuhg980JA',
            
            // Channel Names
            YOUTUBE_MAIN_CHANNEL_NAME: 'Aapki muskan',
            YOUTUBE_MAIN_CHANNEL_DESC: 'Main Channel • Lifestyle & Vlogs',
            YOUTUBE_BEAUTY_CHANNEL_NAME: 'Beauty by Muskan',
            YOUTUBE_BEAUTY_CHANNEL_DESC: 'Second Channel • Beauty & Makeup Tutorials',
            
            // API Settings
            YOUTUBE_UPDATE_INTERVAL: 300000, // 5 minutes
            YOUTUBE_CACHE_TIMEOUT: 300000,   // 5 minutes
            YOUTUBE_MAX_RECENT_VIDEOS: 5,
            
            // General Settings
            ENABLE_AUTO_UPDATES: true,
            DEBUG_MODE: false,
            
            // Contact Information
            CONTACT_EMAIL: 'business@yourcreator.com',
            CONTACT_PHONE: '+1 (555) 123-4567',
            CONTACT_LOCATION: 'Los Angeles, CA',
            
            // Social Media
            TIKTOK_HANDLE: '@muskan_official',
            TWITTER_HANDLE: '@muskan_tweets',
            
            // Fallback Data
            FALLBACK_SUBSCRIBER_COUNT: 0,
            FALLBACK_VIEW_COUNT: 0,
            FALLBACK_VIDEO_COUNT: 0
        };
        
        this.loaded = true;
        
        // Dispatch event for other components
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('envLoaded', {
                detail: this.env
            }));
        }
    }

    /**
     * Get environment variable value
     */
    get(key, defaultValue = null) {
        if (!this.loaded) {
            console.warn('Environment variables not loaded yet');
            return defaultValue;
        }
        
        return this.env.hasOwnProperty(key) ? this.env[key] : defaultValue;
    }

    /**
     * Get all environment variables
     */
    getAll() {
        return { ...this.env };
    }

    /**
     * Check if environment is loaded
     */
    isLoaded() {
        return this.loaded;
    }

    /**
     * Validate required environment variables
     */
    validate() {
        const required = [
            'YOUTUBE_API_KEY',
            'YOUTUBE_MAIN_CHANNEL_ID',
            'YOUTUBE_BEAUTY_CHANNEL_ID'
        ];
        
        const missing = required.filter(key => 
            !this.env[key] || this.env[key] === 'YOUR_YOUTUBE_API_KEY_HERE'
        );
        
        if (missing.length > 0) {
            console.warn('🚨 Missing required environment variables:', missing);
            console.log('💡 Please update your .env file with the required values');
            return false;
        }
        
        console.log('✅ All required environment variables are configured');
        return true;
    }

    /**
     * Generate configuration object from environment variables
     */
    generateConfig() {
        if (!this.loaded) {
            throw new Error('Environment variables not loaded');
        }

        return {
            youtube: {
                apiKey: this.get('YOUTUBE_API_KEY'),
                channelId: this.get('YOUTUBE_MAIN_CHANNEL_ID'),
                
                channels: {
                    main: {
                        id: this.get('YOUTUBE_MAIN_CHANNEL_ID'),
                        name: this.get('YOUTUBE_MAIN_CHANNEL_NAME'),
                        description: this.get('YOUTUBE_MAIN_CHANNEL_DESC')
                    },
                    beauty: {
                        id: this.get('YOUTUBE_BEAUTY_CHANNEL_ID'),
                        name: this.get('YOUTUBE_BEAUTY_CHANNEL_NAME'),
                        description: this.get('YOUTUBE_BEAUTY_CHANNEL_DESC')
                    }
                },
                
                updateInterval: this.get('YOUTUBE_UPDATE_INTERVAL', 300000),
                cacheTimeout: this.get('YOUTUBE_CACHE_TIMEOUT', 300000),
                maxRecentVideos: this.get('YOUTUBE_MAX_RECENT_VIDEOS', 5)
            },
            
            instagram: {
                accessToken: this.get('INSTAGRAM_ACCESS_TOKEN'),
                userId: this.get('INSTAGRAM_USER_ID')
            },
            
            settings: {
                enableAutoUpdates: this.get('ENABLE_AUTO_UPDATES', true),
                debug: this.get('DEBUG_MODE', false),
                
                fallbackData: {
                    youtube: {
                        subscriberCount: this.get('FALLBACK_SUBSCRIBER_COUNT', 0).toString(),
                        viewCount: this.get('FALLBACK_VIEW_COUNT', 0).toString(),
                        videoCount: this.get('FALLBACK_VIDEO_COUNT', 0).toString(),
                        channelTitle: this.get('YOUTUBE_MAIN_CHANNEL_NAME', 'Aapki muskan')
                    }
                }
            },
            
            contact: {
                email: this.get('CONTACT_EMAIL'),
                phone: this.get('CONTACT_PHONE'),
                location: this.get('CONTACT_LOCATION')
            },
            
            social: {
                tiktok: this.get('TIKTOK_HANDLE'),
                twitter: this.get('TWITTER_HANDLE')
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
                    console.log('🚨 Please update your .env file with the required values');
                    return false;
                }
                
                return true;
            }
        };
    }
}

// Create global env loader instance
window.envLoader = new EnvLoader();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnvLoader;
}