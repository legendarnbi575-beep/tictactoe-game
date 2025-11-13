# Tic Tac Toe - Play vs Bot

An interactive browser-based Tic Tac Toe game where you compete against a smart AI bot!

## Features

✨ **Smart AI Bot**
- Uses the Minimax algorithm to play optimally
- Provides a challenging experience for players of all skill levels
- Can't be beaten (at best, you can draw)

🎮 **Interactive Gameplay**
- Click on cells to make your move
- Real-time game status updates
- Smooth animations and visual feedback

📊 **Statistics Tracking**
- Tracks wins, losses, and draws
- Statistics persist using browser's local storage
- Easy reset of stats

🎨 **Beautiful UI**
- Modern gradient design with purple theme
- Responsive layout that works on all screen sizes
- Winning cells highlighted in green
- Smooth hover effects and transitions

## How to Play

1. **Open the Game**: Open `index.html` in your web browser
2. **Make Your Move**: Click any empty cell to place your 'X'
3. **Bot's Turn**: The bot automatically makes its move (shown as 'O')
4. **Win Condition**: Get 3 of your marks in a row (horizontal, vertical, or diagonal)
5. **Draw**: If the board fills up without a winner, it's a draw
6. **New Game**: Click "New Game" to play again

## Game Rules

- You play as **X** and the bot plays as **O**
- Players take turns placing marks on a 3×3 grid
- First player to get 3 marks in a row wins
- If all 9 cells are filled and no one has won, the game is a draw

## Files

- **index.html** - Main HTML structure
- **styles.css** - Complete styling and responsive design
- **game.js** - Game logic and AI bot implementation
- **README.md** - This documentation file

## Technical Details

### AI Algorithm
The bot uses the **Minimax algorithm**, a recursive decision-making algorithm that:
- Evaluates all possible future game states
- Assigns scores based on win/loss outcomes
- Chooses the move with the best outcome
- Plays optimally to either win or draw

### Storage
Game statistics are saved in the browser's `localStorage`:
- Persists across browser sessions
- No server required
- Can be cleared by resetting stats

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Customization

You can customize the game by modifying:
- Colors in `styles.css` (gradients, cell colors, etc.)
- Bot delay in `game.js` (line ~85: `setTimeout(..., 500)`)
- Game board size (would require modifications to JavaScript)

## Tips to Play

1. The center cell (middle) is the most strategic position
2. Try to create multiple winning opportunities at once
3. Block the bot's potential three-in-a-row moves
4. The best you can do is draw against the bot!

## License

Free to use and modify for personal or educational purposes.

---

Enjoy the game! 🎮✨
