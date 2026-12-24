"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import dynamic from "next/dynamic"
import Image from "next/image"

import * as styles from "./office.module.css"

const ReactPhotoSphereViewer = dynamic(
  () =>
    import("react-photo-sphere-viewer").then(
      module => module.ReactPhotoSphereViewer
    ),
  { ssr: false }
)

const supportsWebGL2 = () =>
  Boolean(document.createElement("canvas").getContext("webgl2"))

const Office = () => {
  const t = useTranslations("office")
  const panoramaRef = useRef<HTMLDivElement>(null)
  const [showPanorama, setShowPanorama] = useState(false)

  useEffect(() => {
    if (!panoramaRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setShowPanorama(supportsWebGL2())
      },
      { rootMargin: "500px 0px" }
    )
    observer.observe(panoramaRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="office">
      <h2>{t("title")}</h2>
      <div className={styles.container}>
        <p>{t("text")}</p>
        <p>{t("tip")}</p>
        <div ref={panoramaRef} className={styles.panoramaContainer}>
          {showPanorama ? (
            <ReactPhotoSphereViewer
              width={"100%"}
              height={"100%"}
              src="/3D_office_2025_08_20.jpg"
              defaultZoomLvl={0}
              navbar={true}
            />
          ) : (
            <Image
              src="/3D_office_2025_08_20.jpg"
              alt={t("title")}
              className={styles.panoramaFallback}
              width={1200}
              height={900}
            />
          )}
        </div>
        <Image
          src="/pc_room.jpg"
          alt={t("pcRoomImageAlt")}
          className={styles.pcRoomImage}
          width={666}
          height={500}
        />
        <iframe
          width={"100%"}
          className={styles.map}
          src="https://use.mazemap.com/embed.html#v=1&config=uio&zlevel=3&center=10.712463,59.932424&zoom=17&campusid=797&sharepoitype=poi&sharepoi=1000986035&utm_medium=iframe"
          allow="geolocation"
          loading="lazy"
          title="Map by MazeMap"
        ></iframe>
      </div>
    </section>
  )
}

export default Office
