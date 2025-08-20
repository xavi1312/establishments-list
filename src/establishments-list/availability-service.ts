export interface AvailabilityParams {
	check_in: string
	check_out: string
	locale: string
	occupancy: {
		adults: number
		children: number[]
	}[]
}

export class AvailabilityService {
	private api: string

	private uuid: string

	constructor(api: string, uuid: string) {
		this.api = api
		this.uuid = uuid
	}

	async getAvailability(
		establishmentId: number,
		params: AvailabilityParams,
	): Promise<{ price: number }> {
		const body = {
			...params,
			establishment_id: establishmentId,
		}
		const response = await fetch(`${this.api}/availability`, {
			method: 'POST',
			body: JSON.stringify(body),
		})
		return response.json()
	}
}
