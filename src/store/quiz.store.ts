import { IQuiz } from '@/types';
import { create } from 'zustand';

interface QuizStoreState {
	quizStarted: boolean;
	quizEnded: boolean;
	currentQuestionIndex: number;
	score: number;
	totalQuestions: number;
	quizData: IQuiz[] | null;
	isLoading: boolean;
	startTime: number;
	endTime: number;
}

interface QuizStoreActions {
	startQuiz: (data: IQuiz[]) => void;
	endQuiz: () => void;
	setCurrentQuestion: (newIndex: number) => void;
	incrementScore: () => void;
	resetQuiz: () => void;
	setIsLoading: (loading: boolean) => void;
}

export type QuizStoreType = QuizStoreState & QuizStoreActions;

export const useQuizStore = create<QuizStoreType>((set) => ({
	quizStarted: false,
	quizEnded: false,
	currentQuestionIndex: 0,
	score: 0,
	totalQuestions: 10,
	quizData: null,
	isLoading: false,
	startTime: 0,
	endTime: 0,
	startQuiz: (data: IQuiz[]) =>
		set(() => ({
			quizData: data,
			quizStarted: true,
			quizEnded: false,
			currentQuestionIndex: 0,
			score: 0,
			totalQuestions: data.length,
			startTime: Date.now(),
			endTime: 0,
		})),
	endQuiz: () =>
		set(() => ({
			quizEnded: true,
			quizStarted: false,
			endTime: Date.now(),
		})),
	setCurrentQuestion: (newIndex: number) =>
		set(() => ({
			currentQuestionIndex: newIndex,
		})),
	incrementScore: () =>
		set((state) => ({
			score: state.score + 1,
		})),
	resetQuiz: () =>
		set(() => ({
			quizStarted: false,
			quizEnded: false,
			currentQuestionIndex: 0,
			score: 0,
			quizData: null,
			isLoading: false,
			startTime: 0,
			endTime: 0,
		})),
	setIsLoading: (loading: boolean) =>
		set(() => ({
			isLoading: loading,
		})),
}));
