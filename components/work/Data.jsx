import project from '../../src/assets/Work1.png';
import Work2 from '../../src/assets/Work2.png';
import Work3 from '../../src/assets/Work3.png';
import Work4 from '../../src/assets/Work4.png';
import Work1 from '../../src/assets/Work1.png';
import LAB1 from '../../src/assets/Lab1.jpg';
import LAB2 from '../../src/assets/Lab2.png';
import LAB3 from '../../src/assets/Lab3.png';
import LAB4 from '../../src/assets/Lab4.png';
import LAB5 from '../../src/assets/Lab5.png';
import LAB6 from '../../src/assets/Lab6.jpg';
import LAB7 from '../../src/assets/Lab7.jpg';

export const projectsData = [
	{
		id: 1,
		image: Work1,
		title: 'Mobile Application',
		category: 'app',
		status: 'completed',
	},
	{
		id: 2,
		image: Work2,
		title: 'website of vlogs',
		category: 'web',
		status: 'completed',
	},
	{
		id: 3,
		image: Work3,
		title: 'AMP website buikder',
		category: 'web',
		status: 'completed',
	},
	{
		id: 4,
		image: Work4,
		title: 'Portfolio Website',
		category: 'web',
		status: 'completed',
	},
{
  id: 5,
  image: LAB1,
  title: 'LAB-1 ',
  category: 'web',
  status: 'completed',
  description:'This programming lab focuses on the fundamentals of HTML structure and basic web content styling through the creation of structured and informative web pages.',
  demoUrl: '',
  sourceUrl: 'https://github.com/AmiraSoltani21/caw-labs/tree/main/TP%20CAW/TP1_Lab1/Lab1',
},

    {
    id: 6,
    image: LAB2,
    title: 'LAB2',
    category: 'web',
    status: 'completed',
    description: 'This lab introduces Version Control Systems (VCS) using Git and GitHub, teaching how to manage, store, and track code changes for lab exercises. It covers Git setup, repository initialization, committing changes, organizing project folders, branching, and pushing updates to a remote repository for that we used git/github',
    demoUrl: '',
    sourceUrl: 'https://github.com/AmiraSoltani21/caw-labs/tree/main/TP%20CAW/TP1_Lab1/Lab1'
    },
	{
    id: 7,
    image: LAB3,
    title: 'LAB3',
    category: 'web',
    status: 'completed',
    description: 'This lab introduces Node.js and NPM, focusing on creating server-side JavaScript applications, managing modules, and using external libraries. Exercises include writing JS scripts, importing core, user, and npm modules, reading and writing files, and practicing basic server-side programming concepts.',
    demoUrl: '',
    sourceUrl: 'https://github.com/monrepo/ecommerce'
    },
	{
    id: 8,
    image: LAB4,
    title: 'LAB4',
    category: 'web',
    status: 'completed',
    description: 'This lab introduces unit testing in JavaScript using Jest, focusing on writing, running, and verifying test cases for JavaScript functions and modules. Exercises include testing functions from Lab3, working with arrays, strings, and modular code, and configuring a project with NPM and Jest and for that it was used Node.js, NPM, VS Code, JavaScript.',
    demoUrl: '',
    sourceUrl: 'https://github.com/AmiraSoltani21/LAB4'
    },
	{
    id: 9,
    image: LAB5,
    title: 'LAB5',
    category: 'web',
    status: 'completed',
    description: 'This lab focuses on React functional components and event handling, including creating buttons, counters, lists, forms, and dynamic elements. Exercises cover state management, props, event handling, conditional rendering, and dynamic styling in React applications for that it was used React, JavaScript, VS Code .',
    demoUrl: '',
    sourceUrl: 'https://github.com/AmiraSoltani21/lab5'
    },	{
    id: 10,
    image: LAB6,
    title: 'LAB6',
    category: 'web',
    status: 'completed',
    description: 'This lab was focus on vite configuration , for that we used vite and react .',
    demoUrl: '',
    sourceUrl: 'https://github.com/AmiraSoltani21/lab5'
    },	{
    id: 11,
    image: LAB7,
    title: 'LAB7',
    category: 'web',
    status: 'completed',
    description: 'The goal of this project is to build a Kanban Board in React to manage tasks across different statuses: "To Do", "In Progress", and "Done". The application includes components for adding tasks, displaying them in columns, and moving tasks between columns, with state managed in the main App component.',
    demoUrl: '',
    sourceUrl: 'https://github.com/AmiraSoltani21/LAB7'
    },
];




export const projectsNav = [
	{
		name: 'all',
	},
	{
		name: 'app',
	},
	{
		name: 'web',
	},
];
