import { useEffect, useRef, useState } from "react"

export const useNearViewport = <T extends Element>() => {
  const ref = useRef<T>(null)
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setIsNear(true)
      },
      { rootMargin: "500px 0px" }
    )
    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return { ref, isNear }
}
