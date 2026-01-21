'use client';

import { useAccuracy } from '../useAccuracy.hook';
import styles from './QuizResultScore.module.scss';

const CIRCLE_RADIUS = 45;

const QuizResultScore = () => {
	const { score, totalQuestions, safePercentage } = useAccuracy();

	const roundedPercentage = totalQuestions ? Math.round(safePercentage) : 0;

	const circumference = Math.round(2 * Math.PI * CIRCLE_RADIUS);
	const offset = circumference - (roundedPercentage / 100) * circumference;

	return (
		<div className={styles['quiz-result-score']}>
			<svg width="150" height="150" viewBox="0 0 100 100">
				<circle
					className={styles['quiz-result-score__progress-bg']}
					cx="50"
					cy="50"
					r={CIRCLE_RADIUS}
				></circle>
				<circle
					className={styles['quiz-result-score__progress-bar']}
					cx="50"
					cy="50"
					r={CIRCLE_RADIUS}
					style={{ strokeDashoffset: offset, strokeDasharray: circumference }}
				></circle>
			</svg>
			<span className={styles['quiz-result-score__text']}>
				{score} / {totalQuestions}
			</span>
		</div>
	);
};

export default QuizResultScore;
