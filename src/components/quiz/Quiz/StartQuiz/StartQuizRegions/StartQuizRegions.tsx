'use client';

import { Button } from '@/components/ui';
import { REGIONS } from '@/constants';
import { TRegion } from '@/types';
import { capitalize } from '@/utils';
import styles from './StartQuizRegions.module.scss';

interface StartQuizRegionsProps {
	setSelectedRegion: (region: TRegion) => void;
	selectedRegion: TRegion;
}

const StartQuizRegions = ({
	setSelectedRegion,
	selectedRegion,
}: StartQuizRegionsProps) => {
	const handleRegionSelect = (region: TRegion) => {
		if (region === selectedRegion) return;

		setSelectedRegion(region);
	};

	return (
		<div className={styles['start-quiz-regions']}>
			{Object.values(REGIONS).map((region) => (
				<Button
					style={{ flexGrow: 1 }}
					variant={region === selectedRegion ? 'primary' : 'secondary'}
					key={region}
					onClick={() => handleRegionSelect(region)}
				>
					{capitalize(region)}
				</Button>
			))}
		</div>
	);
};

export default StartQuizRegions;
