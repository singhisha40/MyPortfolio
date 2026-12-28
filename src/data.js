export const personal = {
  name: 'Isha Singh',
  initials: 'IS',
  tagline: 'CSE Grad. Building full-stack and AI-powered applications.',
  bio: "Full-stack developer working with the MERN stack and applied AI. I build LLM-powered applications, from retrieval-augmented generation with LangChain and ChromaDB to a Model Context Protocol (MCP) server where permissions, human approvals and audit logs keep an AI agent in check. My background includes REST API design, authentication, Docker and CI/CD, along with machine learning internships at Bhabha Atomic Research Centre (BARC) and Indian Oil Corporation Limited (IOCL). I also enjoy turning data into decisions with Python, SQL and Power BI. Apart from coding, you'll probably find me enjoying music.",
  degree: 'B.Tech Computer Science, NIT Arunachal Pradesh',
  focus: 'Full-Stack · Applied AI',
  status: 'Open to opportunities',
  location: 'India',
  email: 'ishaknp16@gmail.com',
  github: 'https://github.com/singhisha40',
  linkedin: 'https://www.linkedin.com/in/isha-singh-28b88322a/',
  resume: '',               // adds resume
}

export const skills = [
  {
    category: 'Languages and Tools',
    items: ['JavaScript', 'TypeScript', 'Python', 'C/C++', 'SQL', 'Docker', 'CI/CD(Github Actions)'],
  },
  {
    category: 'AI',
    items: ['RAG', 'LLM Tool Calling', 'MCP', 'LangChain', 'ChromaDB', 'Gemini API', 'Streamlit'],
  },
  {
    category: 'Frontend · Backend',
    items: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL (Supabase)', 'Tailwind CSS', 'REST APIs', 'MVC Architecture'],
  },
  {
    category: 'Data Analysis',
    items: ['Pandas', 'Matplotlib', 'SQLite', 'Excel', 'Power BI'],
  },
  {
    category: 'CS Fundamentals',
    items: ['DSA', 'OOP', 'Git', 'Linux'],
  },
]

export const projects = [
  {
    num: '01',
    title: 'SentinelOps MCP',
    desc: 'A secure MCP server that lets an AI agent do IT-helpdesk work without making the AI the security boundary. Features role-based access control, ownership checks, human approval for high-risk actions, prompt-injection defences, audit logging and automated tests.',
    stack: ['TypeScript', 'Node.js', 'MCP', 'Supabase', 'Zod', 'Vitest'],
    github: 'https://github.com/singhisha40/SentinelOps-MCP',
    live: '',
  },
  {
    num: '02',
    title: 'GitHub Gossip',
    desc: 'Ask questions about any public GitHub repository in plain English. Uses retrieval-augmented generation over code and docs, plus tool calling to look up issues, pull requests and commits, with answers linked to their sources.',
    stack: ['Python', 'LangChain', 'ChromaDB', 'Streamlit', 'Gemini API'],
    github: 'https://github.com/singhisha40/githubgossip',
    live: 'https://appgossip-cpurdynxzz76gmzqeycwpm.streamlit.app/',
  },
  {
    num: '03',
    title: 'Sales & Revenue Analysis',
    desc: 'An end-to-end analysis of 12,000 orders from a synthetic two-year dataset using Python, SQL, Excel and Power BI. Covers seasonality, regional performance, product margins and discount impact, ending in actionable recommendations.',
    stack: ['Python', 'Pandas', 'SQL', 'Excel', 'Power BI'],
    github: 'https://github.com/singhisha40/projectOverview',
    live: '',
  },
  {
    num: '04',
    title: 'HavenStay',
    desc: 'A Full-Stack rental booking platform inspired by Airbnb, featuring secure user authentication, property listing management, review and rating functionality, and role-based access control. Built with RESTful architecture, Passport.js session authentication, server-side rendering using EJS, and MongoDB for scalable data persistence.',
    stack: [ 'Node.js', 'Express.js','MongoDB','EJS','Passport.js'],
    github: 'https://github.com/singhisha40/HavenStay',
    live: 'https://havenstay-8lo1.onrender.com/',
  },
  {
    num: '05',
    title: 'BataoGPT',
    desc: 'A Full-Stack AI chatbot application inspired by ChatGPT with real-time conversational workflows, persistent chat history, and structured backend integration using OpenRouter APIs. Containerized it using Docker (multi-stage builds for frontend/backend) and automated image builds and deployment to Docker Hub via a GitHub Actions CI/CD pipeline.',
    stack: ['React', 'Node.js', 'Express.js','MongoDB',' OpenRouter API', 'Vite', 'Docker'],
    github: 'https://github.com/singhisha40/GPT-Project',
    live: 'https://gpt-project-green.vercel.app/',
  },
  {
    num: '06',
    title: 'AstraShell',
    desc: 'AstraShell is a command-line shell implemented in Node.js. It features a custom tokenizer/parser, external process execution, Unix-style pipelines, file descriptor redirection, background job control, persistent command history, shell variables, and context-aware tab completion. The project focuses on process management, stream-based I/O, command parsing, and shell architecture.',
    stack: ['JavaScript', 'Node.js', 'POSIX Shell Concepts', 'REPL'],
    github: 'https://github.com/singhisha40/astrashell',
    live: 'https://www.npmjs.com/package/astrashell',
  },
  // {
  //   num: '04',
  //   title: 'ReachOut',
  //   desc: 'An Ongoing Full-Stack Video Calling Platform Project to reach out your friends anytime, anywhere!',
  //   stack: ['React', 'Node.js', 'Express.js', 'MongoDB',],
  //   github: 'https://github.com/singhisha40/ReachOut',
  //   live: 'link',
  // },
]
