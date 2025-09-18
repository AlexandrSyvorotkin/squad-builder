import { useState, useRef } from "react"
import { getPositionCoordinates } from "./getPositionCoordinates"

export type PlayerPosition = { id: string; left: number; bottom: number; position?: string, isChosen: boolean, name: string, img: string } // % позиции центра

import type { Position } from './getPositionCoordinates'

export type InitialPlayer = { id: string; position: Position, name: string, img: string }

export function useDraggablePlayers(initialPlayers: InitialPlayer[]) {
	const [positions, setPositions] = useState<PlayerPosition[]>(
		initialPlayers.map((player) => {
			const coordinates = getPositionCoordinates(player.position)
			return {
				id: player.id,
				position: player.position,
				isChosen: false,
				name: player.name,
				img: player.img,
				...coordinates
			}
		})
	)
	const [draggingId, setDraggingId] = useState<string | null>(null)
	const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
	const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null)
	const [isPositionSwappingActive, setIsPositionSwappingActive] = useState(false)
	const [didDrag, setDidDrag] = useState(false) // 👈 новый флаг
	const containerRef = useRef<HTMLDivElement>(null)

	const handleMouseDown = (id: string, e: React.MouseEvent) => {
		e.preventDefault()
		setDraggingId(id)
		setDidDrag(false) // сброс флага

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
		setDidDrag(true) // 👈 при движении ставим флаг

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

	const onSwitchPlayerPosition = (id: string) => {
		if (didDrag) {
			setDidDrag(false)
			return
		}
		if (!selectedPlayerId) {
			setIsPositionSwappingActive(true)
			// Первый клик - выбираем игрока
			setSelectedPlayerId(id)
			setPositions((prev) =>
				prev.map((p) =>
					p.id === id ? { ...p, isChosen: true } : p
				)
			)
		} else if (selectedPlayerId === id) {
			// Повторный клик на того же игрока - отменяем выбор
			
			setSelectedPlayerId(null)
			setPositions((prev) =>
				prev.map((p) =>
					p.id === id ? { ...p, isChosen: false } : p
				)
			)
		} else {
			// Клик на другого игрока - меняем позиции
			const firstPlayer = positions.find((p) => p.id === selectedPlayerId)
			const secondPlayer = positions.find((p) => p.id === id)
			setIsPositionSwappingActive(true)
			if (firstPlayer && secondPlayer) {
				setPositions((prev) =>
					prev.map((p) => {
						if (p.id === selectedPlayerId) {
							return {
								...p,
								left: secondPlayer.left,
								bottom: secondPlayer.bottom,
								isChosen: false
							}
						}
						if (p.id === id) {
							return {
								...p,
								left: firstPlayer.left,
								bottom: firstPlayer.bottom,
								isChosen: false
							}
						}
						return p
					})
				)
			}
			setSelectedPlayerId(null)
			setTimeout(() => {
				setIsPositionSwappingActive(false)
			}, 500)
		}
	}

	return {
		containerRef,
		positions, // всегда в %
		draggingId,
		onSwitchPlayerPosition,
		isPositionSwappingActive,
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