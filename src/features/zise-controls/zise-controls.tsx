import { Button } from "@/shared/ui/button";

const SizeControls = ({
	onAddSize,
	onSubtractSize,
	onResetSize,
	disabledAdd,
	disabledSubtract,
	onSwitchHorizontal,
	disabledSwitchHorizontal,
	disabledSwitchVertical,
	onSwitchVertical,
}: {
	onAddSize: () => void;
	onSubtractSize: () => void;
	onResetSize: () => void;
	disabledAdd?: boolean;
	disabledSubtract?: boolean;
	onSwitchHorizontal: () => void;
	disabledSwitchHorizontal?: boolean;
	disabledSwitchVertical?: boolean;
	onSwitchVertical: () => void;
}) => {
	return (
		<div className='flex items-center justify-center gap-2 pt-2'>
			<Button
				className='h-10'
				onClick={onResetSize}>
				Default
			</Button>
			<Button
				disabled={disabledSubtract}
				className='w-10 h-10'
				onClick={onSubtractSize}>
				-
			</Button>
			<Button
				disabled={disabledAdd}
				className='w-10 h-10'
				onClick={onAddSize}>
				+
			</Button>
			<Button
				disabled={disabledSwitchVertical}
				className='h-10'
				onClick={onSwitchVertical}>
				Vertical
			</Button>
			<Button
				disabled={disabledSwitchHorizontal}
				className='h-10'
				onClick={onSwitchHorizontal}>
				Horizontal
			</Button>
		</div>
	)
}

export { SizeControls };