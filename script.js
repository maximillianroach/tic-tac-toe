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
  // returns 0 if there is no win
  // returns 2 if X wins
  // returns 1 if O wins
  const checkWin = () => {
    let combos = findCombinations();

    for (const combo of combos) {
      const firstSym = combo[0];
      const secondSym = combo[1];
      const thirdSym = combo[2];

      // checks if a win has occured, but ignores when all the symbols are empty
      if (firstSym === secondSym && secondSym === thirdSym) {
        if (firstSym === "X") {
          return 2;
        } else if (firstSym === "O") {
          return 1;
        }
      }
    }
    return 0;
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

    if (allFilled && checkWin() === 0) {
      return 1;
    } else {
      return 0;
    }
  };

  return { board, findCombinations, addSymbol, checkWin, checkTie };
}

function createPlayer(sym, n) {
  let symbol = sym;
  let score = 0;
  let num = n;

  const resetScore = () => {
    this.score = 0;
  };

  return { symbol, score, num };
}

// this is responsible for updating the display
function createDisplayController(board) {
  // this holds references to all the boxes, where each position corresponds to the
  // same position in the board array
  // you have to use board.board
  let displayArray = [];

  const renderDisplay = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        curBox = displayArray[i][j];
        curBox.textContent = board.board[i][j];
      }
    }
  };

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

  return { displayArray, createDisplay, renderDisplay };
}

function createGame() {
  const playerOBox = document.querySelector(".playerOBox");
  const playerXBox = document.querySelector(".playerXBox");
  const messageBox = document.querySelector(".message");

  let board = createGameBoard();
  let playerX = createPlayer("X", 1);
  let playerO = createPlayer("O", 0);

  playerOBox.textContent = `PlayerO Score: ${playerX.score}`;
  playerXBox.textContent = `PlayerX Score: ${playerO.score}`;

  let currentPlayer = playerO;
  let initialPlayer = playerO;

  let displayController = createDisplayController(board);
  // remember that you still need to create the display after creating the displayController
  displayController.createDisplay();

  let displayArray = displayController.displayArray;

  // checks if the game is over
  const isGameOver = () => {
    if (board.checkWin() || board.checkTie()) {
      return 1;
    } else {
      return 0;
    }
  };

  // function for event listener when a box is clicked.
  const markBox = (player, i, j) => {
    // I couldn't remove this event listener because I need to pass in parameters
    // but we can check inside if the game is over and in that case we don't
    // allow the main functionality to work anymore
    if (isGameOver()) {
      null;
    } else if (board.board[i][j] === "") {
      board.addSymbol(player.symbol, i, j);
      displayController.renderDisplay();

      // changes the current player
      currentPlayer = player.num === 1 ? playerO : playerX;

      if (board.checkWin() === 2) {
        playerX.score += 1;
        playerXBox.textContent = `PlayerX Score: ${playerX.score}`;
        messageBox.textContent = "PlayerX wins";
      } else if (board.checkWin() === 1) {
        playerO.score += 1;
        playerOBox.textContent = `PlayerO Score: ${playerO.score}`;
        messageBox.textContent = "PlayerO wins";
      } else if (board.checkTie() === 1) {
        messageBox.textContent = `A tie!`;
      } else {
        messageBox.textContent = `Player${currentPlayer.num === 1 ? "X" : "O"}'s turn`;
      }
    }
  };

  // resets the game
  // changes all the elements in the board array to empty
  // calls for the display to rerender
  // changes the starting player to the player that wasn't initially first so its fair
  const resetGame = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        board.board[i][j] = "";
      }
    }
    displayController.renderDisplay();

    initialPlayer = initialPlayer === playerO ? playerX : playerO;
    currentPlayer = initialPlayer;

    messageBox.textContent = `Player${currentPlayer.num === 1 ? "X" : "O"}'s turn`;
  };

  // resets the scores of the players
  // it makes sense that you would also reset the game if one was currently being played
  const resetScore = () => {
    playerO.score = 0;
    playerX.score = 0;

    playerOBox.textContent = `PlayerO Score: 0`;
    playerXBox.textContent = `PlayerX Score: 0`;
    resetGame();
  };

  // put the event listeners on all the boxes
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let curBox = displayArray[i][j];
      curBox.addEventListener("click", () => {
        markBox(currentPlayer, i, j);
      });
    }
  }

  return { resetGame, resetScore };
}

let game = createGame();

const playAgainButton = document.createElement("button");

playAgainButton.addEventListener("click", game.resetGame);
playAgainButton.textContent = "Play Again";

const resetScoreButton = document.createElement("button");
resetScoreButton.textContent = "Reset Score";

resetScoreButton.addEventListener("click", game.resetScore);

const buttonBox = document.querySelector(".buttonBox");

buttonBox.appendChild(resetScoreButton);
buttonBox.appendChild(playAgainButton);
