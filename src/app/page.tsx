import { About } from '@/components/About';
import { Contact } from '@/components/contact/Contact';
import { Hero } from '@/components/hero/Hero';
import { Work } from '@/components/work/Work';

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
