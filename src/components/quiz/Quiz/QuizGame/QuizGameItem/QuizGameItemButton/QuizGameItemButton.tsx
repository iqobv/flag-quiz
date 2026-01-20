'use client';

import { IQuizOption } from '@/types';
import styles from './QuizGameItemButton.module.scss';

interface QuizGameItemButtonProps {
	option: IQuizOption;
	handleClick: (option: IQuizOption) => void;
	selectedOption: IQuizOption | null;
	// Додаємо пропс, щоб знати, що на якусь кнопку вже натиснули
	isAnswered: boolean;
}

const QuizGameItemButton = ({
	option,
	handleClick,
	selectedOption,
	isAnswered,
}: QuizGameItemButtonProps) => {
	const getButtonClass = () => {
		if (!isAnswered) return '';

		if (option.isCorrect) {
			return styles['quiz-game-item-button--correct'];
		}

		if (selectedOption?.name === option.name && !option.isCorrect) {
			return styles['quiz-game-item-button--incorrect'];
		}

		return '';
	};

	return (
		<button
			className={`${styles['quiz-game-item-button']} ${getButtonClass()}`}
			onClick={() => handleClick(option)}
			disabled={isAnswered}
		>
			{option.name}
		</button>
	);
};

export default QuizGameItemButton;
