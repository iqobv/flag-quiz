import { REGIONS } from '@/constants';
import { ICountry } from '@/types';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	try {
		const region = request.nextUrl.searchParams.get('region');

		const response = await fetch(
			'https://restcountries.com/v3.1/all?fields=name,flags,region,unMember',
		);
		const allCountries = await response.json();

		let filteredCountries: ICountry[] = allCountries.filter(
			(c: ICountry) => c.unMember,
		);

		if (region && region.toLowerCase() !== REGIONS.WORLD.toLowerCase()) {
			filteredCountries = allCountries.filter(
				(c: ICountry) => c.region.toLowerCase() === region.toLowerCase(),
			);
		}

		const shuffled = filteredCountries.sort(() => 0.5 - Math.random());

		const quiz = shuffled.map((country: ICountry) => {
			let distractors = filteredCountries
				.filter(
					(c: ICountry) =>
						c.region === country.region &&
						c.name.common !== country.name.common,
				)
				.sort(() => 0.5 - Math.random())
				.slice(0, 3);

			if (distractors.length < 3) {
				distractors = filteredCountries
					.filter((c: ICountry) => c.name.common !== country.name.common)
					.sort(() => 0.5 - Math.random())
					.slice(0, 3);
			}

			const options = [
				{ name: country.name.common, isCorrect: true },
				...distractors.map((d: ICountry) => ({
					name: d.name.common,
					isCorrect: false,
				})),
			].sort(() => 0.5 - Math.random());

			return {
				flag: country.flags.svg,
				correctAnswer: country.name.common,
				options: options,
			};
		});

		return NextResponse.json(quiz);
	} catch (error: Error | unknown) {
		return NextResponse.json(
			{
				error:
					error instanceof Error ? error.message : 'Failed to fetch countries',
			},
			{ status: 500 },
		);
	}
}
