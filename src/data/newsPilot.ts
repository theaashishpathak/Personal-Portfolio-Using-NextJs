export type ProjectStory = {
  slug: string;
  title: string;
  statement: string;
  summary: string;
  type: string;
  sourceSystem: string;
  destinationSystem: string;
  areas: string[];
  role: string;
  teamContext: string;
  challenge: string;
  approach: string[];
  verifiedChallenges: string[];
  verifiedDecisions: string[];
  considerations: {
    label: string;
    detail: string;
  }[];
  lessons: string[];
};

export const newsPilotStory: ProjectStory = {
  slug: "newspilot-cms-migration",
  title: "NewsPilot",
  statement: "A CMS changes. Its content shouldn't disappear.",
  summary:
    "Exploring the migration of a WordPress content platform into a Laravel-based CMS.",
  type: "CMS migration / backend and content migration",
  sourceSystem: "WordPress",
  destinationSystem: "Laravel-based CMS (NewsPilot)",
  areas: [
    "Users",
    "Categories",
    "Media",
    "Posts",
    "Translation structure",
    "Routes & SEO",
  ],
  role: "WordPress & Migration Developer",
  teamContext:
    "Worked on WordPress source inspection, entity mapping, and migration planning alongside the backend team handling the Laravel destination environment.",
  challenge:
    "Moving an active publishing platform from WordPress into a Laravel-based NewsPilot application meant preserving relational links across authors, taxonomies, media assets, and multilingual posts. Direct table exports failed when primary keys collided with seeded tables, destination tables were missing, or post bodies still pointed to legacy WordPress upload URLs.",
  approach: [
    "Inspect the existing WordPress tables, post types, taxonomies, and media references.",
    "Identify source entities and their dependency order before moving records.",
    "Establish destination Laravel models and an explicit mapping layer.",
    "Migrate in a deliberate sequence: Users → Categories → Media → Posts.",
    "Validate slugs, media paths, translation routes, and SEO metadata.",
    "Address remaining edge cases such as ID collisions and legacy URL references.",
  ],
  verifiedChallenges: [
    "Duplicate primary keys between legacy WordPress records and destination Laravel tables.",
    "Missing destination table assumptions discovered during initial migration runs.",
    "Image references inside post content still pointing to legacy WordPress URLs.",
    "Language and route mismatches affecting how translated posts resolved.",
  ],
  verifiedDecisions: [
    "Enforced a strict dependency order (users and categories before media and posts) so parent relationships existed prior to post import.",
    "Planned local asset storage for migrated media rather than leaving external WordPress upload hotlinks.",
    "Tracked slugs, SEO metadata, and translation links as first-class fields in the mapping layer.",
  ],
  considerations: [
    {
      label: "Content integrity",
      detail: "Preserve body markup, excerpts, and publish states across systems.",
    },
    {
      label: "Relationships",
      detail: "Keep author attribution and category hierarchies intact via ID mapping.",
    },
    {
      label: "Media references",
      detail: "Transition from WordPress upload URLs to local destination storage.",
    },
    {
      label: "Translations",
      detail: "Align multilingual post groupings with Laravel route behaviour.",
    },
    {
      label: "Route & slug continuity",
      detail: "Protect existing URL slugs to avoid broken inbound links.",
    },
    {
      label: "SEO metadata",
      detail: "Carry over titles and meta descriptions rather than discarding them.",
    },
  ],
  lessons: [
    "Treating ID mapping as an explicit intermediate layer prevents silent foreign-key corruption when source and destination primary keys overlap.",
    "Separating media asset migration from post-body URL rewriting makes verification and rollback planning far clearer.",
    "Unresolved or partial migration steps are best documented honestly with validation checks rather than assuming a single-pass script solves every edge case.",
  ],
};
