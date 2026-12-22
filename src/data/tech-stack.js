/**
 * Tech stack — grouped for the "toolkit" bento on the home page.
 * Mirrors the Master CV skills, leaning on full-stack AI work.
 * `slug` is the Simple Icons name (https://simpleicons.org); null falls back
 * to a generic icon. `span` sets how many of the 3 grid columns a card takes.
 */
export const techGroups = [
  { id: 'languages', span: 2, title: 'Languages', blurb: 'What the products are written in.' },
  { id: 'ai', span: 1, title: 'AI & LLM', blurb: 'Grounded, evaluated AI features.' },
  { id: 'frontend', span: 1, title: 'Frontend', blurb: 'Interfaces people actually use.' },
  { id: 'backend', span: 2, title: 'Backend & APIs', blurb: 'Services, auth and the gateway in front of them.' },
  { id: 'data', span: 2, title: 'Data Engineering & BI', blurb: 'From pipelines to the dashboards on top.' },
  { id: 'db', span: 1, title: 'Databases', blurb: 'Relational, columnar, vector and graph.' },
  { id: 'ops', span: 3, title: 'DevOps, Collaboration & Web3', blurb: 'Shipping, versioning and anchoring on-chain.' },
];

export const techStack = [
  // Languages
  { name: 'Python', slug: 'python', group: 'languages', desc: 'AI & data services' },
  { name: 'TypeScript', slug: 'typescript', group: 'languages', desc: 'Full-stack web' },
  { name: 'Go', slug: 'go', group: 'languages', desc: 'Backend services' },
  { name: 'SQL', slug: null, group: 'languages', desc: 'Querying & modelling' },
  { name: 'PHP', slug: 'php', group: 'languages', desc: 'Web backends' },
  { name: 'C++', slug: 'cplusplus', group: 'languages', desc: 'Robotics & vision' },
  { name: 'Solidity', slug: 'solidity', group: 'languages', desc: 'Smart contracts' },

  // AI & LLM
  { name: 'Gemini API', slug: 'googlegemini', group: 'ai', desc: 'LLM integration' },
  { name: 'RAG & Embeddings', slug: null, group: 'ai', desc: 'pgvector · e5-large' },
  { name: 'Prompt Eval', slug: null, group: 'ai', desc: 'Gold-set evaluation' },
  { name: 'OpenCV', slug: 'opencv', group: 'ai', desc: 'Computer vision' },

  // Frontend
  { name: 'Next.js', slug: 'nextdotjs', group: 'frontend', desc: 'App framework' },
  { name: 'React', slug: 'react', group: 'frontend', desc: 'UI library' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', group: 'frontend', desc: 'Styling' },
  { name: 'Figma', slug: 'figma', group: 'frontend', desc: 'Design' },

  // Backend & APIs
  { name: 'FastAPI', slug: 'fastapi', group: 'backend', desc: 'Python APIs' },
  { name: 'Laravel', slug: 'laravel', group: 'backend', desc: 'PHP framework' },
  { name: 'Kong', slug: 'kong', group: 'backend', desc: 'API gateway · SSO' },
  { name: 'Drizzle ORM', slug: 'drizzle', group: 'backend', desc: 'TypeScript ORM' },
  { name: 'SQLAlchemy', slug: 'sqlalchemy', group: 'backend', desc: 'ORM · Alembic' },

  // Data Engineering & BI
  { name: 'Apache Airflow', slug: 'apacheairflow', group: 'data', desc: 'Orchestration' },
  { name: 'PySpark', slug: 'apachespark', group: 'data', desc: 'Distributed processing' },
  { name: 'Talend', slug: 'talend', group: 'data', desc: 'ETL' },
  { name: 'Metabase', slug: 'metabase', group: 'data', desc: 'Dashboards' },
  { name: 'Looker Studio', slug: 'looker', group: 'data', desc: 'Reporting' },

  // Databases
  { name: 'PostgreSQL', slug: 'postgresql', group: 'db', desc: 'pgvector' },
  { name: 'ClickHouse', slug: 'clickhouse', group: 'db', desc: 'Columnar warehouse' },
  { name: 'SQL Server', slug: null, group: 'db', desc: 'Data warehouse' },
  { name: 'MySQL', slug: 'mysql', group: 'db', desc: 'Relational' },
  { name: 'Neo4j', slug: 'neo4j', group: 'db', desc: 'Graph' },

  // DevOps, Collaboration & Web3
  { name: 'GitLab', slug: 'gitlab', group: 'ops', desc: 'Repos · CI/CD' },
  { name: 'GitHub', slug: 'github', group: 'ops', desc: 'Version control' },
  { name: 'Docker', slug: 'docker', group: 'ops', desc: 'Containers' },
  { name: 'Vercel', slug: 'vercel', group: 'ops', desc: 'Deployments' },
  { name: 'Hardhat', slug: null, group: 'ops', desc: 'Contract tooling' },
  { name: 'Ethereum', slug: 'ethereum', group: 'ops', desc: 'Sepolia testnet' },
];
