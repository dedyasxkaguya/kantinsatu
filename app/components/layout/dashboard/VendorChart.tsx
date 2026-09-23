import { ChartBarInterface } from '@/app/dashboard/AdminDashboard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BoxIcon } from 'lucide-react'
import React from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from 'recharts'

interface VendorChartInterface{
    itemChartConfig:ChartConfig
    vendorItemData:ChartBarInterface[]
}

const VendorChart = ({itemChartConfig, vendorItemData}:VendorChartInterface) => {
    return (
        <Card className=' col-span-4 row-span-3'>
            <CardHeader>
                <CardTitle className=' flex gap-2 items-center'>
                    <BoxIcon size={'16px'} />
                    <span>Vendor{"'"}s Traffic</span>
                </CardTitle>
                <CardDescription>
                    SMKN 1 Jakarta
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={itemChartConfig}>
                    <BarChart
                        accessibilityLayer data={vendorItemData} margin={{ top: 20 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey='name'
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent className=' bg-neutral-100/72 rounded-xl! backdrop-blur-sm' />} />
                        <Bar dataKey='items' fill='var(--color-items)' radius={8}>
                            <LabelList
                                dataKey={'items'}
                                position={'top'}
                                offset={12}
                                className='fill-foreground'
                                fontSize={12}
                            />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

export default VendorChart