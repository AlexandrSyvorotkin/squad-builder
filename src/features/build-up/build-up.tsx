import { Player } from "../player/player"
import { PositionCoordinates } from "./position-coordinates"
import { useDraggablePlayers, type PlayerPosition, type InitialPlayer } from "./useDraggablePlayers"

const players: InitialPlayer[] = [
  { id: "p1", position: "LB", name: "David Raya", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p2", position: "RB", name: "Jurrien Timber", img: 'https://img.a.transfermarkt.technology/portrait/medium/420243-1702413077.jpg?lm=1' },
  { id: "p3", position: "LCB", name: "William Saliba", img: 'https://img.a.transfermarkt.technology/portrait/medium/435338-1684162833.jpg?lm=1' },
  { id: "p4", position: "RCB", name: "Gabriel", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p5", position: "LM", name: "Eberechi Eze", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p6", position: "RM", name: "Player 6", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p7", position: "LCM", name: "Player 7", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p8", position: "RCM", name: "Player 8", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p9", position: "GK", name: "Player 9", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p10", position: "LS", name: "Player 10", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
  { id: "p11", position: "RS", name: "Player 11", img: 'https://img.a.transfermarkt.technology/portrait/medium/262749-1668168018.jpg?lm=1' },
]

const BuildUp = ({
  orientation
}: {
  orientation: 'vertical' | 'horizontal'
}
) => {  
  const { 
    containerRef, 
    positions, 
    bind, 
    isPositionSwappingActive,
    onSwitchPlayerPosition,
    makeDraggableProps
  } = useDraggablePlayers(players)



  return (
    <div
      ref={containerRef}
      className="absolute left-0 bottom-0 bg-transparent w-full h-full z-10 border border-red-500"
      {...bind}
    >
      {positions.map((player) => (
        <Player
          key={player.id}
          player={player}
          isPositionSwappingActive={isPositionSwappingActive}
          onSwitchPlayerPosition={onSwitchPlayerPosition}
          makeDraggableProps={makeDraggableProps}
          orientation={orientation}
        />
      ))}
      <PositionCoordinates<PlayerPosition[]>
        data={positions}
        render={(positions) => (
          <>
            {positions.map((p) => (
              <div key={p.id}>
                {p.id}: left {p.left.toFixed(1)}%, bottom {p.bottom.toFixed(1)}%
              </div>
            ))}
          </>
        )}
      />
    </div>
  )
}

export { BuildUp }
