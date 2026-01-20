'use client';

import { useQuizStore } from '@/store';
import { IQuiz, IQuizOption } from '@/types';
import Image from 'next/image';
import styles from './QuizGameItem.module.scss';
import QuizGameItemButton from './QuizGameItemButton/QuizGameItemButton';

interface QuizGameItemProps {
	currentQuestion: IQuiz;
	selectedOption: IQuizOption | null;
	setSelectedOption: (option: IQuizOption) => void;
	setShowNextButton: (show: boolean) => void;
}

const QuizGameItem = ({
	currentQuestion,
	selectedOption,
	setSelectedOption,
	setShowNextButton,
}: QuizGameItemProps) => {
	const incrementScore = useQuizStore((state) => state.incrementScore);

	const handleSelectOption = (option: IQuizOption) => {
		setSelectedOption(option);
		setShowNextButton(true);

		if (option.isCorrect) {
			incrementScore();
		}
	};

	return (
		<div className={styles['quiz-game-item']}>
			<div className={styles['quiz-game-item__flag-container']}>
				<Image
					src={currentQuestion.flag}
					className={styles['quiz-game-item__flag']}
					alt="Flag"
					width={300}
					height={200}
				/>
			</div>
			<div className={styles['quiz-game-item__options']}>
				{currentQuestion.options.map((option) => (
					<QuizGameItemButton
						key={option.name}
						option={option}
						handleClick={handleSelectOption}
						selectedOption={selectedOption}
						isAnswered={selectedOption !== null}
					/>
				))}
			</div>
		</div>
	);
};

export default QuizGameItem;
