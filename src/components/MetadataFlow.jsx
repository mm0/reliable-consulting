// Diagram for the CueLang post: one CUE model, two outputs, their consumers.
const Node = ({ title, sub, strong }) => (
  <div className={`flow-node${strong ? ' strong' : ''}`}>
    <div>{title}</div>
    {sub && <small>{sub}</small>}
  </div>
)

const Arrow = ({ label, grow }) => (
  <div className={`flow-arrow${grow ? ' grow' : ''}`}>
    <div><span aria-hidden="true">↓</span> {label}</div>
  </div>
)

export default function MetadataFlow() {
  return (
    <figure className="flow">
      <Node strong title="CUE model in Git" sub="schema.cue, applications.cue, groups.cue" />
      <Arrow label="cue vet" />
      <div className="flow-split joined">
        <div className="flow-col">
          <Arrow label="cue export" />
          <Node title="JSON" sub="the values" />
          <Arrow grow label="read by" />
        </div>
        <div className="flow-col">
          <Arrow label="cue def" />
          <Node title="OpenAPI" sub="the schema" />
          <Arrow label="jq adds paths, then OpenAPI Generator" />
          <Node title="Typed clients and models" sub="Groovy, Java, Python" />
          <Arrow label="used by" />
        </div>
      </div>
      <Node title="Jenkins shared library, Java and Python apps" />
      <figcaption>One model is validated once, then produces both the data and the clients that read it.</figcaption>
    </figure>
  )
}
