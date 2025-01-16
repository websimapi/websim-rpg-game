export class Character {
  constructor(name, characterClass) {
    this.name = name;
    this.characterClass = characterClass;
    this.inventory = [];
  }

  getCharacterSVG() {
    return `<svg width="200" height="200" viewBox="0 0 100 100" aria-label="${this.characterClass} Character">
    <circle cx="50" cy="50" r="40" fill="lightgrey"/>
    <circle cx="40" cy="40" r="5" fill="black"/>
    <circle cx="60" cy="40" r="5" fill="black"/>
    <path d="M 30 70 Q 50 85, 70 70" stroke="black" stroke-width="2" fill="none" />
    <path d="M 40 60 L 60 60 L 50 50 Z" fill="black"/>
    </svg>`;
  }

  addToInventory(item) {
      this.inventory.push(item);
  }
}