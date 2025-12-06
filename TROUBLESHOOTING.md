# Troubleshooting Guide

## Common Issues and Solutions

### CORS Errors with Original Thumbnails

**Problem**: Original thumbnails don't load, console shows CORS errors like:
```
Access to image at 'https://cdn.hub88.io/...' has been blocked by CORS policy
```

**Root Cause**: External CDN (cdn.hub88.io) doesn't allow cross-origin requests from localhost.

**Solution**: The application includes an image proxy endpoint that fetches external images server-side and serves them with proper CORS headers.

**How it works**:
- Frontend requests: `http://localhost:3000/api/proxy-image?url=https://cdn.hub88.io/...`
- Backend fetches the image with axios
- Backend serves it with `Access-Control-Allow-Origin: *`
- Browser's Canvas can now use the image

**Code location**:
- Backend: `server.js` line 21-40 (proxy-image endpoint)
- Frontend: `app.js` line 18-20 (getProxyUrl function)

### AI Generation Fails

**Problem**: "Failed to generate image" error

**Possible causes**:

1. **OpenRouter API is down or rate-limited**
   - Wait 30 seconds and try again
   - Check OpenRouter status page

2. **Network connection issues**
   - Check your internet connection
   - Try opening https://openrouter.ai in browser

3. **Invalid API response**
   - Check server logs in terminal
   - Look for error details

**Solution**: The error message will show in the UI. Check browser console (F12) for detailed errors.

### Text Not Appearing on Thumbnails

**Problem**: Generated image shows but no text overlay

**Possible causes**:

1. **Anton font not loaded**
   - Check browser console for font loading errors
   - Make sure you have internet connection (font from Google Fonts)

2. **Canvas rendering error**
   - Check browser console for JavaScript errors
   - Try refreshing the page

**Solution**:
- Wait a few seconds for font to load
- Refresh the page
- Try a different browser

### Download Button Not Working

**Problem**: Clicking download doesn't save file

**Possible causes**:

1. **Browser blocked the download**
   - Check browser's download bar/settings
   - Allow downloads from localhost

2. **No image generated yet**
   - Make sure you clicked "Generate" first
   - Wait for generation to complete

**Solution**:
- Right-click the generated image → "Save image as..."
- Check browser's download permissions

### Port 3000 Already in Use

**Problem**: Server fails to start with "EADDRINUSE" error

**Solution on Windows**:
```bash
# Find the process
netstat -ano | findstr :3000

# Kill it (replace PID with actual process ID)
taskkill //F //PID <PID>

# Restart server
npm start
```

**Solution on Mac/Linux**:
```bash
# Find the process
lsof -i :3000

# Kill it (replace PID with actual process ID)
kill -9 <PID>

# Restart server
npm start
```

**Alternative**: Change the port in `server.js`:
```javascript
const PORT = 3001; // Change to any available port
```

### Images Not Loading (404 Errors)

**Problem**: Original thumbnails show broken image icons

**Possible causes**:

1. **Server not running**
   - Make sure `npm start` is running
   - Check terminal for errors

2. **Invalid game URLs**
   - Check `games.json` for correct URLs
   - Verify URLs work in browser

**Solution**:
- Restart the server
- Check that server is running on port 3000
- Verify game URLs are accessible

### Editor Modal Not Opening

**Problem**: Clicking "Edit Text" does nothing

**Possible causes**:

1. **No image generated**
   - Must generate thumbnail before editing
   - Alert should say "Please generate the thumbnail first"

2. **JavaScript error**
   - Check browser console
   - Refresh the page

**Solution**:
- Generate thumbnail first
- Check console for errors
- Try refreshing the page

### Preview Not Updating in Editor

**Problem**: Changes to text/colors don't show in preview

**Possible causes**:

1. **Font not loaded yet**
   - Wait a few seconds
   - Refresh and try again

2. **JavaScript error**
   - Check browser console
   - Event listeners not attached

**Solution**:
- Make sure to type or change a value
- Click in another field to trigger update
- Close modal and reopen
- Refresh page

### Text Cut Off or Overlapping

**Problem**: Text doesn't fit properly on thumbnail

**Solutions**:

1. **Reduce font size**
   - Game name: try 24-32px
   - Provider: try 16-20px

2. **Adjust Y position**
   - Move text lower (higher Y value)
   - Keep in bottom third (y > 280)

3. **Shorten text**
   - Edit game name to be shorter
   - Use abbreviations

4. **Increase stroke width**
   - Makes text more readable on busy backgrounds
   - Try 4-5px stroke

### OpenRouter Returns Error

**Problem**: Server logs show OpenRouter API errors

**Common errors**:

1. **"Invalid API key"**
   - API key in server.js might be expired
   - Get new key from OpenRouter dashboard

2. **"Rate limit exceeded"**
   - Free tier has limits
   - Wait and try again
   - Consider upgrading OpenRouter account

3. **"Model not available"**
   - Change model in server.js line 37
   - Try: `google/gemini-flash-1.5`

**Solution**: Check error message in terminal and respond accordingly.

### Browser Compatibility Issues

**Problem**: Application doesn't work in older browsers

**Requirements**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Features needed**:
- Fetch API
- Canvas API
- ES6+ (async/await, arrow functions)
- CSS Grid

**Solution**: Update browser to latest version

### Slow Performance

**Problem**: Application is slow or laggy

**Possible causes**:

1. **AI generation is slow**
   - Normal: 10-30 seconds per image
   - Depends on OpenRouter server load
   - Nothing you can do

2. **Preview updates are slow**
   - Should be instant (< 100ms)
   - Check browser console for errors
   - Try closing other tabs

3. **Many games loading**
   - 5 games should be fine
   - 100+ games might be slow
   - Consider pagination

**Solution**: AI generation time is expected. Everything else should be instant.

### Installation Errors

**Problem**: `npm install` fails

**Common causes**:

1. **Old Node.js version**
   - Requires Node.js 16+
   - Update Node.js

2. **Network issues**
   - Check internet connection
   - Try again

3. **Permission errors**
   - Run as administrator (Windows)
   - Use sudo (Mac/Linux)

**Solution**: Make sure Node.js 16+ is installed, then try again.

## Getting More Help

### Check Browser Console
1. Press F12
2. Go to Console tab
3. Look for red error messages
4. Copy error text

### Check Server Logs
1. Look at terminal where server is running
2. Check for error messages
3. Note any stack traces

### Common Debug Steps
1. Refresh the page (Ctrl+F5 / Cmd+Shift+R)
2. Clear browser cache
3. Restart the server (Ctrl+C, then npm start)
4. Check that server shows "Server running on http://localhost:3000"
5. Verify URL is exactly http://localhost:3000

### Still Not Working?

If you've tried everything:

1. **Start fresh**:
   ```bash
   # Kill server (Ctrl+C)
   # Remove node_modules
   rm -rf node_modules package-lock.json
   # Reinstall
   npm install
   # Restart
   npm start
   ```

2. **Check files are correct**:
   - Make sure all files from the project exist
   - Verify no typos in code
   - Compare with original files

3. **Try different browser**:
   - Chrome usually works best
   - Try incognito/private mode

4. **Check system requirements**:
   - Node.js 16+
   - Modern browser
   - Internet connection
   - Available port 3000

## Known Limitations

### Current Version Limitations

1. **One-by-one generation**: Can't batch generate all games at once (but can click each Generate button)

2. **No undo/redo**: Changes in editor are immediate

3. **No template saving**: Can't save text configurations for reuse

4. **Single font**: Only Anton font available

5. **No image filters**: Can't adjust brightness, contrast, etc.

6. **AI generation time**: 10-30 seconds is normal, can't be faster

7. **External dependencies**:
   - Requires internet for OpenRouter
   - Requires internet for Google Fonts
   - Requires external CDN images to be available

### These Are Expected

- AI generation taking 15-20 seconds
- Needing to generate before editing
- Original images loading through proxy
- One download per thumbnail

## Performance Tips

### For Best Results

1. **Text styling**:
   - Use 3-4px stroke width
   - Keep text in bottom third
   - High contrast colors

2. **Generation**:
   - Click all Generate buttons to batch
   - Let them run in parallel
   - Don't refresh page during generation

3. **Editing**:
   - Make all changes before applying
   - Use preview to verify
   - Reset if you make a mistake

4. **Downloads**:
   - Download as you go
   - Name files descriptively
   - Organize by game category

## Error Messages Explained

### "Failed to generate image"
- AI generation failed
- Check network connection
- Try again in 30 seconds

### "Failed to load image"
- Image proxy failed
- Check server is running
- Verify URL is correct

### "Please generate the thumbnail first"
- Trying to edit/download before generation
- Click Generate first

### "Missing url parameter"
- Internal error with proxy
- Refresh page and try again

### "Invalid API key"
- OpenRouter API key issue
- Contact support for new key

## Contact & Support

For this take-home task:
- Review the code in the repository
- Check APPROACH.md for technical details
- See QUICKSTART.md for usage guide
- Read README.md for full documentation

This troubleshooting guide covers common issues and their solutions.
