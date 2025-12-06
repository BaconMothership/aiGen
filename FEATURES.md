# Feature Overview

## What This Tool Does

The Casino Thumbnail Generator creates standardized 420x420 pixel thumbnails for casino games using AI image generation and programmatic text overlay.

## Core Features

### 1. AI Image Generation
- Sends original provider thumbnail to OpenRouter
- AI creates a new 420x420 casino-themed image
- Maintains visual style while standardizing size
- Takes 10-30 seconds per image

### 2. Programmatic Text Overlay
- Adds game name in large bold text
- Adds provider name in smaller text
- Uses Anton font (Google Fonts)
- Text is perfectly crisp and editable

### 3. Side-by-Side Comparison
- Original provider thumbnail on left
- Generated thumbnail on right
- Easy visual comparison
- All games visible at once

### 4. Download as PNG
- One-click download
- Files named by game ID
- Perfect 420x420 resolution
- Ready for production use

## Advanced Features

### Real-Time Text Editor

#### Text Content
- **Edit game name**: Change the main title
- **Edit provider name**: Change the company name
- **Live preview**: See changes instantly

#### Game Name Styling
- **Font Size**: 10-60 pixels (default: 32)
- **Y Position**: 0-420 pixels (default: 360)
- **Text Color**: Any color via color picker (default: white)
- **Stroke Color**: Outline color (default: black)
- **Stroke Width**: 0-10 pixels (default: 3)

#### Provider Name Styling
- **Font Size**: 10-60 pixels (default: 20)
- **Y Position**: 0-420 pixels (default: 395)
- **Text Color**: Any color via color picker (default: gold)
- **Stroke Color**: Outline color (default: black)
- **Stroke Width**: 0-10 pixels (default: 2)

#### Editor Controls
- **Apply Changes**: Save your edits
- **Reset to Defaults**: Undo all changes
- **Live Preview**: 420x420 canvas shows real-time updates
- **Close**: Cancel and exit editor

### Regeneration
- Don't like the AI output? Click "Regenerate"
- Creates a new variation
- Keeps your text settings
- Unlimited regenerations

## User Interface

### Game Card Layout
Each game displays:
- Game name (large title)
- Provider name (subtitle)
- Category (e.g., "Video Slots")
- RTP percentage
- Original thumbnail
- Generated thumbnail (or "Not generated yet")
- Action buttons

### Action Buttons

**Before Generation:**
- "Generate Thumbnail" - Start the AI process

**After Generation:**
- "Regenerate" - Create a new variation
- "Edit Text" - Open the styling editor
- "Download PNG" - Save to your computer

### Status Messages
- "Step 1/2: Generating AI image..." (in progress)
- "Step 2/2: Adding text overlay..." (almost done)
- "Thumbnail generated successfully!" (complete)
- Error messages if something fails

## Technical Highlights

### No Installation Hassles
- Just `npm install` - no native dependencies
- Works on Windows, Mac, Linux
- No compilers or system libraries needed

### Fast Performance
- Text editing is instant
- Preview updates in real-time
- No server delays for styling changes
- Efficient client-side rendering

### Browser-Based
- All text rendering in the browser
- Uses native HTML5 Canvas API
- No plugins required
- Works in any modern browser

### Secure
- API key stays on server
- No credentials in browser
- Proper CORS configuration
- Input sanitization

## Use Cases

### Standard Workflow
1. Generate thumbnails for new games
2. Review AI output
3. Adjust text if needed
4. Download and upload to website

### Batch Processing
1. Generate all games at once
2. Review all results
3. Edit outliers
4. Download everything

### A/B Testing
1. Generate a thumbnail
2. Edit with different colors/sizes
3. Download both versions
4. Test which performs better

### Brand Consistency
1. Find ideal text style
2. Note the settings
3. Apply same settings to all games
4. Maintain visual consistency

## Customization Examples

### Bold & Bright
- Game: 40px yellow (#FFFF00)
- Provider: 24px white (#FFFFFF)
- Stroke: 5px black on both
- Effect: High contrast, attention-grabbing

### Elegant & Subtle
- Game: 28px white (#FFFFFF)
- Provider: 18px light gray (#CCCCCC)
- Stroke: 2px dark gray on both
- Effect: Refined, professional

### Casino Classic
- Game: 36px gold (#FFD700)
- Provider: 20px white (#FFFFFF)
- Stroke: 3px dark brown (#3E2723)
- Effect: Traditional casino aesthetic

### Neon Night
- Game: 34px cyan (#00FFFF)
- Provider: 22px magenta (#FF00FF)
- Stroke: 4px navy blue (#000033)
- Effect: Modern, vibrant

## Keyboard Shortcuts

- **Tab**: Navigate between form fields
- **Enter**: Apply changes (when in modal)
- **Escape**: Close modal (standard browser behavior)
- **Arrow keys**: Adjust number inputs

## Accessibility

- Semantic HTML structure
- Keyboard navigable
- Color picker for visual customization
- Clear button labels
- Status announcements
- Error messages with context

## Mobile Support

- Responsive grid layout
- Touch-friendly buttons
- Mobile-optimized modals
- Scrollable editor
- Works on tablets and phones

## File Naming

Downloaded files use the format:
```
{game_id}_thumbnail.png
```

Examples:
- `evo_liveblackjacksilver1_thumbnail.png`
- `hsg_wanteddeadorawild92_thumbnail.png`
- `fzi_wildsanta10_thumbnail.png`

## Integration Ready

Generated thumbnails can be used:
- On casino websites
- In game catalogs
- Marketing materials
- Social media posts
- App screenshots
- Promotional banners

All images are:
- 420x420 pixels (square)
- PNG format (transparency support)
- High quality (no compression artifacts)
- Consistent styling (if using same settings)

## Limitations

### Current Version
- One game at a time (manual batch)
- No undo/redo in editor
- No template saving
- No image filters/effects
- Single font (Anton)

### Possible in Future
- Batch generation
- Template system
- More fonts
- Image filters
- Background effects
- Multiple export sizes

## Tips for Best Results

### Text Positioning
- Keep text in bottom third (y > 280)
- Avoid covering main visual elements
- Test different positions per game

### Color Selection
- High contrast = better readability
- White or yellow text works on most backgrounds
- Always use stroke/outline for clarity

### Font Sizing
- Game name should be prominent (30-40px)
- Provider name should be secondary (18-24px)
- Test readability at actual size

### Stroke Width
- 3-4px works for most cases
- Increase for very busy backgrounds
- Decrease for minimalist look

## Getting Help

If something doesn't work:
1. Check browser console (F12)
2. Look at server logs in terminal
3. Read error messages carefully
4. Check QUICKSTART.md for troubleshooting
5. Review APPROACH.md for technical details

## Summary

This tool provides:
- **Easy generation**: Click and wait
- **Full customization**: Edit everything
- **Real-time preview**: See changes instantly
- **Professional output**: Production-ready PNGs
- **Simple workflow**: Generate → Edit → Download

Focus on simplicity while providing powerful editing capabilities.
