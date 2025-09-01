export const getPlayerPosition = (left: number, bottom: number) => {
	let playerPosition = ''

	if (left < 33.33 && bottom < 33.33) {
		playerPosition = 'LW'
	} else if (left > 66.66 && bottom < 33.33) {
		playerPosition = 'RW'
	}

	return playerPosition
}