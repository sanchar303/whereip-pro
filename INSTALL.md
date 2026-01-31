# 🚀 Installation Guide - WhereIP Pro

This guide will walk you through installing WhereIP Pro Chrome Extension.

## 📋 Prerequisites

- Google Chrome (version 88 or higher)
- A favicon.png file (128x128px recommended)

## 🎯 Quick Start (5 minutes)

### Step 1: Prepare Your Files

1. **Download the extension files** to a folder on your computer
2. **Add your favicon.png** to the root folder:
   ```
   whereip-pro/
   ├── manifest.json
   ├── popup.html
   ├── popup.js
   ├── content.js
   ├── background.js
   ├── favicon.png  ← YOUR ICON HERE
   └── README.md
   ```

### Step 2: Create/Obtain favicon.png

You have several options:

#### Option A: Create Your Own Icon
- Use a tool like [Canva](https://canva.com) or Photoshop
- Recommended size: **128x128 pixels**
- Format: **PNG with transparency**
- Simple design works best (globe, location pin, IP address icon)

#### Option B: Use a Free Icon
1. Visit [Flaticon](https://flaticon.com) or [Icons8](https://icons8.com)
2. Search for "location", "IP", or "network" icons
3. Download as PNG (128x128px)
4. Save as `favicon.png`

#### Option C: Generate from Emoji
1. Visit [Emoji to PNG](https://emoji.gg/tools/emoji-to-png)
2. Enter an emoji: 🌍 📍 🌐 or 📡
3. Download at 128x128px
4. Save as `favicon.png`

### Step 3: Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Method 1: Type `chrome://extensions/` in address bar
   - Method 2: Menu → More Tools → Extensions
   - Method 3: Press `Ctrl+Shift+E` (Windows/Linux) or `Cmd+Shift+E` (Mac)

2. **Enable Developer Mode**
   - Look for the toggle in the top-right corner
   - Switch it ON (it should turn blue)

3. **Load the Extension**
   - Click "Load unpacked" button (top-left area)
   - Navigate to your `whereip-pro` folder
   - Select the folder and click "Select Folder"

4. **Verify Installation**
   - Extension should appear in the list
   - Look for "WhereIP Pro" with your icon
   - Check for any error messages (red text)

### Step 4: Pin to Toolbar (Optional but Recommended)

1. Click the **puzzle icon** (🧩) in Chrome toolbar
2. Find "WhereIP Pro" in the list
3. Click the **pin icon** (📌) next to it
4. Extension icon now appears in toolbar for easy access

## ✅ Verify Installation

Test that everything works:

1. **Click the extension icon**
   - Popup should open smoothly
   - No error messages

2. **Check IP Information**
   - Should see "Loading..." briefly
   - IP address should appear within 2-3 seconds
   - Location, ISP, and Country should populate

3. **Test Text Capture**
   - Open any website (e.g., Google.com)
   - Type some text in a text field
   - Open extension popup
   - Check if text appears in stream

## 🔧 Troubleshooting

### Extension Won't Load

**Problem**: Error when loading extension
**Solution**:
- Check all files are present in folder
- Verify `manifest.json` is valid JSON
- Ensure `favicon.png` exists
- Try refreshing the extension

### No Icon Showing

**Problem**: Extension loads but shows default Chrome icon
**Solution**:
- Verify `favicon.png` is in the root folder
- Check file is actually named `favicon.png` (not `favicon.png.png`)
- Click the refresh icon (🔄) on the extension card
- If still not showing, try reloading the extension

### IP Data Not Loading

**Problem**: IP information stays on "Loading..."
**Solution**:
- Check your internet connection
- Open browser console (F12) to see errors
- Try these API URLs directly in browser:
  - https://ipwho.is/
  - https://ipapi.co/json/
- If APIs are blocked, check firewall/VPN settings

### Text Not Capturing

**Problem**: Stream remains empty when typing
**Solution**:
- Refresh the webpage you're typing on
- Check if you're in a password field (excluded for security)
- Open console on webpage (F12) and look for errors
- Verify extension has permission for the website

### "Manifest Version 2 is Deprecated" Warning

**Problem**: Yellow warning about manifest version
**Solution**:
- This is just a warning, extension will work fine
- Manifest V3 is already being used (no action needed)
- Warning may appear if Chrome version is old

### Storage Quota Exceeded

**Problem**: Extension stops capturing text
**Solution**:
- Click extension icon
- Click "🗑️ Clear" button
- Confirm to delete stream
- Consider reducing storage limits in `background.js`

## 🔄 Updating the Extension

When you make changes to the code:

1. Open `chrome://extensions/`
2. Find "WhereIP Pro"
3. Click the **refresh icon** (🔄)
4. Changes should take effect immediately

## 🗑️ Uninstalling

To remove the extension:

1. Open `chrome://extensions/`
2. Find "WhereIP Pro"
3. Click "Remove"
4. Confirm deletion

**Note**: This will delete all stored stream data.

## 📱 Installation on Different Systems

### Windows
- No special requirements
- Works on Windows 10/11

### macOS
- No special requirements
- Works on macOS 10.13+

### Linux
- Works on all major distributions
- Chrome or Chromium required

### ChromeOS
- Full support
- Install same way as desktop Chrome

## 🎓 Next Steps

After installation:

1. **Read the [README.md](README.md)** for full feature documentation
2. **Customize settings** in the code if needed
3. **Report issues** on GitHub if you encounter problems
4. **Star the repository** if you find it useful!

## 💡 Pro Tips

- **Keyboard Shortcut**: Press `Alt+Shift+W` to open extension (custom shortcut)
- **Privacy**: Extension works offline after initial IP fetch
- **Performance**: Clear stream regularly to maintain speed
- **Multiple Devices**: Install on all your Chrome browsers

## 🆘 Still Need Help?

- 📖 Check the [README.md](README.md) for detailed documentation
- 🐛 Report bugs on [GitHub Issues](https://github.com/yourusername/whereip-pro/issues)
- 💬 Ask questions in [Discussions](https://github.com/yourusername/whereip-pro/discussions)
- 📧 Email: support@whereippro.com

---

**Installation time**: ~5 minutes  
**Difficulty**: Easy 🟢  
**Requirements**: Chrome + favicon.png file

Happy tracking! 🌍