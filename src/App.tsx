import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DailyMenu from "./components/DailyMenu";
import Philosophy from "./components/Phylosophy";
import NewsSection from "./components/NewsSection";
import Sidebare from "./components/Sidebar";
import Footer from "./components/Footer";
import "tailwindcss";

export default function App() {
  return (
    <div className="min-h-screen bg-[#092c39] text-[#f5f0df]">
      <Navbar />

      <div className="mx-auto grid max-w- grid-cols-1 items-start lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]">
        <main className="min-w-0">
          <Hero />

          <div className="grid grid-cols-1 md:grid-cols-2">
            <DailyMenu />
            <Philosophy />
          </div>

          <div id="actualites">
            <NewsSection />
          </div>
        </main>

        <div className="min-w-0">
          <div className="lg:hidden">
            <Sidebare />
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-20.5 max-h-[calc(100vh-82px)] overflow-y-auto">
              <Sidebare />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}