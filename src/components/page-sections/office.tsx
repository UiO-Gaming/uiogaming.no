"use client"

import { useNearViewport } from "@/lib/useNearViewport"

import { useMemo } from "react"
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

const MAP_URL =
  "https://use.mazemap.com/embed.html#v=1&config=uio&zlevel=3&center=10.712463,59.932424&zoom=17&campusid=797&sharepoitype=poi&sharepoi=1000986035&utm_medium=iframe"

const supportsWebGL2 = () =>
  Boolean(document.createElement("canvas").getContext("webgl2"))

const Office = () => {
  const t = useTranslations("office")
  const { ref: panoramaRef, isNear: isPanoramaNear } =
    useNearViewport<HTMLDivElement>()
  const { ref: mapRef, isNear: isMapNear } =
    useNearViewport<HTMLIFrameElement>()
  const showPanorama = useMemo(
    () => isPanoramaNear && supportsWebGL2(),
    [isPanoramaNear]
  )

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
              sizes="(max-width: 800px) 150vw, 1200px"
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
          ref={mapRef}
          width={"100%"}
          className={styles.map}
          src={isMapNear ? MAP_URL : undefined}
          allow="geolocation"
          title="Map by MazeMap"
        ></iframe>
      </div>
    </section>
  )
}

export default Office
