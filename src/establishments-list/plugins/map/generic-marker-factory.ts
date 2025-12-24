import type { MapData } from './types/map-data'
import type { GenericMarkerOptions } from './generic-marker'
import { GenericMarker } from './generic-marker'

export class GenericMarkerFactory<T extends MapData = MapData> {
  private defaultOptions: GenericMarkerOptions

  constructor(defaultOptions: GenericMarkerOptions = {}) {
    this.defaultOptions = {
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      className: 'generic-marker',
      ...defaultOptions
    }
  }

  createMarker(data: T, options: GenericMarkerOptions = {}): GenericMarker<T> {
    const mergedOptions = { ...this.defaultOptions, ...options }
    return new GenericMarker(data, mergedOptions)
  }

  updateDefaultOptions(options: Partial<GenericMarkerOptions>): void {
    this.defaultOptions = { ...this.defaultOptions, ...options }
  }

  getDefaultOptions(): GenericMarkerOptions {
    return { ...this.defaultOptions }
  }
}
