// OpenRouter API Configuration
const OPENROUTER_API_KEY = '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';

let games = [];
let currentEditingGame = null;
let currentGeneratedImage = null;

async function loadGames() {
  try {
    const response = await fetch('games.json');
    games = await response.json();
    renderGames();
  } catch (error) {
    console.error('Error loading games:', error);
    document.getElementById('games-container').innerHTML = '<div class="error">Failed to load games. Make sure games.json is in the same folder.</div>';
  }
}

function getProxyUrl(originalUrl) {
  // Use CORS proxy to avoid cross-origin issues
  return `https://corsproxy.io/?${encodeURIComponent(originalUrl)}`;
}

function renderGames() {
  const container = document.getElementById('games-container');
  container.innerHTML = games.map((game, index) => `
    <div class="game-card" data-index="${index}">
      <div class="game-header">
        <h2>${game.label}</h2>
        <div class="provider">${game.provider}</div>
      </div>

      <div class="game-meta">
        <span>Category: ${game.category}</span>
        <span>RTP: ${game.rtp}%</span>
      </div>

      <div class="thumbnails">
        <div class="thumbnail-section">
          <h3>Original</h3>
          <div class="thumbnail-wrapper">
            <img src="${getProxyUrl(game.url_thumb)}" alt="${game.label}">
          </div>
        </div>

        <div class="thumbnail-section">
          <h3>Generated</h3>
          <div class="thumbnail-wrapper" id="generated-${index}">
            <div class="loading">Not generated yet</div>
          </div>
        </div>
      </div>

      <div class="actions">
        <button class="btn btn-secondary" onclick="useOriginalImage(${index})">
          Use Original + Text
        </button>
        <button class="btn btn-primary" onclick="generateThumbnail(${index})">
          Generate with AI
        </button>
      </div>

      <div id="status-${index}"></div>
    </div>
  `).join('');
}

async function addTextToImage(imageUrl, gameName, provider, textConfig = null) {
  return new Promise((resolve, reject) => {
    const config = textConfig || {
      gameName: {
        fontSize: 32,
        y: 360,
        color: '#FFFFFF',
        strokeColor: '#000000',
        strokeWidth: 3
      },
      provider: {
        fontSize: 20,
        y: 395,
        color: '#FFD700',
        strokeColor: '#000000',
        strokeWidth: 2
      }
    };

    const canvas = document.createElement('canvas');
    canvas.width = 420;
    canvas.height = 420;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    // Enable CORS for cross-origin images
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      ctx.drawImage(img, 0, 0, 420, 420);

      ctx.font = `bold ${config.gameName.fontSize}px Anton, Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.strokeStyle = config.gameName.strokeColor;
      ctx.lineWidth = config.gameName.strokeWidth;
      ctx.strokeText(gameName.toUpperCase(), 210, config.gameName.y);

      ctx.fillStyle = config.gameName.color;
      ctx.fillText(gameName.toUpperCase(), 210, config.gameName.y);

      ctx.font = `bold ${config.provider.fontSize}px Anton, Impact, sans-serif`;
      ctx.strokeStyle = config.provider.strokeColor;
      ctx.lineWidth = config.provider.strokeWidth;
      ctx.strokeText(provider.toUpperCase(), 210, config.provider.y);

      ctx.fillStyle = config.provider.color;
      ctx.fillText(provider.toUpperCase(), 210, config.provider.y);

      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = (error) => {
      reject(new Error('Failed to load image'));
    };

    img.src = imageUrl;
  });
}

async function useOriginalImage(index) {
  const game = games[index];
  const statusEl = document.getElementById(`status-${index}`);
  const generatedEl = document.getElementById(`generated-${index}`);
  const card = document.querySelector(`[data-index="${index}"]`);
  const buttons = card.querySelectorAll('.actions button');

  try {
    buttons.forEach(btn => btn.disabled = true);
    statusEl.innerHTML = '<div class="status">Adding text to original image...</div>';
    generatedEl.innerHTML = '<div class="loading">Processing...</div>';

    const originalImageUrl = getProxyUrl(game.url_thumb);

    const finalImage = await addTextToImage(
      originalImageUrl,
      game.label,
      game.provider
    );

    game.generatedImage = finalImage;
    game.aiGeneratedImage = originalImageUrl;

    generatedEl.innerHTML = `<img src="${finalImage}" alt="${game.label} Generated">`;

    const actionsEl = card.querySelector('.actions');
    actionsEl.innerHTML = `
      <button class="btn btn-secondary" onclick="useOriginalImage(${index})">
        Use Original + Text
      </button>
      <button class="btn btn-primary" onclick="generateThumbnail(${index})">
        Generate with AI
      </button>
      <button class="btn btn-edit" onclick="openEditor(${index})">
        Edit Text
      </button>
      <button class="btn btn-success" onclick="downloadThumbnail(${index})">
        Download PNG
      </button>
    `;

    statusEl.innerHTML = '<div class="status" style="background: #e8f5e9; border-color: #4caf50;">Text overlay applied successfully!</div>';

  } catch (error) {
    console.error('Error:', error);
    statusEl.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    generatedEl.innerHTML = '<div class="loading">Failed to process</div>';
  } finally {
    buttons.forEach(btn => btn.disabled = false);
  }
}

async function generateThumbnail(index) {
  const game = games[index];
  const statusEl = document.getElementById(`status-${index}`);
  const generatedEl = document.getElementById(`generated-${index}`);
  const card = document.querySelector(`[data-index="${index}"]`);
  const buttons = card.querySelectorAll('.actions button');

  try {
    buttons.forEach(btn => btn.disabled = true);
    statusEl.innerHTML = '<div class="status">Step 1/3: Fetching original image...</div>';
    generatedEl.innerHTML = '<div class="loading">Generating with AI...</div>';

    // Fetch and convert original image to base64 using CORS proxy
    const proxiedUrl = `https://corsproxy.io/?${encodeURIComponent(game.url_thumb)}`;
    const imageResponse = await fetch(proxiedUrl);
    const imageBlob = await imageResponse.blob();
    const base64Image = await blobToBase64(imageBlob);

    statusEl.innerHTML = '<div class="status">Step 2/3: Generating AI image...</div>';

    const prompt = `Based on this casino game thumbnail image, create a new standardized 420x420 pixel version.
Maintain the visual theme and style of the original, but create a fresh, vibrant, eye-catching casino game thumbnail.
Game: ${game.label} by ${game.provider}.
Style: Modern casino/slot game aesthetic with bold colors, high contrast, engaging visual elements, and dramatic lighting.
The image should be colorful, exciting, and suitable for a casino game thumbnail.
Do not include any text in the image - it will be added separately.
Output size: 420x420 pixels, square format.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Casino Thumbnail Generator'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image-preview',
        modalities: ['text', 'image'],
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: base64Image
                }
              },
              {
                type: 'text',
                text: prompt
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to generate image');
    }

    const data = await response.json();

    let generatedImageUrl = null;
    if (data.choices && data.choices[0] && data.choices[0].message) {
      const message = data.choices[0].message;
      if (message.images && message.images[0]) {
        const imageData = message.images[0];
        generatedImageUrl = imageData.image_url?.url || imageData;
      }
    }

    if (!generatedImageUrl) {
      throw new Error('No image URL found in response');
    }

    statusEl.innerHTML = '<div class="status">Step 3/3: Adding text overlay...</div>';

    const finalImage = await addTextToImage(
      generatedImageUrl,
      game.label,
      game.provider
    );

    game.generatedImage = finalImage;
    game.aiGeneratedImage = generatedImageUrl;

    generatedEl.innerHTML = `<img src="${finalImage}" alt="${game.label} Generated">`;

    const actionsEl = card.querySelector('.actions');
    actionsEl.innerHTML = `
      <button class="btn btn-secondary" onclick="useOriginalImage(${index})">
        Use Original + Text
      </button>
      <button class="btn btn-primary" onclick="generateThumbnail(${index})">
        Regenerate AI
      </button>
      <button class="btn btn-edit" onclick="openEditor(${index})">
        Edit Text
      </button>
      <button class="btn btn-success" onclick="downloadThumbnail(${index})">
        Download PNG
      </button>
    `;

    statusEl.innerHTML = '<div class="status" style="background: #e8f5e9; border-color: #4caf50;">AI thumbnail generated successfully!</div>';

  } catch (error) {
    console.error('Error:', error);
    statusEl.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    generatedEl.innerHTML = '<div class="loading">Generation failed</div>';
  } finally {
    buttons.forEach(btn => btn.disabled = false);
  }
}

// Helper function to convert blob to base64
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function downloadThumbnail(index) {
  const game = games[index];
  if (!game.generatedImage) {
    alert('Please generate the thumbnail first');
    return;
  }

  const link = document.createElement('a');
  link.download = `${game.game_id}_thumbnail.png`;
  link.href = game.generatedImage;
  link.click();
}

function openEditor(index) {
  currentEditingGame = index;
  const game = games[index];

  if (!game.aiGeneratedImage) {
    alert('Please generate the thumbnail first');
    return;
  }

  currentGeneratedImage = game.aiGeneratedImage;

  document.getElementById('edit-game-name').value = game.label;
  document.getElementById('edit-provider').value = game.provider;

  resetToDefaults();

  const modal = document.getElementById('editor-modal');
  modal.style.display = 'block';

  updatePreview();
}

function resetToDefaults() {
  document.getElementById('game-font-size').value = 32;
  document.getElementById('game-y-pos').value = 360;
  document.getElementById('game-color').value = '#FFFFFF';
  document.getElementById('game-stroke-color').value = '#000000';
  document.getElementById('game-stroke-width').value = 3;

  document.getElementById('provider-font-size').value = 20;
  document.getElementById('provider-y-pos').value = 395;
  document.getElementById('provider-color').value = '#FFD700';
  document.getElementById('provider-stroke-color').value = '#000000';
  document.getElementById('provider-stroke-width').value = 2;

  updatePreview();
}

async function updatePreview() {
  if (!currentGeneratedImage) return;

  const canvas = document.getElementById('preview-canvas');
  const ctx = canvas.getContext('2d');

  const gameName = document.getElementById('edit-game-name').value;
  const provider = document.getElementById('edit-provider').value;

  const img = new Image();
  // Enable CORS for cross-origin images
  img.crossOrigin = 'anonymous';

  img.onload = () => {
    ctx.drawImage(img, 0, 0, 420, 420);

    const gameConfig = {
      fontSize: parseInt(document.getElementById('game-font-size').value),
      y: parseInt(document.getElementById('game-y-pos').value),
      color: document.getElementById('game-color').value,
      strokeColor: document.getElementById('game-stroke-color').value,
      strokeWidth: parseInt(document.getElementById('game-stroke-width').value)
    };

    const providerConfig = {
      fontSize: parseInt(document.getElementById('provider-font-size').value),
      y: parseInt(document.getElementById('provider-y-pos').value),
      color: document.getElementById('provider-color').value,
      strokeColor: document.getElementById('provider-stroke-color').value,
      strokeWidth: parseInt(document.getElementById('provider-stroke-width').value)
    };

    ctx.font = `bold ${gameConfig.fontSize}px Anton, Impact, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.strokeStyle = gameConfig.strokeColor;
    ctx.lineWidth = gameConfig.strokeWidth;
    ctx.strokeText(gameName.toUpperCase(), 210, gameConfig.y);

    ctx.fillStyle = gameConfig.color;
    ctx.fillText(gameName.toUpperCase(), 210, gameConfig.y);

    ctx.font = `bold ${providerConfig.fontSize}px Anton, Impact, sans-serif`;
    ctx.strokeStyle = providerConfig.strokeColor;
    ctx.lineWidth = providerConfig.strokeWidth;
    ctx.strokeText(provider.toUpperCase(), 210, providerConfig.y);

    ctx.fillStyle = providerConfig.color;
    ctx.fillText(provider.toUpperCase(), 210, providerConfig.y);
  };

  img.src = currentGeneratedImage;
}

async function applyChanges() {
  if (currentEditingGame === null) return;

  const gameName = document.getElementById('edit-game-name').value;
  const provider = document.getElementById('edit-provider').value;

  const textConfig = {
    gameName: {
      fontSize: parseInt(document.getElementById('game-font-size').value),
      y: parseInt(document.getElementById('game-y-pos').value),
      color: document.getElementById('game-color').value,
      strokeColor: document.getElementById('game-stroke-color').value,
      strokeWidth: parseInt(document.getElementById('game-stroke-width').value)
    },
    provider: {
      fontSize: parseInt(document.getElementById('provider-font-size').value),
      y: parseInt(document.getElementById('provider-y-pos').value),
      color: document.getElementById('provider-color').value,
      strokeColor: document.getElementById('provider-stroke-color').value,
      strokeWidth: parseInt(document.getElementById('provider-stroke-width').value)
    }
  };

  try {
    const finalImage = await addTextToImage(
      currentGeneratedImage,
      gameName,
      provider,
      textConfig
    );

    games[currentEditingGame].generatedImage = finalImage;
    games[currentEditingGame].label = gameName;
    games[currentEditingGame].provider = provider;

    const generatedEl = document.getElementById(`generated-${currentEditingGame}`);
    generatedEl.innerHTML = `<img src="${finalImage}" alt="${gameName} Generated">`;

    const card = document.querySelector(`[data-index="${currentEditingGame}"]`);
    card.querySelector('h2').textContent = gameName;
    card.querySelector('.provider').textContent = provider;

    document.getElementById('editor-modal').style.display = 'none';

    const statusEl = document.getElementById(`status-${currentEditingGame}`);
    statusEl.innerHTML = '<div class="status" style="background: #e8f5e9; border-color: #4caf50;">Changes applied successfully!</div>';

  } catch (error) {
    console.error('Error applying changes:', error);
    alert('Failed to apply changes: ' + error.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadGames();

  const modal = document.getElementById('editor-modal');
  const closeBtn = document.querySelector('.close');

  closeBtn.onclick = () => {
    modal.style.display = 'none';
  };

  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };

  document.getElementById('apply-changes').onclick = applyChanges;
  document.getElementById('reset-defaults').onclick = resetToDefaults;

  const inputs = [
    'edit-game-name', 'edit-provider',
    'game-font-size', 'game-y-pos', 'game-color', 'game-stroke-color', 'game-stroke-width',
    'provider-font-size', 'provider-y-pos', 'provider-color', 'provider-stroke-color', 'provider-stroke-width'
  ];

  inputs.forEach(id => {
    const element = document.getElementById(id);
    element.addEventListener('input', updatePreview);
  });
});
