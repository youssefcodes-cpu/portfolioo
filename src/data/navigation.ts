export interface NavColumn {
  left: string
  top: string
  links: readonly { label: string; target: string; spacing: string }[]
}

export const navColumns: readonly NavColumn[] = [
  { left: '7', top: '10.5', links: [
    { label: 'HOME', target: 'stage', spacing: '-1.966' },
    { label: 'SERVICES', target: 'services', spacing: '-1.139' },
    { label: 'PORTFOLIO', target: 'portfolio', spacing: '-0.816' },
  ] },
  { left: '117', top: '10.5', links: [
    { label: 'ABOUT', target: 'about', spacing: '-1.399' },
    { label: 'PROCESS', target: 'process', spacing: '-1.083' },
    { label: 'WEB APPLICATIONS', target: 'services', spacing: '-0.581' },
  ] },
  { left: '241', top: '10.5', links: [
    { label: 'RESOURCES', target: 'process', spacing: '-1.152' },
    { label: 'CONTACT', target: 'contact', spacing: '-1.154' },
  ] },
]
