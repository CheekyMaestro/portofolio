/**
 * Skills — the accordion in the About section. Mirrors the Master CV.
 */
export const skills = [
  {
    id: 'skill-fullstack',
    title: 'Full-Stack Development',
    content: 'Shipping production web apps end to end, from the interface to the API gateway.',
    items: [
      'Next.js, React, TypeScript and Tailwind CSS front ends',
      'Go, FastAPI and Laravel services with REST APIs',
      'SSO, RBAC and multi-tenant access behind a Kong gateway',
      'PostgreSQL schemas and migrations with Drizzle ORM, SQLAlchemy and Alembic',
    ],
  },
  {
    id: 'skill-ai',
    title: 'AI Engineering',
    content: 'Building LLM features that are grounded, measured and safe to put in front of users.',
    items: [
      'RAG pipelines with pgvector and embedding models (multilingual-e5-large)',
      'Gemini API integration and prompt engineering',
      'AI output evaluation on gold sets (accuracy@k, recall, hallucinated citations)',
      'Computer vision with OpenCV',
    ],
  },
  {
    id: 'skill-data-eng',
    title: 'Data Engineering & BI',
    content: 'Moving data reliably from source to dashboard.',
    items: [
      'Apache Airflow and PySpark pipelines',
      'ETL with Talend; star-schema modelling; stored procedures',
      'ClickHouse, SQL Server, PostgreSQL, MySQL and Neo4j',
      'Dashboards in Metabase, Looker Studio and Excel',
    ],
  },
  {
    id: 'skill-blockchain',
    title: 'Blockchain',
    content: 'Anchoring data on-chain where trust between parties matters.',
    items: [
      'Solidity smart contracts with Hardhat',
      'Merkle-tree anchoring and gas benchmarking',
      'Ethereum Sepolia integration from a Go backend',
    ],
  },
  {
    id: 'skill-analysis',
    title: 'Data & Business Analysis',
    content: 'Turning messy data and stakeholder needs into decisions.',
    items: [
      'Requirements gathering and process analysis',
      'Exploratory data analysis, issue-tree and root-cause analysis',
      'Source-to-target mapping and business case development',
    ],
  },
  {
    id: 'skill-delivery',
    title: 'DevOps & Delivery',
    content: 'Working the way product teams work.',
    items: [
      'Git with GitLab and GitHub; Docker; Vercel deployments',
      'QA testing with standardised checklists',
      'Sprint planning and stakeholder management',
    ],
  },
];
