export interface Service {
  number: string
  title: string
  copy: string
}

export const services: readonly Service[] = [
  { number: '01', title: 'Web Design', copy: 'Clear visual direction, thoughtful typography, and layouts built around how your audience actually moves.' },
  { number: '02', title: 'Development', copy: 'Fast, accessible builds made with clean code and no unnecessary tooling or visual clutter.' },
  { number: '03', title: 'E-Commerce', copy: 'Distinct storefronts that make products easy to find and buying feel effortless.' },
]
