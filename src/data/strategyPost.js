// Blocks of the tech strategy post, same format as cuelangPost.js. { list } is a bullet list of
// [bold lead, text] pairs.
export const strategyPost = [
  { p: "Why can't we ever build something that just makes sense?" },
  { p: 'Most seasoned engineers have asked it. Usually the people who built the system would ask it too. The custom tooling that got a company here is often what slows it down next. Nobody did anything wrong. It just stopped being allowed to change.' },
  { p: 'Those homegrown solutions are an accomplishment, often built before a standard answer existed. Once they stop changing, fragility and complexity grow, people prefer control over trust, and silos form. Below are patterns I have seen, how I would go about fixing them, and what I still do not know.' },

  { h: 'Keep it at a simmer' },
  { p: 'Anyone who cooks knows the difference. Turn the heat off and nothing happens. Turn it all the way up and it boils over or burns on the bottom. A simmer takes adjusting the flame, and once you have, you can use your experience to gauge that it can run on autopilot, with expected results, for at least a certain amount of time.' },
  { p: 'Just enough steam to keep things moving without reaching a boiling point. SIMMER also spells out how I want my team to function: turning out wonderful results without getting overcooked or going cold.' },
  { diagram: 'simmer' },

  { h: 'What gets in the way' },
  { p: 'When improvement gets only a few hours a week, it does not happen. This hurts platform teams most, because their work multiplies everyone else’s. A platform team can also slide into building other teams’ ideas with little room to question them. Priorities shift, work is left half done, and the cost shows up later.' },
  { p: 'If people stop expecting to be heard, they stop speaking up, and leadership hears about problems only when they are expensive. Under pressure, people take the easiest path, including waiting for someone else to act. Often that is a reasonable answer to the time they were given, so the cause is what needs fixing.' },
  { p: 'Engineering works best as a partner to product, not as the group that receives its orders. Neither can exist without the other.' },

  { h: 'Warning signs in the system' },
  {
    list: [
      ['Coupled services.', 'A service that reaches into two databases is usually missing a service. One datasource per service simplifies configuration and opens the door to short-lived, automatically issued credentials.'],
      ['A secrets store full of non-secrets.', 'Usernames and hostnames belong in application configuration. The same value copied many times usually means nobody has had time to use the reuse features already there.'],
      ['Everything central.', 'When every team’s settings live in one shared repo or one huge YAML file with no validation, every change is a risk. Applications can own their configuration through templates.'],
      ['Manual changes.', 'A setting changed by hand in a console is easy to lose and hard to explain later. Move it into code, then limit hand edits or check for drift so the code stays true.'],
      ['Mixed metadata.', 'Where an app runs, how it runs and what it is are different things. I split metadata into automation, runtime, deployment and application, and version each where it belongs.'],
      ['Pets, not cattle.', 'Templates built around environment names make every move harder. Passing explicit values is easier.',
        'For example, name profiles for what they do, such as a small connection pool or a message consumer, not for an environment, so you can compose them at deploy time. Overrides should only be temporary fixes.'],
      ['Homegrown where a standard exists.', 'Unmaintained custom code often repeats what a standard framework or tool now does out of the box. The same goes for a web of custom starter libraries, where a bill of materials is often enough.'],
      ['Releases that depend on moving parts.', 'Everything a deploy needs, database changes included, belongs in the artifact, so a release never depends on a branch that can move.'],
    ],
  },

  { h: 'GitOps as the backbone' },
  { p: 'Much of the above gets easier when Git is the source of truth. A change is proposed, reviewed and merged like code. You can see who changed what and why, roll it back, and compare what is running with what was agreed.' },
  { p: 'Git is also not bad for querying when it is structured well. Clients can use GitHub itself as the API, which saves you from maintaining a homegrown service layer. At some size, configuration is really data and deserves to be treated that way.' },

  { h: 'Upgrades, migrations and releases' },
  { p: 'If a team owns a service but cannot upgrade it, ownership is not real. A half-done upgrade means maintaining everything twice. Before a team moves off a platform, the replacements need to be planned, not discovered afterwards.' },
  { p: 'Release pain is often treated by limiting release branches. The causes tend to be elsewhere: coupled services, global configuration, no versioned contracts and not enough automated testing. Automation cannot replace people wanting to understand the process.' },

  { h: 'How I would go about it' },
  { p: 'I would start with one list of critical tech debt that shows what each item affects, what it unlocks and what can run in parallel.' },
  {
    list: [
      ['Collect.', 'List the items and connect the related ones.'],
      ['Organize.', 'Bundle related items into sets and put the sets in order.'],
      ['Start easy.', 'Pick wins that need no big design. They build morale and trust.'],
      ['Delegate.', 'Hand designs and spikes to the teams.'],
      ['Go big.', 'Take on the highest-impact items and what they depend on, aiming for less configuration and less lock-in.'],
    ],
  },
  { diagram: 'pdca' },
  { p: 'None of it is once and done. Plan, do, check, act, replace what is outdated and go round again.' },

  { h: 'How I would like DevOps to work' },
  { p: 'Not designing, dictating, blocking or hand-holding everything. DevOps as the controller of everything does not scale. DevOps as technical leadership does.' },
  {
    list: [
      ['Room to talk.', 'People get to finish their thoughts, and no design is so complex that only one person can maintain it.'],
      ['Research first.', 'Others have experienced much of this, and Google’s SRE workbook is a good start. A custom or temporary solution needs a strong reason.', null,
        { href: 'https://sre.google/workbook/table-of-contents/', label: 'Read the SRE workbook' }],
      ['Design for the ideal,', 'then adjust for the limits you actually have.'],
      ['Sell the change.', 'Compare it with today, short and long term.'],
      ['Review widely.', 'The people who run a system should see its design, not only architects.'],
      ['Reduce overload.', 'Keep it near the top of the priority list.'],
      ['Measure complexity by documentation.', 'If onboarding a service takes 20 pages, it wants automating.'],
      ['Finish.', 'Do not leave the last bit undone, push back on priority churn and plan the next iteration.'],
    ],
  },

  { h: 'What I still do not know' },
  { p: 'How to fix the culture part. Tooling I can change. Shared values take buy-in from leadership and from the whole team.' },

  { h: 'Finishing' },
  { p: 'Of everything above, finishing is the one closest to how I try to live. On a hike or a climb, the stretch just below the top is often where your legs most want to slow down. I would rather keep going, or even pick up the pace, and then stop at the peak long enough to enjoy it. At the top I try to appreciate both: the view, and knowing I made it through the hard part.' },
  { p: 'Work is the same. I stay with a job through to completion, even when priorities churn and the last bit is the dullest or the hardest. Then take a moment to enjoy it with the people who got you there, before planning the next climb.' },
  { p: 'That said, it is not always worth staying. If the way up has become hazardous to your well-being, turning back is the right call, and knowing when is part of the skill.' },
]
