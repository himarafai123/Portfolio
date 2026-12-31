export const projects = [
  {
    slug: "briefcove",
    name: "BriefCove",
    url: "https://brief-cove.vercel.app/",
    art: "assets/coast.webp",
    tag: "Design reviews and billing for small studios",
    tech: "React · TypeScript · Node.js · PostgreSQL",
    lead: "A client replies “approved” to an email with three designs. Which version should the team build?",
    why: "I built BriefCove to keep the decision on the work itself. A studio and its clients share a project, but they need different views of it.",
    architecture:
      "React renders the studio workspace and client portal. A TypeScript REST API built with Express checks each request before Prisma reads or writes PostgreSQL records. The relationships between workspaces, projects, submissions and invoices fit a relational database.",
    challenge:
      "Sharing an update across a studio can accidentally send internal details to a client. I use Socket.IO to signal that something changed. Each browser then requests the data its current user can see. Reviews stay attached to a specific version.",
    security:
      "An HttpOnly cookie carries the session. State changes require a separate CSRF value. The API checks workspace membership and roles, keeping internal costs and budgets out of the client portal.",
    next: "I would add a side-by-side comparison so reviewers could see exactly what changed between submissions.",
    captions: [
      "Start with the studio overview. Outstanding invoices sit alongside active projects and work due this week.",
      "Open Projects to compare deadlines, team members and progress across the studio.",
      "Approvals brings pending decisions together. The public demo uses sample data and resets on reload.",
    ],
  },
  {
    slug: "linewatch",
    name: "Linewatch",
    url: "https://himarafai123.github.io/Linewatch/",
    art: "linewatch-cover.webp",
    tag: "Self-hosted uptime monitoring and incident response",
    tech: "Next.js · TypeScript · Django · Celery · PostgreSQL",
    lead: "One failed request could be a temporary glitch. When should it wake someone up?",
    why: "While deploying my projects, I found myself checking each site by hand. I built Linewatch to show when a service stopped responding, how long it stayed down and what the team did about it.",
    architecture:
      "Celery Beat schedules HTTPS checks. Workers get their jobs through Redis and save the results in PostgreSQL. Django Channels tells the Next.js dashboard when to fetch fresh data from Django REST Framework. The interactive demo uses sample data. The full application runs with Docker Compose.",
    challenge:
      "The first failure marks a service as degraded. The second opens an incident and queues an email. A database constraint keeps two workers from opening duplicate incidents for the same service. The next successful check closes the incident and records the recovery.",
    security:
      "Only approved hosts can be monitored. Workers check the resolved IP addresses, reject private destinations and skip redirects. The public status page leaves out endpoint URLs, team identities and investigation notes.",
    next: "I would add a second monitoring location to help distinguish a regional connection problem from a wider outage.",
    captions: [
      "The demo dashboard shows response times and recent activity. Select a monitor and simulate an outage to see how the team is alerted.",
      "An owner chooses which services to publish. Identity stays private in this example.",
      "Visitors can check service health, maintenance windows and the time of the last recovery without signing in.",
    ],
  },
  {
    slug: "reclaim",
    name: "Reclaim",
    url: "https://reclaim-seven-bay.vercel.app/",
    art: "assets/scene.svg",
    tag: "Lost and found across Sri Lanka",
    tech: "Django · PostgreSQL · Leaflet",
    lead: "How do you find the owner of a lost item without giving away the details that prove it belongs to them?",
    why: "I wanted someone searching for a wallet to narrow the search by town and date while a finder could keep identifying details private.",
    architecture:
      "Django connects reports, ownership claims and private conversations in PostgreSQL. Leaflet gives the search a geographic view. Django Channels supports live messages in the full application.",
    challenge:
      "During deployment, new accounts could remain inactive because sending the verification email depended on a separate worker. I moved verification into the request and kept a resend path so a delivery failure could be retried without a second account.",
    security:
      "New accounts stay inactive until email confirmation. Sign-in throttling limits repeated failures. A claimant can share evidence privately, leaving the finder to decide whether to accept the claim.",
    next: "I would add Sinhala and Tamil search terms for common items so a report can be found across languages.",
    captions: [
      "Choose a town or search by item. The lost and found filters split the two sides of a search.",
      "Compare matching reports by photograph, town and date. These listings use sample data.",
      "Open a report to inspect its details before starting a claim. Keep proof of ownership out of public descriptions.",
    ],
  },
  {
    slug: "soundings",
    name: "Soundings",
    url: "https://soundings-alpha.vercel.app/",
    art: "assets/ella.webp",
    tag: "A personal mixer for ambient sound",
    tech: "Django · JavaScript · Web Audio API",
    lead: "Some days I want to hear the rain in Ella without the birds.",
    why: "A recorded playlist fixes every sound at one volume. I built Soundings so listeners can start with a Sri Lankan landscape and decide which sounds belong in it.",
    architecture:
      "The browser mixes six looping recordings of synthesized sounds using the Web Audio API. Volume changes happen locally. Django handles accounts and stores named mixes so a listener can return to them later.",
    challenge:
      "A guest can spend several minutes getting the balance right before clicking Save. I keep the pending mix in session storage during sign-in so the guest can finish saving it in the same tab.",
    security:
      "Saved mixes belong to a user account. Read and update operations are scoped to the signed-in owner. Django handles sessions and protects form submissions against CSRF.",
    next: "I would add an optional crossfade between scenes so a listener can move from the hills to the coast without an abrupt change.",
    captions: [
      "Highland Mist starts with rain, birds and wind. Each layer has its own volume and mute control.",
      "The scene picker pairs a landscape with a starting mix. Changing scenes replaces unsaved levels.",
      "Amber Coast brings up the waves. Use the sleep timer to fade the current mix at the end of a session.",
    ],
  },
  {
    slug: "syntax-isle",
    name: "Syntax Isle",
    url: "",
    art: "isle3.webp",
    tag: "Learn Python by running a café",
    tech: "Python · Django · JavaScript",
    lead: "What if the first line of Python a learner writes becomes the welcome sign outside their café?",
    why: "I wanted beginners to see a purpose for print() immediately. The Cozy Café gives a learner a place to change, starting with the words that greet each customer.",
    architecture:
      "Django serves the illustrated guest experience and stores the curriculum in SQLite for local development. The browser keeps guest drafts and progress. The catalog has 72 mission descriptions. Opening Day is the first playable lesson.",
    challenge:
      "A learner can copy the right line without understanding it. The lesson design connects the output to the sign and lets a learner ask about individual words. The exercise below isolates one choice: when to use quotation marks.",
    security:
      "Guest progress is local and can be changed or cleared by the visitor. It is unsuitable as proof of completion. The portfolio exercise checks a fixed choice and never runs submitted code.",
    next: "I would test Opening Day with first-time programmers, then build a second mission where they set a daily special using a variable.",
    captions: [
      "Home design. The player enters through the island café. This is a design reference for the prototype.",
      "Opening Day design. The printed greeting appears on the sign beside the café. One lesson is currently playable in the local project.",
    ],
  },
];
export type Project = (typeof projects)[number];
