import { Character } from './character.js';

const textArea = document.getElementById('game-text');
const actionButtons = document.getElementById('action-buttons');
const characterArea = document.getElementById('character-area');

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
                { text: "Go back", action: "start" }
              ]
          };
          break;
      case "right":
        nextScene = {
            text: "You find a hidden treasure!",
              options: [
                 {text: "Start over", action: "start"}
              ]
          };
          break;
       case "deeper":
           nextScene = {
              text: "You encounter a beast!",
              options: [
                 {text: "Fight", action: "fight"},
                 {text: "Run", action: "start"}
              ]
            };
            break;
       case "fight":
            nextScene = {
                text: "You slay the beast! You are victorious!",
                options: [
                    {text: "Start over", action: "start"}
                ]
            };
            break;
      case "start":
        startGame();
        return;
      default:
        console.error("Unknown choice: ", choice);
        return;
    }
    if (nextScene) {
        setScene(nextScene);
    }
}

startGame();