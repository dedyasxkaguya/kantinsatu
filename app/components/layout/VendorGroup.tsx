'use client'

import { categorizeCanteens, getVendorsLite, JurusanGroupInterface } from '@/app/lib/vendor'
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar'
import { Building2Icon, CodeXmlIcon, SettingsIcon, ZapIcon } from 'lucide-react'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const VendorGroup = () => {

    const [data, setData] = useState<JurusanGroupInterface>()

    const params = useParams()

    const {id} = params

    useEffect(() => {
        const getData = async () => {
            const res = await getVendorsLite()
            if (res) {
                const data = categorizeCanteens(res)
                if (data) {
                    setData(data)
                }
            }
        }
        getData()
    }, [])

    return (
        <SidebarGroup>
            <SidebarGroupLabel>
                Vendors
            </SidebarGroupLabel>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <CodeXmlIcon />
                        <span>Informatika</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                        {data?.informatika?.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a._id && (
                                        <SidebarMenuSubButton href={`/${a._id}`} isActive={id == a._id}>
                                            <span>{a.name}</span>
                                        </SidebarMenuSubButton>
                                    )}
                                </SidebarMenuSubItem>
                            )
                        })}
                    </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <ZapIcon />
                        <span>Listrik</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                        {data?.listrik?.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a._id && (
                                        <SidebarMenuSubButton href={`/${a._id}`} isActive={id == a._id}>
                                            <span>{a.name}</span>
                                        </SidebarMenuSubButton>
                                    )}
                                </SidebarMenuSubItem>
                            )
                        })}
                    </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Building2Icon />
                        <span>Bangunan</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                        {data?.bangunan?.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a._id && (
                                        <SidebarMenuSubButton href={`/${a._id}`} isActive={id == a._id}>
                                            <span>{a.name}</span>
                                        </SidebarMenuSubButton>
                                    )}
                                </SidebarMenuSubItem>
                            )
                        })}
                    </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <SettingsIcon />
                        <span>Mesin</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                        {data?.mesin?.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a._id && (
                                        <SidebarMenuSubButton href={`/${a._id}`} isActive={id == a._id}>
                                            <span>{a.name}</span>
                                        </SidebarMenuSubButton>
                                    )}
                                </SidebarMenuSubItem>
                            )
                        })}
                    </SidebarMenuSub>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarGroup>
    )
}

export default VendorGroup