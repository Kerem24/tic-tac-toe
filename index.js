let cellsAreLocked = false;

const locations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const Gameboard = {
    firstPlayer: [],
    secondPlayer: [],

    reset() {
        this.firstPlayer = [];
        this.secondPlayer = [];

        cells.forEach((cell) => {
            cell.textContent = "";
        });

        title.textContent = `${firstPlayer.marker}'s turn (${firstPlayer.name})`;
        cellsAreLocked = false;
    }
};

let fPlayer = prompt("Enter the first player's nickname: ") || "First Player";
let sPlayer = prompt("Enter the second player's nickname: ") || "Second Player";
console.log(fPlayer, "vs", sPlayer);

function Player(name, marker) {
    this.name = name;
    this.marker = marker;
}


const firstPlayer = new Player(fPlayer, "X");
const secondPlayer = new Player(sPlayer, "O");

const didWin = (playerMoves) => locations.some(comb =>
    comb.every(index => playerMoves.includes(index))
);

// HTML Section
const cells = document.querySelectorAll(".cell");
const title = document.createElement("h1");

title.textContent = `${firstPlayer.marker}'s turn (${firstPlayer.name})`;
title.style.color = "black";
title.style.position = "fixed";
title.style.top = "100px";
title.style.left = "50%";
title.style.transform = "translateX(-50%)";
title.style.margin = "0";
document.body.appendChild(title);

const playAgainBtn = document.createElement("button");
playAgainBtn.textContent = "Play Again";
playAgainBtn.classList.add("play-again-btn");
playAgainBtn.style.display = "none";
document.body.appendChild(playAgainBtn);

playAgainBtn.addEventListener("click", () => {
    Gameboard.reset();
    playAgainBtn.style.display = "none";
});

cells.forEach((cell, index) => {
    cell.dataset.index = String(index);

    cell.addEventListener("click", (e) => {
        if (cellsAreLocked) return;
        if (e.target.textContent !== "") return;

        const number = Number(cell.dataset.index);
        console.log(number);

        console.table(Gameboard.firstPlayer);
        console.table(Gameboard.secondPlayer);

        console.log("Winning Locations:")
        console.log(locations)

        /*
        console.log("Situation:")
        console.log(didWin(Gameboard.firstPlayer || Gameboard.secondPlayer));
       */


        if (title.textContent === `${firstPlayer.marker}'s turn (${firstPlayer.name})`) {
            Gameboard.firstPlayer.push(number);
            e.target.textContent = firstPlayer.marker;
            title.textContent = `${secondPlayer.marker}'s turn (${secondPlayer.name})`;

            if (didWin(Gameboard.firstPlayer)) {
                title.textContent = `${firstPlayer.name} (${firstPlayer.marker}) has won!`;
                cellsAreLocked = true;
                playAgainBtn.style.display = "block";
                return;
            }

        } else {
            Gameboard.secondPlayer.push(number);
            e.target.textContent = secondPlayer.marker;
            title.textContent = `${firstPlayer.marker}'s turn (${firstPlayer.name})`;

            if (didWin(Gameboard.secondPlayer)) {
                title.textContent = `${secondPlayer.name} (${secondPlayer.marker}) has won!`;
                cellsAreLocked = true;
                playAgainBtn.style.display = "block";
                return;
            }
        }

        // checking whether the game is draw or not
        if (Gameboard.firstPlayer.length + Gameboard.secondPlayer.length === 9) {
            title.textContent = "Draw!";
            cellsAreLocked = true;
            playAgainBtn.style.display = "block";
        }
    });
});