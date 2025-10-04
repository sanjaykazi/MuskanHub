# 🔐 Secure YouTube API Setup with Environment Variables

This guide shows how to securely set up your YouTube API integration using environment variables to protect your API keys and sensitive data.

## 🎯 What's New with .env

- **🔒 Secure**: API keys stored in `.env` file (never committed to git)
- **🎛️ Centralized**: All configuration in one place  
- **✨ Easy**: Just update one `.env` file instead of multiple files
- **🚀 Professional**: Industry-standard environment variable approach

## 📋 Prerequisites

1. A YouTube channel (yours are already configured! ✅)
2. A Google Cloud Platform account (free)
3. Basic text editing skills

## 🚀 Quick Setup (3 Steps!)

### Step 1: Get Your FREE YouTube API Key

1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project → Name it "YouTube Profile API"
3. Go to **APIs & Services** → **Library** → Search "YouTube Data API v3" → **Enable**
4. Go to **Credentials** → **+ Create Credentials** → **API Key**
5. **Important**: Click "Restrict Key":
   - API restrictions: Select "YouTube Data API v3"  
   - Click **Save**
6. Copy your API key

### Step 2: Configure Your Environment

1. Open the `.env` file in your profile folder
2. Replace `YOUR_YOUTUBE_API_KEY_HERE` with your actual API key:

```env
# Just change this line - everything else is pre-configured!
YOUTUBE_API_KEY=AIzaSyB_your_actual_api_key_here
```

**That's it!** Your channel IDs and all other settings are already configured.

### Step 3: Test It

1. Open your website in a browser
2. You should see live data loading automatically!
3. Check the browser console (F12) for any messages

## 📁 Environment Variables Explained

Your `.env` file contains all configuration:

### 🎥 YouTube Configuration
```env
# Your API key (the only thing you need to change)
YOUTUBE_API_KEY=YOUR_YOUTUBE_API_KEY_HERE

# Your channel IDs (already set up!)
YOUTUBE_MAIN_CHANNEL_ID=UC4pJltIqJs9zbmTL9CFYzsQ    # Aapki muskan
YOUTUBE_BEAUTY_CHANNEL_ID=UC_gZS3b1Oy9JC5Iuhg980JA  # Beauty by Muskan

# Channel names and descriptions (customize if needed)
YOUTUBE_MAIN_CHANNEL_NAME=Aapki muskan
YOUTUBE_BEAUTY_CHANNEL_NAME=Beauty by Muskan
```

### ⚙️ API Settings
```env
YOUTUBE_UPDATE_INTERVAL=300000    # Update every 5 minutes
YOUTUBE_CACHE_TIMEOUT=300000      # Cache responses for 5 minutes  
YOUTUBE_MAX_RECENT_VIDEOS=5       # Show 5 recent videos
```

### 📱 Contact & Social (Customize These!)
```env
CONTACT_EMAIL=business@yourcreator.com    # Your business email
CONTACT_PHONE=+1 (555) 123-4567          # Your phone
CONTACT_LOCATION=Los Angeles, CA          # Your location

TIKTOK_HANDLE=@muskan_official            # Your TikTok
TWITTER_HANDLE=@muskan_tweets             # Your Twitter
```

## 🔒 Security Features

### ✅ What's Protected
- **API Keys**: Never exposed in code or git
- **Personal Info**: Contact details in environment variables
- **Configuration**: Centralized and secure

### 🚫 What's NOT Committed to Git
- `.env` (your actual secrets)
- `config.js` (old config files)
- Any files with sensitive data

### ✅ What IS Safe to Share
- `.env.example` (template without secrets)
- All code files (no secrets embedded)
- `env-loader.js` (environment loader)

## 🎨 Customization Options

### Change Update Frequency
```env
# Update every 2 minutes (120000 ms)
YOUTUBE_UPDATE_INTERVAL=120000
```

### Enable Debug Mode
```env
# See detailed logs in browser console
DEBUG_MODE=true
```

### Show More Videos
```env
# Display 8 recent videos instead of 5
YOUTUBE_MAX_RECENT_VIDEOS=8
```

### Customize Channel Names
```env
# Change how your channels appear on the site
YOUTUBE_MAIN_CHANNEL_NAME=My Awesome Channel
YOUTUBE_BEAUTY_CHANNEL_NAME=Beauty & Style Hub
```

## 🚨 Troubleshooting

### "Environment variables not loaded"
- Check if `.env` file exists in the same folder as `index.html`
- Ensure your web server can serve `.env` files (some hosts block them)
- Check browser console for detailed error messages

### "YouTube API configuration missing"
- Verify your API key in `.env` is correct
- Make sure there are no extra spaces around the `=` sign
- Check that the API key doesn't have quotes around it

### "Failed to load .env file: 404"
- The `.env` file is missing or in the wrong location
- Make sure it's in the root directory with `index.html`
- Check file permissions (should be readable)

### API Key Issues
- Verify the key is enabled for YouTube Data API v3 in Google Cloud Console
- Check if you've hit the daily quota (10,000 units/day - very generous)
- Ensure the key is restricted properly for security

## 📊 File Structure

```
profile/
├── .env                    # 🔐 Your secrets (DO NOT commit)
├── .env.example           # 📝 Template (safe to share)
├── .gitignore             # 🚫 Protects your secrets
├── env-loader.js          # ⚙️ Environment loader
├── youtube-api.js         # 🎥 API functions
├── youtube-ui.js          # 🎨 UI integration
├── index.html             # 🌐 Main page
├── style.css              # 🎨 Styling
└── SETUP_WITH_ENV.md      # 📖 This guide
```

## 🌐 Production Deployment

### For Static Hosting (GitHub Pages, Netlify, etc.)
1. Upload all files EXCEPT `.env`
2. Use your hosting provider's environment variable settings
3. Set `YOUTUBE_API_KEY` in the hosting dashboard

### For Server Hosting
1. Upload all files including `.env`
2. Set proper file permissions: `chmod 600 .env`
3. Ensure `.env` is not accessible via web browser

## ✨ Benefits of This Setup

### 🔒 **Security**
- API keys never in source code
- Protected from accidental commits
- Professional security practices

### 🎛️ **Flexibility** 
- Change settings without editing code
- Different configurations for dev/production
- Easy to manage multiple environments

### 🚀 **Professional**
- Industry-standard approach
- Clean separation of code and configuration
- Easy for team collaboration

## 🆘 Need Help?

1. **Check browser console** (F12) for detailed error messages
2. **Verify .env format** - no spaces around `=`, no quotes
3. **Test API key** in Google Cloud Console API Explorer  
4. **Check file permissions** - ensure .env is readable
5. **Review hosting settings** - some hosts block .env files

## 🎉 You're All Set!

Once your `.env` file is configured with your API key:

- ✅ **Combined channel statistics** from both channels
- ✅ **Individual channel breakdowns** 
- ✅ **Recent video thumbnails** and links
- ✅ **Live streaming detection**
- ✅ **Automatic updates** every 5 minutes
- ✅ **Secure API key management**
- ✅ **Professional deployment-ready setup**

Your secrets are protected and your configuration is centralized! 

---

*🔐 Keep your .env file safe and never share your API keys! 🔐*