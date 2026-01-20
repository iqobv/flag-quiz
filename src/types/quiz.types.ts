import { IQuizOption } from './quizOption.types';

export interface IQuiz {
	flag: string;
	correctAnswer: string;
	options: IQuizOption[];
}
