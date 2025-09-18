import { getPlayerPosition } from "../build-up/getPlayerPosition";
import type { PlayerPosition } from "../build-up/useDraggablePlayers";

interface PlayerProps {
  player: PlayerPosition;
  isPositionSwappingActive: boolean;
  onSwitchPlayerPosition: (id: string) => void;
  makeDraggableProps: (id: string) => {
    onMouseDown: (e: React.MouseEvent) => void;
  };
  orientation: 'vertical' | 'horizontal';
}

const Player = ({
  player,
  isPositionSwappingActive,
  onSwitchPlayerPosition,
  makeDraggableProps,
  orientation
}: PlayerProps) => {
  const playerOrientation = orientation === 'horizontal' ? 'rotate-270' : ''
  const isPositionSwapActive = isPositionSwappingActive ? "transition-all duration-500 ease-in-out" : ""
  return (
    <div
      key={player.id}
      className={
        `${
          player.isChosen ? "bg-yellow-500" : "bg-blue-700"
        } w-10 h-10 hover:bg-red-500 rounded-full absolute cursor-grab flex items-center justify-center text-white ` +
        `${isPositionSwapActive} ${playerOrientation}`
      }
      style={{
        left: `calc(${player.left}% - 20px)`,
        bottom: `calc(${player.bottom}% - 20px)`,
        transform: player.isChosen ? "scale(1.2)" : "scale(1)",
      }}
      onClick={() => onSwitchPlayerPosition(player.id)}
      {...makeDraggableProps(player.id)}
    >
      {getPlayerPosition(player.left, player.bottom)}
      <div className="text-xs w-10 h-10 flex items-center justify-center absolute bottom-[-30px] left-0 text-nowrap">
        {player.name}
      </div>
      {/* <div className="absolute bottom-10 left-2 w-8 h-10 ">
        <img src={player.img} alt={player.name} className="w-full h-full" />
      </div> */}
    </div>
  );
};

export { Player };
