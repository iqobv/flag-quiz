'use client';

import StartQuizButton from '../StartQuizButton/StartQuizButton';
import styles from './StartQuiz.module.scss';

const StartQuiz = () => {
	return (
		<div className={styles['start-quiz']}>
			<StartQuizButton buttonLabel="Start Quiz" />
		</div>
	);
};

export default StartQuiz;
