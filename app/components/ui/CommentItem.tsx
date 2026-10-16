import { CommentInterface } from '@/app/lib/comment'
import { ItemInterface } from '@/app/lib/items'
import { diffForHuman } from '@/app/lib/time'
import { UserInterface } from '@/app/lib/user'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { StarIcon, ThumbsUpIcon } from 'lucide-react'
import React from 'react'

interface CommentIteminterface {
    comment: CommentInterface,
    userData?: UserInterface,
    item: ItemInterface
    funcAvatar: (a: string) => string
    funcButton: (a: React.MouseEvent<HTMLButtonElement>, b: string) => void
    funcButton1: (a: React.MouseEvent<HTMLButtonElement>, b: string) => void
}

const CommentItem = ({ comment, item, userData, funcAvatar, funcButton, funcButton1 }: CommentIteminterface) => {
    return (
        <div
            className=" flex flex-col gap-1 bg-neutral-100 p-2 rounded-lg shadow-xs"
        >
            <div className=" flex justify-between items-center w-full">
                <div className=" flex gap-2 items-center">
                    <Avatar>
                        <AvatarFallback>
                            {funcAvatar(
                                comment.userId.name,
                            ).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className=" flex flex-col">
                        <p className=" text-xs font-medium">
                            {comment.userId.name}
                        </p>
                        <p className=" text-muted-foreground font-light text-[10px]">
                            @{comment.userId.username}
                        </p>
                    </div>
                </div>
                {userData?._id === item.vendorId._id && (
                    <Button
                        variant={comment.isLiked ? "default" : "outline"}
                        size={"xs"}
                        className=" flex gap-2 items-center"
                        onClick={(e) => comment.isLiked ? funcButton1(e, comment._id) : funcButton(e, comment._id)}
                    >
                        {/* <span>Like</span> */}
                        <ThumbsUpIcon />
                    </Button>
                )}
                {userData?._id !== item.vendorId._id && comment.isLiked && (
                    <div className=" flex flex-col">
                        <Button variant={'default'} className={' border-0'} size={'xs'}
                            onClick={(e) => funcButton1(e, comment._id)}>
                            <StarIcon />
                        </Button>
                        <p className=" text-xs text-transparent">---</p>
                    </div>
                )}
            </div>
            <p className=" text-xs text-muted-foreground">
                {comment.text}
            </p>
            <p className=" text-[8px] text-muted-foreground capitalize">
                {diffForHuman(
                    new Date(
                        comment.createdAt ? comment.createdAt : new Date(),
                    ),
                )}
            </p>
        </div>
    )
}

export default CommentItem