const gameBoard = {grid: ["o","o","o"]};

function createPlayer(name, mark) {
    return {
        name, 
        mark,
    }
}

const player1 = createPlayer("X-man", "X")
const player2 = createPlayer("O-man", "O")

const game = {};

console.log(gameBoard.grid)

function roundCounter() {
    let round = 0;
    if (round < 9) {
        round++;
        console.log(round)
    } 
}

function winCondition() {
    const winningCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const player of ['x', 'o']) {
        const hasWon = winningCombos.some((line) =>
            line.every((index) => gameBoard.grid[index] === player)
        );
        if (hasWon) {
            console.log(player)
            return player; // Returns 'x' or 'o'
        }
    }

    return null; // No winner yet
}

winCondition();