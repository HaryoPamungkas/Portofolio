export const site = {
  name: "Mahesa Haryo Pamungkas",
  tagline:
    "I turn data into insights with Python and turn designs into responsive, user-friendly web interfaces.",
  avatar: "/profile.jpeg",
  email: "mahesahp05@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/HaryoPamungkas" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mahesa-haryo-pamungkas-7850b7347/" },
  ],
};

export const about = {
  paragraphs: [
    "I am a fresh graduate in Informatics Engineering from Mercu Buana University (GPA 3.88/4.00) with two areas of focus: data analytics and front-end development.",
    "On the data side, I work with Python for data cleaning, preprocessing, exploratory analysis, clustering, and sentiment analysis. On the front-end side, I turn UI/UX designs into responsive web interfaces, built through an internship and projects such as a job portal and a text annotation platform.",
    "A year of administrative work also taught me careful data entry, record keeping, and clear communication. I enjoy projects where analysis and interface design meet.",
  ],
  facts: [
    { label: "Education", value: "Informatics Engineering" },
    { label: "GPA", value: "3.88 / 4.00" },
    { label: "Status", value: "Open to data analytics roles" },
  ],
};

export const skills = [
  {
    group: "Data Analytics",
    items: ["Python", "Pandas", "NumPy", "Matplotlib", "Machine Learning", "Sentiment Analysis"],
  },
  {
    group: "Programming",
    items: ["HTML", "CSS", "JavaScript", "Next.js", "Python", "PHP (basic)"],
  },
  {
    group: "Tools",
    items: ["Jupyter Notebook", "Google Colab", "VS Code", "Microsoft Excel"],
  },
];

export const projects = [
  {
    title: "Comparison of Automatic Labeling Methods on X",
    year: "2026",
    points: [
      "Analyzed comments from X (formerly Twitter) to evaluate three automatic sentiment labeling methods: IndoBERT, RoBERTa, and InSet Lexicon.",
      "Applied text preprocessing and SVM classification to assess the quality of each automatically labeled dataset.",
      "Compared accuracy, precision, recall, and F1-score to identify the most suitable labeling method.",
    ],
    tags: ["Python", "SVM", "IndoBERT", "RoBERTa", "Sentiment Analysis"],
    demo: "",
    repo: "",
  },
  {
    title: "HIV Knowledge Clustering in Jakarta",
    year: "2025",
    points: [
      "Used k-means clustering to analyze 2018 data on HIV knowledge levels in Jakarta.",
      "Created scatter plot visualizations to represent the categorized knowledge clusters.",
    ],
    tags: ["Python", "K-Means", "Data Visualization"],
    demo: "",
    repo: "",
  },
  {
    title: "Web-Based Text Annotation Platform",
    year: "2026",
    points: [
      "Developed the frontend of a browser-based platform for labeling text data as positive, negative, or neutral.",
      "Built an annotation interface that stores sentiment labels in a dedicated dataset column.",
      "Designed the UI for an organized and efficient annotation workflow.",
    ],
    tags: ["Frontend", "UI", "Dataset Labeling"],
    demo: "",
    repo: "",
  },
  {
    title: "Here Apply Job Website",
    year: "2024",
    points: [
      "Developed a job portal for IT divisions where users view job details and apply online.",
      "Added admin tools to visualize applicant statistics, update statuses (Accepted/Rejected), and export reports as PDF.",
    ],
    tags: ["Web", "Admin Dashboard", "PDF Export"],
    demo: "",
    repo: "",
  },
];

export const experience = [
  {
    role: "Administrative Staff",
    company: "PT. Toscana Bella",
    period: "Aug 2025 – Jul 2026",
    points: [
      "Conducted product stock opname and maintained inventory records to support stock accuracy.",
      "Handled incoming phone calls and responded to customer emails.",
      "Prepared, reviewed, and sent official correspondence, internal memos, and invoices.",
      "Recorded transaction data, client information, and important documents in Zoho Books.",
    ],
  },
  {
    role: "Frontend Development Intern",
    company: "PT. Meissa Berkah Teknologi",
    period: "Mar 2025 – May 2025",
    points: [
      "Implemented client-provided UI/UX designs as responsive web interfaces.",
      "Translated design mockups into functional layouts consistent with the original design.",
      "Collaborated with UI/UX designers to ensure accurate implementation of specifications.",
    ],
  },
];

export const education = [
  {
    school: "Mercu Buana University",
    degree: "Bachelor's Degree, Informatics Engineering",
    period: "Aug 2022 – Aug 2026",
    note: "GPA 3.88 / 4.00",
  },
  {
    school: "SMA Negeri 87 Jakarta",
    degree: "Science",
    period: "Jul 2019 – May 2022",
    note: "",
  },
];

export const certificates = [
  {
    name: "Software Engineer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2026",
    description: "Software requirements analysis, system documentation, and software architecture and UI design.",
  },
  {
    name: "Data Analysis with Python",
    issuer: "IBM, Coursera",
    year: "2026",
    description: "Data manipulation, exploratory data analysis, and data visualization with Python.",
  },
  {
    name: "Introduction to Front-End Development",
    issuer: "Meta, Coursera",
    year: "2026",
    description: "HTML, CSS, JavaScript, and the basics of building web interfaces.",
  },
  {
    name: "ASEAN Data Science Explorers",
    issuer: "ASEAN Foundation",
    year: "2023",
    description: "Data analysis, data modeling, and dashboard styling using SAP Analytics Cloud.",
  },
];
