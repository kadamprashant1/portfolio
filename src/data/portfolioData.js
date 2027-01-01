export const portfolioData = {
  profile: {
    name: "PRASHANT KADAM",
    callsign: "PK_01",
    role: "SOFTWARE ENGINEER",
    version: "SYS v4.0",
    tagline: "\"Optimizing performance and building reliable systems.\"",
    badges: ["PYTHON", "REACT", "JENKINS", "DOCKER"],
    photo: "https://github.com/kadamprashant1.png", // Fallback to GitHub avatar
    email: "kadamprashantnotofficial@gmail.com", // Assumed from the username provided
    github: "https://github.com/kadamprashant1",
    linkedin: "https://www.linkedin.com/in/prashant-kadam-12552721a/"
  },
  bio: {
    paragraphs: [
      "I am an analytical and detail-oriented Software Engineer with experience in full-stack development, CI/CD pipelines, and test automation. I am passionate about improving system reliability, optimizing performance, and building scalable microservices.",
    ],
    highlights: [
      { text: "🏆 Leetcode 1700+", link: "https://leetcode.com/u/Oxima_e/" },
      { text: "🏆 Codeforces 1100+", link: "https://codeforces.com/profile/kadamprashantnotofficial" },
      { text: "📜 GATE CSE 2025 & 2026 Qualified" },
      { text: "🌐 Cisco CCNA Certified", link: "https://cp.certmetrics.com/cisco/en/public/verify/credential/0566bd6ec787438d9aaf9faaae031e65" },
      { text: "🌐 Cisco DevNet Certified", link: "https://cp.certmetrics.com/cisco/en/public/verify/credential/e161f189957e403182a6f92810b4e5df" }
    ]
  },
  experience: [
    {
      id: 1,
      title: "Software Engineer Trainee",
      organization: "Cisco Systems Inc.",
      dateRange: "2024 – 2025",
      description: [
        "Developed and maintained Python-based automation tools and internal engineering applications using Python, Streamlit, pyATS, and PyTest, supporting testing workflows and improving engineering productivity.",
        "Designed and contributed to STUBIT, a Python-based automation testing framework for Quality of Service (QoS) modules in the IOS-XR testing repository, shifting hardware-dependent testing toward software-based unit testing and reducing test execution time by 41%.",
        "Developed a microservices-based flaky test detection tool to identify unstable test cases at the iteration level and quantify their impact on test coverage and overall QA reliability.",
        "Built a microservices-driven code analysis tool using Python, Streamlit, Radon, Docker, and Jenkins to evaluate cyclomatic complexity across GitHub repositories, supporting code quality assessment and maintainability.",
        "Implemented Redis caching, improving application response time by 85.57% through more efficient data retrieval and reduced redundant processing.",
        "Designed and optimized SQL queries to improve database access efficiency and support data-intensive application workflows.",
        "Created and maintained Jenkins CI/CD pipelines to automate build and testing workflows, streamline validation, and improve development efficiency.",
        "Troubleshot application issues, resolved software defects, and documented technical workflows to improve application stability and maintainability."
      ]
    }
  ],
  education: [
    {
      id: 2,
      degree: "Master of Technology in Computer Science in Information Security",
      institution: "National Institute of Technology Karnataka, Surathkal",
      dateRange: "2026 - present",
      notable: "Focus: ML, Gen AI, Networking, Data Structures & Algorithms, Cryptography"
    },
    {
      id: 1,
      degree: "Bachelor of Technology in Information Technology",
      institution: "Government College of Engineering, Aurangabad Maharashtra",
      dateRange: "Sept 2020 - Jun 2024",
      grade: "7.7 CGPA",
      notable: "Focus: Software Development, Networking, Data Structures & Algorithms"
    }
  ],
  skills: {
    "Programming Languages": ["C++", "JavaScript", "Python", "SQL"],
    "Web Technologies": ["Django", "Flask", "React", "Redux", "HTML"],
    "Databases": ["MySQL", "Redis", "MongoDB", "SQLite"],
    "Development Tools": ["VS Code", "PyCharm", "Docker", "Jenkins", "Linux", "GitHub", "Jira", "pytest"]
  },
  research: {
    paragraphs: [
      "My research and open-source contributions focus on improving system security, reliability, and asynchronous operations.",
      "• Open-Source: Contributed to the curl cffi Python library by implementing AsyncSession.upkeep() to provide essential protocol-level session maintenance and ensure reliability during asynchronous operations.",
      "• Research Paper published and presented at the 3rd IEEE International Conference on Blockchain and Distributed Systems Security 2024.",
      "• Research Paper accepted at IJISRT (ID: IJISRT24JUN1049)."
    ],
    keyTerms: ["curl cffi", "AsyncSession", "IEEE", "Blockchain", "Distributed Systems Security", "IJISRT"]
  },
  projects: [
    {
      id: 7,
      title: "Twiggy Genie — AI-Powered Food Ordering Assistant",
      tags: ["MCP", "TypeScript", "Prisma-7", "PostgreSQL", "Redis","AI SDK", "Gemini", "OpenRouter"],
      description: "Hackathon project (2026). Twiggy Genie, an AI food-ordering assistant using 11-tool stateless MCP server, with LLM for English/Hindi/Hinglish ordering. Server-enforced commerce guardrails, transactional preview-to-order confirmation, row-level concurrency control, prompt-injection protection, voice interaction; deployed via Render, Vercel and Supabase.",
      sourceLink: "https://github.com/kadamprashant1/Twiggy-Genie",
      liveLink: "https://twiggy-genie-prashant.vercel.app/"
    },
    {
      id: 6,
      title: "RAG – Survey Paper Assistant (Draft Studio)",
      tags: ["RAG", "LLM", "LangChain", "Vector Databases"],
      description: "Built a RAG-powered platform that processes up to 20 research PDFs to generate summaries, survey outlines, and comparative insights. Developed an IEEE LaTeX editor with live compilation, PDF preview, AI draft auditing, and automated BibTeX generation.",
      sourceLink: "https://github.com/devagrawal-24/RAG/"
    },
    {
      id: 1,
      title: "Advance Plagiarism Tool",
      tags: ["Python", "Flask", "NLP", "NLTK"],
      description: "Built a plagiarism detection system using NLP techniques, custom Cosine Similarity algorithm, and Latent Semantic Analysis. Full-stack workflow using HTML, Flask, NLTK, Python, SQLite.",
      sourceLink: "https://github.com/kadamprashant1/Final_Year_Project"
    },
    {
      id: 3,
      title: "Brain Tumor Detection",
      tags: ["Python", "CNN", "Computer Vision"],
      description: "Developed a Brain Tumor Detection Project utilizing Machine Learning techniques and image processing to accurately identify and classify tumors in medical scans.",
      sourceLink: "https://github.com/kadamprashant1/BrainTumorDetection_main"
    },
    {
      id: 4,
      title: "Forge Gym Application",
      tags: ["Flutter", "Dart", "Android"],
      description: "Built a Flutter-based Android gym guide application that helps users track their workouts, view exercise tutorials, and maintain their fitness regimes on the go.",
      sourceLink: "https://github.com/kadamprashant1/forge-gym-application"
    },
    {
      id: 5,
      title: "Flask Image Editing App",
      tags: ["Python", "Flask", "OpenCV"],
      description: "Created a web application using Flask and OpenCV that allows users to upload and edit images directly from their browser using advanced image processing algorithms.",
      sourceLink: "https://github.com/kadamprashant1/flask-image-editing-app"
    }
  ]
};
