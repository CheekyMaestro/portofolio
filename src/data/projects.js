/**
 * Project Data — kept in line with the Master CV (stack and numbers).
 * Order matters: featured projects show on Home in this order.
 */
export const projects = [
  {
    id: 'its-official-website',
    title: 'ITS Official Website',
    shortDescription: 'Led the migration of 12 ITS department websites; directed QA across 1,000+ pages.',
    tags: ['Website Coordinator', 'WordPress', 'Figma', 'QA Testing'],
    description: 'Website Coordinator on the ITS Website Migration Team. Led a team of 6 to migrate 12 department websites to WordPress with sprint planning and weekly check-ins, designed layouts in Figma, and directed QA through a standardised checklist, validating ~200 of 1,000+ pages.',
    image: '/images/projects/its-website.jpg',
    links: {
      demo: 'https://www.its.ac.id/tentang/',
    },
    featured: true,
  },
  {
    id: 'cobest',
    collab: 'IIM Lab',
    title: 'CoBEST — Cocoa Blockchain Traceability',
    shortDescription: 'Full-stack intern: Next.js portal and Go SSO/RBAC service behind Kong, anchored on Ethereum.',
    tags: ['Full-Stack', 'Next.js', 'Go', 'Kong', 'Solidity'],
    description: 'Full-Stack Developer Intern on a blockchain cocoa-traceability platform. Built the Next.js portal for 4 role-based apps with SSO, and a Go service behind a Kong gateway with multi-tenant isolation, hierarchical RBAC and audit logs. Anchored lot Merkle roots on Ethereum Sepolia; lot-level anchoring uses 85% less gas than a full-data baseline.',
    image: '/images/projects/cobest.jpg',
    links: {
      deck: 'https://canva.link/axuej7f519l6y3w',
    },
    featured: true,
  },
  {
    id: 'trace',
    collab: 'Chandra Asri',
    title: 'TRACE — Manufacturing Knowledge Hub',
    shortDescription: 'RAG maintenance assistant for Chandra Asri (CALIBER 2026): 84.6% accuracy@3, 0 hallucinated citations.',
    tags: ['AI Engineer', 'RAG', 'FastAPI', 'Next.js', 'pgvector'],
    description: 'Built for the CALIBER 2026 case competition (Chandra Asri Group). A 5-stage RAG pipeline over 72 documents and 211 work orders, evaluated at 84.6% accuracy@3 with 0 hallucinated citations on a 37-question gold set. 37 REST endpoints in FastAPI, 41 PostgreSQL tables as a knowledge graph, and 16 Next.js pages, deployed with Docker.',
    image: '/images/projects/trace.png',
    links: {
      demo: 'https://youtu.be/zVhx5o1lOUU?si=JTrQCxxrvoRzRv3f',
      deck: 'https://canva.link/py37m9vya00xcwc',
    },
    featured: true,
  },
  {
    id: 'jagapilar',
    collab: 'Psikologi UNAIR',
    title: 'JAGAPILAR',
    shortDescription: 'Child-assessment platform with a Gemini psychoeducation chatbot for Universitas Airlangga.',
    tags: ['AI Engineer', 'Next.js', 'FastAPI', 'Gemini', 'PostgreSQL'],
    description: 'AI Engineer for Universitas Airlangga’s Department of Psychology. A child-assessment platform scoring 18 items across 3 informant pillars into 3 risk zones, with a reference-grounded Gemini chatbot (crisis escalation, per-user rate limits) and location-based referrals to nearby health facilities. PKM finalist project.',
    image: '/images/projects/project03.png',
    links: {
      demo: 'https://www.youtube.com/watch?v=zVhx5o1lOUU',
      deck: 'https://canva.link/axuej7f519l6y3w',
    },
    deckLabel: 'FINALIS PKM DECK',
    featured: true,
  },
  {
    id: 'spklu-router',
    title: 'SPKLU Router — EV Charging Route Planner (in collaboration with PLN)',
    shortDescription: 'Graph-based route planner across 861 PLN EV charging stations in Indonesia.',
    tags: ['PLN Collaboration', 'Neo4j', 'Graph Data Science', 'Cypher', 'OSRM'],
    description: 'A route planner for electric vehicles, built in collaboration with PLN, covering 861 SPKLU (public EV charging stations) across 34 provinces in Indonesia. Built on a Neo4j graph with 115,480 relations, it plans trips around each car’s range (42 EV models), comparing fewest charging stops (GDS BFS), shortest distance (Dijkstra) and Cypher shortestPath, with real-road distance checks via OSRM.',
    image: '/images/projects/spklu-router.jpg',
    links: {
      demo: 'https://spklu-router.vercel.app/demo/app.html#route',
    },
    featured: false,
  },
  {
    id: 'hr-analytics-mining',
    title: 'HR Analytics — Mining Site Operations Dashboard & Data Quality Pipeline',
    shortDescription: '4,500+ monthly HR records across 400 employees turned into standard KPIs.',
    tags: ['People Analytics', 'Next.js', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS'],
    description: 'An end-to-end HR analytics system and data quality pipeline for mining site operations. Analyses 4,500+ monthly records across 400 employees, resolving data defects, standardising HR KPIs (turnover, absenteeism, overtime cost) and reporting them in an executive dashboard.',
    image: '/images/projects/hr-analytics.jpg',
    links: {
      demo: '#',
    },
    featured: false,
  },
  {
    id: 'pickopoppy',
    title: 'Picko Poppy',
    shortDescription: 'Bilingual digital picture-book platform for kids aged 3–6.',
    tags: ['Founder', 'Frontend Developer', 'Next.js', 'Tailwind CSS'],
    description: 'A cheerful digital picture-book platform for children aged 3–6 to learn letters, numbers and colours with animals. Founded and built as Frontend Developer, with bilingual (ID/EN) support, product listing and a playful animated UI.',
    image: '/images/projects/pickopoppy.jpg',
    links: {
      demo: 'https://pickopoppy.vercel.app/',
    },
    featured: true,
  },
  {
    id: 'infomabaits.com',
    title: 'InfoMabaITS',
    tags: ['Founder', 'HTML', 'CSS', 'PHP'],
    description: 'Founded and led a student information platform for ITS freshmen covering housing, food and academic timelines. Partnered with ITS Admission, student communities and local businesses, reaching 1,000+ active users at launch.',
    image: '/images/projects/project1.png',
    links: {
      demo: 'https://infomabaits-site.vercel.app/koskosan',
    },
    featured: false,
  },
  {
    id: 'gowee-parfume.com',
    title: 'Gowwee Parfume',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    description: 'E-commerce landing page for a perfume brand, with a 21-variant catalog and bundle promotions linked to Shopee and WhatsApp.',
    image: '/images/projects/project01.png',
    links: {
      demo: 'https://gowwee-parfume.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'dapoer_oemmi.com',
    title: 'Dapoer Oemmi',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description: 'A product-listing website for a croissant, cake and snack business in Surabaya.',
    image: '/images/projects/project02.png',
    links: {
      demo: 'https://dapoer-ummie.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'project-4',
    title: 'Kos Jemo',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    description: 'A responsive booking site for a boarding house, with room listings, pricing, testimonials and a WhatsApp booking flow.',
    image: '/images/projects/project4.png',
    links: {
      demo: 'https://kos-jemo.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'Dental-Booking website',
    title: 'Dental Booking Website',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    description: 'A website for booking dental appointments, with appointment scheduling, patient management and treatment-history tracking.',
    image: '/images/projects/project2.jpeg',
    links: {
      demo: 'https://pagiwebviewzone.com/',
    },
    featured: false,
  },
  {
    id: 'data-engineer-pbi',
    title: 'Banking Data Warehouse — ID/X Partners',
    tags: ['Data Engineering', 'SQL Server', 'Talend', 'Star Schema'],
    description: 'Data Engineer project-based internship (ID/X Partners × Rakamin Academy). Designed a star-schema warehouse (3 dimensions, 1 fact table) for banking transactions from SQL Server, Excel and CSV sources, built 4 Talend ETL jobs with deduplication, and wrote 2 stored procedures automating daily reporting.',
    image: '/images/projects/Project Data Engineer.png',
    links: {
      demo: 'https://www.youtube.com/watch?v=gv4SCtiroiU&t=53s',
    },
    featured: false,
  },
  {
    id: 'project-3',
    title: 'Kimia Farma Dashboard',
    tags: ['Data Analysis', 'Excel', 'Metabase'],
    description: 'Branch performance dashboard for PT Kimia Farma (2020–2023) across 672K transactions, by province, city, month and top products.',
    image: '/images/projects/project3.png',
    links: {
      demo: '#',
    },
    featured: false,
  },
];
