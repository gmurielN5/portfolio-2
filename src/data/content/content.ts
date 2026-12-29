/** All site text in one place. Project entries live in data/projects. */

// --- site ---
// Site-wide: identity, page metadata, navigation and footer.
export const site = {
    name: 'Muriel Ganne',
    role: 'Front-end developer',
    title: 'Muriel Ganne — Front-end developer',
    description:
        'Front-end developer building React and TypeScript interfaces for real-time control, monitoring and data.',
    nav: {
        label: 'Main',
        // Root-relative, so they also work from the 404 page.
        home: '/#top',
        links: [
            { href: '/#about', label: 'About' },
            { href: '/#work', label: 'Work' },
            { href: '/#contact', label: 'Contact' }
        ]
    },
    github: 'GitHub profile',
    backToTop: 'Back to top'
};

// --- hero ---
export const hero = {
    /** Headline, one array per line. The accent word is shown in cobalt. */
    headline: {
        lines: [
            ['Interfaces', 'that'],
            ['feel', 'alive.']
        ],
        accent: 'alive.'
    },
    intro: 'Complex, real-time systems turned into interfaces that feel effortless. Designed with care, built in React and TypeScript.',
    actions: {
        primary: { href: '#work', label: 'View work' },
        secondary: { href: '#contact', label: 'Get in touch' }
    },
    /** Tech words shared by the 3D word clouds and the intro loader. */
    words: ['REACT', 'TYPESCRIPT', 'WEBGL', 'THREE.JS', 'GSAP', 'NODE.JS', 'REAL-TIME'],
    loader: {
        label: 'Loading',
        finalWord: 'ALIVE.'
    }
};

// --- about ---
export interface AboutFact {
    title: string;
    body: string;
}

export const about = {
    /** Heading is split in two: the lead in full colour, the rest muted. */
    heading: {
        lead: 'Interfaces for real-time software,',
        rest: 'where every millisecond, every state change and every frame of motion counts.'
    },
    intro: 'Front-end development across the whole lifecycle, from first concept to long-term maintenance, with a design background that keeps UX at the centre.',
    facts: [
        {
            title: 'Focus',
            body: 'Complex web apps that configure, control and monitor equipment in real time, plus interactive 3D and motion for the web.'
        },
        {
            title: 'Toolkit',
            body: 'React, TypeScript, Redux, TanStack Query, WebSocket, Next.js, Node.js, Three.js, GSAP.'
        },
        {
            title: 'Practice',
            body: 'Testing with Jest and Storybook, linting and CI/CD, and stack modernisation for apps running in production.'
        },
        {
            title: 'Background',
            body: 'From art school to digital marketing, from running e-commerce sites to building them, and from there into front-end engineering.'
        }
    ] satisfies AboutFact[]
};

// --- work ---
export const work = {
    label: 'Work',
    heading: 'Selected projects',
    card: {
        viewProject: 'View project',
        source: 'Source',
        stack: 'Tech stack',
        /** Accessible name of the screenshot link, followed by the project title. */
        visit: 'Visit',
        /** Spinning cursor badge over screenshots; repeated to fill the circle. */
        cursor: 'View Project · View Project ·'
    }
};

// --- contact ---
export const contact = {
    label: 'Contact',
    heading: { lead: 'Let’s build something', accent: 'together.' },
    intro: 'Open to new projects, roles and collaborations. Have an idea worth exploring? Start the conversation here.',
    form: {
        fields: {
            name: 'Name',
            email: 'Email',
            subject: 'Subject',
            message: 'Message'
        },
        required: 'All fields are required.',
        submit: 'Send message',
        sending: 'Sending…'
    },
    /** Messages returned by the server action. */
    messages: {
        success: 'Thanks, message received.',
        invalid: 'Please check the highlighted fields.',
        failed: 'An error occurred. Please try again.',
        validation: {
            name: 'Please enter your name.',
            email: 'Please enter a valid email.',
            subject: 'Please add a subject.',
            message: 'Please write a message.'
        }
    }
};

// --- notFound ---
export const notFound = {
    label: 'Error 404',
    heading: { lead: 'This page doesn’t', accent: 'exist.' },
    cta: 'Back home'
};
