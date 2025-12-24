export interface MapData {
  id: string
  coordinates: [number, number]
  [key: string]: any // Para datos adicionales
}

export interface MarkerData {
  id: string
  coordinates: [number, number]
  title?: string
  description?: string
  [key: string]: any // Para datos adicionales
}
