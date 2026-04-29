import Categories from "../components/Categories/Categories";
import CategoryImage from "../components/CategoryImage/CategoryImage";
import CategoryText from "../components/CategoryText/CategoryText";
import DOTDText from "../components/DOTDText/DOTDText";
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
          <div className="container mx-auto px-4 py-20 lg:py-28 flex items-center">
            <CategoryImage />

            <div className="relative w-full lg:h-96 xl:h-[480px]">
              <CategoryText />

              <Categories />
            </div>
          </div>
        </section>

        <section id="day-of-the-deal-section">
          <div className="container mx-auto px-4 py-20 lg:py-28 flex justify-center">
            <DOTDText />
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
