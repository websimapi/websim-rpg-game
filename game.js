import { Character } from './character.js';

const textArea = document.getElementById('text-area');
const characterArea = document.getElementById('character-area');
const inventoryArea = document.getElementById('inventory-area');
const gameScreen = document.getElementById('game-screen');

let player;
let currentScene;

const tileSize = 20;
const viewPortWidth = 1200;
const viewPortHeight = 800;
const mapWidth = 40;
const mapHeight = 30;
let worldMap = {};

function createCharacter(name, characterClass) {
  const newCharacter = new Character(name, characterClass);
  return newCharacter;
}

function updateText(text) {
    textArea.setAttribute('aria-live', 'polite');
    textArea.innerHTML = `<p>${text}</p>`;
}

function displayCharacter() {
    characterArea.innerHTML = player.getCharacterSVG();
    const rect = gameScreen.getBoundingClientRect();
    const tileWidth = rect.width / viewPortWidth;
    const tileHeight = rect.height / viewPortHeight;
    characterArea.style.left = `${(player.x * tileWidth)}px`;
    characterArea.style.top = `${(player.y * tileHeight)}px`;
}

function updateInventoryDisplay() {
    inventoryArea.innerHTML = "<h3>Inventory</h3>";
    player.inventory.forEach(item => {
      const itemDiv = document.createElement('div');
        itemDiv.textContent = item;
        itemDiv.setAttribute('aria-label', 'inventory item: ' + item);
        inventoryArea.appendChild(itemDiv);
    });
}

function setScene(scene) {
    currentScene = scene;
    updateText(currentScene.text);
}

function startGame() {
  player = createCharacter("Hero", "Warrior");
  displayCharacter();
  updateInventoryDisplay();
    generateInitialMap();
    setScene({ text: `You are ${player.name}, a brave ${player.characterClass}. Click on the map to explore.` });
    gameLoop();
}

function handleMapClick(event) {
    const rect = gameScreen.getBoundingClientRect();
    const tileWidth = rect.width / viewPortWidth;
    const tileHeight = rect.height / viewPortHeight;

    const x = Math.floor((event.clientX - rect.left + (rect.width/2 - (player.x * tileWidth))) / (tileWidth));
    const y = Math.floor((event.clientY - rect.top + (rect.height/2 - (player.y * tileHeight))) / (tileHeight));
    movePlayer(x,y);
    handleTileInteraction(x, y);
}

function movePlayer(x, y) {
    player.moveTo(x, y);
    generateMapAroundPlayer(x,y);
}

function gameLoop() {
  player.update();
  displayCharacter();
    centerCamera();
  requestAnimationFrame(gameLoop);
}

function generateInitialMap() {
    for (let y = -mapHeight; y < mapHeight; y++) {
      for (let x = -mapWidth; x < mapWidth; x++) {
        generateTile(x, y);
      }
    }
}

function generateTile(x, y) {
    const tileId = `${x},${y}`;
     if (!worldMap[tileId]) {
         const tile = document.createElement('div');
         tile.style.width = `${(gameScreen.getBoundingClientRect().width / viewPortWidth)}px`
         tile.style.height = `${(gameScreen.getBoundingClientRect().height / viewPortHeight)}px`

      if (y < -3 || y > 27 || x < -3 || x > 37) {
          tile.classList.add('water-tile');
      } else {
         tile.classList.add('grass-tile');
      }
        tile.dataset.x = x;
        tile.dataset.y = y;
        tile.style.position = 'absolute';
        tile.style.left = `${(x * (gameScreen.getBoundingClientRect().width / viewPortWidth))}px`;
        tile.style.top = `${(y * (gameScreen.getBoundingClientRect().height / viewPortHeight))}px`;

        gameScreen.appendChild(tile);
        worldMap[tileId] = tile;
    }
}

function generateMapAroundPlayer(playerX, playerY) {
    for (let y = playerY - mapHeight; y <= playerY + mapHeight; y++) {
        for (let x = playerX - mapWidth; x <= playerX + mapWidth; x++) {
            generateTile(x, y);
        }
    }
}

function handleTileInteraction(x, y) {
    let newText = "You explore the area.";
    if(x === 5 && y === 5) {
        if(!player.inventory.includes("Shiny Coin")) {
            newText = "You found a shiny coin!";
            player.addToInventory("Shiny Coin");
            updateInventoryDisplay();
        }
        else {
            newText = "There is nothing here"
        }
    }
     if(x === 10 && y === 10) {
        if(!player.inventory.includes("Beast Hide")) {
            newText = "You see a beast. you defeat it and claim the hide";
            player.addToInventory("Beast Hide");
            updateInventoryDisplay();
        } else {
            newText = "There is nothing here";
        }
    }
    updateText(newText);
}

function centerCamera() {
    const rect = gameScreen.getBoundingClientRect();
    const tileWidth = rect.width / viewPortWidth;
    const tileHeight = rect.height / viewPortHeight;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const characterX = player.x * tileWidth;
    const characterY = player.y * tileHeight;
   gameScreen.style.transform = `translate(${(centerX - characterX)}px, ${(centerY - characterY)}px)`;
   characterArea.style.transform = `translate(${(centerX - characterX)}px, ${(centerY - characterY)}px)`;
}

gameScreen.addEventListener('click', handleMapClick);
startGame();