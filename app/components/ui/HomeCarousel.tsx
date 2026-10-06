'use client'

import React from 'react'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel'

import Autoplay from 'embla-carousel-autoplay'

const HomeCarousel = () => {
    return (
        <main className=' flex w-dvw h-fit justify-center items-center'>
            <Carousel className=' w-fit max-w-[86dvw]' orientation='horizontal'
                plugins={[
                    Autoplay({
                        delay: 2000
                    }),
                ]}>
                <CarouselContent className=' '>
                    {Array.from({ length: 6 }).map((a, index) => {
                        return (
                            <CarouselItem className=' w-fit h-fit' key={index}>
                                <img src={`https://placehold.co/6000?text=iklan_#${index}`} alt=""
                                    className='w-full h-full rounded-4xl shadow object-cover aspect-video' />
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
            </Carousel>
        </main>
    )
}

export default HomeCarousel