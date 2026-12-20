# Tic Tac Toe

A classic 3×3 game built with HTML, CSS and JavaScript. Play with a friend or challenge the computer on a raised, perspective styled board.

## Features

- Two player and computer modes
- Easy, Medium and Hard computer difficulty
- Raised tiles, dimensional X and O marks, and an optional flat board view
- Player names, turn announcements, winning highlights and draw detection
- Scores for each player and draws across rounds in the current match
- Responsive layout and keyboard accessible board buttons

## Run locally

No installation or build step is required.

1. Clone or download this repository.

   ```bash
   git clone https://github.com/seyram7/tic-tac-toe.git
   cd tic-tac-toe
   ```

2. Open `index.html` in a browser. Keep `style.css` and `script.js` in the same folder.

## How to play

1. Choose **Two players** or **Vs computer**.
2. For computer play, choose a difficulty. Enter player names or use the defaults.
3. Select **Start match**. X moves first. Take turns choosing empty squares.
4. Get three marks in a row, column or diagonal to win. A full board without a winner is a draw.
5. Select **New round** to keep the match scores, or **Change players** to return to setup and start a fresh match.

Use **Use flat board view** to switch off the board tilt. You can also use Tab to move between available squares and Enter or Space to select one.

## Computer difficulty

| Level | Behaviour |
| --- | --- |
| Easy | Picks a random available square. |
| Medium | Takes an immediate win or blocks an immediate loss, then prefers central or corner squares. |
| Hard | Uses minimax to look ahead and choose an optimal move. |

The computer plays O. Hard cannot lose when it plays correctly under the standard rules.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Setup form, match controls and board container |
| `style.css` | Responsive layout, board perspective and visual styling |
| `script.js` | Game state, scoring, turn handling and computer moves |
| `README.md` | Project overview and instructions |

The game runs in the browser and does not require a server or external dependencies. Scores are kept in memory for the current match.
