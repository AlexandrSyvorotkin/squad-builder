import { useState, useRef } from "react"

type PlayerPosition = { id: string; left: number; bottom: number } // % позиции центра

export function useDraggablePlayers(initialPlayers: string[]) {
	const [positions, setPositions] = useState<PlayerPosition[]>(
		initialPlayers.map((id) => ({ id, left: 3.5, bottom: 2.5 }))
	)
	const [draggingId, setDraggingId] = useState<string | null>(null)
	const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
	const containerRef = useRef<HTMLDivElement>(null)

	const handleMouseDown = (id: string, e: React.MouseEvent) => {
		e.preventDefault()
		setDraggingId(id)

		const rect = containerRef.current?.getBoundingClientRect()
		const player = positions.find((p) => p.id === id)
		if (rect && player) {
			const playerPxX = (player.left / 100) * rect.width
			const playerPxY = (player.bottom / 100) * rect.height

			const offsetX = e.clientX - rect.left - playerPxX
			const offsetY = e.clientY - (rect.bottom - playerPxY)
			setDragOffset({ x: offsetX, y: offsetY })
		}
	}

	const handleMouseMove = (e: React.MouseEvent) => {
		if (!draggingId || !containerRef.current) return

		const rect = containerRef.current.getBoundingClientRect()

		// вычисляем новые координаты в пикселях относительно контейнера
		const newPxX = e.clientX - rect.left - dragOffset.x
		const newPxY = rect.height - (e.clientY - rect.top - dragOffset.y)

		// переводим в проценты (от центра)
		const newLeft = (newPxX / rect.width) * 100
		const newBottom = (newPxY / rect.height) * 100

		// clamp 0-100
		const clampedLeft = Math.max(0, Math.min(newLeft, 100))
		const clampedBottom = Math.max(0, Math.min(newBottom, 100))

		setPositions((prev) =>
			prev.map((p) =>
				p.id === draggingId
					? { ...p, left: clampedLeft, bottom: clampedBottom }
					: p
			)
		)
	}

	const handleMouseUp = () => {
		setDraggingId(null)
	}

	return {
		containerRef,
		positions, // всегда в %
		draggingId,
		bind: {
			onMouseMove: handleMouseMove,
			onMouseUp: handleMouseUp,
			onMouseLeave: handleMouseUp,
		},
		makeDraggableProps: (id: string) => ({
			onMouseDown: (e: React.MouseEvent) => handleMouseDown(id, e),
		}),
	}
}