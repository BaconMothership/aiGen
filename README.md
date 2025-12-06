# Casino Thumbnail Generator

A simple tool that generates standardized 420x420 casino game thumbnails using AI image generation via OpenRouter, with programmatic text overlay capabilities.

## Features

- AI-powered image generation based on original provider thumbnails
- Programmatic text overlay using Anton font (Google Fonts)
- Real-time text editing with live preview
- Customizable text styling (font size, color, position, stroke)
- Download final thumbnails as PNG
- Clean, responsive UI
- Side-by-side comparison of original and generated thumbnails

## Tech Stack

**Backend:**
- Node.js with Express
- Axios for OpenRouter API integration

**Frontend:**
- Vanilla JavaScript (no frameworks)
- HTML5 Canvas for image composition and text overlay
- CSS3 with modern layout techniques

## Project Structure

```
task3/
├── server.js           # Express server with API endpoints
├── games.json          # Game data
├── package.json        # Dependencies
├── public/
│   ├── index.html     # Main UI
│   ├── styles.css     # Styling
│   └── app.js         # Client-side logic
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd task3
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## How to Use

### Generate a Thumbnail

1. Click the "Generate Thumbnail" button on any game card
2. Wait for the AI to generate the image (step 1/2)
3. The system will automatically add text overlay (step 2/2)
4. The generated thumbnail will appear alongside the original

### Edit Text and Styling

1. After generation, click the "Edit Text" button
2. In the modal editor, you can modify:
   - **Text Content:** Change game name or provider name
   - **Game Name Style:** Font size, position, colors, stroke width
   - **Provider Name Style:** Font size, position, colors, stroke width
3. See changes in real-time in the preview canvas
4. Click "Apply Changes" to update the thumbnail
5. Click "Reset to Defaults" to restore default settings

### Download Thumbnail

1. Click the "Download PNG" button
2. The image will be saved as `{game_id}_thumbnail.png`

## Technical Approach

### 1. Image Generation Flow

```
Original Thumbnail → OpenRouter AI → Base Image (420x420) → Text Overlay → Final PNG
```

### 2. AI Prompt Design

The prompt instructs the AI to:
- Create a 420x420 casino-themed image
- Match the visual style of the original
- Use bold colors and high contrast
- Leave space for text (no text in AI image)
- Follow modern casino/slot game aesthetics

### 3. Text Overlay Process

Text is applied programmatically using HTML5 Canvas API:
- Anton font loaded from Google Fonts
- Two text layers: game name (larger) and provider name (smaller)
- Each layer has customizable:
  - Font size
  - Y position (vertical placement)
  - Fill color
  - Stroke color and width
- Text is centered horizontally and converted to uppercase

### 4. API Endpoints

**GET /api/games**
- Returns the list of games from games.json

**GET /api/proxy-image**
- Proxies external CDN images to avoid CORS issues
- Input: `url` query parameter
- Returns: Image with proper CORS headers

**POST /api/generate-image**
- Input: `{ imageUrl, gameName, provider }`
- Uses OpenRouter API with Gemini 2.0 Flash (free model)
- Returns: AI-generated image URL

Text overlay is handled client-side using HTML5 Canvas API in the browser.

### 5. Design Decisions

**Why separate AI generation and text overlay?**
- LLMs are inconsistent with text rendering
- Programmatic text ensures perfect quality and editability
- Allows real-time text customization without regenerating

**Why client-side Canvas API?**
- No complex native dependencies required
- Full control over text styling and positioning
- Real-time preview and editing without server round-trips
- Works on any platform without additional installation

**Why Anton font?**
- Bold, impact-style font perfect for casino aesthetics
- Web-safe via Google Fonts
- High readability at small sizes

**Why Gemini 2.0 Flash?**
- Free tier available via OpenRouter
- Fast generation times
- Good image quality for thumbnails
- Supports vision input (can see original thumbnail)

## Default Text Styling

**Game Name:**
- Font Size: 32px
- Y Position: 360px
- Color: White (#FFFFFF)
- Stroke: Black 3px outline

**Provider Name:**
- Font Size: 20px
- Y Position: 395px
- Color: Gold (#FFD700)
- Stroke: Black 2px outline

## Customization

You can easily modify:
- Text positions and sizes in the editor
- Colors for both text and strokes
- AI model in `server.js` (line 35)
- Default styling in `server.js` (lines 76-88)
- UI theme in `styles.css`

## Error Handling

- Network errors are caught and displayed
- API failures show user-friendly error messages
- Missing images fallback gracefully
- Loading states during generation

## Browser Compatibility

Tested on:
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+

## Future Enhancements

Potential improvements:
- Batch processing multiple games
- Template presets for different game categories
- Image filters/effects
- Export multiple formats (JPG, WebP)
- Database storage for generated images
- User authentication
- Save/load custom text configurations

## License

This is a take-home task project for demonstration purposes.

## API Key Note

The OpenRouter API key is included for evaluation purposes. In production, this should be stored in environment variables.
