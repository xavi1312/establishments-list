/* eslint-disable max-classes-per-file */
import type { AvailabilityParams } from '../availability-service.ts'

/**
 * AvailabilityModule - Módulo para manejar disponibilidad y datos de reserva
 * Usa el mediator para comunicación con otros módulos
 */

export abstract class AvailabilityModule {
	// Clase abstracta simplificada - los módulos usan mediator directamente
}

import { mediator } from '../mediator/establishments-mediator'

export class AvailabilityModuleExample extends AvailabilityModule {
	// Métodos para simular cambios (para testing)
	simulateBookingDataChange(bookingData: AvailabilityParams): void {
		mediator.notifyBookingDataChanged(bookingData)
	}

	simulateAvailabilityChange(showNotAvailable: boolean): void {
		mediator.notifyAvailabilityChanged(showNotAvailable)
	}
}
