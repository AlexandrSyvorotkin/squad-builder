import { Button } from "@/shared/ui/button";

const SizeControls = ({
	onAddSize,
	onSubtractSize,
	onResetSize,
	disabledAdd,
	disabledSubtract,
}: {
	onAddSize: () => void;
	onSubtractSize: () => void;
	onResetSize: () => void;
	disabledAdd?: boolean;
	disabledSubtract?: boolean;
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
		</div>
	)
}

export { SizeControls };