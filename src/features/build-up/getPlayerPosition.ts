export const getPlayerPosition = (left: number, bottom: number) => {
	const TOLERANCE = 10 // допустимое отклонение в процентах

	// Функция для проверки, находится ли значение в пределах допустимого отклонения
	const isInRange = (value: number, target: number) => {
		return value >= target - TOLERANCE && value <= target + TOLERANCE
	}

	// Вратарь
	if (isInRange(left, 50) && bottom <= 10) {
		return 'GK'
	}

	// Защитники (bottom около 20%)
	if (isInRange(bottom, 20)) {
		if (isInRange(left, 15)) return 'LB'
		if (isInRange(left, 35)) return 'LCB'
		if (isInRange(left, 65)) return 'RCB'
		if (isInRange(left, 85)) return 'RB'
	}

	// Полузащитники (bottom около 45%)
	if (isInRange(bottom, 45)) {
		if (isInRange(left, 15)) return 'LM'
		if (isInRange(left, 35)) return 'LCM'
		if (isInRange(left, 65)) return 'RCM'
		if (isInRange(left, 85)) return 'RM'
	}

	// Нападающие (bottom около 75%)
	if (isInRange(bottom, 75)) {
		if (isInRange(left, 35)) return 'LS'
		if (isInRange(left, 65)) return 'RS'
	}

	return '' // если не попадает ни в одну из зон
}