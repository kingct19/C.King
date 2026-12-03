import Image from "next/image";

import { profileBannerConfig } from "@/config/profile-banner";
import { footerConfig } from "@/config/site";

import styles from "./profile-banner.module.css";

export function ProfileBanner() {
  return (
    <div className="relative">
      <div className={styles.waveStage} role="img" aria-label={profileBannerConfig.label}>
        <Image
          src={footerConfig.artwork.src}
          alt=""
          width={footerConfig.artwork.width}
          height={footerConfig.artwork.height}
          priority
          sizes="(max-width: 719px) 100vw, 768px"
          draggable={false}
          className={styles.forest}
        />
      </div>
    </div>
  );
}
