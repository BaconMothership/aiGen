const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

const OPENROUTER_API_KEY = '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';

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

const games = require('./games.json');

app.get('/api/games', (req, res) => {
  res.json(games);
});

app.get('/api/proxy-image', async (req, res) => {
  try {
    const imageUrl = req.query.url;
    if (!imageUrl) {
      return res.status(400).send('Missing url parameter');
    }

    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer'
    });

    const contentType = response.headers['content-type'];
    res.set('Content-Type', contentType);
    res.set('Access-Control-Allow-Origin', '*');
    res.send(response.data);
  } catch (error) {
    console.error('Error proxying image:', error.message);
    res.status(500).send('Failed to fetch image');
  }
});

app.post('/api/generate-image', async (req, res) => {
  try {
    const { imageUrl, gameName, provider } = req.body;

    console.log(`Generating image for: ${gameName}`);

    // Fetch the original image and convert to base64
    const imageResponse = await axios.get(imageUrl, {
      responseType: 'arraybuffer'
    });
    const base64Image = Buffer.from(imageResponse.data, 'binary').toString('base64');
    const mimeType = imageResponse.headers['content-type'] || 'image/jpeg';
    const imageDataUrl = `data:${mimeType};base64,${base64Image}`;

    const prompt = `Based on this casino game thumbnail image, create a new standardized 420x420 pixel version.
Maintain the visual theme and style of the original, but create a fresh, vibrant, eye-catching casino game thumbnail.
Game: ${gameName} by ${provider}.
Style: Modern casino/slot game aesthetic with bold colors, high contrast, engaging visual elements, and dramatic lighting.
The image should be colorful, exciting, and suitable for a casino game thumbnail.
Do not include any text in the image - it will be added separately.
Output size: 420x420 pixels, square format.`;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.5-flash-image-preview',
        modalities: ['text', 'image'],
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: imageDataUrl
                }
              },
              {
                type: 'text',
                text: prompt
              }
            ]
          }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Thumbnail Generator'
        }
      }
    );

    let generatedImageUrl = null;

    if (response.data.choices && response.data.choices[0] && response.data.choices[0].message) {
      const message = response.data.choices[0].message;
      if (message.images && message.images[0]) {
        const imageData = message.images[0];
        generatedImageUrl = imageData.image_url?.url || imageData;
      }
    }

    if (!generatedImageUrl) {
      throw new Error('No image URL found in response');
    }

    console.log('Generated image URL:', generatedImageUrl);

    res.json({
      success: true,
      imageUrl: generatedImageUrl
    });

  } catch (error) {
    console.error('Error generating image:', error.response?.data || error.message);
    res.status(500).json({
      success: false,
      error: error.response?.data?.error?.message || error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Open your browser and navigate to http://localhost:3000');
});
