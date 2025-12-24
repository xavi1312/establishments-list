import type { AvailabilityParams } from './availability-service.ts'
import { AvailabilityService } from './availability-service'

const DATA_ATTRIBUTES = {
	available: 'data-available',
	price: 'data-price',
	bookLink: 'data-book-link',
	establishmentId: 'data-id',
}

export class Establishment {
	private $el: HTMLElement

	private establishmentId!: number

	private $price: HTMLElement | null

	private $bookLink!: HTMLLinkElement

	private availabilityService: AvailabilityService

	private availabilityData: any = null

	private states = {
		loading: 'loading',
	}

	constructor(el: HTMLElement, availabilityService: AvailabilityService) {
		this.$el = el

		this.availabilityService = availabilityService

		const establishmentId = el.getAttribute(DATA_ATTRIBUTES.establishmentId)
		this.$price = el.querySelector(`[${DATA_ATTRIBUTES.price}]`)
		const $bookLink = el.querySelector(`[${DATA_ATTRIBUTES.bookLink}]`)

		try {
			this.validateConstructorParams(establishmentId, $bookLink)
			this.establishmentId = Number(establishmentId)
			this.$bookLink = $bookLink! as HTMLLinkElement
		} catch (error) {
			console.error(error)
		}
	}

	async fetchPrice(params: AvailabilityParams) {
		this.setLoading()
		this.availabilityService
			.getAvailability(this.establishmentId, params)
			.then((res) => {
				this.availabilityData = res
				if (this.$price) {
					this.updatePrice(res.price)
				}
				this.updateBookLink('https://www.google.com')
				this.removeNotAvailable()
			})
			.catch((err) => {
				console.error(err)
				this.setNotAvailable()
			})
			.finally(() => {
				this.removeLoading()
			})
	}

	getEstablishmentId(): number {
		return this.establishmentId
	}

	getElement(): HTMLElement {
		return this.$el
	}

	private validateConstructorParams(
		establishmentId: string | null,
		$bookLink: Element | null,
	) {
		if (!establishmentId) {
			throw new Error('Establishment ID is required')
		}

		if (!$bookLink) {
			throw new Error('Book link element is required')
		}
	}

	private updatePrice(price: number) {
		this.$price!.textContent = price.toString()
	}

	private updateBookLink(bookLink: string) {
		this.$bookLink.setAttribute('href', bookLink)
	}

	// States
	private setNotAvailable() {
		this.$el.setAttribute(DATA_ATTRIBUTES.available, 'true')
	}

	private removeNotAvailable() {
		this.$el.setAttribute(DATA_ATTRIBUTES.available, 'false')
	}

	private setLoading() {
		this.$el.classList.add(this.states.loading)
	}

	private removeLoading() {
		this.$el.classList.remove(this.states.loading)
	}
}
