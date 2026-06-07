// Game state
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameOver = false;

// All possible winning combinations
const winningCombinations = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6]  // diagonal
];

// Handle cell click
function handleClick(index) {
  // Ignore if cell already filled or game is over
  if (board[index] !== '' || gameOver) return;

  // Mark the cell
  board[index] = currentPlayer;
  const cell = document.getElementsByClassName('cell')[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  // Check result
  if (checkWinner()) {
    document.getElementById('status').textContent = 'Player ' + currentPlayer + ' Wins!';
    gameOver = true;
    return;
  }

  if (checkDraw()) {
    document.getElementById('status').textContent = "It's a Draw!";
    gameOver = true;
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  document.getElementById('status').textContent = "Player " + currentPlayer + "'s Turn";
}

// Check if current player has won
function checkWinner() {
  return winningCombinations.some(function(combination) {
    return combination.every(function(index) {
      return board[index] === currentPlayer;
    });
  });
}

// Check if all cells are filled with no winner
function checkDraw() {
  return board.every(function(cell) {
    return cell !== '';
  });
}

// Reset the game
function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  document.getElementById('status').textContent = "Player X's Turn";

  const cells = document.getElementsByClassName('cell');
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = '';
    cells[i].classList.remove('x', 'o');
  }
}