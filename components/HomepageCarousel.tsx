"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"

const carouselSlides = [
  {
    src: "/images/homepage-carousel/slide-1.png",
    alt: "Ace Capital Enterprise — AMFI-registered mutual fund distributor in Gurugram and Delhi NCR",
  },
  {
    src: "/images/homepage-carousel/slide-2.png",
    alt: "Goal-based SIP and mutual fund wealth planning for families and professionals",
  },
  {
    src: "/images/homepage-carousel/slide-3.png",
    alt: "Dhan Setu mobile app and online mutual fund investment portal",
  },
  {
    src: "/images/homepage-carousel/slide-4.png",
    alt: "Dedicated NRI mutual fund distribution and FEMA-compliant portfolio support",
  },
  {
    src: "/images/homepage-carousel/slide-5.png",
    alt: "Interactive mutual fund screener and portfolio review desk in Gurugram",
  },
]

export function HomepageCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  )

  return (
    <div className="w-full">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
      >
        <CarouselContent>
          {carouselSlides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full aspect-21/9 md:aspect-21/7 max-h-150">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  draggable={false}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:block">
          <CarouselPrevious className="left-8" />
          <CarouselNext className="right-8" />
        </div>
      </Carousel>
    </div>
  )
}
