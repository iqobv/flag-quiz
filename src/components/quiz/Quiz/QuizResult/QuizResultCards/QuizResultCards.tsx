'use client';

import { useQuizStore } from '@/store';
import { formatTime } from '@/utils';
import { useAccuracy } from '../useAccuracy.hook';
import QuizResultCard from './QuizResultCard/QuizResultCard';
import styles from './QuizResultCards.module.scss';
import { QUIZ_RESULT_CARDS } from './quizResultCardsItems';

const QuizResultCards = () => {
	const { totalQuestions, formatted } = useAccuracy();

	const startTime = useQuizStore((state) => state.startTime);
	const endTime = useQuizStore((state) => state.endTime);

	const timeTakenInSeconds = Math.floor((endTime - startTime) / 1000);
	const timeTaken = formatTime(timeTakenInSeconds);

	const accuracy = totalQuestions ? formatted : '0%';

	return (
		<div className={styles['quiz-result-cards']}>
			{QUIZ_RESULT_CARDS({ timeTaken, accuracy }).map((card) => (
				<QuizResultCard key={card.title} card={card} />
			))}
		</div>
	);
};

export default QuizResultCards;
