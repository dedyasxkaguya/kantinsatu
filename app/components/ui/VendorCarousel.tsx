'use client'

import React, { useMemo } from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { ItemInterface } from '@/app/lib/items'

interface VendorCarouselInterface {
    makananArray: ItemInterface[]
    minumanArray: ItemInterface[]
    snackArray: ItemInterface[]
    lainnyaArray: ItemInterface[]
}

// Helper kept outside the component body
const getRandomItem = (arr: ItemInterface[]): ItemInterface | undefined => {
    if (!arr || arr.length === 0) return undefined
    const randomIndex = Math.floor(Math.random() * arr.length)
    return arr[randomIndex]
}

const VendorCarousel = ({ makananArray, minumanArray, snackArray, lainnyaArray }: VendorCarouselInterface) => {
    const randomItems = useMemo(() => {
        return [
            getRandomItem(makananArray),
            getRandomItem(minumanArray),
            getRandomItem(snackArray),
            getRandomItem(lainnyaArray),
            getRandomItem(makananArray),
            getRandomItem(minumanArray),
            getRandomItem(snackArray),
            getRandomItem(lainnyaArray),
        ].filter((item): item is ItemInterface => Boolean(item))
    }, [makananArray, minumanArray, snackArray, lainnyaArray])

    return (
        <main className="flex w-full h-fit justify-center items-center">
            <Carousel
                className="w-fit max-w-[90dvw]"
                orientation="horizontal"
                plugins={[
                    Autoplay({
                        delay: 5000
                    }),
                ]}
            >
                <CarouselContent>
                    {randomItems.map((item, index) => (
                        <CarouselItem key={index} className="w-fit h-fit">
                            <img
                                src={item.photo}
                                alt={item.name ?? 'Vendor item'}
                                className="w-full h-full rounded-4xl shadow object-cover aspect-video relative"
                            />
                            <div className=" p-2 px-6 bg-neutral-100/64 text-neutral-800 backdrop-blur-xl rounded-2xl shadow 
                            relative bottom-13 left-3 w-fit capitalize font-medium">
                                {item.name}</div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </main>
    )
}

export default VendorCarousel