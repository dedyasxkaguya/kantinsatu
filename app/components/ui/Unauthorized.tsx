import { UserLockIcon } from 'lucide-react'
import React from 'react'

const Unauthorized = () => {
  return (  
    <main className=' w-full h-full flex justify-center items-center'>
        <div className=" w-full text-center flex flex-col justify-center items-center gap-4 text-neutral-400">
            <UserLockIcon size={'64px'}/>
            <p className=' text-xl'>Unauthorized Access</p>
        </div>
    </main>
  )
}

export default Unauthorized