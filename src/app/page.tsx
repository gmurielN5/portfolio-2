import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Work } from '@/components/sections/Work';

export default function Home() {
    return (
        <>
            <main>
                <Hero />
                <About />
                <Work />
            </main>
            <Contact />
        </>
    );
}
