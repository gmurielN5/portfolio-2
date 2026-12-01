import type { StackId } from '@/components/StackIcon';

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
            'A real-time communication platform leveraging WebRTC and Socket.IO to provide video, audio and chat communication.',
        stack: ['webrtc', 'socketio', 'react', 'aws', 'tailwind'],
        image: '/images/hub.jpg',
        link: 'https://www.mgan.xyz/dashboard'
    },
    {
        title: 'Ecommerce',
        services: ['Front-End'],
        description:
            'E-commerce platform, built with React, Redux, TypeScript, Firebase for authentication, and styled-components for CSS.',
        stack: ['typescript', 'react', 'redux', 'firebase', 'stripe', 'styledcomponents', 'pwa'],
        image: '/images/giseleganne.jpg',
        link: 'https://gisele-shop.netlify.app'
    },
    {
        title: 'Voice',
        services: ['Front-End', 'Back-End'],
        description:
            'MERN application using React latest hooks and context on the Front-end, RESTful API and user authentication with Node.js, Express.js, MongoDB on the Back-end.',
        stack: ['nodejs', 'express', 'mongodb', 'react', 'bootstrap'],
        image: '/images/voice.jpg',
        link: 'https://mern-app-front-end.onrender.com',
        repo: 'https://github.com/gmurielN5/MERN-App'
    },
    {
        title: 'Chat App',
        services: ['Front-End', 'Back-End'],
        description:
            'A web-based messaging application that delivers messages instantaneously. Built with React, Socket.io, Node.js and Redis.',
        stack: ['nodejs', 'socketio', 'redis', 'docker', 'react'],
        image: '/images/socketio.jpg',
        link: 'https://github.com/gmurielN5/chatBot',
        repo: 'https://github.com/gmurielN5/chatBot'
    },
    {
        title: 'News aggregator',
        services: ['Mobile app development'],
        description:
            'Built with React Native, the mobile app fetch the latest news from an external API.',
        stack: ['react'],
        image: '/images/newsapp.jpg',
        link: 'https://expo.dev/@mganne/newsApp'
    },
    {
        title: 'Connect 4 Game',
        services: ['Interactive 3D Design'],
        description: 'Four in row interactive 3D Game.',
        stack: ['javascript', 'threejs'],
        image: '/images/game.jpg',
        link: 'https://mg-connect4.netlify.app/'
    },
    {
        title: 'Eshvi',
        services: [
            'Prototyping',
            'Web development',
            'Print&Digital design',
            'Digital marketing',
            'Brand identity'
        ],
        description: 'Prototyped and designed e-commerce website with Shopify CMS',
        stack: ['shopify', 'photoshop', 'illustrator', 'adobexd'],
        image: '/images/eshvi.jpg',
        link: 'https://www.eshvi.co.uk/'
    }
];

export const GITHUB_PROFILE = 'https://github.com/gmurielN5';
