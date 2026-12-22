/**
 * Project Data
 * Easy to update — just add/edit objects in this array
 */
export const projects = [
  {
    id: 'its-official-website',
    title: 'ITS Official Website',
    shortDescription: 'QA Website Coordinator for Institut Teknologi Sepuluh Nopember.',
    tags: ['QA Website Coordinator', 'Quality Assurance', 'Web Platform', 'UX'],
    description: 'Quality assurance for the official website of Institut Teknologi Sepuluh Nopember (ITS). As QA Website Coordinator, I coordinated testing across the site’s pages, found and resolved issues to improve the user experience, and kept content and behaviour consistent and reliable.',
    image: '/images/projects/its-website.jpg',
    links: {
      demo: 'https://www.its.ac.id/tentang/',
    },
    featured: true,
  },
  {
    id: 'spklu-router',
    title: 'SPKLU Router — EV Charging Route Planner (in collaboration with PLN)',
    shortDescription: 'Graph-based route planner across 861 PLN EV charging stations in Indonesia.',
    tags: ['PLN Collaboration', 'Neo4j', 'Graph Data Science', 'Route Optimization', 'EV'],
    description: 'A route planner for electric vehicles, built in collaboration with PLN, covering 861 SPKLU (public EV charging stations) across 34 provinces in Indonesia. Built on a Neo4j graph with 115,480 relations, it plans trips around each car’s range (42 EV models), comparing fewest charging stops (GDS BFS), shortest distance (Dijkstra) and Cypher shortestPath, with real-road distance checks via OSRM.',
    image: '/images/projects/spklu-router.jpg',
    links: {
      demo: '#',
    },
    featured: false,
  },
  {
    id: 'hr-analytics-mining',
    title: 'HR Analytics — Mining Site Operations Dashboard & Data Quality Pipeline',
    tags: ['People Analytics', 'Next.js 16', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS'],
    description: 'An end-to-end HR analytics system and data quality pipeline for mining site operations. Analyzes 4,500+ monthly records across 400 employees, resolving data defects, standardizing HR KPIs (turnover, absenteeism, overtime costs), and delivering actionable insights via an executive dashboard.',
    image: '/images/projects/hr-analytics.jpg',
    links: {
      demo: '#',
    },
    featured: false,
  },
  {
    id: 'trace',
    title: 'TRACE — Manufacturing Knowledge Hub',
    shortDescription: 'AI-powered RAG knowledge hub for manufacturing plant operations.',
    tags: ['AI Engineer', 'RAG', 'LLM', 'Next.js'],
    description: 'An AI-powered manufacturing knowledge hub that centralises operational knowledge and documentation for plant technicians, reliability engineers, and admins. Built with retrieval-augmented generation (RAG) to surface accurate, context-aware answers from factory knowledge bases.',
    image: '/images/projects/trace.png',
    links: {
      demo: 'https://youtu.be/zVhx5o1lOUU?si=JTrQCxxrvoRzRv3f',
      deck: 'https://canva.link/py37m9vya00xcwc',
    },
    featured: true,
  },
  {
    id: 'pickopoppy',
    title: 'Picko Poppy',
    shortDescription: 'Bilingual digital learning book platform for kids aged 3–6.',
    tags: ['Founder', 'Frontend Developer', 'Next.js', 'Tailwind CSS'],
    description: 'A cheerful digital book platform for children aged 3–6 to learn letters, numbers, and colours with animals. Founded and built as Frontend Developer — features bilingual (ID/EN) support, product listing, and a playful animated UI.',
    image: '/images/projects/pickopoppy.jpg',
    links: {
      demo: 'https://pickopoppy.vercel.app/',
    },
    featured: true,
  },
  {
    id: 'cobest',
    title: 'CoBEST — Cocoa Blockchain Traceability',
    tags: ['Full-Stack', 'Web3', 'Blockchain', 'Next.js'],
    description: 'A full-stack Web3 platform for end-to-end cocoa traceability — from farm to export. Connects Farmers, Cooperatives, and Exporters on a single decentralised portal, enabling transparent supply-chain tracking and certification.',
    image: '/images/projects/cobest.jpg',
    links: {
      deck: 'https://canva.link/axuej7f519l6y3w',
    },
    featured: false,
  },
  {
    id: 'jagapilar',
    title: 'JAGAPILAR',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    description: 'A website for survey child psychology metrics — helping educators and parents assess developmental indicators. PKM finalist project.',
    image: '/images/projects/project03.png',
    links: {
      demo: 'https://www.youtube.com/watch?v=zVhx5o1lOUU',
      deck: 'https://canva.link/axuej7f519l6y3w',
    },
    deckLabel: 'FINALIS PKM DECK',
    featured: false,
  },
  {
    id: 'dapoer_oemmi.com',
    title: 'Dapoer Oemmi',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    description: 'A website for croissant,cake, and other snacks in Surabaya. Features include product listing',
    image: '/images/projects/project02.png',
    links: {
      demo: 'https://dapoer-ummie.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'gowee-parfume.com',
    title: 'Gowee Parfume',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    description: 'A website for e - commerce parfum gowee. Features include product listing',
    image: '/images/projects/project01.png',
    links: {
      demo: 'https://gowwee-parfume.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'project-4',
    title: 'Kos Jemo',
    tags: ['HTML', 'CSS', 'JavaScript'],
    description: 'A landing page for an accommodation website called Kos Jemo. Features include a responsive design, a navigation bar, a hero section, a list of rooms, and a footer.',
    image: '/images/projects/project4.png',
    links: {
      demo: 'https://kos-jemo.vercel.app/',
    },
    featured: false,
  },
  {
    id: 'infomabaits.com',
    title: 'Infomabaits',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    description: 'A website for new students of ITS to get information about the campus and the admission process.',
    image: '/images/projects/project1.png',
    links: {
      demo: 'https://infomabaits-site.vercel.app/koskosan',
    },
    featured: false,
  },
  {
    id: 'Dental-Booking website',
    title: 'Dental Booking website',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    description: 'A website for booking dental appointments. Features include appointment scheduling, patient management, and treatment history tracking.',
    image: '/images/projects/project2.jpeg',
    links: {
      demo: 'https://pagiwebviewzone.com/',
    },
    featured: false,
  },
  {
    id: 'project-3',
    title: 'Kimia Farma Dashboard',
    tags: ['Data Visualization', 'Tableau', 'Python'],
    description: 'Pharmaceutical Sales Performance Dashboard',
    image: '/images/projects/project3.png',
    links: {
      demo: '#',
    },
    featured: false,
  },
  {
    id: 'data-engineer-pbi',
    title: 'Data Engineer Project-Based Internship',
    tags: ['Python', 'SQL', 'ETL', 'Data Pipeline'],
    description: 'A data engineering project-based internship at Rakamin Academy. Covers end-to-end data pipeline processes including data ingestion, transformation, and loading using industry-standard tools.',
    image: '/images/projects/Project Data Engineer.png',
    links: {
      demo: 'https://www.youtube.com/watch?v=gv4SCtiroiU&t=53s',
    },
    featured: false,
  },
];
