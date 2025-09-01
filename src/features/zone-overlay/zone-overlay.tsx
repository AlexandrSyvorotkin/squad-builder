const ZoneOverlay = () => {
	return (
		<>
			{/* Goalkeeper zone */}
			<div className='absolute bottom-0 flex justify-center items-center left-0 w-full h-[12.5%] bg-transparent'>
				<div className='w-1/2 h-full bg-red-500 opacity-50' />
			</div>

			{/* Defensive zone */}
			<div className='absolute bottom-[12.5%] left-0 w-full h-[18.75%] bg-blue-500 opacity-50'>
				<div className='w-1/4 h-2/3 bg-blue-500 absolute bottom-[-66%] left-0'/>
				<div className='w-1/4 h-2/3 bg-blue-500 absolute bottom-[-66%] left-3/4'/>
			</div>

			{/* Midfield zone */}
			<div className='absolute bottom-[31%] left-0 w-full h-[37.5%] bg-yellow-500 opacity-50' />

			{/* Attacking zone */}
			<div className='absolute bottom-[68.5%] left-0 w-full h-[18.75%] bg-red-500 opacity-50' />
		</>
	)
}

export { ZoneOverlay }