import { Character } from './character.js';

const textArea = document.getElementById('game-text');
const actionButtons = document.getElementById('action-buttons');
const characterArea = document.getElementById('character-area');

let player;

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
  button.addEventListener('click', action);
  actionButtons.appendChild(button);
}

function displayCharacter() {
    characterArea.innerHTML = player.getCharacterSVG();
}

function startGame() {
  player = createCharacter("Hero", "Warrior");
  displayCharacter();
  updateText(`You are ${player.name}, a brave ${player.characterClass}. You stand at a crossroads.`);

  clearButtons();
  createButton("Go left", () => handleChoice("left"));
  createButton("Go right", () => handleChoice("right"));
}


function handleChoice(choice) {
  if (choice === "left") {
    updateText("You venture down a dark path...");
    clearButtons();
    createButton("Go deeper", () => handleChoice("deeper"));
     createButton("Go back", () => startGame());
  } else if (choice === "right") {
      updateText("You find a hidden treasure!");
      clearButtons();
      createButton("Start over", () => startGame());
  } else if(choice === "deeper") {
      updateText("You encounter a beast!");
        clearButtons();
        createButton("Fight", () => handleChoice("fight"));
        createButton("Run", () => startGame());
  } else if(choice === "fight") {
        updateText("You slay the beast! You are victorious!");
        clearButtons();
        createButton("Start over", () => startGame());
  }
}

startGame();