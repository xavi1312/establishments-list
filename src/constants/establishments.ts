import type { Establishment } from '../types/Establishment.ts'

export const ESTABLISHMENTS: Establishment[] = [
	{
		id: 1,
		price: 100,
		rate: 4.5,
		location: 'Paris',
		name: 'Hotel number 1',
		available: true,
	},
	{
		id: 2,
		price: 140,
		rate: 6.5,
		location: 'Paris',
		name: 'Hotel number 2',
		available: true,
	},
	{
		id: 3,
		price: 110.3,
		rate: 3.5,
		location: 'Paris',
		name: 'Hotel number 3',
		available: false,
	},
	{
		id: 4,
		price: 1000.5,
		rate: 9.5,
		location: 'Madrid',
		name: 'Hotel number 4',
		available: true,
	},
]