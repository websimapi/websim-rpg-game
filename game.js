import { Character } from './character.js';

const textArea = document.getElementById('game-text');
const actionButtons = document.getElementById('action-buttons');
const characterArea = document.getElementById('character-area');
const inventoryArea = document.getElementById('inventory-area');

let player;
let currentScene;

function createCharacter(name, characterClass) {
  const newCharacter = new Character(name, characterClass);
  return newCharacter;
}

function updateText(text) {
    // Use aria-live to announce text changes to screen readers
    textArea.setAttribute('aria-live', 'polite');
    textArea.innerHTML = text;
}

function clearButtons() {
  actionButtons.innerHTML = '';
}

function createButton(text, action) {
  const button = document.createElement('button');
  button.textContent = text;
    // Use aria-label to provide context for screen readers
    button.setAttribute('aria-label', text);
  button.addEventListener('click', () => handleChoice(action)); 
  actionButtons.appendChild(button);
}

function displayCharacter() {
    characterArea.innerHTML = player.getCharacterSVG();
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
    clearButtons();
    currentScene.options.forEach(option => {
        createButton(option.text, option.action);
    });
}

function startGame() {
  player = createCharacter("Hero", "Warrior");
  displayCharacter();
  updateInventoryDisplay();
  const crossroads = {
      text: `You are ${player.name}, a brave ${player.characterClass}. You stand at a crossroads.`,
      options: [
          { text: "Go left", action: "left" },
          { text: "Go right", action: "right" }
      ]
  };
  setScene(crossroads);
}

function handleChoice(choice) {
    let nextScene = null;
    switch(choice){
      case "left":
          nextScene = {
              text: "You venture down a dark path...",
              options: [
                { text: "Go deeper", action: "deeper" },
                { text: "Go back", action: "crossroads" }
              ]
          };
          break;
      case "right":
        player.addToInventory("Shiny Coin");
        updateInventoryDisplay();
        nextScene = {
            text: "You find a hidden treasure!",
              options: [
                 {text: "Continue", action: "crossroads"}
              ]
          };
          break;
       case "deeper":
           nextScene = {
              text: "You encounter a beast!",
              options: [
                 {text: "Fight", action: "fight"},
                 {text: "Run", action: "crossroads"}
              ]
            };
            break;
       case "fight":
            player.addToInventory("Beast Hide");
           updateInventoryDisplay();
            nextScene = {
                text: "You slay the beast! You are victorious!",
                options: [
                    {text: "Continue", action: "crossroads"}
                ]
            };
            break;
        case "crossroads":
            nextScene = {
                text: `You are at the crossroads.`,
                options: [
                    { text: "Go left", action: "left" },
                    { text: "Go right", action: "right" }
                ]
            };
          break;
      default:
        console.error("Unknown choice: ", choice);
        return;
    }
    if (nextScene) {
        setScene(nextScene);
    }
}

startGame();