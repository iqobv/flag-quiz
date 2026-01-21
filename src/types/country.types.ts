export interface ICountry {
	flags: {
		png: string;
		svg: string;
		alt: string;
	};
	name: {
		common: string;
		official: string;
		nativeName: { [key: string]: { official: string; common: string } };
	};
	region: string;
	unMember: boolean;
}
