'use client'

import React, { useState } from 'react'
import { ChatroomInterface, getChatRoom } from '../controller/server/message'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarBadge, AvatarFallback } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'


const Page = () => {

    const [chatroom, setChatRoom] = useState<ChatroomInterface>()

    const handleTest = async (from: string, to: string) => {
        const res = await getChatRoom(from, to)
        if (res) {
            setChatRoom(res.data)
        }
    }
    return (
        <main className=' p-4'>
            <div className="">Test Chat</div>
            <Button onClick={() => handleTest('user_00009', 'user_0008')}>Test Chat</Button>
            {chatroom && (
                <section className=' rounded-2xl shadow overflow-hidden max-w-[48dvw] mt-6'>
                    <div className=" flex gap-2 justify-start items-center bg-secondary text-secondary-foreground p-2">
                        <Avatar>
                            <AvatarFallback>XY</AvatarFallback>
                        </Avatar>
                        <p>{chatroom.to}</p>
                    </div>
                    <div className=" min-h-[48dvw] w-full">
                        {chatroom.messages.map((a, index) => {
                            return (
                                <Bubble key={index} variant={a.userId == chatroom.to ? 'tinted' : 'secondary'}>
                                    <BubbleContent>
                                        {a.text}
                                    </BubbleContent>
                                </Bubble>
                            )
                        })}
                    </div>
                </section>
            )}
            <div className=" flex w-[40dvw] max-w-sm flex-col gap-8 py-12">
                <Bubble variant={'muted'}>
                    <BubbleContent>
                        Hi
                    </BubbleContent>
                </Bubble>
                <Bubble variant={'tinted'}>
                    <BubbleContent>
                        Hello
                    </BubbleContent>
                </Bubble>
            </div>
            <div className="flex w-full max-w-sm flex-col gap-8 py-12">
                <Bubble variant="muted">
                    <BubbleContent>
                        This bubble is aligned to the start. This is the default alignment.
                    </BubbleContent>
                </Bubble>
                <Bubble align="end" variant={'tinted'}>
                    <BubbleContent>
                        This bubble is aligned to the end. Use this for user messages.
                    </BubbleContent>
                </Bubble>
            </div>
        </main>
    )
}

export default Page