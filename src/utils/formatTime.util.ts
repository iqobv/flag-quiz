export const formatTime = (timeInSeconds: number): string => {
	const minutes = Math.floor(timeInSeconds / 60);
	const seconds = timeInSeconds % 60;
	const formattedTime = `${minutes}m ${seconds}s`;

	return formattedTime;
};
