import { checkWinner, isDraw } from "./ticTacToe.js";

function emptyIndices(board) {
  return board.reduce((acc, val, idx) => (val === null ? [...acc, idx] : acc), []);
}

function randomMove(board) {
  const spots = emptyIndices(board);
  return spots[Math.floor(Math.random() * spots.length)];
}

// Returns an index that would win immediately for `symbol`, or null if none exists.
function findWinningMove(board, symbol) {
  const spots = emptyIndices(board);
  for (const spot of spots) {
    const copy = [...board];
    copy[spot] = symbol;
    if (checkWinner(copy).winner === symbol) return spot;
  }
  return null;
}

// Classic minimax search. The board is only 9 cells, so a full unpruned
// search is instant - no need for alpha-beta or a transposition table.
function minimax(board, player, aiSymbol, humanSymbol) {
  const { winner } = checkWinner(board);
  if (winner === humanSymbol) return { score: -10 };
  if (winner === aiSymbol) return { score: 10 };
  if (isDraw(board)) return { score: 0 };

  const spots = emptyIndices(board);
  const moves = [];

  for (const spot of spots) {
    const nextBoard = [...board];
    nextBoard[spot] = player;
    const nextPlayer = player === aiSymbol ? humanSymbol : aiSymbol;
    const result = minimax(nextBoard, nextPlayer, aiSymbol, humanSymbol);
    moves.push({ index: spot, score: result.score });
  }

  let best = moves[0];
  if (player === aiSymbol) {
    for (const move of moves) if (move.score > best.score) best = move;
  } else {
    for (const move of moves) if (move.score < best.score) best = move;
  }
  return best;
}

/**
 * Picks the computer's next move index based on difficulty:
 * - "easy":   always a random empty cell
 * - "medium": takes an immediate win or blocks an immediate loss, else random
 * - "hard":   perfect play via minimax (unbeatable)
 */
export function getComputerMove(board, difficulty, aiSymbol, humanSymbol) {
  if (difficulty === "hard") {
    return minimax(board, aiSymbol, aiSymbol, humanSymbol).index;
  }

  if (difficulty === "medium") {
    const winMove = findWinningMove(board, aiSymbol);
    if (winMove !== null && winMove !== undefined) return winMove;
    const blockMove = findWinningMove(board, humanSymbol);
    if (blockMove !== null && blockMove !== undefined) return blockMove;
    return randomMove(board);
  }

  return randomMove(board);
}