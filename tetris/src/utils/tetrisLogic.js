export const WIDTH = 10;
export const HEIGHT = 20;

export const SHAPES = {
  I: [[1,1,1,1]],
  O: [[1,1],[1,1]],
  T: [[0,1,0],[1,1,1]],
  S: [[0,1,1],[1,1,0]],
  Z: [[1,1,0],[0,1,1]],
  L: [[1,0,0],[1,1,1]],
  J: [[0,0,1],[1,1,1]]
};

export const randomPiece = () => {
  const keys = Object.keys(SHAPES);
  const shape = SHAPES[keys[Math.floor(Math.random()*keys.length)]];
  return { shape, x: 3, y: 0 };
};

export const rotate = shape =>
  shape[0].map((_, i) => shape.map(r => r[i]).reverse());

export const createBoard = () =>
  Array.from({ length: HEIGHT }, () => Array(WIDTH).fill(0));

export const collide = (board, piece) => {
  return piece.shape.some((row, y) =>
    row.some((val, x) => {
      if (!val) return false;
      const newX = piece.x + x;
      const newY = piece.y + y;
      return (
        newX < 0 ||
        newX >= WIDTH ||
        newY >= HEIGHT ||
        (newY >= 0 && board[newY][newX])
      );
    })
  );
};

export const merge = (board, piece) => {
  const newBoard = board.map(r => [...r]);
  piece.shape.forEach((row, y) =>
    row.forEach((val, x) => {
      if (val) newBoard[piece.y + y][piece.x + x] = 1;
    })
  );
  return newBoard;
};

export const clearLines = board => {
  const filtered = board.filter(row => row.some(v => !v));
  const cleared = HEIGHT - filtered.length;
  while (filtered.length < HEIGHT) filtered.unshift(Array(WIDTH).fill(0));
  return { board: filtered, cleared };
};
