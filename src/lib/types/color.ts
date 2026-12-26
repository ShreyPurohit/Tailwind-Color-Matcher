export interface TailwindColor {
	name: string;
	hex: string;
	className: string;
	/** Set when the color needs a newer release than Tailwind CSS v4.0 */
	minVersion?: string;
}

export interface ColorMatch {
	color: TailwindColor;
	distance: number;
	similarity: number;
}

export interface ColorMatchProps {
	originalColor: string;
	match: ColorMatch;
}
