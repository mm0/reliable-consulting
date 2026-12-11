// Diagram for the CueLang post: one CUE model, two outputs, their consumers.
const Node = ({ title, sub, strong }) => (
  <div className={`flow-node${strong ? ' strong' : ''}`}>
    <div>{title}</div>
    {sub && <small>{sub}</small>}
  </div>
)

const Arrow = ({ label }) => (
  <div className="flow-arrow">
    <span aria-hidden="true">↓</span> {label}
  </div>
)

export default function MetadataFlow() {
  return (
    <figure className="flow">
      <Node strong title="CUE model in Git" sub="schema.cue, applications.cue, groups.cue" />
      <Arrow label="cue vet" />
      <div className="flow-split">
        <div className="flow-col">
          <Arrow label="cue export" />
          <Node title="JSON" sub="the values" />
        </div>
        <div className="flow-col">
          <Arrow label="cue def" />
          <Node title="OpenAPI" sub="the schema" />
          <Arrow label="jq adds paths, then OpenAPI Generator" />
          <Node title="Typed clients and models" sub="Groovy, Java, Python" />
        </div>
      </div>
      <Arrow label="clients read the JSON" />
      <Node title="Jenkins shared library, Java and Python apps" sub="use the generated clients" />
      <figcaption>One model is validated once, then produces both the data and the clients that read it.</figcaption>
    </figure>
  )
}
