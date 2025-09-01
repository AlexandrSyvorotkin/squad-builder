import type { JSX } from "react"

const CentralCircle = ({ fieldWidth, fieldHeight }: { fieldWidth: number, fieldHeight: number }) => {
    const circleSize = Math.min(fieldWidth, fieldHeight) * 0.4; // 40% от меньшей стороны поля
    
    return <div 
        className="absolute border-2 border-white opacity-50 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ 
            width: `${circleSize}px`, 
            height: `${circleSize}px` 
        }}
    />
}

const CentralLine = () => <div className="absolute w-full h-0.5 bg-white opacity-50 top-1/2 left-0 right-0 mx-auto z-10" />

interface CornerProps {
    side: 'left' | 'right'
}

const Corner = ({ side }: CornerProps) => <div
    className="w-10 h-10"
    style={{
        borderBottom: "2px solid white",
        borderRight: side === 'left' ? "2px solid white" : "none",
        borderLeft: side === 'right' ? "2px solid white" : "none",
        borderRadius: side === 'left' ? '0 0 100%' : '0 100% 0'
    }}
/>

const PenaltyArea = () => <div className="w-1/2 h-1/4 border border-white border-t-0 z-10 relative">
    <div
        className="absolute top-full left-1/2 w-[60px] h-5 border-b border-l border-r border-white transform -translate-x-1/2"
        style={{
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px'
        }}
    />
</div>

const BackgroundLines = ({ lineCount }: { lineCount: number }) => {
    const lines: JSX.Element[] = [];

    

    for (let i = 0; i < lineCount; i++) {
        const top = i * 100;
        lines.push(
            <div
                key={i}
                className="w-full h-12 absolute left-0 bg-green-800 opacity-60"
                style={{ top: `${top}px` }}
            />
        );
    }
    return lines;
}

const Field = ({
    fieldHeight = 1200,
    fieldWidth = 800,
}) => {
    const lineCount = fieldHeight / 100;

    return <div className={` border border-gray-400 bg-green-600 relative`} 
    style={{ height: `${fieldHeight}px`, width: `${fieldWidth}px` }}>
        <CentralCircle fieldWidth={fieldWidth} fieldHeight={fieldHeight} />
        <CentralLine />
        <div className="absolute top-0 left-0 flex w-full h-1/2 justify-between z-10">
            <Corner side="left" />
            <PenaltyArea />
            <Corner side="right" />
        </div>
        <div className="absolute bottom-0 left-0 flex w-full h-1/2 justify-between z-10 transform rotate-180">
            <Corner side="left" />
            <PenaltyArea />
            <Corner side="right" />
        </div>
        {BackgroundLines({ lineCount })}
    </div>
}

export { Field }

