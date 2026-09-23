import { ChartBarInterface } from '@/app/dashboard/AdminDashboard'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CookieIcon, EllipsisIcon, GlassWaterIcon, SaladIcon } from 'lucide-react'
import React from 'react'

interface itemsDataInterface {
    chartData: ChartBarInterface[]
}

const itemsData = ({ chartData }: itemsDataInterface) => {
    return (
        <>
            {
                chartData.map((a, index) => {
                    return (
                        <Card key={index} className=' col-span-2'>
                            <CardHeader>
                                <CardTitle className=' flex justify-between items-center gap-2'>
                                    <p>
                                        {a.name}
                                    </p>
                                    <div className=" rounded-full bg-green-100 text-green-600 p-1">
                                        {a.name.toLowerCase() == "makanan"
                                            ? <SaladIcon size={'12px'} />
                                            : a.name.toLowerCase() == "minuman"
                                                ? <GlassWaterIcon size={'12px'} />
                                                : a.name.toLowerCase() == "snack"
                                                    ? <CookieIcon size={'12px'} />
                                                    : <EllipsisIcon size={'12px'} />}
                                    </div>
                                </CardTitle>
                                <CardDescription>{a.items} Item</CardDescription>
                            </CardHeader>
                        </Card>
                    )
                })
            }
        </>
    )
}

export default itemsData