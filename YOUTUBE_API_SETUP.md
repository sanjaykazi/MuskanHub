# YouTube API v3 Integration Setup Guide

This guide will help you set up YouTube API v3 integration to display real-time data from your YouTube channel on your profile website.

## 🎯 What You'll Get

- **Real-time subscriber count** - Live subscriber numbers from your YouTube channel
- **Channel statistics** - Total views, video count, and other metrics  
- **Recent videos** - Automatically display your latest 5 videos with thumbnails
- **Live streaming status** - Shows when you're currently live streaming
- **Automatic updates** - Data refreshes every 5 minutes
- **Error handling** - Graceful fallbacks if API is unavailable

## 📋 Prerequisites

1. A YouTube channel
2. A Google Cloud Platform account (free)
3. Basic knowledge of editing configuration files

## 🚀 Step-by-Step Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name your project (e.g., "YouTube Profile Integration")
4. Click "Create"

### Step 2: Enable YouTube Data API v3

1. In your Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "YouTube Data API v3"
3. Click on it and press **Enable**

### Step 3: Create API Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **API Key**
3. Copy the API key that appears
4. **Important**: Click "Restrict Key" to secure it:
   - Under "API restrictions", select "Restrict key"
   - Choose "YouTube Data API v3"
   - Click **Save**

### Step 4: Find Your YouTube Channel ID

**Method 1: YouTube Studio**
1. Go to [YouTube Studio](https://studio.youtube.com)
2. Go to **Settings** → **Channel** → **Advanced settings**
3. Copy the **Channel ID** (starts with "UC...")

**Method 2: From Channel URL**
1. Go to your YouTube channel
2. If your URL is `youtube.com/channel/UCxxxxxxx`, the Channel ID is `UCxxxxxxx`
3. If your URL is `youtube.com/@username`, you'll need to use the API to get the Channel ID

**Method 3: Online Tools**
1. Use tools like [commentpicker.com/youtube-channel-id.php](https://commentpicker.com/youtube-channel-id.php)
2. Enter your channel URL to get the Channel ID

### Step 5: Configure the Integration

1. Open `config.js` in your profile directory
2. Replace the placeholder values:

```javascript
const CONFIG = {
    youtube: {
        // Replace with your actual API key from Step 3
        apiKey: 'AIzaSyB_your_actual_api_key_here',
        
        // Replace with your Channel ID from Step 4
        channelId: 'UCyour_actual_channel_id_here',
        
        // Optional: Adjust these settings
        updateInterval: 5 * 60 * 1000, // 5 minutes
        maxRecentVideos: 5
    }
};
```

### Step 6: Test the Integration

1. Open your website in a browser
2. Check the browser's Developer Console (F12) for any errors
3. You should see:
   - Real subscriber count in the hero section
   - Channel statistics in the social section
   - Recent videos in the content tab
   - "Loading..." messages that update with real data

## 🎨 Customization Options

### HTML Elements

The integration automatically populates these elements:

```html
<!-- Subscriber count -->
<span data-youtube="subscribers">Loading...</span>

<!-- View count -->
<span data-youtube="views">Loading...</span>

<!-- Video count -->
<span data-youtube="videos">Loading...</span>

<!-- Channel title -->
<span data-youtube="title">Loading...</span>

<!-- Live status -->
<div data-youtube="live">Checking...</div>

<!-- Recent videos container -->
<div data-youtube="recent-videos"></div>

<!-- Last updated timestamp -->
<span data-youtube="last-updated">Loading...</span>
```

### CSS Styling

Customize the appearance by modifying these CSS classes:

```css
.youtube-stats-widget { /* Main widget container */ }
.stat-row { /* Individual stat rows */ }
.live-indicator { /* Live streaming indicator */ }
.video-card { /* Individual video cards */ }
.youtube-loading { /* Loading states */ }
.youtube-error { /* Error messages */ }
```

## 🔧 Configuration Options

### Update Frequency
```javascript
updateInterval: 5 * 60 * 1000, // 5 minutes (minimum recommended)
```

### Cache Settings
```javascript
cacheTimeout: 5 * 60 * 1000, // How long to cache API responses
```

### Number of Videos
```javascript
maxRecentVideos: 5, // Number of recent videos to fetch
```

### Debug Mode
```javascript
settings: {
    debug: true, // Enable console logging
}
```

## 🚨 Troubleshooting

### Common Issues

**1. "YouTube API configuration is missing or invalid"**
- Check that `apiKey` and `channelId` are correctly set in `config.js`
- Ensure the API key is not wrapped in quotes incorrectly

**2. "Failed to fetch channel stats"**
- Verify your API key is active and has YouTube Data API v3 enabled
- Check if you've exceeded your daily quota (10,000 units/day by default)
- Ensure your Channel ID is correct (starts with "UC")

**3. "No recent videos found"**
- Check if your channel has public videos
- Verify the Channel ID is correct
- Some channels may have privacy settings that prevent API access

**4. Videos not loading**
- Check browser console for CORS errors
- Ensure your website is served over HTTPS for production

### API Quotas

- **Free tier**: 10,000 units per day
- **Channel stats**: ~5 units per request
- **Recent videos**: ~100 units per request
- **Live status**: ~100 units per request

With default settings (5-minute updates), you'll use approximately:
- 288 requests per day for stats = ~1,440 units
- Well within the free quota limits

### Rate Limiting

The integration includes built-in caching and rate limiting to:
- Prevent excessive API calls
- Handle temporary API failures gracefully
- Fall back to cached data when possible

## 🔒 Security Best Practices

1. **Restrict your API key** to only YouTube Data API v3
2. **Use environment variables** in production to store the API key
3. **Monitor usage** in Google Cloud Console
4. **Set up billing alerts** to avoid unexpected charges
5. **Rotate API keys** periodically

## 📊 API Quota Management

Monitor your usage in Google Cloud Console:
1. Go to **APIs & Services** → **Quotas**
2. Select "YouTube Data API v3"
3. View current usage and set alerts

## 🆘 Need Help?

1. **Check the browser console** for detailed error messages
2. **Verify API key permissions** in Google Cloud Console
3. **Test API calls** directly using Google's API Explorer
4. **Check YouTube API documentation** at [developers.google.com/youtube/v3](https://developers.google.com/youtube/v3)

## 🎉 You're All Set!

Once configured, your website will automatically display:
- ✅ Live subscriber counts
- ✅ Channel statistics  
- ✅ Recent video thumbnails
- ✅ Live streaming status
- ✅ Auto-updating data every 5 minutes

The integration handles errors gracefully and provides fallback data when the API is unavailable.

---

*Happy streaming! 🎥✨*