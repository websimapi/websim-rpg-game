export class Character {
  constructor(name, characterClass) {
    this.name = name;
    this.characterClass = characterClass;
    this.inventory = [];
    this.x = 20;
    this.y = 15;
    this.targetX = this.x;
    this.targetY = this.y;
    this.speed = 0.1; // Adjust for desired movement speed
  }

  getCharacterSVG() {
    return `<svg width="40" height="40" viewBox="0 0 100 100" aria-label="${this.characterClass} Character" style="transform: translate(-50%, -50%);">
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

    update() {
        if (this.x !== this.targetX || this.y !== this.targetY) {
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > this.speed) {
                this.x += dx * this.speed / distance;
                this.y += dy * this.speed / distance;
             } else {
                this.x = this.targetX;
                this.y = this.targetY;
             }
        }
    }

    moveTo(x, y) {
      this.targetX = x;
      this.targetY = y;
    }
}