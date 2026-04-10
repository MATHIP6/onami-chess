import Chess from "@/model/chess";
import BoardPositionDiv from "./boardPositionDiv";

export default function AnalyseTools({
    chess,
    onPositionChange
}: {
    chess: Chess;
    onPositionChange: (position: number) => void
}) {

    return (
        <div className="bg-neutral-800 flex flex-col justify-end rounded-lg">
            <div className="w-56 h-52"></div>
            <BoardPositionDiv chess={chess} onPositionChange={onPositionChange} />
        </div>
    )
}
