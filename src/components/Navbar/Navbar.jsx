import {
  AiOutlineUser,
  AiOutlineStar,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineSearch,
} from "react-icons/ai";
import { useTranslation } from "react-i18next";
import NavLinks from "../NavLinks/NavLinks";
import Logo from "../Logo/Logo";
import NavLocation from "../NavLocation/NavLocation";
import ToggleTheme from "../ToggleTheme/ToggleTheme";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguageHandler = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="flex flex-col">
      <div className="px-4 sm:px-24 md:px-4 py-6 border-b border-b-TB/15 dark:border-b-box-border-D">
        <div
          className="container mx-auto w-full flex flex-col items-center md:flex-row md:justify-between
            gap-y-4 bg-white dark:bg-body"
        >
          <div className="w-full md:w-auto">
            <Logo />
          </div>

          <div className="w-full md:w-auto flex items-center gap-x-4">
            <div
              className="shrink-0 h-12 w-16 lg:w-20 border-2 border-TB/15
               dark:border-box-border-D rounded-lg
               hidden lg:flex items-center overflow-hidden"
            >
              <span
                className={`cursor-pointer h-full w-full flex justify-center items-center ${
                  i18n.language === "en"
                    ? "bg-primary text-white"
                    : "bg-transparent text-TB dark:text-white"
                }`}
                onClick={() => changeLanguageHandler("en")}
              >
                En
              </span>

              <span
                className={`cursor-pointer h-full w-full flex justify-center items-center ${
                  i18n.language === "de"
                    ? "bg-primary text-white"
                    : "bg-transparent text-TB dark:text-white"
                }`}
                onClick={() => changeLanguageHandler("de")}
              >
                De
              </span>
            </div>

            <div className="relative w-full">
              <input
                type="text"
                id="search-input"
                name="search"
                placeholder={t("searchInputPlaceholder")}
                spellCheck={false}
                className="w-full md:w-80 h-12 pl-2.5 pr-10 text-TB outline-none rounded-lg 
                border-2 border-TB/15 dark:border-box-border-D focus:border-TB/40 transition-colors duration-200 bg-white dark:bg-box-D dark:text-white placeholder:select-none"
              />
              <label
                htmlFor="search-input"
                className="text-secondary dark:text-secondary-D text-xl absolute top-1/2 right-4 -translate-y-1/2"
              >
                <AiOutlineSearch />
              </label>
            </div>
          </div>

          <div className="flex items-center xl:items-end justify-end gap-x-6 xl:w-[460px]">
            <span
              className="text-primary text-[26px] md:text-[28px] lg:text-3xl xl:text-[38px]
               cursor-pointer flex items-end gap-x-1.5"
            >
              <AiOutlineUser />

              <div className="hidden xl:flex flex-col">
                <span className="text-secondary text-secondary-D text-sm leading-3">
                  {t("user.account")}
                </span>
                <span className="text-TB dark:text-white text-base font-bold">
                  {t("user.login")}
                </span>
              </div>
            </span>

            <span
              className="text-primary text-[26px] md:text-[28px] lg:text-3xl xl:text-[38px]
               cursor-pointer flex items-end gap-x-1.5"
            >
              <AiOutlineStar />

              <div className="hidden xl:flex flex-col">
                <span className="text-secondary text-secondary-D text-sm leading-3">
                  3 {t("user.items")}
                </span>
                <span className="text-TB dark:text-white text-base font-bold">
                  {t("user.wishlist")}
                </span>
              </div>
            </span>

            <span
              className="text-primary text-[26px] md:text-[28px] lg:text-3xl xl:text-[38px]
               cursor-pointer flex items-end gap-x-1.5"
            >
              <AiOutlineShoppingCart />

              <div className="hidden xl:flex flex-col">
                <span className="text-secondary text-secondary-D text-sm leading-3">
                  4 {t("user.items")}
                </span>
                <span className="text-TB dark:text-white text-base font-bold">
                  {t("user.cart")}
                </span>
              </div>
            </span>

            <span className="text-primary text-[26px] md:text-[28px] lg:hidden cursor-pointer">
              <AiOutlineMenu />
            </span>
          </div>
        </div>
      </div>

      <div
        className="hidden lg:block px-4 py-2 border-b border-b-TB/15 bg-white dark:bg-box-D
        dark:border-b-box-border-D"
      >
        <div className="container mx-auto w-full flex items-center justify-between">
          <NavLinks />

          <div className="flex items-center gap-x-2.5">
            <ToggleTheme />
            <NavLocation />
          </div>
        </div>
      </div>
    </nav>
  );
}
