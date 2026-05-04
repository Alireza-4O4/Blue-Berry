import Articles from "../components/Articles/Articles";
import Categories from "../components/Categories/Categories";
import CategoryImage from "../components/CategoryImage/CategoryImage";
import CategoryText from "../components/CategoryText/CategoryText";
import DOTDText from "../components/DOTDText/DOTDText";
import HeroSection from "../components/HeroSection/HeroSection";
import ManagerComponent from "../components/ManagerComponent/ManagerComponent";
import Navbar from "../components/Navbar/Navbar";
import OrganicComponent from "../components/OrganicComponent/OrganicComponent";
import Services from "../components/Services/Services";
import SpecialCategories from "../components/SpecialCategories/SpecialCategories";
import TopVendors from "../components/TopVendors/TopVendors";
import TopVendorsText from "../components/TopVendorsText/TopVendorsText";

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
          <div
            className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 
            lg:py-28 flex items-center"
          >
            <CategoryImage />

            <div className="relative w-full lg:h-96 xl:h-[480px]">
              <CategoryText />

              <Categories />
            </div>
          </div>
        </section>

        {/* <section id="day-of-the-deal-section">
          <div className="container mx-auto px-4 py-20 lg:py-28">
            <DOTDText />

            <DOTDProducts />
          </div>
        </section> */}

        <section id="special-categories-section">
          <div className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 lg:py-28">
            <SpecialCategories />
          </div>
        </section>

        <section id="organic-section">
          <div className="py-20 lg:py-28">
            <div className="relative">
              <OrganicComponent />
            </div>
          </div>
        </section>

        <section id="services-section">
          <div className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 lg:py-28">
            <Services />
          </div>
        </section>

        <section id="top-vendors-section">
          <div
            className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 lg:py-28
            flex flex-col gap-y-6 lg:gap-y-12"
          >
            <TopVendorsText />

            <TopVendors />
          </div>
        </section>

        <section id="manager-section">
          <div className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 lg:py-28">
            <ManagerComponent />
          </div>
        </section>

        <section id="articles-section">
          <div className="container mx-auto px-4 sm:px-14 md:px-10 lg:px-4 py-20 lg:py-28">
            <Articles />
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
