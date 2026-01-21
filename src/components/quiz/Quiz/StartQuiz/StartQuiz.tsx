'use client';

import { REGIONS } from '@/constants';
import { TRegion } from '@/types';
import { useState } from 'react';
import StartQuizButton from '../StartQuizButton/StartQuizButton';
import styles from './StartQuiz.module.scss';
import StartQuizRegions from './StartQuizRegions/StartQuizRegions';

const StartQuiz = () => {
	const [selectedRegion, setSelectedRegion] = useState<TRegion>(REGIONS.WORLD);

	return (
		<div className={styles['start-quiz']}>
			<h1>Flag Quiz</h1>
			<p>Select a region to start the quiz:</p>
			<StartQuizRegions
				selectedRegion={selectedRegion}
				setSelectedRegion={setSelectedRegion}
			/>
			<StartQuizButton
				buttonLabel="Start Quiz"
				selectedRegion={selectedRegion}
			/>
		</div>
	);
};

export default StartQuiz;
