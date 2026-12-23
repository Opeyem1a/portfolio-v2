import Footer from '@/components/footer';
import Guestbook from '@/components/guestbook';
import Intro from '@/components/intro';
import Projects from '@/components/projects';

function Home() {
    return (
        <div className="flex min-h-screen flex-col px-6 pt-16 max-sm:pt-12">
            <main className="mx-auto flex w-full max-w-155 flex-1 flex-col gap-14 max-sm:gap-12">
                <Intro />
                <Projects />
                <Guestbook />
            </main>
            {/* Full-bleed: steps out of the page padding */}
            <Footer className="-mx-6 mt-30 max-sm:mt-20" />
        </div>
    );
}

export default Home;
