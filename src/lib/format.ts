const months = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

export function formatDate(value: string) {
	const date = new Date(`${value}T00:00:00Z`);
	const day = date.getUTCDate();
	const suffix =
		day % 10 === 1 && day !== 11
			? 'st'
			: day % 10 === 2 && day !== 12
				? 'nd'
				: day % 10 === 3 && day !== 13
					? 'rd'
					: 'th';
	return `${day}${suffix} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
