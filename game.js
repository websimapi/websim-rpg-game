import { Character } from './character.js';

const textArea = document.getElementById('text-area');
const characterArea = document.getElementById('character-area');
const inventoryArea = document.getElementById('inventory-area');
const gameScreen = document.getElementById('game-screen');


let player;
let currentScene;

const tileSize = 20;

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
    const tileWidth = rect.width / 40;
    const tileHeight = rect.height / 30;
  characterArea.style.left = `${player.x * tileWidth}px`;
  characterArea.style.top = `${player.y * tileHeight}px`;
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
  generateMap();
    setScene({ text: `You are ${player.name}, a brave ${player.characterClass}. Click on the map to explore.` });
}

function handleMapClick(event) {
  const rect = gameScreen.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left) / (rect.width / 40));
  const y = Math.floor((event.clientY - rect.top) / (rect.height / 30));

  const dx = x - player.x;
  const dy = y - player.y;

  if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) {
      if (dx !== 0 || dy !== 0) {
          movePlayer(dx, dy);
      }
      handleTileInteraction(x, y);
    }
    else {
      updateText("That space is too far away")
    }
}

function movePlayer(dx, dy) {
    player.move(dx, dy);
    displayCharacter();
}


function generateMap() {
  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < 40; x++) {
      const tile = document.createElement('div');
      if (y < 3 || y > 27 || x < 3 || x > 37) {
          tile.classList.add('water-tile');
      } else {
         tile.classList.add('grass-tile');
      }
      tile.dataset.x = x;
      tile.dataset.y = y;
       gameScreen.appendChild(tile);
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

gameScreen.addEventListener('click', handleMapClick);
startGame();