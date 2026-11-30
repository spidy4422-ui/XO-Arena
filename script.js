
const cells = document.querySelectorAll(".cell");

const gameStatus = document.getElementById("gameStatus");
const resetBtn = document.getElementById("resetBtn");
const newGameBtn = document.getElementById("newGameBtn");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");

const playerX = document.getElementById("playerX");
const playerO = document.getElementById("playerO");

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let scores = {
    X: 0,
    O: 0
};

function updateStatus(message) {
    gameStatus.innerHTML = `
        <span class="status-dot"></span>
        ${message}
    `;
}

function updatePlayerHighlight() {
    playerX.classList.toggle("active", currentPlayer === "X");
    playerO.classList.toggle("active", currentPlayer === "O");
}

function updateScores() {
    scoreXElement.textContent = `${scores.X} Wins`;
    scoreOElement.textContent = `${scores.O} Wins`;
}

function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return combination;
        }
    }

    return null;
}

function handleCellClick(event) {
    const cell = event.currentTarget;
    const index = Number(cell.dataset.index);

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.disabled = true;

    const winningCombination = checkWinner();

    if (winningCombination) {
        gameActive = false;
        scores[currentPlayer]++;
        updateScores();

        winningCombination.forEach((position) => {
            cells[position].classList.add("winner");
        });

        updateStatus(`Player ${currentPlayer} Wins! 🎉`);
        return;
    }

    if (board.every((value) => value !== "")) {
        gameActive = false;
        updateStatus("It's a Draw! 🤝");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateStatus(`Player ${currentPlayer}'s Turn`);
    updatePlayerHighlight();
}

function resetRound() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "winner");
        cell.disabled = false;
    });

    updateStatus("Player X's Turn");
    updatePlayerHighlight();
}

function newGame() {
    scores = {
        X: 0,
        O: 0
    };

    updateScores();
    resetRound();
}

cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
});

resetBtn.addEventListener("click", resetRound);
newGameBtn.addEventListener("click", newGame);

updateScores();
updatePlayerHighlight();
