# 🎲 Two-Player Dice Game

A minimalist, responsive dice game built with vanilla JavaScript, HTML, and CSS. Designed for intuitive turn-based play with visual feedback and smooth transitions. Player scores update dynamically, and the game ends when a player reaches the winning threshold.

---

## 🚀 Features

- 🎯 Two-player turn-based gameplay
- 🎲 Random dice roll with image feedback
- 🔁 Turn switching logic on roll of 1
- 🧮 Score accumulation with "Hold" action
- 🏁 Game ends when a player reaches 50 points
- 🔄 "New Game" button resets all states
- 🧠 UI feedback via font weight and blur overlays

---

## 📁 File Structure

/project-root │ ├── index.html # Main game layout ├── style.css # Visual styling and transitions ├── script.js # Game logic and DOM interactions └── /images ├── dice-1.png ├── dice-2.png ├── dice-3.png ├── dice-4.png ├── dice-5.png └── dice-6.png


---

## 🧩 Game Logic Overview

### Initialization (`initialize()`)

- Resets all scores and UI states
- Sets `activePlayer` to 1
- Applies visual cues (bold title, blur overlay)
- Hides dice image

### Dice Roll (`roll_dice.addEventListener`)

- Generates a random number (1–6)
- Updates dice image accordingly
- Adds to `currentScore` unless roll is 1
- If roll is 1, triggers `switchPlayer()`

### Hold Score (`hold_btn.addEventListener`)

- Adds `currentScore` to `scores[activePlayer]`
- Updates hold score display
- Checks for win condition (≥ 50)
  - If met, ends game and highlights winner
  - Else, switches player

### Switch Player (`switchPlayer()`)

- Resets `currentScore`
- Toggles visual cues between players

### New Game (`new_game.addEventListener`)

- Calls `initialize()` to reset all states

---

## 🛠️ Customization Tips

- Change winning score by modifying `if(scores[activePlayer] >= 50)` in `hold_btn` logic.
- To animate dice roll or transitions, consider adding CSS classes on dice update.
- For accessibility, add ARIA labels and keyboard support.

---

## 📌 Notes

- `scores = [0, 0, 0]` uses a 3-length array for easier class targeting (index starts at 1).
- Class naming follows a consistent pattern: `player_1`, `player1_title`, `player1_blur` etc.
- Visual feedback is handled via `fontWeight` and `.active` class toggling.

---

## 🧠 Author Insight

This game emphasizes spatial clarity and responsive feedback. The logic avoids layout disruption and maintains modularity. Animation and score logic are tightly scoped to preserve UX integrity.

---

## 🧼 License

MIT — feel free to use, modify, and share.

