# Birthday Surprise Website - Setup Guide

## ✅ Completed Features

Your premium birthday website is almost ready! Here's what has been set up:

### 📁 Project Structure
- ✅ `css/style.css` - Complete luxury styling with animations
- ✅ `js/script.js` - Full logic for all 10 pages
- ✅ `index.html` - 10-page beautiful layout
- ✅ `images/` - Folder created (needs images)
- ✅ `music/` - Folder created (needs audio file)

### 🎯 Features Included
- 🔐 Password gate with validation
- ⏰ Live countdown timer
- ❓ Interactive question page with evasive "No" button
- 🎁 3 gift boxes with photo reveals
- 🖼️ Full photo gallery (6 images)
- ✨ Fireworks, confetti, and floating hearts
- 🎵 Background music player with fade in/out
- 📱 Fully responsive design
- 💎 Luxury glassmorphism effects
- 🎨 Gold, pink, and white color scheme

---

## 🖼️ Adding Your Images

### Step 1: Prepare Your Images
1. Select 6 high-quality photos (recommended: 400x400px or larger)
2. Ensure they're in JPG, PNG, or WebP format
3. Name them: `photo1.jpg`, `photo2.jpg`, etc.

### Step 2: Add Images to the Project
1. Place your images in the `images/` folder
2. File names must be exactly:
   - `photo1.jpg` - Gift 1 & Gallery 1
   - `photo2.jpg` - Gift 2 & Gallery 2
   - `photo3.jpg` - Gift 3 & Gallery 3
   - `photo4.jpg` - Gallery 4
   - `photo5.jpg` - Gallery 5
   - `photo6.jpg` - Gallery 6

### Step 3: Alternatively, Use Placeholder Images
If you don't have images yet, you can use online placeholder services:
```html
<!-- Temporary placeholders (replace with real images later) -->
<img src="https://via.placeholder.com/400?text=Memory+1" alt="Memory 1" />
```

---

## 🎵 Adding Background Music

### Step 1: Prepare Your Audio File
1. Get an MP3 audio file (recommend romantic/instrumental music)
2. File to use: `ennavale-adi-ennavale.mp3`
3. Recommended: 2-3 minutes loop

### Step 2: Add Music to the Project
1. Place the MP3 file in the `music/` folder
2. Named exactly: `ennavale-adi-ennavale.mp3`
3. Or rename the `CONFIG.MUSIC_FILE` in `js/script.js` to match your filename

### Find Music
- YouTube Audio Library (free)
- Pixabay Music (free)
- Epidemic Sound (subscription)
- Royalty-free music sites

### Create from Scratch
If you want to create your own intro/background music:
1. Use Audacity (free audio editor)
2. Record or import an existing track
3. Export as MP3

---

## 🔧 Configuration

### Edit Password (Optional)
Open `js/script.js` and find this line (around line 7):
```javascript
PASSWORD: 'iloveyou',
```
Change to your desired password.

### Edit Birthday Date (Optional)
Find this line:
```javascript
BIRTHDAY_DATE: 'July 2, 2026',
```
Change to the actual birthday.

### Edit Music File Name (Optional)
If your music file has a different name:
```javascript
MUSIC_FILE: 'music/your-song-name.mp3',
```

### Adjust Music Volume
```javascript
MUSIC_VOLUME: 0.3,  // Range: 0 (silent) to 1 (max)
```

---

## 🚀 Testing the Website

### Option 1: Simple Testing
1. Double-click `index.html` to open in default browser
2. Open in Chrome/Firefox for best experience

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

### What to Test
1. ✅ Password page (password: "iloveyou")
2. ✅ Countdown timer updates
3. ✅ Music plays with click
4. ✅ "No" button escapes on hover
5. ✅ Gift boxes open/close
6. ✅ Gallery loads images
7. ✅ Fireworks appear on final pages
8. ✅ Confetti triggers when all gifts opened

---

## 📝 Customization Tips

### Change Colors
Edit `css/style.css` around line 1-30 (root variables):
```css
:root {
  --color-primary: #ff6b9d;     /* Main pink */
  --color-gold: #ffd700;         /* Gold accents */
  --color-background: #0a0e27;   /* Dark background */
}
```

### Change Fonts
Currently using: **Great Vibes** (titles) + **Poppins** (body)
To change, edit the `@import` line at top of `css/style.css`

### Add More Pages
1. Add new `<div class="page" id="pageX">` in HTML
2. Add corresponding CSS styling
3. Add navigation logic in `js/script.js`

---

## 🐛 Troubleshooting

### Images Not Showing
- ✅ Check file names match exactly (case-sensitive on some systems)
- ✅ Verify files are in `images/` folder
- ✅ Try using full paths or data URIs

### Music Not Playing
- ✅ Check file is in `music/` folder
- ✅ Verify filename matches `CONFIG.MUSIC_FILE` in script.js
- ✅ MP3 format recommended (WAV also works)
- ✅ Some browsers require user interaction before autoplay

### Password Not Working
- ✅ Default password: `iloveyou` (lowercase)
- ✅ Check `CONFIG.PASSWORD` in `js/script.js`

### Animations Not Showing
- ✅ Open DevTools (F12) and check Console for errors
- ✅ Ensure CSS file loaded (check Network tab)
- ✅ Try a different browser

---

## 📱 Mobile Compatibility
Website is fully responsive:
- Desktop (1920px+)
- Tablet (768px)
- Mobile (480px)

All illustrations, animations, and interactions work on mobile!

---

## 🎉 You're All Set!

Your premium birthday website is ready to amaze them! 
- Customize with real photos and music
- Share the password "iloveyou" with them
- Watch their face light up! 😊

---

## 📞 Need Help?

If you encounter any issues:
1. Check the browser console (F12 → Console)
2. Verify all file paths are correct
3. Ensure images/music files exist in correct folders
4. Try a different browser

Enjoy! 💕
