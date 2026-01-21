'use client';

import { SkeletonLoader } from '@/components/ui';
import { useQuizStore } from '@/store';
import { IQuiz, IQuizOption } from '@/types';
import Image from 'next/image';
import { useState } from 'react';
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
	const [isLoaded, setIsLoaded] = useState(false);
	const incrementScore = useQuizStore((state) => state.incrementScore);

	const handleSelectOption = (option: IQuizOption) => {
		setSelectedOption(option);
		setShowNextButton(true);

		if (option.isCorrect) {
			incrementScore();
		}
	};

	return (
		<div className={styles['quiz-game-item']} key={currentQuestion.flag}>
			<div className={styles['quiz-game-item__flag-container']}>
				<div
					className={styles['quiz-game-item__skeleton-wrapper']}
					style={{ display: isLoaded ? 'none' : 'flex' }}
				>
					<SkeletonLoader width={320} height={230} />
				</div>

				<Image
					src={currentQuestion.flag}
					key={currentQuestion.flag}
					className={`${styles['quiz-game-item__flag']} ${
						isLoaded ? styles['quiz-game-item__flag--loaded'] : ''
					}`}
					alt="Flag"
					fill
					priority
					sizes="300px"
					onLoad={(event) => {
						if (event.currentTarget.naturalWidth !== 0) {
							setIsLoaded(true);
						}
					}}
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
