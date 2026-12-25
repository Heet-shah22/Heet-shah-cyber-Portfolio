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
    portraitSrc: "heet-portrait.jpeg",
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
    { id: "all", label: "All Work" },
    { id: "cpp-oop", label: "C++ / OOP" },
    { id: "dsa", label: "Data Structures" },
    { id: "networking", label: "Networking" },
    { id: "security", label: "Security / Draft" }
  ],

  /* 5 honest academic exercises & editable draft entries */
  projects: [
    { id: "spendwise", number: "01", title: "SpendWise", category: "apps", categoryLabel: "Application", status: "Personal Project", year: "Project", summary: "A personal finance management application.", context: "Designed with a dark interface, burnt-orange accents, and a clean, spacious layout.", challenge: "Features and implementation details are available to add when confirmed.", tools: [], art: "projSpend", linkLabel: "Visit Live Project ↗", linkNote: "Add the verified project URL here.", liveUrl: "https://spendwise-tracker-theta.vercel.app/", notes: ["Illustrative artwork; replace with a real screenshot when available.", "Add confirmed features, technologies, and current status."] },
    { id: "password-strength-checker", number: "02", title: "Password Strength Checker", category: "security", categoryLabel: "Cyber Security", status: "Personal Project", year: "Project", summary: "A project that evaluates password strength.", context: "It evaluates strength and identifies predictable password patterns.", challenge: "Implementation details and current status can be added when confirmed.", tools: [], art: "projPassword", linkLabel: "Visit Live Project ↗", linkNote: "Add the verified project URL here.", liveUrl: "https://password-strength-checker-mit-wpu.vercel.app/", notes: ["Illustrative artwork; replace with a screenshot when available.", "Add verified technologies and link."] },
    { id: "task-flow-studio", number: "03", title: "Task Flow Studio", category: "apps", categoryLabel: "Application", status: "Personal Project · Details to confirm", year: "Project", summary: "A personal project with details to be added.", context: "Project scope and features are awaiting confirmation.", challenge: "Add the confirmed description, technologies, and current status.", tools: [], art: "projTask", linkLabel: "Project Link", linkNote: "Add the verified project URL here.", liveUrl: "", notes: ["Illustrative artwork; replace with a screenshot when available.", "Confirm whether this is the TaskFlow project described in prior chats."] },

    {
      id: "vehicle-management",
      number: "04",
      title: "Vehicle Management System",
      category: "cpp-oop",
      categoryLabel: "C++ / OOP",
      status: "Academic Exercise · Editable Draft",
      year: "Coursework",
      summary:
        "An academic C++ exercise structuring vehicle records with classes, attributes, and menu-driven console operations.",
      context:
        "Organizing vehicle information (ID, model, type, status) inside OOP classes keeps logic easier to read and extend than loose variables. This is an editable draft template for your actual code.",
      challenge:
        "Keep adding, viewing, searching, and updating records clear while practicing modular C++ structure and basic input handling.",
      tools: ["C++", "OOP", "VS Code"],
      art: "projVehicle",
      linkLabel: "GitHub Repository (Editable)",
      linkNote:
        "No external URL is set. Add your real link at projects[0].liveUrl in portfolio/data.js.",
      liveUrl: "",
      notes: [
        "Replace this note with your exact class hierarchy and menu options",
        "Add real console outputs or screenshots if desired",
        "Attach a verified GitHub URL when ready"
      ]
    },
    {
      id: "threaded-binary-tree",
      number: "05",
      title: "Threaded Binary Tree",
      category: "dsa",
      categoryLabel: "Data Structures",
      status: "Academic Exercise · Editable Draft",
      year: "Coursework",
      summary:
        "A data structures exercise exploring how null child pointers in a binary tree can act as in-order thread links.",
      context:
        "Standard binary tree traversal relies on recursion or an explicit stack. Threaded binary trees reuse empty pointers with flag bits to guide traversal directly to an in-order predecessor or successor.",
      challenge:
        "Distinguishing genuine child branches from thread links reliably so insertion and traversal stay accurate.",
      tools: ["Data Structures", "Pointers", "Traversal"],
      art: "projTree",
      linkLabel: "Code Notes / Repo (Editable)",
      linkNote:
        "Update projects[1].liveUrl in portfolio/data.js with your verified repository or notes URL.",
      liveUrl: "",
      notes: [
        "Specify single or double threaded variant",
        "Record the language used (C or C++) and key operations",
        "Add edge cases verified during lab sessions"
      ]
    },
    {
      id: "linked-list",
      number: "06",
      title: "Linked List Implementation",
      category: "dsa",
      categoryLabel: "Data Structures",
      status: "Academic Exercise · Editable Draft",
      year: "Coursework",
      summary:
        "Hands-on implementation of chained nodes from HEAD to NULL—practicing insertion, deletion, and sequential traversal.",
      context:
        "Unlike contiguous arrays, linked lists connect dynamically allocated nodes using pointers or references, turning abstract diagrams into careful code.",
      challenge:
        "Keeping pointer links valid across edge cases: empty list, single node, head updates, and tail termination at NULL.",
      tools: ["Data Structures", "Algorithms", "VS Code"],
      art: "projLinkedList",
      linkLabel: "Implementation Link (Editable)",
      linkNote:
        "Add your real link at projects[2].liveUrl in portfolio/data.js.",
      liveUrl: "",
      notes: [
        "Note singly, doubly, or circular list variant",
        "Record the language used",
        "Include memory-cleanup notes if relevant"
      ]
    },
    {
      id: "packet-tracer-network",
      number: "07",
      title: "Network Design in Packet Tracer",
      category: "networking",
      categoryLabel: "Networking",
      status: "Academic Lab · Editable Draft",
      year: "Coursework",
      summary:
        "A topology design exercise in Cisco Packet Tracer linking end devices, switches, and routing paths to study networking fundamentals.",
      context:
        "Cisco Packet Tracer provides a visual simulation environment to wire devices, document addressing, and test basic connectivity without physical rack equipment.",
      challenge:
        "Keeping device roles, cable links, and addressing notes structured so traffic paths stay easy to inspect.",
      tools: ["Cisco Packet Tracer", "Networking Fundamentals"],
      art: "projNetwork",
      linkLabel: "Topology Notes (Editable)",
      linkNote:
        "Update projects[3].liveUrl in portfolio/data.js when ready.",
      liveUrl: "",
      notes: [
        "Update with your real router/switch count and layout",
        "Record verified IP/subnet entries if you choose",
        "Attach screenshots exported from Cisco Packet Tracer"
      ]
    },
    {
      id: "security-draft-slot",
      number: "08",
      title: "Cyber Security Lab Slot",
      category: "security",
      categoryLabel: "Security / Draft",
      status: "Editable Placeholder · Open Slot",
      year: "Upcoming",
      summary:
        "A reserved editable slot for a future Cyber Security & Forensics lab note, script, or verified write-up—no invented claims.",
      context:
        "As an undergraduate specializing in Cyber Security and Forensics (2024–2028), this editable fifth card lets you publish new verified work effortlessly.",
      challenge:
        "Document strictly what you ran, observed, and verified inside your own lab environment.",
      tools: ["Cyber Security", "Forensics", "Editable"],
      art: "projSecurity",
      linkLabel: "Reserve Link Slot (Editable)",
      linkNote:
        "Replace projects[4] in portfolio/data.js with your verified future project title, summary, and link.",
      liveUrl: "",
      notes: [
        "Choose a completed coursework lab or personal utility",
        "Replace title, category, summary, and artwork",
        "Remove draft label only once verified"
      ]
    }
  ]
};
