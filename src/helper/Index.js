export const formatViews = (views) => {

	if (views > 1000000000) return (views / 1000000000).toFixed(1) + "B views";
	if (views > 1000000) return (views / 1000000).toFixed(1) + "M views";
	if (views > 1000) return (views / 1000).toFixed(1) + "K views";
	return views + " views";
};

export const formatDuration = (duration) => {
	const hrs = Math.floor(duration / 3600);
	const min = Math.floor((duration % 3600) / 60);
	const sec = Math.floor(duration % 60);

	if (hrs > 0) {
		return [
			hrs,
			min?.toString()?.padStart(2, "0"),
			sec?.toString()?.padStart(2, "0"),
		].join(":");
	}
	return [min, sec?.toString()?.padStart(2, "0")].join(":");
};
