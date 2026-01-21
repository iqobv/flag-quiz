'use client';

import { useQuizStore } from '@/store';
import styles from './Quiz.module.scss';
import QuizGame from './QuizGame/QuizGame';
import QuizResult from './QuizResult/QuizResult';
import StartQuiz from './StartQuiz/StartQuiz';

const Quiz = () => {
	const isStarted = useQuizStore((state) => state.quizStarted);
	const isEnded = useQuizStore((state) => state.quizEnded);
	const isLoading = useQuizStore((state) => state.isLoading);

	return (
		<div className={styles['quiz']}>
			{!isStarted && !isEnded && !isLoading && <StartQuiz />}
			{isStarted && <QuizGame />}
			{isEnded && <QuizResult />}
			{isLoading && <p>Loading...</p>}
		</div>
	);
};

export default Quiz;
