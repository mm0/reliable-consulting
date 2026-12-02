import useReveal from '../useReveal'

// Pull requests to other people's repos, newest first.
//   open: true     the PR is still open.
//   merged: true   the PR was merged.
//   merged: false  the PR was closed, but the maintainer incorporated the change in their own PR and acknowledged it.
const contributions = [
  { repo: 'advplyr/audiobookshelf-app', desc: 'Mobile app for Audiobookshelf.', prs: [
    { n: 1885, title: 'fix(ios): prevent auto-resume when connecting to CarPlay while paused', open: true },
  ] },
  { repo: 'IbcAlpha/IBC', desc: 'Automates Interactive Brokers Trader Workstation and Gateway.', prs: [
    { n: 326, title: 'Update TWS version to 1037 and improve credential handling in startup scripts', open: true },
  ] },
  { repo: 'alexgolec/schwab-py', desc: 'Unofficial API wrapper for the Schwab HTTP API.', prs: [
    { n: 213, title: 'Add EXTO order type for extended overnight session', merged: false },
    { n: 205, title: 'Add support for async token_read_func', merged: false },
  ] },
  { repo: 'react-financial/react-financial-charts', desc: 'React charting library for financial charts.', prs: [
    { n: 706, title: 'fix: Add null check for utils.getMorePropsForChart', open: true },
  ] },
  { repo: 'moby/buildkit', desc: 'Concurrent, cache-efficient, Dockerfile-agnostic builder toolkit.', prs: [
    { n: 3723, title: 'Use initContainer in privileged k8s example to ensure QEMU is registered on node', merged: false },
  ] },
  { repo: 'brett-graves/PyAlly', desc: 'Ally Invest API module for Python 3.', prs: [
    { n: 57, title: 'Validations and News query params', merged: true },
    { n: 49, title: 'Fix documentation', merged: true },
  ] },
  { repo: 'sdarwin/Ansible-Nagios', desc: 'Ansible role for Nagios.', prs: [
    { n: 5, title: 'Minor update to fix ignores', merged: true },
    { n: 4, title: 'Allowed_hosts updated in nrpe.cfg', merged: true },
    { n: 3, title: 'New/modified defaults vars (non-breaking)', merged: true },
  ] },
  { repo: 'kubernetes/kubernetes', desc: 'Production-grade container scheduling and management.', prs: [
    { n: 22879, title: 'Enable non_masquerade_cidr option configured in salt.grains', merged: false },
  ] },
  { repo: 'nickthuesen/check_rabbitmq', desc: 'Nagios plugin for RabbitMQ.', prs: [
    { n: 6, title: 'Fix text fluff (issue #5)', merged: true },
  ] },
  { repo: 'nartmal/sailthru-php5-client', desc: 'Sailthru PHP5 client.', prs: [
    { n: 1, title: 'Connect timeout', merged: true },
  ] },
]

const statusOf = (pr) => (pr.open ? 'open' : pr.merged ? 'merged' : 'incorporated')

function Row({ item, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="contrib reveal" style={{ transitionDelay: `${(index % 4) * 60}ms` }}>
      <div className="contrib-main">
        <a className="contrib-repo" href={`https://github.com/${item.repo}`} target="_blank" rel="noreferrer">{item.repo}</a>
        <div className="contrib-desc">{item.desc}</div>
      </div>
      <ul className="contrib-prs">
        {item.prs.map((pr) => (
          <li key={pr.n}>
            <a href={`https://github.com/${item.repo}/pull/${pr.n}`} target="_blank" rel="noreferrer">{pr.title}</a>
            <span className={`pr-status ${statusOf(pr)}`}>{statusOf(pr)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Contributions() {
  return (
    <section className="repos">
      <h2 className="li-heading">Contributions to other projects</h2>
      <div className="contribs">
        {contributions.map((c, i) => <Row key={c.repo} item={c} index={i} />)}
      </div>
    </section>
  )
}
