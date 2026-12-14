import type { IconType } from 'react-icons';
import { FaAws } from 'react-icons/fa6';
import {
    SiBootstrap,
    SiDocker,
    SiExpress,
    SiFirebase,
    SiGithub,
    SiJavascript,
    SiMongodb,
    SiNodedotjs,
    SiPwa,
    SiReact,
    SiRedis,
    SiRedux,
    SiShopify,
    SiSocketdotio,
    SiStripe,
    SiStyledcomponents,
    SiTailwindcss,
    SiThreedotjs,
    SiTypescript,
    SiWebrtc
} from 'react-icons/si';
import { TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandAdobeXd } from 'react-icons/tb';

const icons = {
    javascript: { Icon: SiJavascript, label: 'JavaScript' },
    typescript: { Icon: SiTypescript, label: 'TypeScript' },
    nodejs: { Icon: SiNodedotjs, label: 'Node.js' },
    express: { Icon: SiExpress, label: 'Express' },
    react: { Icon: SiReact, label: 'React' },
    socketio: { Icon: SiSocketdotio, label: 'Socket.IO' },
    webrtc: { Icon: SiWebrtc, label: 'WebRTC' },
    redis: { Icon: SiRedis, label: 'Redis' },
    docker: { Icon: SiDocker, label: 'Docker' },
    aws: { Icon: FaAws, label: 'AWS' },
    redux: { Icon: SiRedux, label: 'Redux' },
    mongodb: { Icon: SiMongodb, label: 'MongoDB' },
    firebase: { Icon: SiFirebase, label: 'Firebase' },
    bootstrap: { Icon: SiBootstrap, label: 'Bootstrap' },
    styledcomponents: { Icon: SiStyledcomponents, label: 'styled-components' },
    tailwind: { Icon: SiTailwindcss, label: 'Tailwind CSS' },
    threejs: { Icon: SiThreedotjs, label: 'Three.js' },
    shopify: { Icon: SiShopify, label: 'Shopify' },
    stripe: { Icon: SiStripe, label: 'Stripe' },
    photoshop: { Icon: TbBrandAdobePhotoshop, label: 'Photoshop' },
    illustrator: { Icon: TbBrandAdobeIllustrator, label: 'Illustrator' },
    adobexd: { Icon: TbBrandAdobeXd, label: 'Adobe XD' },
    github: { Icon: SiGithub, label: 'GitHub' },
    pwa: { Icon: SiPwa, label: 'PWA' }
} satisfies Record<string, { Icon: IconType; label: string }>;

export type StackId = keyof typeof icons;

export const stackLabel = (id: StackId) => icons[id].label;

interface StackIconProps {
    id: StackId;
    size?: number;
    className?: string;
}

export function StackIcon({ id, size = 28, className }: StackIconProps) {
    const { Icon, label } = icons[id];
    return <Icon size={size} className={className} title={label} aria-label={label} />;
}
