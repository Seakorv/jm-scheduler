import { NavLink, Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import styles from "./Layout.module.css";
import { NewProjectDialog } from "../NewProjectDialog/NewProjectDialog";
import { ViolationBadge } from "../ViolationBadge/ViolationBadge";
import { SaveButton } from "../SaveButton/SaveButton";
import { OpenButton } from "../OpenButton/OpenButton";
import { Toaster } from "../Toaster/Toaster";

const tabs = [
  { to: "/lines", label: "nav.lines" },
  { to: "/bars", label: "nav.bars" },
  { to: "/event", label: "nav.event" },
  { to: "/travel", label: "nav.travel" },
  { to: "/export", label: "nav.export" },
] as const;

export function Layout() {
  const { t } = useTranslation();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t("app.title")}</h1>
        <nav className={styles.nav}>
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                clsx(styles.tab, isActive && styles.active)
              }
            >
              {t(tab.label)}
            </NavLink>
          ))}
        </nav>
        <ViolationBadge />
        <NewProjectDialog />
        <SaveButton />
        <OpenButton />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}
