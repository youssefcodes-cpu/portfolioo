import hiven from '../assets/hiven.webp'
import northline from '../assets/northline.webp'
import sinners from '../assets/sinners.webp'
import sipsy from '../assets/sipsy.webp'
import stitch from '../assets/stitch.webp'

export interface Project {
  name: string
  type: string
  image: string
  link: string
}

export const projects: readonly Project[] = [
  { name: 'Sahara Stitch', type: 'E-Commerce', image: stitch, link: 'https://sahara-stitch-shop.pages.dev/' },
  { name: 'Hiven', type: 'Demo · E-Commerce', image: hiven, link: 'https://hiven-portfolio-site.pages.dev/' },
  { name: 'Sinners', type: 'Demo · E-Commerce', image: sinners, link: 'https://sinner-portfolio-site.pages.dev/' },
  { name: 'Northline', type: 'Demo · Fashion E-Commerce', image: northline, link: 'https://runnaway--portfolio-site.pages.dev/' },
  { name: 'Sipsy', type: 'Demo · E-Commerce', image: sipsy, link: 'https://sipsy--portfolio-site.pages.dev/' },
]
