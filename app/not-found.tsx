"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

const LEGACY_REDIRECTS: Record<string, string> = {
  "/our-services": "/mutual-funds-investments",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/footer": "/",
  "/our-blogs": "/blogs",
  "/privacy-policy": "https://mf.acecapitalenterprise.com/privacy_policy",
  "/mutual-funds": "/mutual-funds-investments",
  "/job-openings": "/careers",
}

export default function NotFound() {
  const router = useRouter()

  useEffect(() => {
    const normalizedPath = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/"
    const target = LEGACY_REDIRECTS[normalizedPath]

    if (target) {
      if (target.startsWith("http")) {
        window.location.replace(target)
      } else {
        router.replace(target)
      }
      return
    }

    router.replace("/")
  }, [router])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
      <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="font-body-lg text-on-surface-variant">Redirecting...</p>
    </div>
  )
}
