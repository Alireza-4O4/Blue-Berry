import Categories from "../components/Categories/Categories";
import CategoryImage from "../components/CategoryImage/CategoryImage";
import CategoryText from "../components/CategoryText/CategoryText";
import HeroSection from "../components/HeroSection/HeroSection";
import Navbar from "../components/Navbar/Navbar";

export default function HomePage() {
  return (
    <>
      <header>
        <Navbar />

        <div className="bg-gray-200/85 dark:bg-[#1b1e26]">
          <HeroSection />
        </div>
      </header>

      <main className="overflow-hidden">
        <section id="categories-section">
          <div className="container mx-auto px-4 py-20 flex items-center">
            <CategoryImage />

            <div className="relative w-full h-96 xl:h-[480px]">
              <CategoryText />

              <Categories />
            </div>
          </div>
        </section>
      </main>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </>
  );
}
