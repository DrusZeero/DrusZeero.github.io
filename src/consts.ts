import type { Site, Metadata, Social, Category } from "@types";

// ─────────────────────────────────────────────────────────────
// Everything you normally edit lives in this file.
// ─────────────────────────────────────────────────────────────

export const SITE: Site = {
  NAME: "Pedro Bandeira",
  SHORT: "PEDRO",
  ROLE: "AI Engineer · Computer Vision",
  LOCATION: "Porto, Portugal and Manaus, Brazil",
  EMAIL: "pedrobandeirabme@outlook.com",
  // Drop the PDF at public/cv/Pedro_Bandeira_CV.pdf and the Resume buttons start downloading it.
  CV_PATH: "/cv/Pedro_Bandeira_CV.pdf",
  // Put a photo (ideally transparent PNG) in public/images/ and set e.g. "/images/pedro.png".
  // While empty, the About page shows a pose-estimation silhouette instead.
  PHOTO: "/images/pedro.webp",
  // Work-in-progress mode: search engines are asked not to index the site. Set to false for v1.
  NOINDEX: true,
};

export const HOME: Metadata = {
  TITLE: "Pedro Bandeira · AI Engineer",
  DESCRIPTION:
    "AI engineer building computer vision systems for industry and biomedical engineering, and the agent systems around them.",
};
export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Case studies: the problem, the approach, the results and what went wrong.",
};
export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "Biomedical engineer turned AI engineer: background, journey and how I work.",
};
export const CV: Metadata = {
  TITLE: "Resume",
  DESCRIPTION: "Experience, education and skills. Download the full resume as PDF.",
};
export const CONTACT: Metadata = {
  TITLE: "Contact",
  DESCRIPTION: "Opportunities, collaborations and research: get in touch.",
};

export const HERO = {
  EYEBROW: "Computer vision · Biomedical AI · AI agents",
  SUMMARY:
    "I build computer vision systems that leave the notebook and run on the line: automated inspection, additive manufacturing and 3D human pose for ergonomics and fatigue.",
};

// The "spec sheet" strip under the hero. Only real facts; swap in numbers when you have them.
export const SPECS = [
  { value: "End-to-end", label: "From data collection and annotation to deployment on the line" },
  { value: "Industry 4.0", label: "Visual inspection and additive manufacturing (SLA/SLS)" },
  { value: "3D pose", label: "Monocular pose for ergonomics (RULA) and fatigue" },
  { value: "Biomedical", label: "Bioengineering BSc and Biomedical Engineering MSc, University of Porto" },
];

// Project sections. Order = order everywhere on the site.
// Each SLUG must match a folder in src/content/projects/.
export const CATEGORIES: Category[] = [
  {
    SLUG: "computer-vision",
    NAV: "Computer Vision",
    TITLE: "Computer Vision",
    EYEBROW: "Industry 4.0",
    DESCRIPTION: "Vision systems for production: automated inspection, process monitoring and additive manufacturing.",
    ICON: "scan",
    HUE: 228,
    EXAMPLES: ["Defect detection on production lines", "Additive manufacturing quality", "Edge deployment"],
  },
  {
    SLUG: "biomedical",
    NAV: "Biomedical",
    TITLE: "Biomedical AI",
    EYEBROW: "Health & human motion",
    DESCRIPTION: "AI for biomedical engineering: medical imaging, pose and biomechanics, and biomedical signals.",
    ICON: "pulse",
    HUE: 350,
    EXAMPLES: ["3D pose and ergonomics", "Medical imaging", "ECG · EMG · EEG signals"],
  },
  {
    SLUG: "agents",
    NAV: "AI Agents",
    TITLE: "AI Agents",
    EYEBROW: "Autonomous systems",
    DESCRIPTION: "Multi-agent pipelines and autonomous loops that generate data, train and evaluate models.",
    ICON: "nodes",
    HUE: 265,
    EXAMPLES: ["Multi-agent research pipelines", "Train-evaluate loops", "Tooling for daily AI work"],
  },
  {
    SLUG: "academic",
    NAV: "Academic",
    TITLE: "Academic",
    EYEBROW: "University & research",
    DESCRIPTION: "University and research projects that do not fit the other sections.",
    ICON: "cap",
    HUE: 195,
    EXAMPLES: ["Coursework projects", "Research work", "Publications"],
  },
];

// Stack: only tools already used in a project or at work (a recruiter may ask about any of them).
export const TOOLKIT = [
  { TITLE: "Computer vision", ICON: "scan", ITEMS: ["Ultralytics YOLO", "RT-DETR", "OpenCV"] },
  { TITLE: "Pose & biomechanics", ICON: "pose", ITEMS: ["MediaPipe / BlazePose", "ViTPose", "MotionBERT", "RULA"] },
  { TITLE: "Machine learning", ICON: "cpu", ITEMS: ["Python", "PyTorch", "TensorFlow / Keras", "scikit-learn", "XGBoost"] },
  { TITLE: "Data & engineering", ICON: "layers", ITEMS: ["Roboflow", "CVAT", "SQL", "Docker", "Git (GitHub / GitLab)", "MATLAB", "C++", "Claude Code"] },
];

// Tools being learned in current projects. Move an item into TOOLKIT once a project on the site shows it.
export const LEARNING = ["ONNX", "MONAI", "nnU-Net", "MLflow", "Google Colab", "Claude Agent SDK", "MCP"];

// Scrolling band on the home page.
export const DOMAINS = [
  "Automated visual inspection",
  "Additive manufacturing · SLA/SLS",
  "Monocular 3D pose",
  "Ergonomics · RULA",
  "Fatigue detection",
  "Biomedical signals",
  "Medical imaging",
  "Multi-agent systems",
  "Edge deployment",
];

// About page: detection-style labels around the portrait (3 left, 3 right).
export const PORTRAIT_LABELS = [
  { TEXT: "biomedical_engineer", NOTE: "University of Porto, BSc + MSc", SCORE: "0.99" },
  { TEXT: "ai_engineer", NOTE: "Additive manufacturing at BBE", SCORE: "0.98" },
  { TEXT: "vision_on_the_line", NOTE: "Inspection systems, end to end", SCORE: "0.97" },
  { TEXT: "pose_3d", NOTE: "Ergonomics & fatigue research", SCORE: "0.96" },
  { TEXT: "brazil_to_portugal", NOTE: "Manaus → Marinha Grande", SCORE: "0.95" },
  { TEXT: "biodesign", NOTE: "Clinical needs first, then the tech", SCORE: "0.94" },
];

export const PHILOSOPHY =
  "A model is only finished when it runs where the problem lives: on the production line, or next to the person it is meant to help.";

// About page timeline, oldest first. Leave WHEN empty if you have not added the date yet.
export const TIMELINE = [
  { WHEN: "2019 – 2023", TITLE: "BSc Bioengineering", PLACE: "FEUP / ICBAS · University of Porto", TEXT: "Engineering for health: biology, signals, imaging and biomechanics." },
  { WHEN: "2024", TITLE: "MSc Biomedical Engineering", PLACE: "FEUP · University of Porto", TEXT: "Specialising in computer vision for health and industry." },
  { WHEN: "Jul 2025 – Apr 2026", TITLE: "Computer Vision Engineer", PLACE: "MCTech Consultoria · Manaus, Brazil", TEXT: "End-to-end vision systems for automated inspection and production KPIs, deployed at the edge." },
  { WHEN: "Oct 2026 – Present", TITLE: "AI Engineer", PLACE: "BBE Engineering · Marinha Grande, Portugal", TEXT: "AI for additive manufacturing (SLA/SLS) in the BBE.AI project." },
  { WHEN: "Oct 2026 – Jul 2027", TITLE: "MSc dissertation", PLACE: "FEUP · University of Porto", TEXT: "Ergonomic assessment and fatigue risk of industrial operators from one camera: monocular 3D pose, an adapted RULA and a fatigue risk index." },
];

// Home page spotlight for the MSc dissertation. The full write-up is the case study at SLUG.
// Milestone dates come from the approved work plan; a milestone shows as done once its date
// has passed at build time, so the bar moves forward with every deploy.
export const DISSERTATION = {
  SLUG: "biomedical/msc-dissertation-ergonomics",
  EYEBROW: "MSc dissertation · FEUP",
  PERIOD: "Oct 2026 – Jul 2027",
  TITLE: ["Ergonomics from", "one camera"],
  SUBTITLE: "Intelligent computer vision-based system for ergonomic assessment and early fatigue detection in industrial operators.",
  SUMMARY:
    "Ergonomic risk is still scored by an expert watching a few postures, or by sensors strapped to the worker. I am building a system that does it continuously from one ordinary camera: 3D pose in every frame, an adapted RULA score, and indicators of accumulated exposure that help decide where to act, when to rotate tasks and when to schedule breaks.",
  STEPS: [
    { TITLE: "Record", TEXT: "one low-cost RGB camera, nothing worn" },
    { TITLE: "3D pose", TEXT: "body keypoints in every frame" },
    { TITLE: "Joint angles", TEXT: "upper arm, lower arm, wrist, neck, trunk" },
    { TITLE: "Adapted RULA", TEXT: "risk score and action level per frame" },
    { TITLE: "Indicators", TEXT: "ergonomic KPIs and a fatigue risk index" },
  ],
  FACTS: [
    { VALUE: "4", LABEL: "monocular 3D pose models in the benchmark" },
    { VALUE: "1", LABEL: "camera per workstation" },
    { VALUE: "0", LABEL: "sensors on the operator" },
  ],
  START: "2026-11-01",
  MILESTONES: [
    { DATE: "2027-01-25", LABEL: "Proposal approved" },
    { DATE: "2027-03-05", LABEL: "System design" },
    { DATE: "2027-03-12", LABEL: "Ethics approval" },
    { DATE: "2027-04-16", LABEL: "Pose model selected" },
    { DATE: "2027-04-30", LABEL: "End-to-end prototype" },
    { DATE: "2027-05-21", LABEL: "Fatigue risk index" },
    { DATE: "2027-06-04", LABEL: "Industrial validation" },
    { DATE: "2027-06-25", LABEL: "Complete draft" },
    { DATE: "2027-07-30", LABEL: "Submitted" },
  ],
};

export const COMPETENCIES = [
  { TITLE: "Industrial vision", ICON: "scan", TEXT: "Inspection and process monitoring that survives real lighting, real parts and real cycle times." },
  { TITLE: "Biomedical AI", ICON: "pulse", TEXT: "Human pose, biomechanics and biomedical data, with the engineering context behind them." },
  { TITLE: "ML engineering", ICON: "cpu", TEXT: "Datasets, training, evaluation and deployment as one pipeline, not separate hand-offs." },
  { TITLE: "AI agents", ICON: "nodes", TEXT: "Agents that automate research, data generation and model evaluation." },
];

export const SOCIALS: Social[] = [
  { NAME: "github", LABEL: "GitHub", HREF: "https://github.com/DrusZeero", ICON: "github" },
  { NAME: "linkedin", LABEL: "LinkedIn", HREF: "https://www.linkedin.com/in/pedrobandeirabme/", ICON: "linkedin" },
];

export const INQUIRY_TYPES = [
  { LABEL: "Job opportunity", ICON: "briefcase" },
  { LABEL: "Collaboration", ICON: "nodes" },
  { LABEL: "Research", ICON: "cap" },
  { LABEL: "Consulting", ICON: "cpu" },
  { LABEL: "Speaking", ICON: "mic" },
  { LABEL: "Other", ICON: "mail" },
];
