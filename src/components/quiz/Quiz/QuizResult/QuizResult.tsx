'use client';

import { Button } from '@/components/ui';
import { useQuizStore } from '@/store';
import StartQuizButton from '../StartQuizButton/StartQuizButton';
import styles from './QuizResult.module.scss';
import QuizResultCards from './QuizResultCards/QuizResultCards';
import QuizResultScore from './QuizResultScore/QuizResultScore';
import QuizResultText from './QuizResultText/QuizResultText';

const QuizResult = () => {
	const reset = useQuizStore((state) => state.resetQuiz);

	return (
		<div className={styles['quiz-result']}>
			<QuizResultText />
			<QuizResultScore />
			<QuizResultCards />
			<StartQuizButton buttonLabel="Try Again" />
			<Button variant="secondary" onClick={reset}>
				Go to Home
			</Button>
		</div>
	);
};

export default QuizResult;
