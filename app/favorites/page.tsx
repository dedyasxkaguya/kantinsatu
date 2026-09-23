'use client'

import React, { useEffect, useState } from 'react'
import { fetchFavoriteItems, ItemInterface } from '../lib/items'
import ItemCard from '../components/ui/ItemCard'

const Page = () => {

    const [data, setData] = useState<ItemInterface[]>()
    const [selectedItem, setSelectedItem] = useState<ItemInterface>()
    const [showItem, setShowItem] = useState<boolean>()

    useEffect(() => {
        const getData = async () => {
            const res = await fetchFavoriteItems()
            setData(await res)
            console.log(res)
        }
        getData()
    }, [])

    const handleShowItem = (a: ItemInterface) => {
        setSelectedItem(a)
        setShowItem(true)
    }

    return (
        <main className=' p-4'>
            <section className=' grid grid-cols-2 gap-2'>
                {data && data.map((a, index) => {
                    return (
                        <ItemCard key={index} data={a} func={handleShowItem} />
                    )
                })}
            </section>
        </main>
    )
}

export default Page