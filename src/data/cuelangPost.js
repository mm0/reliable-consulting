// Blocks of the CueLang post: { h } heading, { p } paragraph, { code, file? } code sample,
// { diagram } the metadata flow picture.
export const cuelangPost = [
  { p: 'Every service carries facts about itself: how it builds, what it needs to run, which databases and topics it touches, how it differs between environments. Ours had spread across a central YAML repo, pipeline files, plugins and separate config repos. Many tools read that data, each in its own way. Changing one field meant working out who else depended on it, and some settings were added by code, so the files did not tell you what would actually run.' },
  { h: 'Why CUE' },
  { p: 'YAML holds data but has no opinion about it. A typo in a key or a port written as a string is found by whatever breaks first. In CUE the types, the rules and the values are the same language, so validation comes built in.' },
  { p: "Definitions also build on each other, so a shared shape is written once and extended per service. And a value can't be silently overridden. If two files disagree, you get an error. Only fields marked as defaults can change." },
  {
    file: 'schema.cue',
    code: `package metadata

#Repo: {
  host: string | *"github.com"
  org:  string
  name: string
}

#Service: {
  name:    string
  port:    int & >=1024 & <=65535
  maxHeap: string | *"1g"
  repo:    #Repo
}`,
  },
  {
    file: 'services.cue',
    code: `package metadata

services: [string]: #Service

services: billing: {
  name:    "billing"
  port:    8443
  maxHeap: "4g"
  repo: {org: "example-org", name: "billing"}
}`,
  },
  { h: 'How it fits together' },
  { diagram: true },
  { p: 'CUE validates the model and exports JSON. Everything from our Jenkins shared library to Java and Python applications reads it programmatically, so they all stay in sync.' },
  { p: 'For typed access we export the schema as OpenAPI and feed it to OpenAPI Generator, which creates the clients and models in each language we need, Groovy included. When the schema changes, we regenerate, and every consumer gets the new fields.' },
  {
    code: `cue vet ./...
cue export ./... --out json

# schema to OpenAPI, then models for each language
cue def schema.cue --out openapi+json -o openapi.json
openapi-generator-cli generate -i openapi.json -g groovy -o clients/groovy
openapi-generator-cli generate -i openapi.json -g java -o clients/java
openapi-generator-cli generate -i openapi.json -g python -o clients/python`,
  },
  { p: 'The export is a plain JSON tree, so you can also pipe it into jq to build paths and reshape the data however a script needs.' },
  {
    code: `# repository coordinates for every service
cue export ./... --out json |
  jq -r '.services[].repo | "\\(.host)/\\(.org)/\\(.name)"'

# every value as a slash path, e.g. services/billing/port=8443
cue export ./... --out json |
  jq -r 'paths(scalars) as $p | "\\($p | join("/"))=\\(getpath($p))"'`,
  },
  { h: 'Was it worth it?' },
  { p: 'Yes. We quickly had up-to-date clients for the applications that use the metadata. Repository coordinates and everything else lived in one place, which made moving repositories much easier. We could keep shipping no matter where the code was hosted.' },
  { p: 'The main cost was the learning curve, and it paid off once the usefulness started to show. We also needed no proprietary product to manage metadata. It is just files in Git, so it gets the same GitOps and configuration-as-code treatment as everything else: versioned, reviewed and traceable.' },
]
