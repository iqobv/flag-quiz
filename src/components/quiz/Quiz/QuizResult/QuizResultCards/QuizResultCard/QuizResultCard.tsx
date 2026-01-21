'use client';

import type { QuizResultCard as QuizResultCardType } from '../quizResultCardsItems';
import styles from './QuizResultCard.module.scss';

interface QuizResultCardProps {
	card: QuizResultCardType;
}

const QuizResultCard = ({ card }: QuizResultCardProps) => {
	return (
		<div className={styles['quiz-result-card']}>
			<div className={styles['quiz-result-card__header']}>
				{<card.icon size={24} />}
				<h3 className={styles['quiz-result-card__title']}>{card.title}</h3>
			</div>
			<p className={styles['quiz-result-card__value']}>{card.value}</p>
		</div>
	);
};

export default QuizResultCard;
