'use client';

import { useQuizStore } from '@/store';

export const useAccuracy = () => {
	const score = useQuizStore((state) => state.score);
	const totalQuestions = useQuizStore((state) => state.totalQuestions);

	const percentage = totalQuestions ? (score / totalQuestions) * 100 : 0;
	const safePercentage = Math.min(Math.max(percentage, 0), 100);

	return {
		percentage,
		safePercentage,
		formatted: safePercentage.toFixed(2) + '%',
		score,
		totalQuestions,
	};
};
