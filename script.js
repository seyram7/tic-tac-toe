const setup = document.querySelector('#setup');
const match = document.querySelector('#match');
const mode = document.querySelector('#mode');
const difficultyInput = document.querySelector('#difficulty');
const boardElement = document.querySelector('#board');
const statusElement = document.querySelector('#status');
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = [];
let turn = 'X';
let active = false;
let names = { X: 'Player X', O: 'Player O' };
let scores = { X: 0, O: 0, draw: 0 };
let computer = false;
let difficulty = 'medium';

function result(cells) {
  const line = lines.find(([a,b,c]) => cells[a] && cells[a] === cells[b] && cells[a] === cells[c]);
  if (line) return { winner: cells[line[0]], line };
  return cells.every(Boolean) ? { winner: 'draw', line: [] } : null;
}

function render(highlight = []) {
  boardElement.replaceChildren();
  board.forEach((mark, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell' + (mark ? ' mark-' + mark : '') + (highlight.includes(index) ? ' winning' : '');
    cell.textContent = mark;
    cell.disabled = !active || Boolean(mark) || (computer && turn === 'O');
    cell.setAttribute('aria-label', 'Row ' + (Math.floor(index / 3) + 1) + ', column ' + (index % 3 + 1) + (mark ? ', ' + mark : ', empty'));
    cell.addEventListener('click', () => play(index));
    boardElement.append(cell);
  });
  for (const key of ['X', 'O', 'draw']) {
    document.querySelector('#score' + (key === 'draw' ? 'Draw' : key)).textContent = scores[key];
  }
}

const moveOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];

function minimax(cells, mark, depth) {
  const outcome = result(cells);
  if (outcome) {
    if (outcome.winner === 'O') return 10 - depth;
    if (outcome.winner === 'X') return depth - 10;
    return 0;
  }
  const scores = moveOrder.filter(i => !cells[i]).map(i => {
    const next = [...cells];
    next[i] = mark;
    return minimax(next, mark === 'O' ? 'X' : 'O', depth + 1);
  });
  return mark === 'O' ? Math.max(...scores) : Math.min(...scores);
}

function chooseComputerMove(cells, level, random = Math.random) {
  const empty = moveOrder.filter(i => !cells[i]);
  if (!empty.length || result(cells)) return undefined;
  if (level === 'easy') return empty[Math.floor(random() * empty.length)];
  if (level === 'hard') {
    let bestMove = empty[0];
    let bestScore = -Infinity;
    for (const i of empty) {
      const next = [...cells];
      next[i] = 'O';
      const score = minimax(next, 'X', 0);
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
    return bestMove;
  }
  for (const mark of ['O', 'X']) {
    const move = empty.find(i => {
      const copy = [...cells];
      copy[i] = mark;
      return result(copy)?.winner === mark;
    });
    if (move !== undefined) return move;
  }
  return empty[0];
}

function play(index) {
  if (!active || board[index]) return;
  board[index] = turn;
  const outcome = result(board);
  if (outcome) {
    active = false;
    if (outcome.winner === 'draw') {
      scores.draw++;
      statusElement.textContent = 'Round drawn.';
    } else {
      scores[outcome.winner]++;
      statusElement.textContent = names[outcome.winner] + ' wins!';
    }
    render(outcome.line);
    return;
  }
  turn = turn === 'X' ? 'O' : 'X';
  if (computer && turn === 'O') {
    play(chooseComputerMove(board, difficulty));
    return;
  }
  statusElement.textContent = names[turn] + "'s turn";
  render();
}

function newRound() {
  board = Array(9).fill('');
  turn = 'X';
  active = true;
  statusElement.textContent = names.X + "'s turn";
  render();
}

mode.addEventListener('change', () => {
  document.querySelector('#secondPlayer').hidden = mode.value === 'computer';
  document.querySelector('#difficultyOptions').hidden = mode.value !== 'computer';
});
difficultyInput.addEventListener('change', () => {
  const descriptions = {
    easy: 'Chooses a random available square.',
    medium: 'Looks for immediate wins and blocks.',
    hard: 'Plans ahead to play an optimal game.'
  };
  document.querySelector('#difficultyHelp').textContent = descriptions[difficultyInput.value];
});
setup.addEventListener('submit', event => {
  event.preventDefault();
  computer = mode.value === 'computer';
  difficulty = difficultyInput.value;
  names = {
    X: document.querySelector('#playerX').value.trim() || 'Player X',
    O: computer ? 'Computer' : document.querySelector('#playerO').value.trim() || 'Player O'
  };
  scores = { X: 0, O: 0, draw: 0 };
  document.querySelector('#nameX').textContent = names.X;
  document.querySelector('#nameO').textContent = names.O;
  document.querySelector('#matchMode').textContent = computer
    ? 'Vs computer · ' + difficulty[0].toUpperCase() + difficulty.slice(1)
    : 'Two players';
  setup.hidden = true;
  match.hidden = false;
  newRound();
});
document.querySelector('#next').addEventListener('click', newRound);
document.querySelector('#change').addEventListener('click', () => {
  active = false;
  match.hidden = true;
  setup.hidden = false;
  mode.focus();
});
