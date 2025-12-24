import Shuffle from 'shufflejs'
import { AvailabilityService } from './availability-service.ts'
import { type Establishment } from './establishment.ts'
import { AvailabilityModule } from './modules/availability.ts'
import { FilterModule } from './modules/filters/filter.ts'
import { FiltersManager } from './modules/filters/filters-manager.ts'
import { SortModule } from './modules/sort/sort-module.ts'
import type { Checker } from './types/checker.ts'
import { mediator } from './mediator/establishments-mediator'

interface Options {
	api: {
		uuid: string
		baseUrl: string
	}
	Establishment: typeof Establishment
	modules: {
		availability: AvailabilityModule
		filters: FiltersManager
		sort: SortModule
	}
}

export class EstablishmentsList {
	private $list: HTMLElement

	private shuffle: Shuffle

	private $establishments: Establishment[]

	private options: Options

	private showNotAvailableEstablishments: boolean = true

	constructor(grid: string, establishments: string, options: Options) {
		this.$list = document.querySelector(grid) as HTMLElement
		Shuffle.FILTER_ATTRIBUTE_KEY = 'categories'

		this.shuffle = new Shuffle(this.$list, {
			itemSelector: establishments,
			gutterWidth: 50,
		})
		const $establishments = [
			...this.$list.querySelectorAll(establishments) as any,
		] as HTMLElement[]
		
		this.options = options
		const service = new AvailabilityService(options.api.baseUrl, options.api.uuid)
		this.$establishments = $establishments.map(
			(establishment) => new this.options.Establishment(establishment, service),
		)


		this.initModules()
	}

	private initModules() {
		this.initAvailabilityModule()
		this.initFiltersModule()
		this.initSortModule()
	}

	private initAvailabilityModule() {
		// List escucha al mediator
		mediator.on('booking-data:changed', (bookingData) => {
			this.$establishments.forEach((establishment) => {
				establishment.fetchPrice(bookingData)
			})
		})

		mediator.on('availability:changed', (showNotAvailable) => {
			this.showNotAvailableEstablishments = showNotAvailable
		})
	}

	private initFiltersModule() {		
		// List escucha al mediator
		mediator.on('filters:changed', (checker) => {
			this.filter(checker)
		})
	}

	private filter(runChecker: Checker) {
		this.shuffle.filter((establishment: HTMLElement) => {
			const available = establishment.getAttribute('data-available')
			if (!this.showNotAvailableEstablishments && available === 'false')
				return false
			return runChecker(establishment)
		})
	}

	private initSortModule() {
		// List escucha al mediator
		mediator.on('sort:changed', (sort) => {
			this.sort(sort)
		})
	}

	private sort(sort: string) {
		this.shuffle.sort({
			by: (element) => element.getAttribute(`data-${sort}`)?.toLowerCase(),
		})
	}
}
