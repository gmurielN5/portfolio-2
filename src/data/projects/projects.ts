import type { StackId } from '@/components/ui/StackIcon/StackIcon';

export interface Project {
    title: string;
    services: string[];
    description: string;
    stack: StackId[];
    image: string;
    /** Live site / store listing. */
    link: string;
    /** Source repository, when public. */
    repo?: string;
}

export const projects: Project[] = [
    {
        title: 'Hub',
        services: ['Front-End', 'Back-End'],
        description:
            'Real-time video, audio and chat platform for live client sessions, built on WebRTC and Socket.IO with a React dashboard.',
        stack: ['webrtc', 'socketio', 'react', 'aws', 'tailwind'],
        image: '/images/hub.jpg',
        link: 'https://www.mgan.xyz/dashboard'
    },
    {
        title: 'Ecommerce',
        services: ['Front-End'],
        description:
            'Online storefront with Stripe checkout, Firebase authentication and installable PWA support, written in React, Redux and TypeScript.',
        stack: ['typescript', 'react', 'redux', 'firebase', 'stripe', 'styledcomponents', 'pwa'],
        image: '/images/giseleganne.jpg',
        link: 'https://gisele-shop.netlify.app'
    },
    {
        title: 'Voice',
        services: ['Front-End', 'Back-End'],
        description:
            'Full-stack MERN publishing app: a RESTful Node and Express API with user authentication, and a React front end built on hooks and context.',
        stack: ['nodejs', 'express', 'mongodb', 'react', 'bootstrap'],
        image: '/images/voice.jpg',
        link: 'https://mern-app-front-end.onrender.com',
        repo: 'https://github.com/gmurielN5/MERN-App'
    },
    {
        title: 'Chat App',
        services: ['Front-End', 'Back-End'],
        description:
            'Messaging app that delivers messages instantly over Socket.IO, backed by Redis and containerised with Docker.',
        stack: ['nodejs', 'socketio', 'redis', 'docker', 'react'],
        image: '/images/socketio.jpg',
        link: 'https://github.com/gmurielN5/chatBot',
        repo: 'https://github.com/gmurielN5/chatBot'
    },
    {
        title: 'News aggregator',
        services: ['Mobile'],
        description:
            'React Native mobile app that pulls the latest headlines from an external news API.',
        stack: ['react'],
        image: '/images/newsapp.jpg',
        link: 'https://expo.dev/@mganne/newsApp'
    },
    {
        title: 'Connect 4 Game',
        services: ['Interactive 3D'],
        description:
            'A playful take on Connect Four, rendered as a fully interactive 3D scene in Three.js.',
        stack: ['javascript', 'threejs'],
        image: '/images/game.jpg',
        link: 'https://mg-connect4.netlify.app/'
    },
    {
        title: 'Eshvi',
        services: ['Brand identity', 'Prototyping', 'Web development'],
        description:
            'Brand identity, prototypes and a Shopify storefront, designed end to end from print to digital.',
        stack: ['shopify', 'photoshop', 'illustrator', 'adobexd'],
        image: '/images/eshvi.jpg',
        link: 'https://www.eshvi.co.uk/'
    }
];

export const GITHUB_PROFILE = 'https://github.com/gmurielN5';
