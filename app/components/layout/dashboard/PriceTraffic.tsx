import { formatCurrency } from '@/app/lib/currency'
import { ItemInterface } from '@/app/lib/items'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CookieIcon, EllipsisIcon, GlassWaterIcon, SaladIcon } from 'lucide-react'
import React from 'react'

interface PriceTrafficInterface {
    lowestPrice: ItemInterface
    highestPrice: ItemInterface
    averagePrice: number
    vendorName?: string
}

const PriceTraffic = ({ lowestPrice, highestPrice, averagePrice, vendorName }: PriceTrafficInterface) => {
    return (
        <>
            <Card className='col-span-2 row-span-2 flex flex-col justify-evenly'>
                <CardHeader>
                    <CardTitle>
                        <p>Price Traffic</p>
                    </CardTitle>
                    <CardDescription className=''>
                        <p className=' text-xs'>{vendorName ? vendorName : "SMKN 1 Jakarta"}</p>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {lowestPrice && highestPrice && (
                        <section className="flex flex-col gap-3 w-full">
                            <div className="flex justify-between items-center text-sm">
                                <p className="font-medium text-neutral-500">Avg.</p>
                                <p className="">{formatCurrency(averagePrice)}</p>
                            </div>
                            <div className="flex justify-between items-start gap-2">
                                <p className="font-medium text-neutral-500 text-sm shrink-0">Min.</p>
                                <div className="flex flex-col items-end min-w-0 flex-1">
                                    <p className=" text-sm">{formatCurrency(lowestPrice.price)}</p>
                                    <p className="text-xs text-muted-foreground truncate w-full text-right" title={lowestPrice.name}>
                                        {lowestPrice.name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-start gap-2">
                                <p className="font-medium text-neutral-500 text-sm shrink-0">Max.</p>
                                <div className="flex flex-col items-end min-w-0 flex-1">
                                    <p className=" text-sm">{formatCurrency(highestPrice.price)}</p>
                                    <p className="text-xs text-muted-foreground truncate w-full text-right" title={highestPrice.name}>
                                        {highestPrice.name}
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}
                </CardContent>
            </Card>
            {lowestPrice && (

                <Card className=' col-span-2'>
                    <CardHeader>
                        <CardTitle>
                            Lowest Price
                        </CardTitle>
                    </CardHeader>
                    <CardContent className=' flex'>
                        <div className=" flex flex-col w-full">
                            <div className=" flex justify-between items-center gap-2">
                                <p className=' text-left text-ellipsis truncate w-full'>{lowestPrice.name}</p>
                                <div className=" rounded-full bg-green-100 text-green-600 p-1">
                                    {lowestPrice.type.toLowerCase() == "makanan"
                                        ? <SaladIcon size={'12px'} />
                                        : lowestPrice.type.toLowerCase() == "minuman"
                                            ? <GlassWaterIcon size={'12px'} />
                                            : lowestPrice.type.toLowerCase() == "snack"
                                                ? <CookieIcon size={'12px'} />
                                                : <EllipsisIcon size={'12px'} />}
                                </div>
                            </div>
                            <p>{formatCurrency(lowestPrice.price)}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
            {highestPrice && (
                <Card className=' col-span-2'>
                    <CardHeader>
                        <CardTitle>
                            Highest Price
                        </CardTitle>
                    </CardHeader>
                    <CardContent className=' flex'>
                        <div className=" flex flex-col w-full">
                            <div className=" flex justify-between items-center gap-2">
                                <p className=' text-left text-ellipsis truncate w-full'>{highestPrice.name}</p>
                                <div className=" rounded-full bg-green-100 text-green-600 p-1">
                                    {highestPrice.type.toLowerCase() == "makanan"
                                        ? <SaladIcon size={'12px'} />
                                        : highestPrice.type.toLowerCase() == "minuman"
                                            ? <GlassWaterIcon size={'12px'} />
                                            : highestPrice.type.toLowerCase() == "snack"
                                                ? <CookieIcon size={'12px'} />
                                                : <EllipsisIcon size={'12px'} />}
                                </div>
                            </div>
                            <p>{formatCurrency(highestPrice.price)}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </>
    )
}

export default PriceTraffic