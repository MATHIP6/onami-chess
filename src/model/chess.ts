import { Chess as ChessGame } from 'chess.js';

export default class Chess {
    public moves: string[];
    public currentPosition: number;

    constructor(moves: string[], currentPosition: number) {
        this.moves = moves;
        this.currentPosition = currentPosition;
    }

    isWhiteTurn(): boolean {
        return (this.currentPosition % 2) == 0;
    }

    fen(): string {
        const chess = new ChessGame();
        for (let i = 0; i < this.currentPosition; i++) {
            chess.move(this.moves[i]);
        }
        return chess.fen();
    }
}
