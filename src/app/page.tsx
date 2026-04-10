"use client"
import { useState } from 'react';

import AnalyseTools from "@/component/analyseTools";
import Board from "@/component/board";
import { Chess as ChessGame } from 'chess.js';

import Chess from '@/model/chess';

export default function Home() {

    const PGN = `[Event "Live Chess"]
        [Site "Chess.com"]
        [Date "2026.04.08"]
        [Round "?"]
        [White "MonkeyA7"]
        [Black "MATHIP6"]
        [Result "0-1"]
        [TimeControl "300"]
        [WhiteElo "384"]
        [BlackElo "395"]
        [Termination "MATHIP6 a gagné par échec et mat"]
        [ECO "C00"]
        [EndTime "19:17:23 GMT+0000"]
        [Link "https://www.chess.com/game/live/167042773292?move=0"]

        1. e4 e6 2. Qh5 Nf6 3. Qe5 d6 4. Qf4 e5 5. Bb5+ Bd7 6. Bxd7+ Nbxd7 7. Qe3 d5 8.
        f3 d4 9. Qb3 b6 10. d3 a5 11. Nd2 c6 12. Nc4 b5 13. Nd2 a4 14. Qa3 Bxa3 15. bxa3
        O-O 16. Nh3 Nc5 17. O-O Qe7 18. c4 Nxd3 19. Bb2 Nxb2 20. Rfb1 Qxa3 21. Ng5 Nxc4
        22. Rc1 Nxd2 23. Rxc6 Rac8 24. Rb6 Rc1+ 25. Rxc1 Qxc1+ 26. Kf2 Qf1+ 27. Kg3 h6
        28. Nh3 g5 29. Rxf6 Kg7 30. Rf5 Kg6 31. Rxe5 f5 32. Rxb5 f4+ 33. Kg4 h5# 0-1`;

    const chessGame = new ChessGame();
    chessGame.loadPgn(PGN);
    const moves = chessGame.history();

    const [chess, setChess] = useState(new Chess(moves, 0));

    const handlePositionChange = (position: number) => {
        setChess(new Chess(moves, position));
    };

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-neutral-900">
            <main className="flex flex-1 flex-col items-center justify-between sm:items-start">
                <div className="flex justify-around gap-3">
                    <Board chess={chess} />
                    <AnalyseTools chess={chess} onPositionChange={handlePositionChange} />
                </div>
            </main>
        </div>
    );
}
