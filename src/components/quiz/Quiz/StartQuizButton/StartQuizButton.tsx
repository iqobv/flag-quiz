'use client';

import { Button } from '@/components/ui';
import { useQuizStore } from '@/store';

interface StartQuizButtonProps {
	buttonLabel?: React.ReactNode;
}

const StartQuizButton = ({
	buttonLabel = 'Start Quiz',
}: StartQuizButtonProps) => {
	const startQuiz = useQuizStore((state) => state.startQuiz);
	const resetQuiz = useQuizStore((state) => state.resetQuiz);
	const setLoading = useQuizStore((state) => state.setIsLoading);

	const handleStartQuiz = async () => {
		resetQuiz();
		setLoading(true);
		const response = await fetch('/api/quiz');
		const data = await response.json();
		startQuiz(data);
		setLoading(false);
	};

	return <Button onClick={handleStartQuiz}>{buttonLabel}</Button>;
};

export default StartQuizButton;
