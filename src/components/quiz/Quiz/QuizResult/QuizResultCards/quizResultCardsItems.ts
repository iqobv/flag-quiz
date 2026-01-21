import { IconType } from 'react-icons';
import { FiTarget } from 'react-icons/fi';
import { MdAvTimer } from 'react-icons/md';

export interface QuizResultCard {
	title: string;
	value: string | number;
	icon: IconType;
}

export const QUIZ_RESULT_CARDS = ({
	timeTaken,
	accuracy,
}: {
	timeTaken: string;
	accuracy: string;
}): QuizResultCard[] => [
	{
		title: 'Time Taken',
		value: timeTaken,
		icon: MdAvTimer,
	},
	{
		title: 'Accuracy',
		value: accuracy,
		icon: FiTarget,
	},
];
