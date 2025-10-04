/**
 * YouTube Functionality Test Script
 * Run this in the browser console to test if everything is working
 */

console.log('🧪 Starting YouTube Functionality Test...\n');

// Test 1: Check if all required scripts are loaded
console.log('1. Checking required objects...');
console.log('   CONFIG:', !!window.CONFIG ? '✅ Available' : '❌ Missing');
console.log('   YouTubeDataManager class:', !!window.YouTubeDataManager ? '✅ Available' : '❌ Missing');
console.log('   youtubeDataManager instance:', !!window.youtubeDataManager ? '✅ Available' : '❌ Missing');

// Test 2: Check configuration
if (window.CONFIG) {
    console.log('2. Checking configuration...');
    console.log('   API Key:', window.CONFIG.youtube.apiKey ? '✅ Present' : '❌ Missing');
    console.log('   Channels:', Object.keys(window.CONFIG.youtube.channels).length, 'channels configured');
    
    // Test API key validity (basic check)
    if (window.CONFIG.youtube.apiKey && window.CONFIG.youtube.apiKey !== 'YOUR_YOUTUBE_API_KEY_HERE') {
        console.log('   API Key format:', '✅ Looks valid');
    } else {
        console.log('   API Key format:', '❌ Placeholder or missing');
    }
} else {
    console.log('2. ❌ Cannot check configuration - CONFIG not available');
}

// Test 3: Check DOM elements
console.log('3. Checking DOM elements...');
const subscriberElements = document.querySelectorAll('[data-youtube="total-subscribers"]');
const viewElements = document.querySelectorAll('[data-youtube="views"]');
const videoElements = document.querySelectorAll('[data-youtube="videos"]');
const multiChannelContainer = document.querySelector('[data-youtube="multi-channel"]');
const refreshButton = document.getElementById('refresh-youtube-data');

console.log('   Subscriber elements:', subscriberElements.length);
console.log('   View elements:', viewElements.length);
console.log('   Video elements:', videoElements.length);
console.log('   Multi-channel container:', !!multiChannelContainer ? '✅ Found' : '❌ Missing');
console.log('   Refresh button:', !!refreshButton ? '✅ Found' : '❌ Missing');

// Test 4: Test API connection
console.log('4. Testing API connection...');
if (window.CONFIG && window.CONFIG.youtube.apiKey) {
    const testChannelId = Object.values(window.CONFIG.youtube.channels)[0].id;
    const testUrl = `https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&id=${testChannelId}&key=${window.CONFIG.youtube.apiKey}`;
    
    fetch(testUrl)
        .then(response => {
            console.log('   API Response Status:', response.status);
            if (response.ok) {
                console.log('   ✅ API connection successful');
                return response.json();
            } else {
                console.log('   ❌ API connection failed');
                throw new Error(`API returned ${response.status}`);
            }
        })
        .then(data => {
            console.log('   API Data:', data.items ? '✅ Valid data received' : '❌ No data in response');
            if (data.items && data.items.length > 0) {
                const channel = data.items[0];
                console.log('   Sample Channel:', channel.snippet.title);
                console.log('   Sample Stats:', {
                    subscribers: channel.statistics.subscriberCount,
                    views: channel.statistics.viewCount,
                    videos: channel.statistics.videoCount
                });
            }
        })
        .catch(error => {
            console.log('   ❌ API test failed:', error.message);
        });
} else {
    console.log('   ⚠️ Cannot test API - missing configuration');
}

// Test 5: Test YouTube Data Manager functionality
console.log('5. Testing YouTube Data Manager...');
if (window.youtubeDataManager) {
    console.log('   ✅ YouTube Data Manager instance found');
    console.log('   Cache status:', window.youtubeDataManager.getCacheStatus());
    console.log('   Last update:', window.youtubeDataManager.lastUpdate);
    
    // Test refresh functionality
    console.log('   Testing refresh...');
    window.youtubeDataManager.refresh().then(() => {
        console.log('   ✅ Refresh completed successfully');
    }).catch(error => {
        console.log('   ❌ Refresh failed:', error.message);
    });
} else {
    console.log('   ❌ YouTube Data Manager not initialized');
    
    // Try to initialize
    if (window.CONFIG && window.YouTubeDataManager) {
        console.log('   Attempting to initialize...');
        try {
            window.youtubeDataManager = new YouTubeDataManager();
            console.log('   ✅ YouTube Data Manager initialized successfully');
        } catch (error) {
            console.log('   ❌ Initialization failed:', error.message);
        }
    }
}

console.log('\n🧪 YouTube Functionality Test Complete\n');

// Helper functions for manual testing
window.testYouTube = {
    debug: () => window.debugYouTubeStatus(),
    init: () => window.forceInitializeYouTube(),
    refresh: () => window.forceRefreshYouTube(),
    elements: () => {
        console.log('YouTube Data Elements:');
        document.querySelectorAll('[data-youtube]').forEach((el, i) => {
            console.log(`${i+1}. ${el.getAttribute('data-youtube')}: "${el.textContent}"`);
        });
    }
};

console.log('💡 Available test functions:');
console.log('   window.testYouTube.debug() - Debug status');
console.log('   window.testYouTube.init() - Force initialization');
console.log('   window.testYouTube.refresh() - Force refresh');
console.log('   window.testYouTube.elements() - Check all elements');