import type { ReactNode } from "react";

interface PositionCoordinatesProps<T> {
  data: T;
  render: (data: T) => ReactNode;
  className?: string;
}

const PositionCoordinates = <T,>({
  data,
  render,
  className = "absolute top-[200px] left-[-300px] bg-white p-2 rounded shadow text-xs font-mono"
}: PositionCoordinatesProps<T>) => {
  return (
    <div className={className}>
      {render(data)}
    </div>
  );
};

export { PositionCoordinates };
