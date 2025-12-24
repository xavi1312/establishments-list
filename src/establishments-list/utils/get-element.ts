export function getElement<T extends Element>(element: string | T): T | null {
  if (typeof element === 'string') {
    return document.querySelector(element) as T | null
  }
  return element
}

export function getElements<T extends Element>(elements: string | T[]): T[] | null {
  if (typeof elements === 'string') {
    return [...document.querySelectorAll(elements) as unknown as T[]]
  }
  return elements
}