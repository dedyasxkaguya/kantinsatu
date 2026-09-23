import { encrypt } from '@/app/lib/encryption'
import { bangunan, informatika, JurusanInterface, listrik, mesin } from '@/app/lib/vendor'
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar'
import { Building2Icon, CodeXmlIcon, SettingsIcon, ZapIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const VendorGroup = () => {

    const vendors: JurusanInterface[] = [
        ...informatika,
        ...bangunan,
        ...mesin,
        ...listrik
    ]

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
                        {informatika.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a.value && (
                                        <SidebarMenuSubButton href={`/${encrypt(a.value?.toLowerCase())}`}>
                                            <span>{a.label}</span>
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
                        {listrik.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a.value && (
                                        <SidebarMenuSubButton href={`/${encrypt(a.value?.toLowerCase())}`}>
                                            <span>{a.label}</span>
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
                        {bangunan.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a.value && (
                                        <SidebarMenuSubButton href={`/${encrypt(a.value?.toLowerCase())}`}>
                                            <span>{a.label}</span>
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
                        {mesin.map((a, index) => {
                            return (
                                <SidebarMenuSubItem key={index}>
                                    {a.value && (
                                        <SidebarMenuSubButton href={`/${encrypt(a.value?.toLowerCase())}`}>
                                            <span>{a.label}</span>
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