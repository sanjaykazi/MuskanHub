# 🎬 Muskan's Multi-Channel YouTube Profile Website

A beautiful, responsive profile website with **live YouTube API integration** for content creators with multiple channels. Features secure environment variable configuration and real-time statistics.

## ✨ Features

### 🎥 **YouTube Integration**
- **Combined Statistics**: Total subscribers/views from all channels  
- **Individual Breakdowns**: Separate stats for each channel
- **Recent Videos**: Latest content with thumbnails and metadata
- **Live Streaming Detection**: Real-time streaming status
- **Auto Updates**: Fresh data every 5 minutes

### 🔒 **Security & Configuration**
- **Environment Variables**: Secure API key management
- **Git Protection**: Secrets never committed to version control
- **Professional Setup**: Industry-standard configuration
- **Easy Deployment**: Ready for production hosting

### 📱 **Design & Experience**
- **Fully Responsive**: Beautiful on all devices
- **Modern UI**: Gradient cards, animations, hover effects
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful fallbacks when API is down
- **Performance Optimized**: Caching and smart API usage

## 🚀 Quick Start

### 1. Get Your FREE YouTube API Key
1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create project → Enable "YouTube Data API v3" 
3. Generate API key → Restrict to YouTube API
4. Copy your key

### 2. Configure Environment
1. Open `.env` file
2. Replace `YOUR_YOUTUBE_API_KEY_HERE` with your key
3. Save the file

### 3. Launch
Open `index.html` in your browser - that's it! 🎉

## 📊 Your Channels (Pre-Configured)

✅ **Main Channel**: Aapki muskan (`UC4pJltIqJs9zbmTL9CFYzsQ`)  
✅ **Beauty Channel**: Beauty by Muskan (`UC_gZS3b1Oy9JC5Iuhg980JA`)

## 📁 Project Structure

```
profile/
├── 🔐 .env                    # Your API keys & secrets
├── 📝 .env.example           # Template (safe to share)
├── 🚫 .gitignore             # Protects your secrets
├── ⚙️ env-loader.js          # Environment variable loader
├── 🎥 youtube-api.js         # YouTube API integration
├── 🎨 youtube-ui.js          # UI components & animations
├── 📞 contact-updater.js     # Contact info from .env
├── 🌐 index.html             # Main website
├── 💄 style.css              # Responsive styling
├── 📖 README.md              # This file
├── 📋 SETUP_WITH_ENV.md      # Detailed setup guide
└── 📚 YOUTUBE_API_SETUP.md   # Original API guide
```

## 🎛️ Environment Variables

All configuration is in your `.env` file:

```env
# YouTube API (only thing you need to change!)
YOUTUBE_API_KEY=YOUR_YOUTUBE_API_KEY_HERE

# Channels (already configured for you)
YOUTUBE_MAIN_CHANNEL_ID=UC4pJltIqJs9zbmTL9CFYzsQ
YOUTUBE_BEAUTY_CHANNEL_ID=UC_gZS3b1Oy9JC5Iuhg980JA

# Customize these with your info
CONTACT_EMAIL=business@yourcreator.com
CONTACT_PHONE=+1 (555) 123-4567
TIKTOK_HANDLE=@muskan_official
TWITTER_HANDLE=@muskan_tweets

# API Settings
YOUTUBE_UPDATE_INTERVAL=300000  # 5 minutes
YOUTUBE_MAX_RECENT_VIDEOS=5     # Number of videos
DEBUG_MODE=false                # Enable for troubleshooting
```

## 🎨 What You'll See

### **Hero Section**
- Combined subscriber count from both channels
- Total video count across all channels  
- Professional stats display with loading animations

### **Content Showcase**
- Instagram posts (static for now)
- **YouTube tab**: Latest videos from your primary channel
- Clickable thumbnails linking to YouTube

### **Live Statistics Section**
- **Combined Stats Card**: Beautiful gradient card with totals
- **Individual Channel Cards**: Separate breakdown for each channel
- **Live Status**: Shows when you're streaming
- **Last Updated**: Timestamp of latest data

### **Contact Section**
- All contact info populated from `.env`
- Professional business contact form
- Social media handles from environment variables

## 🔧 Customization

### Change Update Frequency
```env
YOUTUBE_UPDATE_INTERVAL=120000  # 2 minutes
```

### Show More Videos
```env
YOUTUBE_MAX_RECENT_VIDEOS=8
```

### Enable Debug Mode
```env
DEBUG_MODE=true  # See detailed console logs
```

### Update Contact Info
```env
CONTACT_EMAIL=your@email.com
CONTACT_PHONE=+1 (555) 123-4567
CONTACT_LOCATION=Your City, State
```

## 🚨 Troubleshooting

### **Common Issues & Solutions**

**❌ "Environment variables not loaded"**  
✅ Check `.env` file exists and has correct format

**❌ "YouTube API configuration missing"**  
✅ Verify API key in `.env` has no extra spaces or quotes

**❌ "Failed to load .env file: 404"**  
✅ Make sure `.env` is in same folder as `index.html`

**❌ API quota exceeded**  
✅ Check Google Cloud Console (you get 10,000 free units/day)

### **Debug Mode**
Set `DEBUG_MODE=true` in `.env` to see detailed console logs.

### **Browser Console**
Press F12 and check Console tab for detailed error messages.

## 🌐 Deployment

### **Static Hosting** (GitHub Pages, Netlify, Vercel)
1. Upload all files **except** `.env`
2. Set `YOUTUBE_API_KEY` in hosting dashboard
3. Deploy!

### **Server Hosting**
1. Upload all files including `.env`
2. Set file permissions: `chmod 600 .env`
3. Ensure `.env` not web-accessible

## 📈 API Usage & Costs

- **Free Tier**: 10,000 API units/day (very generous!)
- **Your Usage**: ~1,440 units/day (well within limits)
- **Cost**: Completely FREE for typical usage
- **Caching**: 5-minute cache reduces API calls

## 🔒 Security Features

### ✅ **What's Protected**
- API keys never in source code
- Secrets in `.env` (git-ignored)
- Professional security practices

### ✅ **Safe to Share**
- All code files (no embedded secrets)
- `.env.example` template
- Documentation files

### 🚫 **Never Share**
- Your actual `.env` file
- API keys or tokens
- Personal contact information

## 💡 Pro Tips

1. **Test locally first** before deploying
2. **Monitor API usage** in Google Cloud Console
3. **Set up billing alerts** (though you likely won't need them)
4. **Use different .env files** for dev/staging/production
5. **Rotate API keys periodically** for security

## 🆘 Need Help?

1. 📖 **Read**: `SETUP_WITH_ENV.md` for detailed setup
2. 🔍 **Check**: Browser console (F12) for error details
3. 🧪 **Test**: API key in Google Cloud Console
4. 📁 **Verify**: File structure and permissions
5. 🌐 **Review**: Hosting provider documentation

## 🎉 Success Checklist

Once everything is working, you'll have:

- ✅ Live subscriber counts from both channels
- ✅ Recent video thumbnails and links  
- ✅ Professional loading states and animations
- ✅ Secure API key management
- ✅ Mobile-responsive design
- ✅ Auto-updating data every 5 minutes
- ✅ Graceful error handling
- ✅ Production-ready deployment

## 🏆 Perfect for

- **Content Creators** with multiple YouTube channels
- **Influencers** wanting professional portfolio sites
- **Brands** showcasing their video content
- **Anyone** who wants live YouTube integration

## 🚀 Technologies Used

- **Vanilla JavaScript** - No frameworks needed
- **YouTube Data API v3** - Official Google API
- **CSS Grid/Flexbox** - Modern responsive layouts
- **Environment Variables** - Secure configuration
- **Fetch API** - Modern HTTP requests
- **Custom Events** - Component communication

---

*🎥 Ready to showcase your YouTube success? Get your API key and you're 2 minutes away from a professional, live-updating profile website! 🎥*