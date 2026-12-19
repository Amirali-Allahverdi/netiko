"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMemo } from "react"

import {
  ChevronsUpDownIcon,
  UsersGroupTwoRoundedIcon,
} from "@solar-icons/react/linear"

import { siteConfig } from "@/config/site"
import type { NavItem, TeamNavItem } from "@/config/site"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

type Team = {
  id: string
  name: string
}

type AppSidebarProps = {
  teams?: readonly Team[]
}

function isRouteActive(
  pathname: string,
  item: Pick<NavItem, "href" | "exact">
) {
  if (item.exact) return pathname === item.href

  return pathname === item.href || pathname.startsWith(`${item.href}/`)
}

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const Icon = item.icon
  const active = isRouteActive(pathname, item)

  return (
    <SidebarMenuItem>
    <SidebarMenuButton
      render={
        <Link
          className="flex items-center gap-2"
          href={item.href}
          aria-current={active ? "page" : undefined}
        >
          <Icon className="size-[19px] shrink-0" />
          <span>{item.label}</span>
        </Link>
      }
      isActive={active}
      tooltip={item.label}
      className="h-10 rounded-lg px-3 transition-colors"
    />
    </SidebarMenuItem>
  )
}

function TeamNavigation({ team }: { team: Team }) {
  const pathname = usePathname()

  const items = useMemo(() => siteConfig.getTeamNavItems(team.id), [team.id])

  const isTeamActive = items.some((item) => isRouteActive(pathname, item))

  return (
    <Collapsible defaultOpen={isTeamActive} className="group/team">
      <SidebarMenuItem>
        <CollapsibleTrigger
          render={
            <SidebarMenuButton
              tooltip={team.name}
              className="h-10 rounded-lg px-3"
            >
              <UsersGroupTwoRoundedIcon className="size-[19px] shrink-0" />

              <span className="flex-1 truncate">{team.name}</span>

              <ChevronsUpDownIcon className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/team:rotate-180" />
            </SidebarMenuButton>
          }
        />

        <CollapsibleContent>
          <SidebarMenuSub>
            {items.map((item: TeamNavItem) => {
              const Icon = item.icon
              const active = isRouteActive(pathname, item)

              return (
                  <SidebarMenuSubItem key={item.href}>
                    <SidebarMenuSubButton
                      render={
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      }
                      isActive={active}
                    />
                  </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

export function AppSidebar({ teams = [] }: AppSidebarProps) {
  const groups = [
    {
      title: "فضای کاری",
      items: siteConfig.navGroups.workspace,
    },
    {
      title: "مدیریت",
      items: siteConfig.navGroups.management,
    },
  ] as const

  return (
    <Sidebar
      side="right"
      variant="inset"
      collapsible="icon"
      className="border-s-0"
      dir="rtl"
    >
      {/* Brand */}
      <SidebarHeader className="flex items-center justify-center px-4 pt-5 pb-4">
        <div className="flex items-center gap-3 px-1">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500 p-4 text-xl font-bold text-white">
            N
          </div>

          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="text-base font-bold tracking-tight">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-2 px-3 pt-2">
        {/* Inbox */}
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {siteConfig.navGroups.main.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Main navigation */}
        {groups.map((group) => (
          <SidebarGroup key={group.title} className="p-0 pt-4">
            <SidebarGroupLabel className="mb-2 px-3 text-[11px] font-semibold text-muted-foreground">
              {group.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <NavLink key={item.href} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {/* Teams */}
        <SidebarGroup className="p-0 pt-4">
          <SidebarGroupLabel className="mb-2 px-3 text-[11px] font-semibold text-muted-foreground">
            تیم‌های شما
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {teams.length > 0 ? (
                teams.map((team) => (
                  <TeamNavigation key={team.id} team={team} />
                ))
              ) : (
                <SidebarMenuItem>
                  <div className="px-3 py-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                    هنوز عضویت تیمی ندارید.
                  </div>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
