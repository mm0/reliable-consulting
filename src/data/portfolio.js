export const categories = ['Platform', 'Apps', 'Startups', 'Open source']

const left = [
  { slug: 'allstate-protection-plans', logo: '/img/portfolio/allstate_app.png', alt: 'Allstate Protection Plans', title: 'Software Engineer, DevOps', tags: ['Platform'], desc: 'Previously SquareTrade. Extended warranty and protection plan services for consumer electronics and appliances.' },
  { slug: 'cloudoptimizer', logo: '/img/portfolio/logos/cloudoptimizer.png', alt: 'CloudOptimizer', title: 'Software Engineer, DevOps', tags: ['Platform'], desc: 'Public comparison site for cloud providers.' },
  { slug: 'tradesy', logo: '/img/portfolio/logos/tradesy2x.png', alt: 'Tradesy', title: 'Software Engineer, DevOps', tags: ['Platform', 'Startups'], desc: 'As member of the infrastructure team at Tradesy, I was able to ensure the company remained stable and available during a period of high growth.' },
  { slug: 'prolific', logo: '/img/portfolio/logos/prolific.png', alt: 'Prolific Interactive', title: 'Software Engineer', tags: ['Apps'], desc: 'At Prolific Interactive, then a fledgling digital agency, I held the role of Senior Backend Engineer and helped the company become a premier Mobile-first agency.' },
  { slug: 'mytowns', logo: '/img/portfolio/logos/mytowns1.png', alt: 'Fox MyTowns App', title: 'API Developer', tags: ['Apps'], desc: 'MyTowns, an App contracted by Fox News, was developed at Prolific Interactive with me leading the Backend API Development' },
  { slug: 'babeebook', logo: '/img/portfolio/logos/babeebook.png', alt: 'Babeebook App', title: 'Backend/API Engineer', tags: ['Apps'], desc: 'Babeebook was created as an app to document and share a newborn\'s life with friends and family through digital media. At Prolific, I led the API Development for this mobile App' },
  { slug: 'gatherandsave', logo: '/img/portfolio/logos/gatherandsave.png', alt: 'Gatherandsave App', title: 'Backend/API Engineer', tags: ['Apps'], desc: 'This mobile app was developed as an MVP for a new service that simplifies workplace carpooling. I created the initial architecture for the backend system' },
]

const right = [
  { slug: 'wondermode', logo: '/img/portfolio/logos/wondermode1.png', alt: 'Wondermode.com start-up', title: 'Lead Developer', tags: ['Startups'], desc: 'I joined wondermode.com in 2011 as lead developer where we utilized various technologies built around the Magento platform.' },
  { slug: 'vinport', logo: '/img/portfolio/logos/vinport1.png', alt: 'Vinport.com start-up', title: 'Lead Developer, System Administrator', tags: ['Startups'], desc: 'Vinport.com was launched in 2012 as a marketplace for limited deals on various wines from around the globe.' },
  { slug: 'openfolio', logoText: 'Open Portfolio', title: 'Owner + Developer', tags: ['Open source'], desc: 'An open-source complete version of this site utilizing Vagrant, AWS, Terraform, Ansible and Node.js created by yours truly!' },
  { slug: 'ansible', logoText: 'Ansible Roles and Playbooks', title: 'Owner + Developer', tags: ['Open source'], desc: 'Various ansible-galaxy roles and playbooks.' },
  { slug: 'innobackupex', logoText: 'PHP Innobackupex', title: 'Owner + Developer', tags: ['Open source'], desc: 'An open-source project developed at Tradesy as a PHP package for automating backup, encryption and archival of incremental MySQL File-system backups.' },
  { slug: 'magento-development-environment', logoText: 'Magento Dev Environment', title: 'Owner + Developer', tags: ['Open source'], desc: 'An open-source barebones local Magento development environment utilizing Vagrant, PHP, Chef, MySQL and Magento.' },
  { slug: 'terraform-provider-cherryservers', logoText: 'Terraform Provider for Cherry Servers', title: 'Contributor', tags: ['Open source', 'Platform'], desc: 'Contributions to the open-source Terraform provider for managing Cherry Servers bare metal infrastructure as code, written in Go.' },
  { slug: 'pod-battery', logoText: 'Pod Battery', title: 'Owner + Developer', tags: ['Apps', 'Open source'], desc: 'A free, open-source macOS menu bar app that tracks AirPods battery health, drain rate, and charge cycles over time.' },
  { slug: 'boothify', logo: '/img/portfolio/logos/boothify.png', alt: 'Boothify.me side business', title: 'Developer', tags: ['Apps'], desc: 'An internal project at Prolific, I helped developed the iOS App and Backend API as well as on-premise tooling.' },
  { slug: 'free-passport-photo-maker', logoText: 'Free Passport Photo Maker', title: 'Owner + Developer', tags: ['Apps'], desc: 'A free browser-based tool that auto-crops photos to passport-photo proportions and lays out a print-ready photo sheet, entirely client-side.' },
]

// Interleave the two legacy columns, then pin the featured projects to the front, in this order.
const interleaved = []
for (let i = 0; i < Math.max(left.length, right.length); i++) {
  if (left[i]) interleaved.push(left[i])
  if (right[i]) interleaved.push(right[i])
}

const featured = [
  'allstate-protection-plans',
  'tradesy',
  'wondermode',
  'pod-battery',
  'cloudoptimizer',
  'terraform-provider-cherryservers',
  'free-passport-photo-maker',
]

export const portfolio = [
  ...featured.map(slug => interleaved.find(p => p.slug === slug)),
  ...interleaved.filter(p => !featured.includes(p.slug)),
]

export const nameOf = (p) => p.alt || p.logoText
