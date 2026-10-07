import { diffForHuman } from '@/app/lib/time'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import React from 'react'

const CommentSkeleton = () => {
    return (
        <div className=" flex flex-col gap-1 bg-neutral-100 p-2 rounded-lg shadow-xs">
            <div className=" flex gap-2 items-center">
                <Avatar>
                    <AvatarFallback>
                        CF
                    </AvatarFallback>
                </Avatar>
                <p className=" text-xs font-medium">
                    <span>AlAmMu</span>
                    <span className=" text-muted-foreground font-light">
                        {" "}
                        @elzaro
                    </span>
                </p>
            </div>
            <p className=" text-xs text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti inventore, vitae id molestiae exercitationem quisquam. Deleniti, voluptatum ipsa iure facilis sit mollitia minima voluptatibus?
            </p>
            <p className=" text-xs text-muted-foreground capitalize">
                {diffForHuman(new Date())}
            </p>
        </div>
    )
}

export default CommentSkeleton