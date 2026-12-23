import Tree from "./Tree.js";

// start,end - array of 2 int
export function knightMoves(start, end) {

    const availableMoves = [];

}

function availableMoves(pos) {
    const x = pos[0];
    const y = pos[1];
    const possibleMoves = [
        [x + 1, y + 2],
        [x + 2, y + 1],
        [x + 2, y - 1],
        [x + 1, y - 2],
        [x - 1, y - 2],
        [x - 2, y - 1],
        [x - 2, y + 1],
        [x - 1, y + 2]
    ];

    const result = possibleMoves.filter((pos) => (pos[0] >= 0 && pos[0] < 8) && (pos[1] >= 0 && pos[1] < 8) );

    return result;
}

function availableMovesNumber(pos) {
    if (typeof pos === 'number' && !Number.isNaN(pos)) {
        pos = NumberToPos(pos);
    }

    const arrMoves = availableMoves(pos);

    return arrMoves.map((arrPos) => PosToNumber(arrPos));
}

function PosToNumber(pos) {
    return pos[0] * 10 + pos[1];
}

function NumberToPos(num) {
    return [Math.floor(num / 10), num % 10];
}

function moveRecur(number, searchNumber, tree) {

    if (tree.includes(number) || number == searchNumber) {
        return;
    }

    tree.insert(number);

    //available Moves and traverse the moves
    //every single possible traversing route(path to path) -> one tree

}

// console.log(availableMovesNumber([0, 0]));
console.log(availableMovesNumber(33));