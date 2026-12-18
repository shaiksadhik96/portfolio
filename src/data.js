export const profile = {
  name: 'Shaik Sadhik',
  roles: ['Software Engineer Intern', 'Full Stack Developer', 'Cybersecurity Enthusiast', 'React Engineer', 'VAPT Learner'],
  tagline: 'Software Engineer Intern at RealPage building reliable, well-tested and secure web applications.',
  bio: 'Full Stack developer and cybersecurity-focused CS student who ships Angular and React interfaces, REST APIs and automated test suites that push code coverage above 80%.',
  phone: '+91 9618961646',
  email: 'sadhikshaik9618@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sadhik-shaik-1878b8312',
  github: 'https://github.com/shaiksadhik96',
  photo: `${import.meta.env.BASE_URL}profile.webp`,
  awardPhoto: `${import.meta.env.BASE_URL}award.webp`,
  resume: `${import.meta.env.BASE_URL}Sadhik_Shaik_Resume.pdf`,
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const trustedBy = ['RealPage', 'Digitos IT Solutions', 'Supraja Technologies', 'Sreenidhi Institute of Science & Technology']

export const stats = [
  { value: 9.0, decimals: 1, suffix: '/10', label: 'CGPA' },
  { value: 80, decimals: 0, suffix: '%+', label: 'Test Coverage Achieved' },
  { value: 8, decimals: 0, suffix: '', label: 'Projects Built' },
  { value: 3, decimals: 0, suffix: '', label: 'Internships' },
]

export const highlights = [
  { icon: 'layout', title: 'Software Engineering', text: 'Angular dashboard visualizations and responsive React interfaces for real products.' },
  { icon: 'test', title: 'Quality & Testing', text: 'Unit and integration testing, automated test generation, coverage raised above 80%.' },
  { icon: 'server', title: 'Full-Stack Web', text: 'REST APIs with Node.js, Express, MongoDB and MySQL, with role-based access.' },
  { icon: 'shield', title: 'Security Mindset', text: 'VAPT training, network analysis with Wireshark and secure-by-design UIs.' },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Specialization in Cybersecurity',
  school: 'Sreenidhi Institute of Science and Technology',
  location: 'Hyderabad, India',
  period: 'Nov 2022 – Jun 2026',
  gpa: '9.0 / 10',
  coursework: ['Cybersecurity', 'Web Development', 'Java Programming', 'Computer Networking Fundamentals'],
}

export const certifications = [
  { name: 'Oracle Cloud Infrastructure 2025 Foundations Associate', issuer: 'Oracle', year: '2025' },
  { name: 'Introduction to Cyber Security', issuer: 'Cisco Networking Academy', year: '2025' },
  { name: 'Vulnerability Assessment & Penetration Testing', issuer: 'Supraja Technologies', year: '2025' },
  { name: 'Python Programming', issuer: 'IIT Madras' },
  { name: 'Java (Basic)', issuer: 'HackerRank' },
]

export const experiences = [
  {
    role: 'Software Engineer Intern', company: 'RealPage', period: 'Apr 2026 – Present', current: true,
    metric: { value: '80%+', label: 'code coverage achieved' },
    summary: 'Contributing to application development, test automation, and software quality improvement.',
    points: [
      'Developed and enhanced Angular dashboard visualizations to improve application functionality.',
      'Created unit and integration tests and fixed bugs, raising code coverage above 80% across the repositories I worked on.',
      'Automated test case generation, fixed failing test cases and improved existing test suites.',
      'Performed integration testing to validate application functionality and ensure components work correctly within the product.',
    ],
    tags: ['Angular', 'Unit Testing', 'Integration Testing', 'Test Automation', 'Code Coverage'],
  },
  {
    role: 'Web Developer Intern', company: 'Digitos IT Solutions Pvt Ltd', period: 'Feb 2026 – May 2026',
    summary: 'Full-stack Developer Intern contributing to real-world web development projects.',
    points: [
      'Collaborated with design and development teams to build responsive web applications.',
      'Performed unit testing and contributed to the successful delivery of live projects.',
    ],
    tags: ['Full Stack', 'Responsive UI', 'Unit Testing'],
  },
  {
    role: 'Cybersecurity Intern', company: 'Supraja Technologies', period: 'Internship',
    summary: 'Worked on cybersecurity projects and actively participated in team discussions to deliver high-quality results.',
    points: ['Built a secure, responsive UI for a USB port control tool.', 'Applied VAPT fundamentals to real project work.'],
    tags: ['VAPT', 'Python', 'Bootstrap'],
  },
]

export const award = {
  title: 'Benchmark Award',
  program: 'Campus to Corporate Program',
  org: 'RealPage',
  text: 'Certificate of Excellence for demonstrating outstanding performance and contribution, recognised for discipline and commitment.',
}

// Grouped exactly as on the resume; no fabricated proficiency numbers.
export const skillGroups = [
  { title: 'Networking & Security', icon: 'shield', color: '#a855f7', items: ['Operating Systems', 'TCP/IP', 'IDS/IPS', 'Firewalls', 'SIEM Fundamentals', 'Wireshark', 'VAPT'] },
  { title: 'Programming Languages', icon: 'code', color: '#22d3ee', items: ['Java', 'Python', 'JavaScript'] },
  { title: 'Web & Database', icon: 'layout', color: '#ec4899', items: ['React', 'Angular', 'Node.js / Express', 'MongoDB', 'MySQL'] },
  { title: 'Cloud', icon: 'db', color: '#22d3ee', items: ['AWS', 'Oracle Cloud Infrastructure (OCI)'] },
  { title: 'Development Tools', icon: 'tool', color: '#a855f7', items: ['Azure DevOps', 'Git', 'GitHub', 'Version Control', 'Pull Requests', 'Postman'] },
  { title: 'Soft Skills', icon: 'users', color: '#ec4899', items: ['Client Interaction', 'Teamwork'] },
]

export const marqueeTech = [
  'React', 'Angular', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Java', 'Python', 'JavaScript', 'AWS', 'OCI',
  'Azure DevOps', 'Git', 'GitHub', 'Wireshark', 'TCP/IP', 'Firewalls', 'SIEM', 'VAPT', 'Unit Testing',
]

// `live: null` means there is no public deployment – the card links to GitHub instead.
export const projects = [
  {
    id: 1, icon: 'usb', category: 'Cybersecurity', hue: ['#10b981', '#22d3ee'],
    title: 'USB Physical Security Tool',
    subtitle: 'Web Application',
    description: 'Secure, responsive UI for a USB port control tool that prevents unauthorized data access, designed to align with the tool\u2019s security logic and access-control mechanisms.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
    live: 'https://usbphysicalsecurity-bysadhik.netlify.app/index.html',
  },
  {
    id: 2, icon: 'travel', category: 'Full Stack', hue: ['#a855f7', '#ec4899'],
    title: 'Travel Bucket List',
    subtitle: 'Web Application',
    description: 'Manage dream destinations with image upload, personal notes and visited-status tracking.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://travelbucket12.netlify.app/',
  },
  {
    id: 3, icon: 'movie', category: 'Frontend', hue: ['#f43f5e', '#a855f7'],
    title: 'Movie Review Site',
    subtitle: 'Frontend',
    description: 'Sleek, responsive React front-end for browsing and reviewing movies, with interactive animations.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    live: 'https://moviesite-bysadhik.vercel.app/',
  },
  {
    id: 4, icon: 'portfolio', category: 'Frontend', hue: ['#f59e0b', '#ec4899'],
    title: 'Portfolio Website',
    subtitle: 'Personal Brand',
    description: 'Responsive portfolio with modern UI/UX, futuristic motion design and smooth animations.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://sadhik-portfolio.netlify.app/',
  },
  {
    id: 5, icon: 'health', category: 'Full Stack', hue: ['#f43f5e', '#6366f1'],
    title: 'Sree Sanjeevni',
    subtitle: 'Healthcare Management Web Application',
    description: 'Role-based healthcare system to manage admin, receptionist and patient records.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    live: null,
  },
  {
    id: 6, icon: 'network', category: 'Network Security', hue: ['#22d3ee', '#a855f7'],
    title: 'Network Traffic Analysis',
    subtitle: 'Wireshark \u00b7 Network Security Practice',
    description: 'Captured and analyzed live packets to monitor traffic and protocols, inspecting TCP/IP, DNS and HTTP to identify anomalies in controlled lab environments.',
    technologies: ['Wireshark', 'TCP/IP', 'HTTP', 'DNS'],
    live: null,
  },
  {
    id: 7, icon: 'quiz', category: 'Full Stack', hue: ['#22d3ee', '#3b82f6'],
    title: 'QuizMaster',
    subtitle: 'Quiz Web Application',
    description: 'Secure full-stack quiz platform with 5+ subjects and 50+ dynamic questions, real-time scoring and performance analytics.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    live: null,
  },
  {
    id: 8, icon: 'auth', category: 'Full Stack', hue: ['#6366f1', '#22d3ee'],
    title: 'Authentication System',
    subtitle: 'Security Focused',
    description: 'Secure authentication system with multi-factor authentication and encryption.',
    technologies: ['React', 'Node.js', 'JWT', 'MongoDB'],
    live: null,
  },
]
