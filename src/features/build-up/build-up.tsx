import { getPlayerPosition } from "./getPlayerPosition"
import { useDraggablePlayers } from "./useDraggablePlayers"

const BuildUp = () => {
  const { containerRef, positions, makeDraggableProps, bind } = useDraggablePlayers([
    "p1",
    "p2",
    "p3",
  ])

  return (
    <div
      ref={containerRef}
      className="absolute left-0 bottom-0 bg-transparent w-full h-full z-10 bg-green-200 border border-red-500"
      {...bind}
    >
      {positions.map((player) => (
        <div
          key={player.id}
          className="w-10 h-10 bg-blue-700 rounded-full absolute cursor-grab flex items-center justify-center text-white"
          style={{
            left: `calc(${player.left}% - 20px)`, // минус радиус для центрирования
            bottom: `calc(${player.bottom}% - 20px)`,
          }}
          {...makeDraggableProps(player.id)}
        >
          {getPlayerPosition(player.left, player.bottom)}
        </div>
      ))}

      <div className="absolute top-[200px] left-[-300px] bg-white p-2 rounded shadow text-xs font-mono">
        {positions.map((p) => (
          <div key={p.id}>
            {p.id}: left {p.left.toFixed(1)}%, bottom {p.bottom.toFixed(1)}%
          </div>
        ))}
      </div>
    </div>
  )
}

export { BuildUp }
