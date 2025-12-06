# Quick Start Guide

## Installation (5 minutes)

### Step 1: Install Dependencies
```bash
cd task3
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You should see:
```
Server running on http://localhost:3000
Open your browser and navigate to http://localhost:3000
```

### Step 3: Open in Browser
Navigate to: http://localhost:3000

## Using the Tool

### Generate a Thumbnail

1. You'll see 5 game cards with original thumbnails
2. Click **"Generate Thumbnail"** on any game
3. Wait for the process (10-30 seconds):
   - Step 1/2: AI generates the base image
   - Step 2/2: Text overlay is added
4. The generated thumbnail appears next to the original

### Edit Text and Styling

1. Click **"Edit Text"** on a generated thumbnail
2. A modal opens with editing options:
   - **Text Content**: Change game/provider names
   - **Game Name Style**: Size, position, colors, stroke
   - **Provider Name Style**: Size, position, colors, stroke
3. See changes **instantly** in the preview
4. Click **"Apply Changes"** when satisfied
5. Or click **"Reset to Defaults"** to start over

### Download the Thumbnail

1. Click **"Download PNG"**
2. File saves as `{game_id}_thumbnail.png`
3. Image is 420x420 pixels, ready to use

## Example Workflow

```
1. Click "Generate Thumbnail" on "Wanted Dead or a Wild"
   → Wait 15 seconds
   → Thumbnail appears

2. Click "Edit Text"
   → Change game name to "WANTED!"
   → Adjust font size to 40
   → Change color to red (#FF0000)
   → See preview update in real-time

3. Click "Apply Changes"
   → Updated thumbnail shows in gallery

4. Click "Download PNG"
   → File downloads to your computer
   → Ready to upload to website
```

## Editing Tips

### Text Positioning
- **Y Position** controls vertical placement
- Smaller Y = higher on image (0 = top)
- Larger Y = lower on image (420 = bottom)
- Default positions work for most images

### Color Selection
- **Text Color**: Main fill color
- **Stroke Color**: Outline color
- Black stroke on white text = maximum readability
- Gold (#FFD700) = premium/VIP feel
- Red (#FF0000) = attention-grabbing

### Font Sizing
- **Game name**: 28-40px (default: 32)
- **Provider name**: 16-24px (default: 20)
- Too large = text gets cut off
- Too small = hard to read

### Stroke Width
- **0**: No outline (not recommended)
- **1-2**: Subtle outline
- **3-5**: Bold outline (recommended)
- **6+**: Very thick (use sparingly)

## Troubleshooting

### "Failed to generate image"
- Check your internet connection
- OpenRouter API might be rate-limited
- Wait 30 seconds and try again

### "Failed to load image" (CORS error)
- This is a browser security feature
- The server sets proper CORS headers
- Try clearing browser cache
- Use Chrome/Firefox for best compatibility

### Text is cut off
- Reduce font size
- Adjust Y position
- Game name too long → abbreviate

### Preview not updating
- Make sure to type/change a value
- Try clicking in another field
- Refresh the page and try again

## Advanced Usage

### Custom Color Schemes

**Casino Classic:**
- Game: Gold (#FFD700) with black stroke
- Provider: White (#FFFFFF) with black stroke

**Neon Style:**
- Game: Cyan (#00FFFF) with dark blue stroke
- Provider: Magenta (#FF00FF) with dark blue stroke

**Luxury:**
- Game: Gold (#FFD700) with dark brown stroke (#3E2723)
- Provider: Cream (#FFF8DC) with dark brown stroke

### Batch Workflow

1. Generate all 5 thumbnails (click each Generate button)
2. Wait for all to complete
3. Review all generated images
4. Edit any that need adjustments
5. Download all at once

### Regeneration

If you don't like the AI-generated image:
1. Click **"Regenerate"**
2. AI will create a new variation
3. Text settings are preserved
4. Keep regenerating until satisfied

## System Requirements

- **Node.js**: 16.0.0 or higher
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Internet**: Required for AI generation
- **Disk Space**: ~50MB for dependencies

## Port Already in Use?

If port 3000 is taken, edit `server.js`:

```javascript
const PORT = 3001; // Change to any available port
```

Then restart the server.

## Next Steps

- Read `README.md` for full documentation
- Read `APPROACH.md` for technical details
- Customize default styling in `public/app.js`
- Add more games to `games.json`

## Support

For issues or questions:
- Check the browser console for errors (F12)
- Review `APPROACH.md` for architecture details
- Examine server logs in the terminal

Enjoy generating thumbnails!
