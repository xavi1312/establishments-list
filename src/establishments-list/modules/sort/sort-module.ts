import { mediator } from '../../mediator/establishments-mediator'
import { getElement } from '../../utils/get-element'

export class SortModule {
	private $select: HTMLSelectElement

	constructor(select: string | HTMLSelectElement) {
		this.$select = getElement(select)
		
		// Configurar listener directamente con el mediator
		this.$select.addEventListener('change', (ev) => {
			const target = ev.target as HTMLSelectElement
			mediator.notifySortChanged(target.value)
		})
	}

	// Método on eliminado - ahora usa mediator directamente
}
