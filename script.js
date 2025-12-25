const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const pvpBtn = document.getElementById('pvpBtn');
const aiBtn = document.getElementById('aiBtn');
const modeSelect = document.getElementById('modeSelect');
const gameContainer = document.getElementById('gameContainer');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameOver = false;
let gameMode = null; // 'pvp' 或 'ai'

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8], // 橫
  [0,3,6], [1,4,7], [2,5,8], // 直
  [0,4,8], [2,4,6]           // 斜
];

// 模式選擇
pvpBtn.addEventListener('click', () => {
  gameMode = 'pvp';
  startGame();
});

aiBtn.addEventListener('click', () => {
  gameMode = 'ai';
  startGame();
});

function startGame() {
  modeSelect.style.display = 'none';
  gameContainer.style.display = 'block';
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  statusText.textContent = '輪到 X';
  cells.forEach(cell => {
    cell.textContent = '';
  });
}

// 處理格子點擊事件
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const index = cell.dataset.index;

    if (gameOver) return;
    if (board[index] !== '') return;
    
    // 在 AI 模式下，只允許玩家 (X) 點擊
    if (gameMode === 'ai' && currentPlayer !== 'X') return;

    makeMove(index);
  });
});

// 檢查是否有玩家勝利
function checkWin() {
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    );
  });
}

// 重置遊戲
restartBtn.addEventListener('click', () => {
  modeSelect.style.display = 'block';
  gameContainer.style.display = 'none';
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  gameMode = null;
  statusText.textContent = '輪到 X';

  cells.forEach(cell => {
    cell.textContent = '';
  });
});

// AI 相關程式碼
function findBestMove(player) {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    const values = [board[a], board[b], board[c]];

    if (
      values.filter(v => v === player).length === 2 &&
      values.includes('')
    ) {
      return pattern[values.indexOf('')];
    }
  }
  return null;
}

function aiMove() {
  if (gameOver) return;

  // 1. 贏
  let move = findBestMove('O');
  if (move !== null) return makeMove(move);

  // 2. 擋
  move = findBestMove('X');
  if (move !== null) return makeMove(move);

  // 3. 中間
  if (board[4] === '') return makeMove(4);

  // 4. 隨便
  const emptyCells = board
    .map((v, i) => v === '' ? i : null)
    .filter(v => v !== null);

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex);
}

function makeMove(index) {
  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;

  if (checkWin()) {
    statusText.textContent = `${currentPlayer} 勝利`;
    gameOver = true;
    return;
  }

  if (board.every(cell => cell !== '')) {
    statusText.textContent = '平手';
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `輪到 ${currentPlayer}`;

  // 如果是 AI 模式且輪到 AI (O)
  if (gameMode === 'ai' && currentPlayer === 'O') {
    setTimeout(aiMove, 300); // 延遲一下
  }
}
