/**
 * Tic Tac Toe Game with Bot AI
 */

class TicTacToeGame {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X'; // X is human, O is bot
        this.gameActive = true;
        this.stats = this.loadStats();
        
        // DOM elements
        this.gameBoard = document.getElementById('gameBoard');
        this.statusDisplay = document.getElementById('status');
        this.resetBtn = document.getElementById('resetBtn');
        this.resetStatsBtn = document.getElementById('resetStatsBtn');
        this.playerWinsDisplay = document.getElementById('playerWins');
        this.botWinsDisplay = document.getElementById('botWins');
        this.drawsDisplay = document.getElementById('draws');
        
        // Winning combinations
        this.winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        
        this.initializeEventListeners();
        this.renderBoard();
        this.updateStats();
    }
    
    initializeEventListeners() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetStatsBtn.addEventListener('click', () => this.resetStats());
    }
    
    handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.getAttribute('data-index'));
        
        // Prevent if game is not active or cell is already filled
        if (!this.gameActive || this.board[index] !== null) {
            return;
        }
        
        // Player makes move
        this.board[index] = 'X';
        this.renderBoard();
        
        // Check if player won
        if (this.checkWinner('X')) {
            this.endGame('You won! 🎉', 'playerWin');
            return;
        }
        
        // Check for draw
        if (this.isBoardFull()) {
            this.endGame("It's a draw!", 'draw');
            return;
        }
        
        // Bot makes move
        this.currentPlayer = 'O';
        this.statusDisplay.textContent = 'Bot is thinking...';
        this.statusDisplay.classList.add('thinking');
        
        setTimeout(() => {
            this.botMove();
            this.statusDisplay.classList.remove('thinking');
            
            // Check if bot won
            if (this.checkWinner('O')) {
                this.endGame('Bot won! 🤖', 'botWin');
                return;
            }
            
            // Check for draw
            if (this.isBoardFull()) {
                this.endGame("It's a draw!", 'draw');
                return;
            }
            
            this.currentPlayer = 'X';
            this.statusDisplay.textContent = 'Your turn';
            this.statusDisplay.classList.remove('o-turn');
            this.statusDisplay.classList.add('x-turn');
            this.renderBoard();
        }, 500);
    }
    
    botMove() {
        const availableMoves = this.board
            .map((cell, index) => cell === null ? index : null)
            .filter(val => val !== null);
        
        if (availableMoves.length === 0) {
            return;
        }
        
        // Get the best move using minimax algorithm
        const bestMove = this.findBestMove();
        this.board[bestMove] = 'O';
        this.renderBoard();
    }
    
    findBestMove() {
        let bestScore = -Infinity;
        let bestMove;
        
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === null) {
                this.board[i] = 'O';
                const score = this.minimax(this.board, 0, false);
                this.board[i] = null;
                
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }
        
        return bestMove;
    }
    
    minimax(board, depth, isMaximizing) {
        const result = this.evaluateBoard(board);
        
        // Terminal state
        if (result !== null) {
            return result - depth;
        }
        
        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = 'O';
                    const score = this.minimax(board, depth + 1, false);
                    board[i] = null;
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = 'X';
                    const score = this.minimax(board, depth + 1, true);
                    board[i] = null;
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }
    
    evaluateBoard(board) {
        // Check for bot win
        if (this.checkWinnerOnBoard(board, 'O')) {
            return 10;
        }
        
        // Check for player win
        if (this.checkWinnerOnBoard(board, 'X')) {
            return -10;
        }
        
        // No winner yet
        return null;
    }
    
    checkWinnerOnBoard(board, player) {
        return this.winningCombinations.some(combo =>
            combo.every(index => board[index] === player)
        );
    }
    
    checkWinner(player) {
        return this.winningCombinations.some(combo =>
            combo.every(index => this.board[index] === player)
        );
    }
    
    isBoardFull() {
        return this.board.every(cell => cell !== null);
    }
    
    getWinningCombination(player) {
        return this.winningCombinations.find(combo =>
            combo.every(index => this.board[index] === player)
        );
    }
    
    renderBoard() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            const value = this.board[index];
            cell.textContent = value || '';
            cell.classList.remove('x', 'o', 'winner', 'disabled', 'filled');
            
            if (value === 'X') {
                cell.classList.add('x', 'filled');
            } else if (value === 'O') {
                cell.classList.add('o', 'filled');
            }
            
            if (!this.gameActive) {
                cell.classList.add('disabled');
            }
        });
        
        // Highlight winning combination
        if (!this.gameActive) {
            const winnerX = this.getWinningCombination('X');
            const winnerO = this.getWinningCombination('O');
            const winningCombo = winnerX || winnerO;
            
            if (winningCombo) {
                winningCombo.forEach(index => {
                    cells[index].classList.add('winner');
                });
            }
        }
    }
    
    endGame(message, result) {
        this.gameActive = false;
        this.statusDisplay.textContent = message;
        this.statusDisplay.classList.remove('x-turn', 'o-turn', 'thinking');
        
        if (result === 'playerWin') {
            this.stats.playerWins++;
            this.statusDisplay.classList.add('win');
        } else if (result === 'botWin') {
            this.stats.botWins++;
            this.statusDisplay.classList.add('win');
        } else if (result === 'draw') {
            this.stats.draws++;
            this.statusDisplay.classList.add('draw');
        }
        
        this.saveStats();
        this.updateStats();
        this.renderBoard();
    }
    
    resetGame() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.statusDisplay.classList.remove('win', 'draw', 'thinking', 'o-turn');
        this.statusDisplay.classList.add('x-turn');
        this.statusDisplay.textContent = 'Your turn';
        this.renderBoard();
    }
    
    loadStats() {
        const saved = localStorage.getItem('tictactoeStats');
        return saved ? JSON.parse(saved) : { playerWins: 0, botWins: 0, draws: 0 };
    }
    
    saveStats() {
        localStorage.setItem('tictactoeStats', JSON.stringify(this.stats));
    }
    
    resetStats() {
        if (confirm('Are you sure you want to reset all statistics?')) {
            this.stats = { playerWins: 0, botWins: 0, draws: 0 };
            this.saveStats();
            this.updateStats();
        }
    }
    
    updateStats() {
        this.playerWinsDisplay.textContent = this.stats.playerWins;
        this.botWinsDisplay.textContent = this.stats.botWins;
        this.drawsDisplay.textContent = this.stats.draws;
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToeGame();
});
