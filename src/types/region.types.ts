import { REGIONS } from '@/constants';

export type TRegion = (typeof REGIONS)[keyof typeof REGIONS];
