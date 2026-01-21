'use client';

import { Button } from '@/components/ui';
import { REGIONS } from '@/constants';
import { useQuizStore } from '@/store';
import { TRegion } from '@/types';

interface StartQuizButtonProps {
	buttonLabel?: React.ReactNode;
	selectedRegion?: TRegion;
}

const StartQuizButton = ({
	buttonLabel = 'Start Quiz',
	selectedRegion = REGIONS.WORLD,
}: StartQuizButtonProps) => {
	const startQuiz = useQuizStore((state) => state.startQuiz);
	const resetQuiz = useQuizStore((state) => state.resetQuiz);
	const setLoading = useQuizStore((state) => state.setIsLoading);

	const handleStartQuiz = async () => {
		resetQuiz();
		setLoading(true);
		const response = await fetch(`/api/quiz?region=${selectedRegion}`);
		const data = await response.json();
		startQuiz(data);
		setLoading(false);
	};

	return <Button onClick={handleStartQuiz}>{buttonLabel}</Button>;
};

export default StartQuizButton;
