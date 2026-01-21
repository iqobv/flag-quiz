interface QuizResultTextVariantsType {
	title: string;
	description: string;
}

export const QUIZ_RESULT_TEXT_VARIANTS: {
	[key: number]: QuizResultTextVariantsType;
} = Object.freeze({
	100: {
		title: 'Excellent Job!',
		description: 'You nailed it! Perfect score!',
	},
	80: {
		title: 'Great Work!',
		description: 'You did really well!',
	},
	50: {
		title: 'Good Effort!',
		description: 'You have a decent understanding.',
	},
	30: {
		title: 'Needs Improvement!',
		description: 'Keep practicing to get better.',
	},
	0: {
		title: 'Keep Trying!',
		description: "Practice makes perfect. Don't give up!",
	},
});
