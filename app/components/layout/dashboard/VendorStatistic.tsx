import { ChartBarInterface } from '@/app/dashboard/AdminDashboard'
import { itemsSelectInterface } from '@/app/lib/external'
import { VendorInterface } from '@/app/lib/vendor'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import React from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from 'recharts'

interface VendorStatisticInterface {
    vendorSelectArray: itemsSelectInterface[]
    selectedArray?: ChartBarInterface[]
    selectedvendor?: VendorInterface
    itemChartConfig: ChartConfig
    func: (e: string) => void

}

const VendorStatistic = ({ itemChartConfig, selectedArray, vendorSelectArray,selectedvendor , func }: VendorStatisticInterface) => {
    return (
        <Card className=' col-span-4'>
            <CardHeader>
                <CardTitle>
                    Vendor Statistic
                </CardTitle>
                <CardDescription>
                    {selectedvendor && (
                        <p>
                            Statistic for {selectedvendor.name}
                        </p>
                    )}
                    <Field>
                        <Select items={vendorSelectArray}
                            onValueChange={(e: string | null) => func(e ? e : "")}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {vendorSelectArray.map((a, index) => {
                                    return (
                                        <SelectItem key={index} value={a.value}>
                                            {a.label.toUpperCase()}
                                        </SelectItem>
                                    )
                                })}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardDescription>
            </CardHeader>
            {selectedArray && (
                <CardContent>
                    <ChartContainer config={itemChartConfig}>
                        <BarChart
                            accessibilityLayer data={selectedArray} margin={{ top: 20 }}>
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
            )}
        </Card>
    )
}

export default VendorStatistic