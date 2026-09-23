'use client'

import React from 'react'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel'

import Autoplay from 'embla-carousel-autoplay'

import { Card } from '@/components/ui/card'
const HomeCarousel = () => {
    return (
        <main className=' flex w-dvw h-fit justify-center items-center'>
            <Carousel className=' w-fit ml-2 max-w-[80dvw]' orientation='horizontal'
                plugins={[
                    Autoplay({
                        delay: 2000
                    }),
                ]}>
                <CarouselContent className=' '>
                    <CarouselItem className=' w-fit h-fit p-4'>
                            <img src="https://images.unsplash.com/photo-1508161773455-3ada8ed2bbec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdGVyfGVufDB8MHwwfHx8MA%3D%3D" alt="" 
                            className='w-full h-full rounded-4xl shadow object-cover'/>
                    </CarouselItem>
                    <CarouselItem className=' w-fit h-fit p-4'>
                            <img src="https://images.unsplash.com/photo-1508161773455-3ada8ed2bbec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdGVyfGVufDB8MHwwfHx8MA%3D%3D" alt="" 
                            className='w-full h-full rounded-4xl shadow object-cover'/>
                    </CarouselItem>
                    <CarouselItem className=' w-fit h-fit p-4'>
                            <img src="https://images.unsplash.com/photo-1508161773455-3ada8ed2bbec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdGVyfGVufDB8MHwwfHx8MA%3D%3D" alt="" 
                            className='w-full h-full rounded-4xl shadow object-cover'/>
                    </CarouselItem>
                    <CarouselItem className=' w-fit h-fit p-4'>
                            <img src="https://images.unsplash.com/photo-1508161773455-3ada8ed2bbec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdGVyfGVufDB8MHwwfHx8MA%3D%3D" alt="" 
                            className='w-full h-full rounded-4xl shadow object-cover'/>
                    </CarouselItem>
                </CarouselContent>
            </Carousel>
        </main>
    )
}

export default HomeCarousel