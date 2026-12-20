import fb from '../images/icons/fb-logo.png';
import linkedIn from '../images/icons/linkedin-logo.png';
import htmlLogo from '../images/icons/html-logo.png';
import cssLogo from '../images/icons/css-logo.png';
import jsLogo from '../images/icons/js-logo.png';
import bootstrapLogo from '../images/icons/bootstrap-logo.png';
import tailwindLogo from '../images/icons/tailwind-logo.png';
import reactLogo from '../images/icons/react-logo.png';
import vueLogo from '../images/icons/vue-logo.svg';
import jqueryLogo from '../images/icons/jquery-logo.png';
import codeigniterLogo from '../images/icons/codeigniter-logo.png';
import laravelLogo from '../images/icons/laravel-logo.png';
import phpLogo from '../images/icons/php-logo.png';
import restapiLogo from '../images/icons/restapi-logo.png';
import twigLogo from '../images/icons/twig-logo.png';
import mysqlLogo from '../images/icons/mysql-logo.png';
import postgresqlLogo from '../images/icons/postgresql-logo.svg';
import aiCodingLogo from '../images/icons/ai-coding-logo.svg';
import typescriptLogo from '../images/icons/typescript-logo.svg';
import oracleLogo from '../images/icons/oracle-logo.svg';
import sqlServerLogo from '../images/icons/sqlserver-logo.svg';
import rms from '../images/rms.png';
import rpta from '../images/rpta.png';
import homeImg from '../images/home-img.png';

export const profile = {
  name: 'Lester Achondo',
  firstName: 'Lester',
  role: 'Web Developer',
  greeting: "Hello, it's me",
  tagline:
    'I design and build dynamic, user-friendly websites and web applications with a focus on clean interfaces and reliable full-stack delivery.',
  photo: homeImg,
  location: 'Philippines',
  education: 'B.S. Computer Science, University of Caloocan City',
  socials: [
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/lester.achondo',
      icon: fb,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/lester-achondo-773a7115b/',
      icon: linkedIn,
    },
  ],
};

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

export const about = {
  header: 'Who I am',
  intro:
    'A full-stack web developer who moved from hardware support into building production web systems.',
  paragraphs: [
    'I’m Lester, a full-stack web developer with expertise in both front-end and back-end development. My career began when I earned a Bachelor of Science in Computer Science from the University of Caloocan City, where I gained skills in both hardware and software.',
    'I started my career as a field service engineer, providing technical solutions for machines like POS systems and data servers. Later, I moved into an IT engineer role in an office, where I gained experience in management and technical tasks.',
    'I then transitioned to a junior web developer role, where I deepened my knowledge of core web technologies such as HTML, CSS, and JavaScript. On the front end, I worked with Bootstrap for the previous systems I developed and maintained. Currently, I am working with React to build dynamic user interfaces and have learned how to create efficient, maintainable code using component-based architecture. I am eager to expand my React knowledge, particularly with advanced features like state management, hooks, and lifecycle methods.',
    'On the back end, I have experience with PHP and databases like MySQL and Oracle. I’ve built full-stack applications, handling both client-side and server-side tasks, which has helped me understand how to structure applications and integrate front-end and back-end components seamlessly.',
    'I’m always looking for new challenges and opportunities to grow as a developer, and I’m excited to continue building applications that make a meaningful impact.',
  ],
  highlights: [
    {
      title: 'Education',
      text: 'B.S. Computer Science from the University of Caloocan City, covering both hardware and software.',
    },
    {
      title: 'Front end',
      text: 'HTML, CSS, JavaScript, TypeScript, Bootstrap, React, and Vue.js for component-based, maintainable interfaces.',
    },
    {
      title: 'Back end',
      text: 'PHP, Laravel, and REST APIs, with experience connecting client and server in full-stack apps.',
    },
    {
      title: 'Mindset',
      text: 'Always looking for new challenges and opportunities to grow while shipping useful products.',
    },
  ],
  timeline: [
    {
      year: 'Foundation',
      title: 'Computer Science graduate',
      text: 'Built a base in hardware and software at the University of Caloocan City.',
    },
    {
      year: 'Field',
      title: 'Field service engineer',
      text: 'Supported POS systems and data servers with hands-on technical troubleshooting.',
    },
    {
      year: 'Office',
      title: 'IT engineer',
      text: 'Combined technical work with coordination and day-to-day operations.',
    },
    {
      year: 'Now',
      title: 'Junior web developer',
      text: 'Building and maintaining web systems with HTML, CSS, JavaScript, PHP, and React.',
    },
  ],
};

export const skills = [
  { name: 'HTML', src: htmlLogo, value: 90, category: 'Frontend' },
  { name: 'CSS', src: cssLogo, value: 80, category: 'Frontend' },
  { name: 'Bootstrap', src: bootstrapLogo, value: 80, category: 'Frontend' },
  { name: 'Tailwind', src: tailwindLogo, value: 30, category: 'Frontend' },
  { name: 'JavaScript', src: jsLogo, value: 70, category: 'Frontend' },
  { name: 'TypeScript', src: typescriptLogo, value: 40, category: 'Frontend' },
  { name: 'jQuery', src: jqueryLogo, value: 80, category: 'Frontend' },
  { name: 'React', src: reactLogo, value: 50, category: 'Frontend' },
  { name: 'Vue.js', src: vueLogo, value: 50, category: 'Frontend' },
  { name: 'PHP', src: phpLogo, value: 80, category: 'Backend' },
  { name: 'CodeIgniter', src: codeigniterLogo, value: 80, category: 'Backend' },
  { name: 'Laravel', src: laravelLogo, value: 50, category: 'Backend' },
  { name: 'Twig', src: twigLogo, value: 80, category: 'Backend' },
  { name: 'RESTful API', src: restapiLogo, value: 80, category: 'Backend' },
  { name: 'MySQL', src: mysqlLogo, value: 80, category: 'Database' },
  { name: 'PostgreSQL', src: postgresqlLogo, value: 40, category: 'Database' },
  { name: 'Oracle', src: oracleLogo, value: 20, category: 'Database' },
  { name: 'SQL Server', src: sqlServerLogo, value: 20, category: 'Database' },
  { name: 'AI Coding', src: aiCodingLogo, value: 40, category: 'Tools' },
];

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export const projects = [
  {
    name: 'Request Management System',
    shortName: 'RMS',
    src: rms,
    logos: [
      { name: 'Bootstrap', src: bootstrapLogo },
      { name: 'Twig', src: twigLogo },
      { name: 'jQuery', src: jqueryLogo },
      { name: 'CodeIgniter', src: codeigniterLogo },
      { name: 'MySQL', src: mysqlLogo },
      { name: 'REST API', src: restapiLogo },
    ],
    link: 'https://rms.amellar.com/index.php/',
    description:
      'A structured digital solution for handling, tracking, and resolving service requests. The system improves communication, response times, and accountability across departments.',
  },
  {
    name: 'Real Property Tax Administration System',
    shortName: 'RPTAS',
    src: rpta,
    logos: [
      { name: 'Bootstrap', src: bootstrapLogo },
      { name: 'Twig', src: twigLogo },
      { name: 'jQuery', src: jqueryLogo },
      { name: 'CodeIgniter', src: codeigniterLogo },
      { name: 'MySQL', src: mysqlLogo },
      { name: 'REST API', src: restapiLogo },
    ],
    link: 'https://www.binanbplserv.com/rpta-online-cloud-testv2/',
    description:
      'An all-inclusive platform for assessing, collecting, and reporting real property taxes. Built to help local government units manage property tax work with more transparency and accuracy.',
  },
];

export const stackLogos = {
  react: reactLogo,
  tailwind: tailwindLogo,
};
