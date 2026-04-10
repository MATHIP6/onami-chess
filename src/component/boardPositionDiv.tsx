import Chess from '@/model/chess';
import { GrLinkNext, GrLinkPrevious } from 'react-icons/gr';
import { TbPlayerTrackNextFilled, TbPlayerTrackPrevFilled } from 'react-icons/tb';

export default function BoardPositionDiv({
    chess,
    onPositionChange
}: {
    chess: Chess;
    onPositionChange: (position: number) => void
}) {

    const handleFirst = () => {
        onPositionChange(0);
    };

    const handlePrev = () => {
        if (chess.currentPosition > 0) {
            onPositionChange(chess.currentPosition - 1);
        }
    };

    const handleNext = () => {
        if (chess.currentPosition < chess.moves.length) {
            onPositionChange(chess.currentPosition + 1);
        }
    };

    const handleLast = () => {
        onPositionChange(chess.moves.length);
    };

    return (
        <div className="flex justify-around pt-3 border-t-2 border-t-neutral-400">
            <button onClick={handleFirst} className="bg-neutral-700 rounded-lg p-3 cursor-pointer hover:bg-neutral-600"><TbPlayerTrackPrevFilled size={20} /></button>
            <button onClick={handlePrev} className="bg-neutral-700 rounded-lg p-3 px-4 cursor-pointer hover:bg-neutral-600 "><GrLinkPrevious size={20} /></button>
            <button onClick={handleNext} className="bg-neutral-700 rounded-lg p-3 px-4 cursor-pointer hover:bg-neutral-600"><GrLinkNext size={20} /></button>
            <button onClick={handleLast} className="bg-neutral-700 rounded-lg p-3 cursor-pointer hover:bg-neutral-600"><TbPlayerTrackNextFilled size={20} /></button>
        </div>
    )
}
