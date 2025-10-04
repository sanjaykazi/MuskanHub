# 📸 Instagram Data Update Guide

This guide explains how to update Instagram follower counts and other static data on your website.

## 🎯 Quick Update

To update Instagram follower counts, edit the `env-config.js` file:

### Update Follower Counts

```javascript
// In env-config.js, find this section:
instagram: {
    muskan_arts_0: {
        username: 'muskan_arts_0',
        displayName: 'Muskan Arts',
        description: 'Creative Arts & Crafts',
        followers: 525000, // ← Update this number
        // ... other settings
    },
    
    muskan_pyari_0: {
        username: 'muskan_pyari_0',
        displayName: 'Muskan Pyari', 
        description: 'Lifestyle & Fashion',
        followers: 380000, // ← Update this number
        // ... other settings
    }
}
```

## 📊 Available Settings

### Instagram Accounts
- **followers**: The follower count number
- **displayName**: Display name on the website
- **description**: Brief description of the account
- **profileImage**: URL to profile picture
- **isLive**: Show live indicator (true/false)

### Instagram Posts
Update post engagement stats:
```javascript
instagramPosts: [
    {
        image: 'image-url',
        likes: 15200, // ← Update likes
        comments: 234, // ← Update comments
        alt: 'Instagram Post 1'
    }
]
```

### Other Social Media
```javascript
otherSocial: {
    tiktok: {
        followers: 400000, // ← Update TikTok followers
        username: '@muskan_official'
    },
    twitter: {
        followers: 75000, // ← Update Twitter followers
        username: '@muskan_tweets'
    }
}
```

## ⚙️ Display Settings

### Number Formatting
```javascript
settings: {
    formatNumbers: true, // Add commas (1,000,000)
    useAbbreviatedNumbers: false, // false = full numbers, true = K/M format
    showLiveIndicators: true // Show live indicators
}
```

## 🔄 How to Apply Updates

1. **Edit** `env-config.js` with new numbers
2. **Save** the file
3. **Refresh** your website
4. Changes appear automatically!

## 📱 Console Commands

You can also update followers via browser console:

```javascript
// Update specific account
updateInstagramFollowers('muskan_arts_0', 530000);

// Refresh all Instagram data
refreshInstagramData();

// Get current stats
getInstagramStats();
```

## 🎨 Examples

### Full Numbers (Current Setting)
- **525,000** followers
- **1,380,000** followers

### Abbreviated Numbers
Change `useAbbreviatedNumbers: true` for:
- **525K** followers  
- **1.38M** followers

## 📝 Notes

- **No API required**: All data is static and controlled by you
- **Instant updates**: Changes appear immediately after page refresh
- **Full control**: You decide exactly what numbers to show
- **Professional look**: Maintains the live/dynamic appearance

## 🚀 Quick Examples

### Monthly Update Routine
1. Check your actual Instagram stats
2. Update `env-config.js` with new numbers:
   ```javascript
   followers: 528000, // New count
   ```
3. Save and refresh website

### Bulk Update
Update multiple accounts at once:
```javascript
// In env-config.js
instagram: {
    muskan_arts_0: { followers: 525000 },    // Arts account
    muskan_pyari_0: { followers: 380000 }    // Lifestyle account
}
```

That's it! Your Instagram data is now completely under your control. 🎯