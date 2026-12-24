import { useTranslations } from "next-intl"
import Image from "next/image"

import * as styles from "./hero.module.css"

const Hero = () => {
  const t = useTranslations("hero")

  return (
    <header id="hjem" className={styles.container}>
      <div className={styles.content}>
        <h1>
          <Image
            src="/logo_2024_black_trans.png"
            alt="UiO Gaming"
            width={187}
            height={256}
            loading="eager"
            fetchPriority="high"
          />
        </h1>
        <p>{t("text")}</p>
      </div>
    </header>
  )
}

export default Hero
