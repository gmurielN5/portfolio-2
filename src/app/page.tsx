import { About } from '@/components/sections/About/About';
import { Contact } from '@/components/sections/Contact/Contact';
import { Hero } from '@/components/sections/Hero/Hero';
import { Work } from '@/components/sections/Work/Work';

export default function Home() {
    return (
        <>
            <main>
                <Hero />
                <About />
                <Work />
            </main>
            <Contact year={new Date().getFullYear()} />
        </>
    );
}
