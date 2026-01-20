'use client';

import { useQuizStore } from '@/store';
import StartQuizButton from '../StartQuizButton/StartQuizButton';
import styles from './QuizResult.module.scss';

const QuizResult = () => {
	const score = useQuizStore((state) => state.score);
	const totalQuestions = useQuizStore((state) => state.totalQuestions);

	return (
		<div className={styles['quiz-result']}>
			<h2 className={styles['quiz-result__title']}>Your Score</h2>
			<p className={styles['quiz-result__score']}>
				{score} out of {totalQuestions}
			</p>
			<StartQuizButton buttonLabel="Try Again" />
		</div>
	);
};

export default QuizResult;
