// Blocks of the CueLang post: { h } heading, { p } paragraph, { code, file? } code sample,
// { diagram } the metadata flow picture.
export const cuelangPost = [
  { p: 'Every application carries facts about itself: how it builds, what it needs to run, which databases and topics it touches, how it differs between environments. Ours had spread across a central YAML repo, pipeline files, plugins and separate config repos. Many tools read that data, each in its own way. Changing one field meant working out who else depended on it, and some settings were added by code, so the files did not tell you what would actually run.' },
  { h: 'Why CUE' },
  { p: 'YAML holds data but has no opinion about it. A typo in a key or a port written as a string is found by whatever breaks first. In CUE the types, the rules and the values are written in the same language, so validation comes built in.' },
  { p: "Definitions also build on each other, so a shared shape is written once and extended per application. And a value can't be silently overridden. If two files disagree, you get an error. Only fields marked as defaults can change.", link: { href: 'https://cuelang.org/docs/', label: 'Read the CUE docs' } },
  {
    file: 'schema.cue',
    code: `package metadata

#Repo: {
  host: string | *"github.com"
  org:  string
  name: string
}

#Application: {
  name:    string
  port:    int & >=1024 & <=65535
  maxHeap: string | *"1g"
  repo:    #Repo
}`,
  },
  {
    file: 'applications.cue',
    code: `package metadata

applications: [string]: #Application

applications: billing: {
  name:    "billing"
  port:    8443
  maxHeap: "4g"
  repo: {org: "example-org", name: "billing"}
}

applications: support: {
  name: "support"
  port: 8444
  repo: {org: "example-org", name: "support-portal"}
}`,
  },
  { h: 'Grouping applications' },
  { p: 'The same files can describe how applications relate to each other, such as which business unit owns them. The constraint below only allows applications that exist, so a typo or a retired name fails validation.' },
  {
    file: 'groups.cue',
    code: `package metadata

// only applications that exist can be listed
#AppName: or([for name, _ in applications {name}])

businessUnits: [string]: applications: [...#AppName]

businessUnits: {
  finance: applications: ["billing"]
  service: applications: ["support"]
}

businessUnitList: [for name, _ in businessUnits {name}]`,
  },
  { p: 'The list of business units is derived, never typed twice. Because it is all structured output, commit the export and it can be read over the GitHub API as easily as by a local script.' },
  {
    code: `cue export ./... -e businessUnitList --out json > business-units.json
# ["finance", "service"]

# once committed, the same list through the GitHub API
curl -H "Authorization: Bearer $GITHUB_TOKEN" \\
  -H "Accept: application/vnd.github.raw+json" \\
  https://api.github.com/repos/example-org/metadata/contents/business-units.json`,
  },
  { p: 'Business units are only one example. The pattern extends to ownership, environments, dependencies, alerting, access rules, or whatever data structure your tools need. Define its shape once, validate it, and export it.' },
  { h: 'How it fits together' },
  { diagram: true },
  { p: 'CUE validates the model and exports JSON. Everything from our Jenkins shared library to Java and Python applications reads it through generated clients, so they all stay in sync.' },
  { p: 'For typed access we export the schema as OpenAPI and feed it to OpenAPI Generator, which creates the clients and models in each language we need, Groovy included. When the schema changes, we regenerate, and every consumer can pick up the new fields.' },
  { p: 'The clients read the exported files straight from GitHub through its API. Those endpoints are not standard REST for our data, so a jq step builds the spec before OpenAPI Generator runs. It takes the GitHub URL and the metadata repo path, adds one path per exported file, and declares how to authenticate with GitHub.' },
  {
    code: `cue vet ./...
cue export ./... --out json

# schema to OpenAPI, add GitHub details with jq, then generate for each language
cue def schema.cue --out openapi+json -o openapi.json
git ls-files 'applications/*.json' | jq -Rn --slurpfile spec openapi.json \\
  --arg api https://api.github.com --arg repo example-org/metadata '
  reduce inputs as $file ($spec[0]
      | .servers = [{url: $api}]
      | .components.securitySchemes.github = {type: "http", scheme: "bearer"}
      | .security = [{github: []}];
    .paths["/repos/\\($repo)/contents/\\($file)"].get = {
      operationId: ($file | rtrimstr(".json") | gsub("/"; "_")),
      responses: {"200": {description: "ok", content: {"application/vnd.github.raw+json":
        {schema: {"$ref": "#/components/schemas/Application"}}}}}
    })' > api.json
openapi-generator-cli generate -i api.json -g groovy -o clients/groovy
openapi-generator-cli generate -i api.json -g java -o clients/java
openapi-generator-cli generate -i api.json -g python -o clients/python`,
  },
  { p: 'The export is a plain JSON tree, so you can also pipe it into jq to build slash paths and reshape the data however a script needs.' },
  {
    code: `# repository coordinates for every application
cue export ./... --out json |
  jq -r '.applications[].repo | "\\(.host)/\\(.org)/\\(.name)"'

# every value as a slash path, e.g. applications/billing/port=8443
cue export ./... --out json |
  jq -r 'paths(scalars) as $p | "\\($p | join("/"))=\\(getpath($p))"'`,
  },
  { h: 'Was it worth it?' },
  { p: 'Yes. We quickly had up-to-date clients for the applications that use the metadata. Repository coordinates and everything else lived in one place, which made moving repositories much easier. We could keep shipping no matter where the code was hosted. I designed it, and it was implemented organization-wide.' },
  { p: 'The metadata also made a lot of other work easier, including multiple migrations such as GitHub and our platform move from on-prem to AWS. It was like a prerequisite step for other large projects, if not all.' },
  { p: 'The main cost was the learning curve, and it paid off once the usefulness started to show. We also needed no proprietary product to manage metadata. It is just files in Git, so it gets the same GitOps and configuration-as-code treatment as everything else: versioned, reviewed and traceable.' },
]
