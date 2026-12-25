import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import OwnerPhoto from "@/components/common/OwnerPhoto/OwnerPhoto";
import Reveal from "@/components/common/Reveal/Reveal";
import { getSiteInfo } from "@/lib/server/siteInfo";
import { buildWhatsAppLink, generalInquiryMessage } from "@/utils/whatsapp";
import { ownerImages } from "@/utils/assets";
import styles from "./AboutCTA.module.css";

export default function AboutCTA() {
  const site = getSiteInfo();
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.photo}>
            <OwnerPhoto
              src={ownerImages.portrait}
              alt={`${site.owner}، صاحب فروشگاه ${site.name}`}
              aspect="1 / 1"
              sizes="(max-width: 760px) 60vw, 20vw"
              objectPosition="center 15%"
            />
          </div>

          <div className={styles.content}>
            <span className={styles.eyebrow}>VISIT US</span>
            <h2 className={styles.title}>برای انتخاب بهتر، با ما صحبت کنید</h2>
            <p className={styles.text}>
              خرید گوشی عجله ندارد؛ اول سؤال بپرسید، مقایسه کنید و بعد تصمیم
              بگیرید. ما در فروشگاه موبایل افسرپور کنار شما هستیم.
            </p>
            <div className={styles.actions}>
              <Link href="/contact" className={styles.primary}>
                راه‌های تماس
                <ArrowLeft size={16} strokeWidth={1.9} />
              </Link>
              <a
                href={buildWhatsAppLink(generalInquiryMessage(), site.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondary}
              >
                <MessageCircle size={17} strokeWidth={1.8} />
                واتس‌اپ
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
