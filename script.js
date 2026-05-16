function createGameBoard() {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  // finds all possible winning combinations
  const findCombinations = () => {
    let comboArray = [];

    // add the rows
    for (let i = 0; i < 3; i++) {
      let curCombo = [];
      for (let j = 0; j < 3; j++) {
        curCombo.push(board[i][j]);
      }
      comboArray.push(curCombo);
    }

    // add the columns
    for (let i = 0; i < 3; i++) {
      let curCombo = [];
      for (let j = 0; j < 3; j++) {
        curCombo.push(board[j][i]);
      }
      comboArray.push(curCombo);
    }

    // add left-right diagonal
    comboArray.push([board[0][0], board[1][1], board[2][2]]);

    // add right-left diagonal
    comboArray.push([board[0][2], board[1][2], board[2][2]]);

    return comboArray;
  };

  // Adds the specified symbol to the board at the position x,y, but only if no symbol
  // is already there
  const addSymbol = (sym, x, y) => {
    if (board[x][y] === "") {
      board[x][y] = sym;
    }
  };

  // checks if X or O has won and returns the symbol that won if so
  // returns -1 if there is no win
  // returns 1 if X wins
  // returns 0 if O wins
  const checkWin = () => {
    let combos = findCombinations();

    for (const combo of combos) {
      const firstSym = combo[0];
      const secondSym = combo[1];
      const thirdSym = combo[2];

      // checks if a win has occured, but ignores when all the symbols are empty
      if (firstSym === secondSym && secondSym === thirdSym) {
        if (firstSym === "X") {
          return 1;
        } else if (firstSym === "O") {
          return 0;
        }
      }
    }
    return -1;
  };

  // this checks if there is a tie in the game
  // this occurs when there is no win and all the spaces are filled
  // return 1 if there is a tie
  // return 0 if there is no tie
  const checkTie = () => {
    // you want to start with allFilled being true (1), then if you find an empty spot
    // change it to 0
    let allFilled = 1;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] === "") {
          allFilled = 0;
          break;
        }
      }
    }

    if (allFilled && checkWin() !== -1) {
      return 1;
    } else {
      return 0;
    }
  };

  return { board, findCombinations, addSymbol, checkWin, checkTie };
}

function createPlayer(sym) {
  this.symbol = sym;
}

function createDisplayController(board) {
  let displayArray = [];

  const createDisplay = () => {
    const gameBox = document.querySelector(".gameBox");

    for (let i = 0; i < 3; i++) {
      let curRow = [];
      for (let j = 0; j < 3; j++) {
        const newBox = document.createElement("div");
        newBox.textContent = board.board[i][j];
        newBox.className = "box";
        gameBox.appendChild(newBox);
        curRow.push(newBox);
      }
      displayArray.push(curRow);
    }
  };

  const renderDisplay = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        curBox = displayArray[i][j];
        curBox.textContent = board[i][j];
      }
    }
  };

  return { createDisplay, renderDisplay };
}

let board = createGameBoard();

console.log(board);

let displayController = createDisplayController(board);

displayController.createDisplay();
