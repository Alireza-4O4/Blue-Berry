import ManagerImg from "../../assets/images/Manager/manager.jpg";

import { useTranslation } from "react-i18next";

export default function ManagerComponent() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-center gap-x-4">
        <div>
          <img
            src={ManagerImg}
            alt="manager-image"
            className="w-16 h-16 rounded-2xl"
          />
        </div>

        <div
          className="text-TB dark:text-white text-[22px] font-bold flex flex-col
          gap-y-1"
        >
          <h3>{t("managerSection.managerName")}</h3>

          <span className="text-secondary dark:text-secondary-D text-sm">
            ({t("managerSection.manager")})
          </span>
        </div>
      </div>

      <div
        className="p-4 rounded-3xl border border-TB/15 bg-TB/5 dark:bg-box-D
       dark:border-box-border-D"
      >
        <p
          id="manager-description"
          className="bg-clip-text text-transparent bg-gradient-to-r from-secondary
          via-secondary to-secondary dark:from-secondary-D dark:via-white
          dark:to-secondary-D text-[15px]"
        >
          "{t("managerSection.description")}"
        </p>
      </div>
    </div>
  );
}
