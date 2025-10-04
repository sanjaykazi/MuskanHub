/**
 * Debug script to identify initialization issues
 * Add this script tag after all other scripts in index.html to debug
 */

console.log('🔍 INITIALIZATION DEBUG STARTING...');

// Track initialization stages
const initDebug = {
    stages: [],
    log: function(stage, data = {}) {
        const timestamp = new Date().toLocaleTimeString();
        this.stages.push({ timestamp, stage, data });
        console.log(`${timestamp} 🔍 ${stage}:`, data);
    }
};

// Monitor DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initDebug.log('DOM Ready');
    
    // Check if elements exist
    setTimeout(() => {
        const multiChannelContainer = document.querySelector('[data-youtube="multi-channel"]');
        const subscriberElements = document.querySelectorAll('[data-youtube="total-subscribers"]');
        
        initDebug.log('Elements Check', {
            multiChannelContainer: !!multiChannelContainer,
            subscriberElements: subscriberElements.length,
            CONFIG: !!window.CONFIG,
            YouTubeDataManager: !!window.YouTubeDataManager,
            youtubeDataManager: !!window.youtubeDataManager
        });
        
        // Check what's in the multi-channel container
        if (multiChannelContainer) {
            initDebug.log('Multi-channel content', {
                innerHTML: multiChannelContainer.innerHTML.substring(0, 200) + '...',
                children: multiChannelContainer.children.length
            });
        }
    }, 1000);
});

// Monitor when scripts load
window.addEventListener('load', () => {
    initDebug.log('Window Load Complete');
    
    setTimeout(() => {
        initDebug.log('Final State Check', {
            CONFIG: !!window.CONFIG,
            YouTubeDataManager: !!window.YouTubeDataManager,
            youtubeDataManager: !!window.youtubeDataManager,
            multiChannelHTML: document.querySelector('[data-youtube="multi-channel"]')?.innerHTML.substring(0, 100)
        });
    }, 2000);
});

// Add global debug function
window.debugInit = function() {
    console.log('🔍 INITIALIZATION DEBUG REPORT:');
    initDebug.stages.forEach(stage => {
        console.log(`${stage.timestamp} - ${stage.stage}:`, stage.data);
    });
    
    console.log('\n🔍 CURRENT STATE:');
    console.log('CONFIG:', window.CONFIG ? 'Available' : 'Missing');
    console.log('YouTubeDataManager class:', window.YouTubeDataManager ? 'Available' : 'Missing');
    console.log('youtubeDataManager instance:', window.youtubeDataManager ? 'Available' : 'Missing');
    
    if (window.youtubeDataManager) {
        console.log('Cache status:', window.youtubeDataManager.getCacheStatus ? window.youtubeDataManager.getCacheStatus() : 'No cache method');
        console.log('Last update:', window.youtubeDataManager.lastUpdate);
    }
    
    const container = document.querySelector('[data-youtube="multi-channel"]');
    console.log('Multi-channel container:', container ? 'Found' : 'Missing');
    if (container) {
        console.log('Container content length:', container.innerHTML.length);
        console.log('Container preview:', container.innerHTML.substring(0, 200));
    }
};

console.log('🔍 Debug script loaded. Use debugInit() to see full report.');