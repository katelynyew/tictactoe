// rough note on module implementation
// 1. what things exist in this game? 
// -  3 x 3 GameBoard, cell, player, playertoken(o/ x), game rule (3 times in a row win)

// - gamboard : create 2d 3x3 board Array, 
// add cell in each square
// and drops token on chosen cell

// - cell: default value set to 0 and has getter and setter methods to manipulate cell value

// - gamecontroller: creates players 
// and play a round where the player calls 
// switch players after a round
const gameSize = 3;
function Cell() {
    // sets deafault cell value to 0 === empty
    let value = 0;
    
    // setter to set cell value to player's token 
    const addToken = (player) => {
        value = player;
   
    }   
    // getter to get value 
    const getValue = () => value;

    return {addToken, getValue};
}


function GameBoard() {
    // creates game board array and add cell to each place
    let board = [];
    
    for (let row = 0; row < gameSize; row++) {
        board[row] = [];
        for (let column = 0; column < gameSize; column++) {
            board[row].push(Cell());
        }
    }

    const dropToken = (row, column, player) => {
 
        if (row < 0 || row >= board.length || column < 0 || column >= board[row].length) {
            return false;
        }
        if (board[row][column].getValue() !== 0) {
            return false;
        }
        else {
            board[row][column].addToken(player);
            return true;
        }
    };

    const printBoard = () => {
        const boardWithCellValues = board.forEach((row) => console.log(row.map(cell => cell.getValue())));
    
    }
    const getBoard = () => board;
    return {dropToken, printBoard, getBoard};
}

function GameController(
    playerOneName = "Player One",
    playerTwoName = "Player Two"
) {
    const board = GameBoard();
    const boardArray = board.getBoard();

    const players = [
        {
            name: playerOneName,
            token: 1
        },
        {
            name: playerTwoName,
            token: 2
        }
    ]

    let activePlayer = players[0];

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }

    const getActivePlayer = () => activePlayer;

    const getBoard = () => board.getBoard();

    const printNewRound = () => {
        board.printBoard();
        console.log(`New round: ${getActivePlayer().name}'s turn now!`);
    }

    const checkWin = (name, token) => {
        // checking row win
    
        for (let r = 0; r <= boardArray.length - 1; r++) {
            let win = true;
            for (let c = 0; c <= boardArray[r].length - 1; c++) {
            if (boardArray[r][c].getValue() !== token) {
                    win = false;
                    break;
                }
            }
            if (win) {
                board.printBoard();
                return  `${name} wins the row`;
            }
        }

        // checking column win
        for (let c = 0; c <= boardArray[0].length - 1; c++) {
            let win = true;
            for (let r = 0;  r <= boardArray.length - 1; r++) {
                if (boardArray[r][c].getValue() !== token) {
                    win = false;
                    break;
                }
            }
            if (win) {
                board.printBoard();
                return  `${name} wins the column`;
            }
        }

        // checking diagonal win
        let win = true;
        for (let r = 0; r <= boardArray.length - 1; r++) {
            if ((boardArray[r][r].getValue() !== token)) {
                win = false;
                break;
            }
        }
        if (win) {
            return `${name} wins the main diagonal`;
        }
        else {
            win = true;
            for (let r = 0; r <= boardArray.length - 1; r++) {
                if ((boardArray[r][(boardArray.length-1)-r].getValue() !== token)) {
                    win = false;
                    break;
                }
            }
            if (win) {
                return  `${name} wins the anti-diagonal`;
            }
        }
        return win;
    }

    
    const playRound = (row, column) => {
        // Drop a token for the current player
        const playerName = getActivePlayer().name;
        const playerToken = getActivePlayer().token;
        console.log(`Dropping ${playerName}'s token into row:${row} and column:${column}...`);
        
        const success = board.dropToken(row, column, playerToken);
        if (!success) {
            return ("Invalid row and column re-enter the values.");
        }

        else {
            const win = checkWin(playerName, playerToken);
            if (!win) {
                switchPlayer();
                printNewRound(); 

            }
            else {
                console.log(checkWin(playerName, playerToken));
                
            }   
        }
    }
    printNewRound();
    return { getBoard, getActivePlayer, playRound, checkWin };
}
game = GameController();

//check anti-diagonal win
// console.log(game.playRound(0,3));
// console.log(game.playRound(0,1));
// console.log(game.playRound(1,2));
// console.log(game.playRound(0,2));
// console.log(game.playRound(2,1));
// console.log(game.playRound(0,0));
// console.log(game.playRound(3,0));

// check row win
// console.log(game.playRound(0,0));
// console.log(game.playRound(1,1));
// console.log(game.playRound(0,1));
// console.log(game.playRound(1,2));
// console.log(game.playRound(0,2));
// console.log(game.playRound(1,0));
// console.log(game.playRound(0,3));

//check column win
// console.log(game.playRound(0,0));
// console.log(game.playRound(0,3));
// console.log(game.playRound(1,0));
// console.log(game.playRound(0,2));
// console.log(game.playRound(2,0));
// console.log(game.playRound(0,1));
// console.log(game.playRound(3,0));

// DOM Display handler
const buttons = document.querySelectorAll("button");
buttons.forEach(button => button.textContent = "");
buttons.forEach((button, index) => {
    const row = Math.floor(index / gameSize);
    const col = index % gameSize;

    button.addEventListener("click", () => {
        game.playRound(row, col);
        updateDisplay();
    });
});

function updateDisplay() {
    const buttons = document.querySelectorAll("button");
    const board = game.getBoard();
    buttons.forEach((button, index) => {

        const row = Math.floor(index / gameSize);
        const col = index % gameSize;
        let value = board[row][col].getValue();
        button.textContent = value === 0 ? "" : value === 1 ? "O" : "X";
    });
}
