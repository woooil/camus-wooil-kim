/** Niigata, drawn by hand and only roughly right: places are latitude and longitude. */
const river = [
	[37.888, 139.012], [37.9, 139.024], [37.9065, 139.0342], [37.9105, 139.0415], [37.914, 139.0472],
	[37.918, 139.0517], [37.9222, 139.0552], [37.9262, 139.0582], [37.931, 139.0602], [37.945, 139.061]
];

const roads = [
	// Over the bridge, from the old town to the station.
	[[37.9262, 139.0405], [37.9226, 139.0468], [37.9191, 139.0531], [37.9155, 139.0588], [37.9127, 139.0612]],
	// Along each bank.
	[[37.9005, 139.0205], [37.9135, 139.0415], [37.9205, 139.0497], [37.9275, 139.0545], [37.94, 139.057]],
	[[37.896, 139.03], [37.9075, 139.0465], [37.9146, 139.0545], [37.9225, 139.0601], [37.94, 139.0655]],
	// The big ones to the south and the east.
	[[37.9, 139.032], [37.9062, 139.0545], [37.9085, 139.07], [37.913, 139.1]],
	[[37.937, 139.0585], [37.9255, 139.0655], [37.9155, 139.0705], [37.902, 139.073], [37.885, 139.0745]],
	[[37.9225, 139.0601], [37.9202, 139.0693], [37.9195, 139.1]],
	// The arcades.
	[[37.9165, 139.0375], [37.9222, 139.0452], [37.929, 139.0515]]
];

const railway = [[37.896, 139.01], [37.9045, 139.0385], [37.9092, 139.053], [37.9117, 139.0613], [37.914, 139.0705], [37.92, 139.1]];

// The square the walks fit in. Longitude is squeezed by the cosine of the latitude.
const north = 37.9276;
const west = 139.0412;
const height = 0.0224;
const width = height / Math.cos((37.9 * Math.PI) / 180);

/** Where a place falls in that square, as percentages. Can be outside of 0 to 100. */
export const project = ([latitude, longitude]: number[]) => ({
	x: ((longitude - west) / width) * 100,
	y: ((north - latitude) / height) * 100
});

const round = (n: number) => Math.round(n * 10) / 10;

/** A line that bends smoothly at each place. */
function line(places: number[][]) {
	const points = places.map(project);
	const bends = points.slice(1, -1).map((point, i) => {
		const next = points[i + 2];
		const end = i === points.length - 3 ? next : { x: (point.x + next.x) / 2, y: (point.y + next.y) / 2 };
		return `Q${round(point.x)} ${round(point.y)} ${round(end.x)} ${round(end.y)}`;
	});
	return `M${round(points[0].x)} ${round(points[0].y)}${bends.join('')}`;
}

export const town = { river: line(river), roads: roads.map(line).join(''), railway: line(railway) };
