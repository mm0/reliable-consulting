// Case studies. Every fact here comes from the Allstate Protection Plans role on the resume
// (src/data/resume.json). Add detail (timeline, team, constraints) only when it is true.
import { cuelangPost } from './cuelangPost'
import { interviewPost } from './interviewPost'
import { strategyPost } from './strategyPost'

// A `post` entry is a written article (blocks) instead of a metric case study.
export const context ='Allstate Protection Plans · Tech Lead, DevOps Engineering'

// `draft: true` entries are shown as "Coming soon" with only `teaser` (no metric or details),
// and are kept out of search engines. Remove them from public/sitemap.xml too.
export const caseStudies = [
  {
    slug: 'tech-strategy',
    title: 'Tech Strategy: keep it at a simmer',
    summary: 'Why custom tooling starts to drag, and how I would change it without boiling over.',
    post: strategyPost,
  },
  {
    slug: 'saas-interdependency-risk',
    title: 'Building a resilient economy, one expert at a time',
    draft: true,
    teaser: 'A write-up on SaaS interdependency risk and investing in the people who run your technology. Coming soon.',
  },
  {
    slug: 'aws-cost',
    draft: true,
    teaser: 'A write-up on bringing AWS spend down. Coming soon.',
    title: 'Cutting AWS spend 40%',
    metric: '$500K+ → $300K',
    metricLabel: 'monthly AWS spend',
    summary: 'AWS spend had grown past $500K a month. I brought it down to $300K a month by building reporting on AWS cost metric APIs and using it to optimize compute, storage, and I/O.',
    did: [
      'Used AWS cost metric APIs to generate reporting that shows where the money goes.',
      'Used that reporting to find and optimize compute, storage, and I/O spend.',
      'Led a globally distributed team of 12 DevOps engineers providing CI/CD, infrastructure, and platform services to 500+ engineers.',
    ],
    tools: ['AWS', 'Cost metric APIs', 'Cost reporting'],
  },
  {
    slug: 'eks-migration',
    draft: true,
    teaser: 'A write-up on moving services to AWS EKS. Coming soon.',
    title: 'Migrating 300+ services to AWS EKS',
    metric: '300+',
    metricLabel: 'services and applications migrated',
    summary: 'I led the migration of 300+ services and applications from on-premises RHEV to AWS EKS, following the monolith to microservices transition.',
    did: [
      'Led the move of 300+ services and applications from on-premises RHEV to AWS EKS.',
      'Provisioned the new environment with Terraform.',
      'Owned IAM policy design.',
      'Ran the migration alongside the monolith to microservices transition.',
    ],
    tools: ['AWS EKS', 'Terraform', 'IAM', 'RHEV', 'Microservices'],
  },
  {
    slug: 'build-deploy-time',
    draft: true,
    teaser: 'A write-up on making builds and deploys faster. Coming soon.',
    title: 'Cutting build and deploy time 97%',
    metric: '97%',
    metricLabel: 'faster full-environment build and deploy',
    summary: 'I cut full-environment build and deploy time by 97% by optimizing Gradle plugins and moving from Gradle-based to artifact-based deployments.',
    did: [
      'Optimized the Gradle plugins used in builds.',
      'Moved deployments from Gradle-based to artifact-based.',
    ],
    tools: ['Gradle', 'Artifact-based deployments', 'CI/CD'],
  },
  {
    slug: 'jenkins-dr',
    draft: true,
    teaser: 'A write-up on automating disaster recovery. Coming soon.',
    title: 'Automating Jenkins disaster recovery',
    metric: '4h → 1h',
    metricLabel: 'recovery time',
    summary: 'Recovering the Jenkins CI/CD infrastructure was a 4-hour manual process. I automated it and cut recovery time to 1 hour.',
    did: [
      'Automated the 4-hour manual disaster recovery process for Jenkins CI/CD infrastructure.',
      'Reduced recovery time to 1 hour.',
    ],
    tools: ['Jenkins', 'Automation', 'Disaster recovery'],
  },
  {
    slug: 'cuelang-metadata-source-of-truth',
    title: 'Utilizing CueLang as the metadata source of truth',
    summary: 'How one validated CUE model feeds JSON and generated clients to CI and applications.',
    post: cuelangPost,
  },
  {
    slug: 'reinventing-the-tech-interview',
    title: 'Re-inventing the Tech Interview',
    summary: 'Why one real work session told me more than another round of coding puzzles.',
    post: interviewPost,
  },
]
