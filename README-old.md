# Muskan Creator Profile Website 🎨

A modern, engaging profile website designed for Instagram and YouTube creators. This website features a beautiful design with smooth animations, interactive elements, and a fully responsive layout.

## ✨ Features

- **Stunning Hero Section** with animated statistics and floating social media icons
- **Interactive Content Showcase** with tabbed Instagram and YouTube sections
- **Smooth Animations** and scroll-based effects
- **Mobile Responsive** design that looks great on all devices
- **Contact Form** with custom notification system
- **Social Media Integration** with hover effects
- **Performance Optimized** with lazy loading and debounced scroll handlers
- **Modern Design** with gradients, glassmorphism, and beautiful typography

## 🚀 Getting Started

### Quick Setup

1. **Open the website**: Simply open `index.html` in your web browser
2. **Add your profile picture**: Place your photo as `images/profile.jpg` (400x400px recommended)
3. **Customize your content**: Edit the HTML file to add your personal information
4. **Update social links**: Replace placeholder links with your actual social media profiles
5. **Replace content images**: Add your own Instagram posts and YouTube thumbnails

### File Structure
```
profile/
├── index.html          # Main HTML file
├── style.css           # CSS styles and animations
├── script.js           # JavaScript functionality
├── README.md           # This file
└── images/
    ├── profile.jpg     # Your profile picture (add this!)
    └── README.txt      # Instructions for images
```

## 🎯 Customization Guide

### 1. Profile Image

**Add Your Photo (`images/profile.jpg`):**
1. Create a square image (400x400px or larger)
2. Save it as `profile.jpg` in the `images/` folder
3. The image will automatically appear with floating animation
4. Supported formats: JPG, PNG, WebP

**Image Tips:**
- Use good lighting and high resolution
- Square aspect ratio (1:1) works best
- Professional or creative style that matches your brand
- If the image doesn't load, a gradient placeholder will show

### 2. Personal Information

**Hero Section (Lines 38-61 in index.html):**
```html
<h1 class="hero-title">
    Hey, I'm <span class="highlight">Your Name Here</span>
</h1>
<p class="hero-subtitle">
    Your tagline or description here
</p>
```

**Statistics (Lines 44-57):**
Update the numbers to match your actual follower counts:
```html
<div class="stat">
    <h3>500K+</h3>
    <p>Instagram Followers</p>
</div>
```

### 2. About Section

**Your Story (Lines 96-118):**
Replace the placeholder text with your personal story and journey.

**Skills Tags (Lines 110-117):**
Add your content categories:
```html
<span class="tag">Your Content Type</span>
```

### 3. Content Showcase

**Instagram Posts (Lines 139-194):**
Replace Unsplash URLs with your actual Instagram post images:
```html
<img src="your-instagram-post-url.jpg" alt="Instagram Post">
```

**YouTube Videos (Lines 195-235):**
Update with your actual video thumbnails and titles:
```html
<img src="your-youtube-thumbnail.jpg" alt="YouTube Video">
<h4>Your Video Title</h4>
<p>Your view count • Upload date</p>
```

### 4. Social Media Links

**Update Links (Lines 247-267):**
```html
<a href="https://instagram.com/yourusername" class="social-link instagram-link">
    <i class="fab fa-instagram"></i>
    <span>Instagram</span>
    <small>@yourusername</small>
</a>
```

### 5. Contact Information

**Business Details (Lines 284-296):**
```html
<span>your-email@domain.com</span>
<span>+1 (555) 123-4567</span>
<span>Your City, State</span>
```

## 🎨 Design Customization

### Colors

**Primary Gradient (style.css line 55):**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Accent Colors:**
- Instagram: `#f09433` to `#bc1888`
- YouTube: `#ff0000`
- Highlight: `#ff6b6b` to `#feca57`

### Typography

**Font Family (style.css line 13):**
```css
font-family: 'Poppins', sans-serif;
```

To change fonts, update the Google Fonts link in `index.html` and the CSS font-family property.

## 📱 Mobile Optimization

The website is fully responsive with:
- Mobile navigation menu
- Optimized layouts for tablets and phones
- Touch-friendly interactive elements
- Fast loading on mobile networks

## ⚡ Performance Features

- **Lazy Loading**: Images load as they come into view
- **Optimized Animations**: Uses `requestAnimationFrame` for smooth performance
- **Debounced Scroll**: Prevents excessive scroll event firing
- **Lightweight**: Minimal dependencies, fast loading times

## 🔧 Advanced Customization

### Adding New Sections

1. Add HTML structure to `index.html`
2. Add corresponding styles to `style.css`
3. Add any interactive functionality to `script.js`

### Custom Animations

The website uses CSS animations and the Intersection Observer API for scroll-based animations. You can add new animations by:

1. Adding CSS keyframes
2. Using the `animate-on-scroll` class
3. Customizing the observer options in `script.js`

### Form Integration

The contact form currently shows a success notification. To integrate with a backend:

1. Update the form submission handler in `script.js` (line 146)
2. Add your form processing endpoint
3. Handle success/error responses

## 📊 Analytics Integration

To add analytics:

1. **Google Analytics**: Add tracking code to `index.html` head section
2. **Facebook Pixel**: Add pixel code for social media tracking
3. **Custom Events**: Use the existing JavaScript structure to track interactions

## 🚀 Deployment

### GitHub Pages
1. Create a new repository
2. Upload all files
3. Enable GitHub Pages in repository settings

### Netlify
1. Drag and drop the folder to Netlify
2. Your site will be live instantly

### Traditional Hosting
1. Upload files via FTP
2. Ensure `index.html` is in the root directory

## 🎯 SEO Optimization

The website includes:
- Meta descriptions and titles
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design
- Social media meta tags (add Open Graph tags for better sharing)

## 🔄 Regular Updates

**Content Updates:**
- Replace placeholder content with your latest posts
- Update statistics regularly
- Add new videos and Instagram posts

**Technical Updates:**
- Keep dependencies updated
- Monitor website performance
- Test on new devices and browsers

## 🐛 Troubleshooting

**Common Issues:**

1. **Images not loading**: Check image URLs and CORS settings
2. **Animations not working**: Ensure JavaScript is enabled
3. **Mobile menu not working**: Check for JavaScript errors in console
4. **Form not submitting**: Update form handler with your backend endpoint

## 📧 Support

For questions or support:
- Check the browser console for any errors
- Validate HTML and CSS
- Test in different browsers

## 🔴 Live Count Integration

### YouTube Live Subscriber Counter

The website now includes **live subscriber count integration** using your livecounts.io URL:
`https://livecounts.io/youtube-live-subscriber-counter/UC4pJltIqJs9zbmTL9CFYzsQ`

**Features:**
- **Live Widget**: Embedded iframe showing real-time subscriber count
- **Auto-updating**: JavaScript attempts to fetch live data every 30 seconds
- **Fallback System**: Multiple methods to ensure data is always displayed
- **Visual Indicators**: 🔴 LIVE indicator with pulsing animation

**Current Integration:**
- Channel ID: `UC4pJltIqJs9zbmTL9CFYzsQ` (Aapki muskan)
- Updates: Every 30 seconds
- Display: Both in hero stats and profile cards

### Adding More Channels

To add live counts for additional YouTube channels:

1. **Get Channel ID**: From your YouTube channel URL
2. **Update JavaScript** (`script.js` line 400):
```javascript
const liveCountChannels = {
    'UC4pJltIqJs9zbmTL9CFYzsQ': {
        name: 'Aapki muskan',
        profileName: 'Muskan\'s World'
    },
    'YOUR_CHANNEL_ID_2': {
        name: 'Your Channel Name',
        profileName: 'Beauty by Muskan'
    }
};
```

3. **Add Embed Widget**: Update HTML with new iframe:
```html
<iframe src="https://livecounts.io/embed/youtube-live-subscriber-counter/YOUR_CHANNEL_ID" 
        width="300" height="100">
</iframe>
```

### API Limitations

Due to CORS restrictions, the website uses multiple fallback methods:
1. **Direct API**: Tries to fetch from livecounts.io API
2. **Embedded Widget**: Shows live count via iframe
3. **Simulated Growth**: Realistic subscriber increment simulation

## 🎉 Features Breakdown

### Interactive Elements
- Animated counter statistics
- Hover effects on cards and buttons
- Smooth page transitions
- Tab switching for content types
- Mobile navigation toggle

### Visual Effects
- Gradient backgrounds
- Floating animation on profile image
- Parallax scrolling effects
- Loading animations
- Notification system

### User Experience
- Smooth scrolling navigation
- Responsive design
- Fast loading
- Accessible keyboard navigation
- Cross-browser compatibility

---

**Ready to launch your creator profile website?** 🚀

1. Customize the content with your information
2. Replace placeholder images with your content
3. Update social media links
4. Test on different devices
5. Deploy to your hosting platform

Your engaging creator profile website is ready to impress your audience and attract new collaborations!