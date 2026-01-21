'use client';

import { Button } from '@/components/ui';
import { useQuizStore } from '@/store';
import { IQuizOption } from '@/types';
import { useState } from 'react';
import styles from './QuizGame.module.scss';
import QuizGameItem from './QuizGameItem/QuizGameItem';
import QuizGameProgress from './QuizGameProgress/QuizGameProgress';

const QuizGame = () => {
	const [showNextButton, setShowNextButton] = useState(false);
	const [selectedOption, setSelectedOption] = useState<IQuizOption | null>(
		null,
	);

	const currentQuestionIndex = useQuizStore(
		(state) => state.currentQuestionIndex,
	);
	const totalQuestions = useQuizStore((state) => state.totalQuestions);
	const currentQuestion = useQuizStore(
		(state) => state.quizData![state.currentQuestionIndex],
	);
	const setCurrentQuestion = useQuizStore((state) => state.setCurrentQuestion);
	const endQuiz = useQuizStore((state) => state.endQuiz);

	const isLastQuestion = currentQuestionIndex + 1 === totalQuestions;

	const handleClickNext = () => {
		if (isLastQuestion) {
			endQuiz();
		} else {
			setCurrentQuestion(currentQuestionIndex + 1);
		}
		setSelectedOption(null);
		setShowNextButton(false);
	};

	if (!currentQuestion) {
		return <div>Loading...</div>;
	}

	return (
		<div className={styles['quiz-game']}>
			<QuizGameProgress />
			<div className={styles['quiz-game__content']}>
				<QuizGameItem
					currentQuestion={currentQuestion}
					setShowNextButton={setShowNextButton}
					selectedOption={selectedOption}
					setSelectedOption={setSelectedOption}
				/>
				<Button
					onClick={handleClickNext}
					disabled={!showNextButton}
					className={styles['quiz-game__next-button']}
					style={{
						visibility: showNextButton ? 'visible' : 'hidden',
					}}
				>
					Next
				</Button>
			</div>
		</div>
	);
};

export default QuizGame;
