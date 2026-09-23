import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <nav className=' w-full p-4 flex justify-between shadow'>
            <div className=" font-mono text-xl">
                <p>KantinSatoe</p>
            </div>
            <section className="">
                <Link href={'/'} 
                className=' underline p-4 '>
                    Vendor 
                </Link>
                <Link href={'/'} 
                className=' underline p-4 '>
                    Admin 
                </Link>
            </section>
        </nav>
    )
}

export default Navbar