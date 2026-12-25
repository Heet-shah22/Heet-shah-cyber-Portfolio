/* ==========================================================================
   HEET SHAH — EDITABLE PORTFOLIO DATA
   ==========================================================================
   Edit any field below, save, and refresh portfolio/index.html locally.

   Accuracy & honesty rules:
   - Personal identity, university, degree, dates, and familiar coursework
     topics reflect Heet Shah accurately.
   - Reference skill category labels and review masonry cards include clearly
     labeled editable sample copy—do NOT treat sample labels as verified
     professional achievements or real testimonials.
   - Replace `url: ""` and set `isPlaceholder: false` to activate a real link.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Heet Shah",
    firstName: "Heet",
    lastName: "Shah",
    monogram: "HS",
    role: "B.Tech CSE · Cyber Security & Forensics",
    university: "MIT World Peace University, Pune",
    period: "2024 – 2028",
    location: "Pune, India",
    leftCaption: "B.Tech CSE · Cyber Security & Forensics",
    rightCaption: "MIT-WPU, Pune · 2024–2028",
    /* Relative filenames ONLY — never alter byte assets from tooling */
    portraitSrc: "heet-portrait.png",
    portraitAlt: "Portrait of Heet Shah",
    signatureSrc: "heet-signature.webp",
    signatureAlt: "Handwritten signature of Heet",
    email: "heetbshah05@gmail.com",
    emailNote:
      "Direct email address for portfolio enquiries.",
    formspreeEndpoint: "https://formspree.io/f/mpprkppk",
    /* Initial load black greeting intro (NOT "Welcome to my world!") */
    greetings: [
      "Hello",
      "नमस्ते",
      "こんにちは",
      "Hola",
      "Bonjour",
      "Ciao"
    ],
    portfolioTransitionText: "Welcome to my world!",
    aboutHeadingPrefix: "Curious about how",
    aboutHeadingAccent: "systems, networks",
    aboutHeadingSuffix: "& code work beneath the surface.",
    aboutLead:
      "I’m Heet Shah, a B.Tech Computer Science and Engineering student specializing in Cyber Security and Forensics at MIT World Peace University, Pune (2024–2028).",
    aboutParagraphs: [
      "My core academic interests are cybersecurity, programming, and computer networks. I practice through coursework—building familiarity with C, C++, Python, Java, data structures, algorithms, OOP, networking fundamentals, VS Code, GitHub, and Cisco Packet Tracer.",
      "This portfolio mirrors the requested visual structure while keeping personal claims honest: skill labels marked as sample copy, future review slots, and project drafts are all clearly editable inside portfolio/data.js."
    ],
    tools: [
      "C",
      "C++",
      "Python",
      "Java",
      "Data Structures",
      "Algorithms",
      "OOP",
      "Networking Fundamentals",
      "VS Code",
      "GitHub",
      "Cisco Packet Tracer"
    ],
    resumeEntries: [
      {
        title: "B.Tech — Computer Science & Engineering",
        org: "MIT World Peace University, Pune",
        period: "2024 – 2028",
        detail:
          "Specialization: Cyber Security and Forensics. Coursework includes programming, data structures & algorithms, OOP, and computer networks."
      },
      {
        title: "Editable Experience / Certification Slot",
        org: "Add verified entry when ready",
        period: "Future / Editable",
        detail:
          "No internships, certifications, or awards are invented here. Update portfolio/data.js with verified details only."
      }
    ],
    socials: [
      { id: "github", label: "GitHub", handle: "Heet-shah22", url: "https://github.com/Heet-shah22", isPlaceholder: false, path: "profile.socials[0].url" },
      { id: "linkedin", label: "LinkedIn", handle: "heet-shah-cyber-security", url: "https://www.linkedin.com/in/heet-shah-cyber-security/", isPlaceholder: false, path: "profile.socials[1].url" }
    ],
    resumeNote:
      "Printable preview generated from portfolio/data.js. Only verified academic details are shown—no invented internships, certifications, or metrics."
  },

  /* 9 numbered Skill cards personalised to Heet Shah's B.Tech CSE (Cyber Security & Forensics) background. */
  skills: [
    {
      number: "01",
      title: "Cybersecurity",
      badge: "Core Specialization",
      summary:
        "I explore how digital threats work, identify common security risks and understand how to protect systems and sensitive information.",
      tags: ["Threat Awareness", "Data Protection", "Security Fundamentals"],
      reelMode: "web",
      reelLabel: "01 · Cybersecurity"
    },
    {
      number: "02",
      title: "Digital Forensics",
      badge: "Academic Focus",
      summary:
        "I am developing my understanding of digital investigations, electronic evidence and the techniques used to understand security incidents.",
      tags: ["Digital Evidence", "Incident Analysis", "Cyber Forensics"],
      reelMode: "uiux",
      reelLabel: "02 · Digital Forensics"
    },
    {
      number: "03",
      title: "Web Development",
      badge: "Applied Development",
      summary:
        "I build practical web applications that turn everyday problems into simple, accessible digital solutions, including SpendWise and Password Strength Checker.",
      tags: ["Web Applications", "Responsive Design", "User Experience"],
      reelMode: "graphic",
      reelLabel: "03 · Web Development"
    },
    {
      number: "04",
      title: "Computer Networking",
      badge: "Network Fundamentals",
      summary:
        "I explore how devices communicate, how networks are structured and how data travels through interconnected systems.",
      tags: ["Cisco Packet Tracer", "TCP/IP", "Network Architecture"],
      reelMode: "visual",
      reelLabel: "04 · Computer Networking"
    },
    {
      number: "05",
      title: "Programming & Development",
      badge: "Technical Skills",
      summary:
        "I use programming to translate ideas into working solutions while strengthening my understanding of software design and development.",
      tags: ["C & C++", "Python", "Java"],
      reelMode: "video",
      reelLabel: "05 · Programming & Development"
    },
    {
      number: "06",
      title: "Data Structures & Algorithms",
      badge: "Computational Thinking",
      summary:
        "I approach complex problems by breaking them into smaller, manageable steps and exploring efficient ways to organise and process data.",
      tags: ["Problem Solving", "Algorithms", "Time Complexity"],
      reelMode: "marketing",
      reelLabel: "06 · Data Structures & Algorithms"
    },
    {
      number: "07",
      title: "AI-Assisted Development",
      badge: "Development Workflow",
      summary:
        "I integrate artificial intelligence into my development workflow to explore ideas, build prototypes, troubleshoot issues and improve my projects.",
      tags: ["Antigravity", "ChatGPT", "Prompt Engineering"],
      reelMode: "social",
      reelLabel: "07 · AI-Assisted Development"
    },
    {
      number: "08",
      title: "Research & Analysis",
      badge: "Analytical Skills",
      summary:
        "I enjoy investigating complex topics, evaluating information and transforming research into clear, practical insights.",
      tags: ["Technical Research", "Market Research", "Case Studies"],
      reelMode: "ai",
      reelLabel: "08 · Research & Analysis"
    },
    {
      number: "09",
      title: "Technical Communication",
      badge: "Communication Skills",
      summary:
        "I simplify complex technical concepts through structured explanations, documentation and presentations that make information easier to understand.",
      tags: ["Documentation", "Presentations", "Knowledge Sharing"],
      reelMode: "branding",
      reelLabel: "09 · Technical Communication"
    }
  ],

  /* Clearly marked editable Review placeholder slots — NO fake clients or testimonials */
  reviewFilters: [
    { id: "all", label: "All Slots" },
    { id: "peer", label: "Peer Notes" },
    { id: "mentor", label: "Mentor Slots" },
    { id: "project", label: "Project Feedback" }
  ],

  reviews: [
    {
      id: "rev-01",
      group: "peer",
      stars: 5,
      quote: "Editable placeholder slot — replace with a real, verified note from a classmate or teammate who reviewed your work.",
      author: "Placeholder Reviewer 01",
      role: "Editable Peer Role · data.js",
      tall: false
    },
    {
      id: "rev-02",
      group: "mentor",
      stars: 5,
      quote: "No testimonials are fabricated in this build. Use this taller masonry card to add verified feedback from a faculty member, lab instructor, or mentor once permission is granted.",
      author: "Placeholder Reviewer 02",
      role: "Editable Mentor Slot · data.js",
      tall: true
    },
    {
      id: "rev-03",
      group: "project",
      stars: 5,
      quote: "Replace with authentic feedback on a coursework repository, diagram, or collaborative lab exercise.",
      author: "Placeholder Reviewer 03",
      role: "Editable Project Feedback · data.js",
      tall: false
    },
    {
      id: "rev-04",
      group: "peer",
      stars: 5,
      quote: "Keep this slot clearly marked as editable until you have a verified quote to share publicly.",
      author: "Placeholder Reviewer 04",
      role: "Editable Teammate Slot · data.js",
      tall: true
    },
    {
      id: "rev-05",
      group: "project",
      stars: 5,
      quote: "Short editable feedback card matching the reference star-card masonry rhythm.",
      author: "Placeholder Reviewer 05",
      role: "Editable Feedback Slot · data.js",
      tall: false
    },
    {
      id: "rev-06",
      group: "mentor",
      stars: 5,
      quote: "Future verified feedback slot—edit author, role, star count, and text inside portfolio/data.js.",
      author: "Placeholder Reviewer 06",
      role: "Editable Review Slot · data.js",
      tall: false
    }
  ],

  /* Portfolio View filter categories */
  filters: [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "cpp-oop", label: "C++ / OOP" },
    { id: "dsa", label: "Data Structures" },
    { id: "networking", label: "Networking" },
    { id: "security", label: "Cybersecurity" }
  ],

  /* Personal & academic projects (empty placeholder slots removed) */
  projects: [
    {
      id: "spendwise",
      number: "01",
      title: "SpendWise",
      category: "web",
      categoryLabel: "Web Development",
      status: "Personal Project",
      year: "Live",
      summary:
        "A personal finance management web application designed to help track expenses cleanly and effortlessly.",
      context:
        "Built with a dark, modern interface, warm orange accents, and a spacious layout focused on everyday usability.",
      challenge:
        "Keeping expense tracking intuitive and clutter-free while maintaining clear visual hierarchy across desktop and mobile screens.",
      tools: ["Web Development", "UI/UX", "Responsive Design"],
      art: "projSpend",
      linkLabel: "Visit Live Project ↗",
      linkNote: "",
      liveUrl: "https://spendwise-tracker-theta.vercel.app/",
      notes: [
        "Clean dark interface with warm orange accent hierarchy",
        "Responsive layout optimised for desktop and mobile use",
        "Deployed live on Vercel"
      ]
    },
    {
      id: "password-strength-checker",
      number: "02",
      title: "Password Strength Checker",
      category: "security",
      categoryLabel: "Cybersecurity",
      status: "Personal Project",
      year: "Live",
      summary:
        "A cybersecurity web utility that evaluates password strength and identifies predictable patterns.",
      context:
        "Designed to promote stronger password hygiene by giving instant, understandable feedback on password quality and common weaknesses.",
      challenge:
        "Flagging predictable patterns accurately while presenting clear, actionable guidance without overwhelming the user.",
      tools: ["Cybersecurity", "Web Development", "Pattern Analysis"],
      art: "projPassword",
      linkLabel: "Visit Live Project ↗",
      linkNote: "",
      liveUrl: "https://password-strength-checker-mit-wpu.vercel.app/",
      notes: [
        "Real-time password strength evaluation",
        "Detects predictable and weak password patterns",
        "Deployed live on Vercel"
      ]
    },
    {
      id: "task-flow-studio",
      number: "03",
      title: "Task Flow Studio",
      category: "web",
      categoryLabel: "Web Development",
      status: "In Progress",
      year: "Ongoing",
      summary:
        "A task and workflow management web application currently in active development.",
      context:
        "Focused on organizing everyday tasks and workflows in a structured, distraction-free workspace.",
      challenge:
        "Designing clear task flows and responsive interactions while keeping the interface lightweight and easy to navigate.",
      tools: ["Web Development", "UI Design"],
      art: "projTask",
      linkLabel: "Visit Live Project ↗",
      linkNote: "",
      liveUrl: "",
      notes: [
        "Currently in progress",
        "Structured board-style task workflow layout",
        "Built for simple, distraction-free productivity"
      ]
    },
    {
      id: "vehicle-management",
      number: "04",
      title: "Vehicle Management System",
      category: "cpp-oop",
      categoryLabel: "C++ / OOP",
      status: "Academic Project",
      year: "Coursework",
      summary:
        "An academic C++ project structuring vehicle records using classes, attributes, and menu-driven console operations.",
      context:
        "Organising vehicle data (ID, model, type, and status) inside OOP classes keeps program logic modular, readable, and easier to extend.",
      challenge:
        "Implementing clear record addition, viewing, searching, and updates while practising structured C++ design and input handling.",
      tools: ["C++", "OOP", "VS Code"],
      art: "projVehicle",
      linkLabel: "",
      linkNote: "",
      liveUrl: "",
      notes: [
        "Object-oriented class design for structured vehicle records",
        "Menu-driven operations for adding, viewing, and managing entries",
        "Built as part of B.Tech CSE coursework at MIT-WPU"
      ]
    },
    {
      id: "threaded-binary-tree",
      number: "05",
      title: "Threaded Binary Tree",
      category: "dsa",
      categoryLabel: "Data Structures",
      status: "Academic Project",
      year: "Coursework",
      summary:
        "A data structures project exploring how null child pointers in a binary tree can serve as in-order thread links.",
      context:
        "Standard binary tree traversal relies on recursion or an explicit stack. Threaded binary trees reuse empty pointers with flags to guide traversal directly to an in-order predecessor or successor.",
      challenge:
        "Distinguishing genuine child branches from thread links reliably so insertion and traversal remain accurate.",
      tools: ["Data Structures", "Pointers", "Traversal"],
      art: "projTree",
      linkLabel: "",
      linkNote: "",
      liveUrl: "",
      notes: [
        "Stackless in-order traversal using thread links",
        "Pointer flag handling for child vs. thread distinction",
        "Built as part of B.Tech CSE coursework at MIT-WPU"
      ]
    },
    {
      id: "linked-list",
      number: "06",
      title: "Linked List Implementation",
      category: "dsa",
      categoryLabel: "Data Structures",
      status: "Academic Project",
      year: "Coursework",
      summary:
        "Hands-on implementation of chained nodes from HEAD to NULL, covering insertion, deletion, and sequential traversal.",
      context:
        "Unlike contiguous arrays, linked lists connect dynamically allocated nodes using pointers or references, reinforcing memory and pointer fundamentals.",
      challenge:
        "Keeping pointer links valid across edge cases including empty lists, single-node lists, head updates, and tail termination at NULL.",
      tools: ["Data Structures", "Algorithms", "VS Code"],
      art: "projLinkedList",
      linkLabel: "",
      linkNote: "",
      liveUrl: "",
      notes: [
        "Dynamic node linking with insertion, deletion, and traversal",
        "Edge-case handling for head, tail, and empty list states",
        "Built as part of B.Tech CSE coursework at MIT-WPU"
      ]
    },
    {
      id: "packet-tracer-network",
      number: "07",
      title: "Network Design in Packet Tracer",
      category: "networking",
      categoryLabel: "Networking",
      status: "Academic Project",
      year: "Coursework",
      summary:
        "A network topology designed in Cisco Packet Tracer linking end devices, switches, and routing paths to study networking fundamentals.",
      context:
        "Cisco Packet Tracer provides a visual simulation environment for wiring devices, configuring addressing, and verifying connectivity across a network.",
      challenge:
        "Keeping device roles, cabling, and IP addressing structured so traffic paths remain reliable and easy to troubleshoot.",
      tools: ["Cisco Packet Tracer", "TCP/IP", "Networking"],
      art: "projNetwork",
      linkLabel: "",
      linkNote: "",
      liveUrl: "",
      notes: [
        "Simulated topology with switches, end devices, and routing paths",
        "Structured addressing and connectivity verification",
        "Built as part of B.Tech CSE coursework at MIT-WPU"
      ]
    }
  ]
};
