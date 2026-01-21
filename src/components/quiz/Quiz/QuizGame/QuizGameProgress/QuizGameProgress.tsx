'use client';

import { Button } from '@/components/ui';
import { useQuizStore } from '@/store';
import { MdArrowLeft } from 'react-icons/md';
import styles from './QuizGameProgress.module.scss';

const QuizGameProgress = () => {
	const totalQuestions = useQuizStore((state) => state.totalQuestions);
	const currentQuestionIndex = useQuizStore(
		(state) => state.currentQuestionIndex,
	);
	const score = useQuizStore((state) => state.score);
	const endQuiz = useQuizStore((state) => state.endQuiz);

	return (
		<div className={styles['quiz-game-progress']}>
			<Button variant="secondary" size="sm" isIcon isRounded onClick={endQuiz}>
				<MdArrowLeft size={24} />
			</Button>
			<div className={styles['quiz-game-progress__score']}>Score: {score}</div>
			<div className={styles['quiz-game-progress__text']}>
				{`${currentQuestionIndex + 1} / ${totalQuestions}`}
			</div>
		</div>
	);
};

export default QuizGameProgress;
