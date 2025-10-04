PROFILE IMAGE SETUP
==================

To add your profile picture:

1. Place your profile image in this folder
2. Name it "profile.jpg" 
3. Recommended size: 400x400 pixels (square format)
4. Supported formats: JPG, PNG, WebP

The image will automatically appear in:
- Hero section (main profile picture)
- With floating animation and social media icons

Image Requirements:
- Square aspect ratio (1:1) works best
- High resolution (at least 400x400px)
- Good lighting and clear face visibility
- Professional or creative style that matches your brand

If you want to use a different filename, update the src attribute in index.html:
<img src="images/your-filename.jpg" alt="Muskan Profile" class="profile-img">

ADJUSTING FACE POSITION
======================

To adjust how your face appears in the circular frame, edit the object-position 
property in style.css (around line 257):

Current setting: object-position: 60% center;

Options to try:
- object-position: 50% center;     // Perfect center
- object-position: 65% center;     // More to the right  
- object-position: 55% 40%;        // Slightly right and up
- object-position: center top;     // Center horizontally, focus on top
- object-position: 45% center;     // Slightly to the left

The first value controls horizontal position (left/right)
The second value controls vertical position (up/down)
