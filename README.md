# Tic-Tac-Toe

> Classic two-player game built with clean JavaScript architecture

[Live Demo](https://katelynyew.github.io/tictactoe) | [View Code](https://github.com/katelynyew/tictactoe)

![TicTacToe Preview](./images/sc_win.png)

---

##  Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [What I Learned](#what-i-learned)

---

##  Overview

A clean, modern implementation of the classic Tic-Tac-Toe game featuring intelligent win detection and smooth gameplay. Built with vanilla JavaScript using the Module Pattern for clean code organization.

---

##  Features

✅ **Two-Player Gameplay** - Play against a friend locally  
✅ **Win Detection** - Automatic detection of all winning combinations  
✅ **Tie Detection** - Recognizes draw conditions  
✅ **Visual Feedback** - Highlights winning combinations  
✅ **Game Reset** - Quick restart functionality  
✅ **Responsive Design** - Playable on any device  

---

##  Screenshots

### Game Start
![Gameplay](./images/sc_start.png)

### Win State
![Win State](./images/sc_win.png)

### Gameover State
![Gameover State](./images/sc_tie.png)

---

##  Tech Stack

**Frontend:**
- Vanilla JavaScript (Module Pattern)
- HTML5
- CSS3

**Design Patterns:**
- Module Pattern
- Factory Functions
- Separation of Concerns

---

##  Architecture
```javascript
// Modular Structure
const GameBoard = (() => {
  // Manages board state
})();

const DisplayController = (() => {
  // Handles UI updates
})();

const Player = (name, marker) => {
  // Factory for creating players
};

const GameController = (() => {
  // Orchestrates game flow
})();
```

**Key Design Principles:**
- Separation of game logic and display
- Encapsulation with IIFEs
- Factory pattern for player creation
- Single responsibility principle

---

##  Getting Started
```bash
# Clone repository
git clone https://github.com/katelynyew/tictactoe.git

# Navigate to directory
cd tictactoe

# Open in browser
open index.html
```

---

##  What I Learned

**Technical Skills:**
- Module pattern and IIFE in JavaScript
- Factory functions for object creation
- Algorithmic thinking for win detection
- State management without frameworks
- Clean code organization

**Win Detection Algorithm:**
```javascript
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],  // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],  // Columns
  [0, 4, 8], [2, 4, 6]              // Diagonals
];
```

---

##  Future Enhancements

- [ ] AI opponent with minimax algorithm
- [ ] Player name customization
- [ ] Score tracking across rounds
- [ ] Difficulty levels (Easy/Hard AI)
- [ ] Sound effects and animations
- [ ] Online multiplayer

---

##  License

MIT License

---

<p align="center">Made with ❤️ by Katelyn Yew</p>
<p align="center">
  <a href="https://github.com/katelynyew">GitHub</a> •
  <a href="https://linkedin.com/in/katelynyew">LinkedIn</a>
</p>