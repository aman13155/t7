export type StopId = 'about' | 'work' | 'skills' | 'journey' | 'contact'

export interface Stop {
  id: StopId
  label: string
  eyebrow: string
  title: string
  summary: string
  position: [number, number, number]
  color: string
}

export const stops: Stop[] = [
  {
    id: 'about',
    label: 'The cabin',
    eyebrow: 'About Aman',
    title: 'Research-minded. Builder at heart.',
    summary: 'I’m Aman, an MCA graduate with hands-on work across AI, machine learning, computer vision, bioinformatics, NLP, and full-stack development. I’m interested in intelligent, data-driven applications that solve real problems.',
    position: [-9, 0, -5],
    color: '#f0a267',
  },
  {
    id: 'work',
    label: 'The gallery',
    eyebrow: 'Selected projects · 2025—26',
    title: 'Ideas, explored in code.',
    summary: 'Research and software projects across medical-image segmentation, single-cell gene expression, retrieval-augmented AI, and secure cloud-file workflows.',
    position: [0, 0, -8],
    color: '#8aa5ee',
  },
  {
    id: 'skills',
    label: 'The greenhouse',
    eyebrow: 'Tools of the trade',
    title: 'Tools for research and software.',
    summary: 'Tools across programming, machine learning, data science, bioinformatics, web development, cloud platforms, and databases—shown through projects and certifications.',
    position: [9, 0, -4],
    color: '#83b79b',
  },
  {
    id: 'journey',
    label: 'The lookout',
    eyebrow: 'Experience & education',
    title: 'A path through data and technology.',
    summary: 'From computer applications studies to internships in data analytics and IoT, I’ve built a foundation for exploring research questions and turning them into working software.',
    position: [8, 0, 6],
    color: '#d78a9b',
  },
  {
    id: 'contact',
    label: 'The boathouse',
    eyebrow: 'Connect with Aman',
    title: 'Let’s talk about good work.',
    summary: 'For project questions, research conversations, or professional opportunities, the best way to reach me is through my GitHub profile.',
    position: [-8, 0, 6],
    color: '#e5c76e',
  },
]

export const projects = [
  {
    number: '01',
    name: 'FOCUS AI',
    category: 'Medical imaging · 2026',
    description: 'DeepLabV3–ResNet50 segmentation with a FastAPI interface for cardiac and thorax region overlays in fetal ultrasound images.',
    tags: ['PyTorch', 'FastAPI', 'Computer vision'],
    accent: '#e9a47d',
    repository: 'https://github.com/aman13155/focus-ai',
    demo: 'https://t4-t2uw.onrender.com/',
  },
  {
    number: '02',
    name: 'Gene Perturbation Prediction',
    category: 'Deep learning research · 2026',
    description: 'An Attention-MLP and GEARS comparison for predicting gene-expression responses in the Adamson Perturb-seq dataset.',
    tags: ['PyTorch', 'AnnData', 'GEARS'],
    accent: '#9cafe9',
    repository: 'https://github.com/aman13155/Single-Cell-Gene-Expression-Prediction',
  },
  {
    number: '03',
    name: 'RAG-Based AI Agent',
    category: 'Generative AI · 2026',
    description: 'A retrieval-augmented assistant for document question answering, using vector search and a FastAPI service.',
    tags: ['LangChain', 'FAISS', 'FastAPI'],
    accent: '#91b998',
    repository: 'https://github.com/aman13155/ai-agent',
  },
  {
    number: '04',
    name: 'Secure Cloud File System',
    category: 'Academic project · 2026',
    description: 'A Flask prototype combining file encryption, SHA-256 integrity checks, Google Drive storage, and tamper detection.',
    tags: ['Python', 'Flask', 'SHA-256'],
    accent: '#d78a9b',
    repository: 'https://github.com/aman13155/blockchain-secure-ml-system',
  },
  {
    number: '05',
    name: 'Karnataka Tourism Portal',
    category: 'Full-stack web · 2025',
    description: 'A tourism and booking portal with user accounts, booking management, and an admin experience.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    accent: '#dbb96f',
    repository: 'https://github.com/aman13155/karanataka-toursim-website',
  },
  {
    number: '06',
    name: 'Handwriting Recognition',
    category: 'Deep learning · 2026',
    description: 'A convolutional recurrent neural network project for recognizing handwritten text from images.',
    tags: ['Python', 'Keras', 'CRNN'],
    accent: '#76a9a0',
    repository: 'https://github.com/aman13155/Handwriting-Recognition-using-CRNN',
  },
]

export const skills = [
  { label: 'Programming', tools: 'Python · Java · JavaScript · C/C++ · PHP · R' },
  { label: 'AI & machine learning', tools: 'Machine learning · Deep learning · NLP · Computer vision · Generative AI · PyTorch · TensorFlow · Keras · scikit-learn' },
  { label: 'Data science & bioinformatics', tools: 'Pandas · NumPy · Matplotlib · Scanpy · AnnData · GEARS · Geneformer' },
  { label: 'Web, cloud & data', tools: 'Node.js · Express · Flask · FastAPI · AWS · OCI · MySQL · MongoDB · SQLite · Oracle' },
]

export const timeline = [
  { year: '2024 — 2026', title: 'Master of Computer Applications', place: 'University of Mysore, Manasagangotri Campus.' },
  { year: 'SEP — OCT 2024', title: 'Data Analytics Intern', place: 'Unified Mentor.' },
  { year: 'MAY — JUN 2024', title: 'IoT Intern', place: 'Innovant IT Solutions.' },
  { year: '2021 — 2024', title: 'Bachelor of Computer Applications', place: 'Sahyadri Science College.' },
]

export const certifications = [
  { name: 'IBM AI Developer Professional Certificate', issuer: 'IBM · Coursera', url: 'https://www.coursera.org/account/accomplishments/professional-cert/LVMPPAFWZXGY' },
  { name: 'Google Cybersecurity Professional Certificate', issuer: 'Google · Coursera', url: 'https://www.coursera.org/account/accomplishments/specialization/H9QKZ97Y6OJ3' },
  { name: 'Programming for Everybody (Python)', issuer: 'University of Michigan · Coursera', url: 'https://www.coursera.org/account/accomplishments/records/QRSEL5P7DX3M' },
  { name: 'Building Generative AI-Powered Applications with Python', issuer: 'Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/JQ6S71GLQQ45' },
  { name: 'Introduction to Internet of Things', issuer: 'Coursera', url: 'https://www.coursera.org/account/accomplishments/records/2XOS1JJOUP39' },
  { name: 'Power BI Micro Course', issuer: 'SkillCourse', url: 'https://edu.skillcourse.in/view-certificate/SC-Q3CYWYPXZI' },
  { name: 'DeepLearning.AI Accomplishment', issuer: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/accomplishments/7c98a761-8d3e-42ea-b124-5bb20e70e1cd' },
  { name: 'Advanced Diploma in Information Technology', issuer: 'RCSS · Government of Karnataka', url: 'https://drive.google.com/file/d/1bfaE-GV7URZ2HZzqtMg-gKZdcXfcxAv-/view' },
]

export const profile = {
  name: 'Aman',
  username: 'aman13155',
  location: 'Tarikere, Karnataka, India',
  avatar: 'https://avatars.githubusercontent.com/u/160218792?v=4',
  github: 'https://github.com/aman13155',
  linkedin: 'https://www.linkedin.com/in/aman-aa311a215/',
  email: 'Amantarikere1@gmail.com',
  resume: 'https://drive.google.com/file/d/179dpHNsBX7nViLKq3iFZRxAlREdPpuEP/view?usp=drivesdk',
}
