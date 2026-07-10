import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import SearchBar from "./components/home/SearchBar";
import Companies from "./components/home/Companies";
import Features from "./components/home/Features";
import Stats from "./components/home/Stats";
import CTA from "./components/home/CTA";
import Footer from "./components/layout/Footer";

function App() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <Navbar />

            <main>
                <Hero />
                <SearchBar />
                <Companies />
                <Features />
                <Stats />
                <CTA />
            </main>

            <Footer />
        </div>
    );
}

export default App;