import { useTranslations } from "next-intl"

import * as styles from "./contact.module.css"

import {
  FaAt,
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaTiktok,
  FaTwitch,
  FaYoutube,
} from "react-icons/fa"

const SOCIAL_LINKS = [
  { label: "Discord", url: "https://discord.uiogaming.no", Icon: FaDiscord },
  {
    label: "Instagram",
    url: "https://instagram.uiogaming.no",
    Icon: FaInstagram,
  },
  { label: "TikTok", url: "https://tiktok.uiogaming.no", Icon: FaTiktok },
  { label: "Twitch", url: "https://twitch.uiogaming.no", Icon: FaTwitch },
  { label: "YouTube", url: "https://youtube.uiogaming.no", Icon: FaYoutube },
  { label: "Facebook", url: "https://facebook.uiogaming.no", Icon: FaFacebook },
  { label: "GitHub", url: "https://github.uiogaming.no", Icon: FaGithub },
]

const Contact = () => {
  const t = useTranslations("contact")

  return (
    <section id="contact">
      <h2 className="section-center-header">{t("title")}</h2>
      {/* Safari drops list semantics without the explicit role */}
      <ul role="list" className={styles.container}>
        <li>
          <a href="mailto:styret@uiogaming.no" className={styles.card}>
            <FaAt className={styles.icon} aria-hidden="true" />
            {t("email")}
          </a>
        </li>
        {SOCIAL_LINKS.map(({ label, url, Icon }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className={styles.card}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact
