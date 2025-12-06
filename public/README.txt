================================================================================
              CASINO THUMBNAIL GENERATOR - STANDALONE VERSION
================================================================================

WHAT IS THIS?
-------------
This is a web-based tool that creates standardized casino game thumbnails with
custom text overlays. You can either use the original game images with text or
generate entirely new AI-powered variations.

HOW IT WORKS
------------
The app provides two ways to create thumbnails:

1. USE ORIGINAL + TEXT
   - Takes the original game thumbnail image
   - Adds game name and provider text overlay programmatically
   - Fast and instant results

2. GENERATE WITH AI
   - Sends the original image to OpenRouter AI (Gemini 2.5 Flash)
   - AI analyzes the image and creates a new 420x420 pixel version
   - Maintains the visual theme but creates a fresh design
   - Then adds text overlay on top

FEATURES
--------
- Two generation modes (original + AI-generated)
- Live text editor with real-time preview
- Customizable font sizes, colors, positions, and stroke effects
- Download final images as PNG files
- Side-by-side comparison of original and generated thumbnails
- Responsive design that works on desktop and mobile

TECHNOLOGY USED
---------------
- HTML5: Structure and Canvas API for image manipulation
- CSS3: Modern styling with gradients, flexbox, and grid layouts
- JavaScript (Vanilla): All functionality without frameworks
- OpenRouter API: AI image generation via Gemini 2.5 Flash model
- Anton Font (Google Fonts): Bold, impact-style typography

HOW TO USE
----------
1. HOSTING ON YOUR WEBSITE:
   - Upload ALL files to your web server:
     * index.html
     * app.js
     * styles.css
     * games.json
   - Make sure all files are in the SAME FOLDER
   - Access via your domain (e.g., https://yoursite.com/index.html)

2. RUNNING LOCALLY:
   - You MUST use a local web server (not just opening index.html)
   - Option A: Python server
     python -m http.server 8000
     Then visit: http://localhost:8000

   - Option B: Node.js server
     npx http-server -p 8000
     Then visit: http://localhost:8000

   - Option C: VS Code Live Server extension
     Right-click index.html > "Open with Live Server"

   Note: Opening index.html directly (file://) won't work due to CORS
   restrictions when loading games.json and external images.

FILE STRUCTURE
--------------
index.html   - Main page with UI and layout
app.js       - All JavaScript logic and API calls
styles.css   - Visual styling and responsive design
games.json   - Game data (names, providers, image URLs)
README.txt   - This file

HOW THE CODE WORKS
------------------
1. LOADING GAMES
   - Fetches games.json on page load
   - Displays game cards with original thumbnails

2. ORIGINAL + TEXT MODE
   - Fetches original image from URL
   - Uses HTML5 Canvas API to draw text overlay
   - Text includes game name (white) and provider (gold)
   - Converts canvas to PNG for download

3. AI GENERATION MODE
   - Fetches original image and converts to base64
   - Sends to OpenRouter API with text prompt
   - AI generates new 420x420 image based on original
   - Adds text overlay using Canvas API
   - Returns final PNG

4. TEXT EDITOR
   - Opens modal with live preview canvas
   - Listens to input changes and redraws canvas
   - Customizable: font size, position, colors, stroke
   - Applies changes to main view

5. DOWNLOAD
   - Converts canvas to data URL (base64 PNG)
   - Creates temporary link element
   - Triggers download with game ID as filename

API KEY SECURITY
----------------
IMPORTANT: The OpenRouter API key is embedded in app.js for demonstration.
For production use:
- Move the key to environment variables
- Use a backend server to proxy API calls
- Never commit API keys to public repositories

The current setup is for educational and personal use only.

CUSTOMIZATION
-------------
You can easily modify:
- Games data in games.json
- Default text colors/sizes in app.js (lines 66-80)
- Visual theme in styles.css
- AI model in app.js (line 216)
- Text font in index.html (Google Fonts link)

BROWSER COMPATIBILITY
---------------------
Works in all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires:
- JavaScript enabled
- Canvas API support
- Fetch API support
- ES6+ features (async/await, arrow functions)

TROUBLESHOOTING
---------------
Problem: "Failed to load games. Make sure games.json is in the same folder."
Solution: You MUST use a web server. Opening index.html directly (file://)
         won't work due to browser security restrictions. Use one of these:
         - python -m http.server 8000
         - npx http-server -p 8000
         - VS Code Live Server extension

Problem: "Tainted canvases may not be exported" error
Solution: This is fixed automatically using the CORS proxy (corsproxy.io).
         The app now routes all external images through this proxy to avoid
         cross-origin security issues.

Problem: Images don't load or show CORS errors
Solution: The app uses corsproxy.io to load external images. If this service
         is down, you may need to use an alternative CORS proxy or host the
         images yourself.

Problem: AI generation fails
Solution: Check OpenRouter API key is valid and has credits. Also check the
         browser console for detailed error messages.

Problem: Text doesn't appear
Solution: Make sure Anton font loaded (check browser console). It loads from
         Google Fonts automatically when you open the page.

CREDITS
-------
Created with:
- OpenRouter API for AI image generation
- Google Fonts for Anton typeface
- HTML5 Canvas for image manipulation

LICENSE
-------
This is a demonstration project. Feel free to modify and use for personal or
commercial purposes. No warranty provided.

SUPPORT
-------
For issues or questions, check the browser console (F12) for error messages.

================================================================================
                            Enjoy creating thumbnails!
================================================================================
