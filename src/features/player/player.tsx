

export function Player({left, bottom, position}: {left: number, bottom: number, position: string}) {
    return (
        <div className="w-12 h-12 bg-red-700 absolute rounded-full cursor-pointer select-none flex items-center justify-center" style={{
            left: `${left}px`,
            bottom: `${bottom}px`
        }}>
            {position}
        </div>
    )
}