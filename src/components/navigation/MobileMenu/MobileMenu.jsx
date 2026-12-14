"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  Smartphone,
  Wrench,
  Info,
  PhoneCall,
  
  Compass,
  ShoppingBag,
} from "lucide-react";
import { navigation } from "@/data/navigation";
import styles from "./MobileMenu.module.css";

function getNavIcon(href = "", title = "") {
  const path = href.toLowerCase();
  const label = title.trim();

  if (path === "/" || label.includes("خانه") || label.includes("اصلی")) {
    return Home;
  }
  if (
    path.includes("product") ||
    label.includes("محصول") ||
    label.includes("گوشی") ||
    label.includes("فروشگاه")
  ) {
    return Smartphone;
  }
  if (
    path.includes("service") ||
    path.includes("repair") ||
    label.includes("تعمیر") ||
    label.includes("خدمات")
  ) {
    return Wrench;
  }
  if (path.includes("about") || label.includes("درباره")) {
    return Info;
  }
  if (path.includes("contact") || label.includes("تماس")) {
    return PhoneCall;
  }
  if (path.includes("accessor") || label.includes("جانبی")) {
    return ShoppingBag;
  }
  return Compass;
}

export default function MobileMenu() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const navItems = navigation?.primary || [];

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <motion.nav
      className={styles.dockWrapper}
      aria-label="ناوبری سریع موبایل"
      initial={{ y: prefersReduced ? 0 : 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.dock}>
        <div className={styles.topRim} aria-hidden="true" />

        <ul className={styles.list}>
          {navItems.map((item) => {
            const Icon = getNavIcon(item.href, item.title);
            const active = isRouteActive(item.href);

            return (
              <li key={item.href + item.title} className={styles.item}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${active ? styles.active : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="mobileDockActivePill"
                      className={styles.activePill}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className={styles.iconWrap}>
                    <Icon size={19} strokeWidth={active ? 2.2 : 1.75} />
                    {active && (
                      <span className={styles.activeDot} aria-hidden="true" />
                    )}
                  </span>

                  <span className={styles.label}>{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}
