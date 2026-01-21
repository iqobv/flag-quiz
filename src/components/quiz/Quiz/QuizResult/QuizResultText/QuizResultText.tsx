import { useAccuracy } from '../useAccuracy.hook';
import styles from './QuizResultText.module.scss';
import { QUIZ_RESULT_TEXT_VARIANTS } from './quizResultTextVariants';

const QuizResultText = () => {
	const { percentage } = useAccuracy();

	const textKeys = Object.keys(QUIZ_RESULT_TEXT_VARIANTS)
		.map((key) => Number(key))
		.sort((a, b) => b - a);

	let percentageKey = 0;
	for (const key of textKeys) {
		if (percentage >= key) {
			percentageKey = key;
			break;
		}
	}

	const variant = QUIZ_RESULT_TEXT_VARIANTS[percentageKey];

	return (
		<div className={styles['quiz-result-text']}>
			<h2 className={styles['quiz-result-text__title']}>{variant.title}</h2>
			<p className={styles['quiz-result-text__description']}>
				{variant.description}
			</p>
		</div>
	);
};

export default QuizResultText;
