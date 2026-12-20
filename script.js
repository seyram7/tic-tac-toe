const setup = document.querySelector('#setup');
const match = document.querySelector('#match');
const mode = document.querySelector('#mode');
const boardElement = document.querySelector('#board');
const statusElement = document.querySelector('#status');
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = [];
let turn = 'X';
let active = false;
let names = { X: 'Player X', O: 'Player O' };
let scores = { X: 0, O: 0, draw: 0 };
let computer = false;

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

function moveForComputer() {
  const empty = board.map((v, i) => v ? -1 : i).filter(i => i >= 0);
  for (const mark of ['O', 'X']) {
    const move = empty.find(i => {
      const copy = [...board];
      copy[i] = mark;
      return result(copy)?.winner === mark;
    });
    if (move !== undefined) return move;
  }
  return [4, 0, 2, 6, 8, 1, 3, 5, 7].find(i => !board[i]);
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
    play(moveForComputer());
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
});
setup.addEventListener('submit', event => {
  event.preventDefault();
  computer = mode.value === 'computer';
  names = {
    X: document.querySelector('#playerX').value.trim() || 'Player X',
    O: computer ? 'Computer' : document.querySelector('#playerO').value.trim() || 'Player O'
  };
  scores = { X: 0, O: 0, draw: 0 };
  document.querySelector('#nameX').textContent = names.X;
  document.querySelector('#nameO').textContent = names.O;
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
