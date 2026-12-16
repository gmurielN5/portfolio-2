/** All site text in one place. Project entries live in data/projects. */

// --- site ---
// Site-wide: identity, page metadata, navigation and footer.
export const site = {
    name: 'Muriel Ganne',
    role: 'Front-end developer',
    title: 'Muriel Ganne — Front-end developer',
    description:
        'Front-end developer building real-time, interactive interfaces with React, TypeScript and WebGL.',
    nav: {
        label: 'Main',
        links: [
            { href: '#about', label: 'About' },
            { href: '#work', label: 'Work' },
            { href: '#contact', label: 'Contact' }
        ]
    },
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
    intro: 'Real-time, interactive interfaces built with React, TypeScript and WebGL, with a fine-arts eye for detail.',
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
        lead: 'Interfaces for software that runs live,',
        rest: 'where every millisecond, every state change and every frame of motion is felt.'
    },
    intro: 'From design into code: at home between the Figma file and the render loop, shaping components, systems and motion that feel as good as they look.',
    facts: [
        {
            title: 'Focus',
            body: 'Real-time dashboards, control surfaces and monitoring tools, plus interactive 3D and motion for the web.'
        },
        {
            title: 'Toolkit',
            body: 'React, TypeScript, Next.js, Node.js, Three.js / React Three Fiber, GSAP, Tailwind CSS.'
        },
        {
            title: 'Background',
            body: 'Trained in fine arts and fashion marketing, then years of brand and digital design before moving into code.'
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
        success: 'Thanks for your message',
        invalid: 'Please fill out all fields.',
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
