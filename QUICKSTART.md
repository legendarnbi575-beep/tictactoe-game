# Quick Start Guide

## Getting Started in 30 Seconds

### Option 1: Using File Explorer (Easiest)
1. Navigate to `C:\Users\legen\tictactoe-game`
2. Double-click on `index.html`
3. Your browser will open and the game is ready to play!

### Option 2: Using Command Line
```bash
cd C:\Users\legen\tictactoe-game
start index.html
```

### Option 3: Drag and Drop
1. Open your file explorer and go to `C:\Users\legen\tictactoe-game`
2. Drag `index.html` into your web browser window
3. Start playing!

## Game Controls

| Action | How |
|--------|-----|
| Make a move | Click on any empty cell |
| Start new game | Click "New Game" button |
| Reset statistics | Click "Reset Stats" button |

## What to Expect

1. **Board**: A 3×3 grid with 9 cells
2. **You**: Always play as `X` (shown in blue)
3. **Bot**: Plays as `O` (shown in purple)
4. **Status**: Shows whose turn it is and game result
5. **Scores**: Displays your wins, bot wins, and draws

## Example Gameplay

```
Your turn → You click a cell → Bot thinks for 0.5 seconds → Bot makes move
→ Check for winner → Your turn again (or game ends)
```

## AI Difficulty

**The bot is UNBEATABLE** - It uses an optimal algorithm (Minimax) that:
- ✅ Wins whenever possible
- ✅ Draws if it can't win
- ✅ Never loses

Best you can achieve: **Draw** (3 in a row)

## Statistics

Your game stats are automatically saved:
- **Wins**: Times you beat the bot
- **Losses**: Times the bot beat you
- **Draws**: Games that ended in a tie

Stats persist even after closing the browser!

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Game won't open | Make sure `index.html` is in the same folder as `game.js` and `styles.css` |
| Styles look wrong | Try hard-refreshing (Ctrl+Shift+R) or clearing browser cache |
| Bot not moving | Wait a second, it's thinking! |
| Stats disappeared | Stats are per-domain, try accessing from same URL |

---

**Have fun! 🎮**
