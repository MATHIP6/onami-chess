import { useEffect, useState } from 'react';
import { Chessboard, ChessboardOptions } from 'react-chessboard';
import axios from 'axios';
import Chess from '@/model/chess';
import { Square } from 'chess.js';

export default function Board({ chess }: { chess: Chess }) {


    const [bestMove, setBestMove] = useState("");

    const position = chess.fen();
    const options: ChessboardOptions = {
        position: position,
        arrows: [{
            startSquare: bestMove.substring(0, 2) as Square,
            endSquare: bestMove.substring(2, 4) as Square,
            color: 'rgb(0, 128, 0)'
        }]
    }

    useEffect(() => {
        axios.get(`https://lichess.org/api/cloud-eval?fen=${chess.fen()}`).then((res) => {
            const bestMoves: string = res.data.pvs[0].moves;
            console.log(res.data.pvs[0].moves);
            setBestMove(bestMoves.split(" ")[0])
        })
    }, [chess]);

    return (
        <div className='bg-neutral-800 w-3/4 rounded-lg flex justify-center'>
            <div className='w-3/4'>
                <Chessboard options={options} />
            </div>
        </div>
    );
}
