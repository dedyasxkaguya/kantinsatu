import { Button } from '@/components/ui/button'
import { CheckIcon } from 'lucide-react'
import React, { useEffect } from 'react'

const OrderSend = () => {
  useEffect(()=>{
    window.scrollTo(0,0)
  },[])
  return (
    <main className="p-2 w-full h-fit flex flex-col justify-between items-center">
      <section className=' w-full h-full flex justify-center'>
        <div className=" flex flex-col gap-4 max-w-[64dvw] items-center">
          <div className=" w-fit h-fit bg-success text-neutral-100 p-6 rounded-full text-center">
            <CheckIcon size={'96px'} strokeWidth={4} />
          </div>
          <div className=" flex flex-col gap-2 justify-center items-center">
            <p className=' text-lg'>Pesanan Terkirim</p>
            <p className=' text-sm font-light break-normal text-center text-neutral-600'>
              Pesanan kamu sedang menunggu notifikasi dari penjual
            </p>
          </div>
        </div>
      </section>
      <Button className={' grow w-full mt-72'} size={'xl'}
        onClick={() => {
          window.location.href = '/'
        }}>
        Back To Home
      </Button>
    </main>
  )
}

export default OrderSend