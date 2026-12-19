import type { ComponentType } from "react"
import {
  InboxIcon,
  HomeAngleIcon,
  FolderIcon,
  ChecklistMinimalisticIcon,
  UsersGroupRoundedIcon,
  UsersGroupTwoRoundedIcon,
  TagIcon,
  SettingsIcon,
  HistoryIcon,
  UserPlusIcon,
  LayersIcon,
} from "@solar-icons/react/linear"

export type NavIcon = ComponentType<{ className?: string }>
export type NavSection = "main" | "workspace" | "management"

export type NavItem = {
  readonly label: string
  readonly href: string
  readonly icon: NavIcon
  readonly exact?: boolean
  readonly section: NavSection
}

export type TeamNavItem = Omit<NavItem, "section">

export const APP_ROUTES = {
  inbox: "/inbox",
  dashboard: "/",
  projects: "/projects",
  tasks: "/tasks",
  members: "/members",
  teams: "/teams",
  labels: "/labels",
  assignmentRules: "/assignment-rules",
  activity: "/activity",
  memberships: "/memberships",
  team: {
    home: (id: string) => `/teams/${encodeURIComponent(id)}`,
    tasks: (id: string) => `/teams/${encodeURIComponent(id)}/tasks`,
    projects: (id: string) => `/teams/${encodeURIComponent(id)}/projects`,
    views: (id: string) => `/teams/${encodeURIComponent(id)}/views`, // frontend-only route
  },
} as const

export const navItems = [
  {
    label: "صندوق ورودی",
    href: APP_ROUTES.inbox,
    icon: InboxIcon,
    exact: true,
    section: "main",
  },

  {
    label: "نمای کلی",
    href: APP_ROUTES.dashboard,
    icon: HomeAngleIcon,
    exact: true,
    section: "workspace",
  },
  {
    label: "پروژه‌ها",
    href: APP_ROUTES.projects,
    icon: FolderIcon,
    section: "workspace",
  },
  {
    label: "وظایف",
    href: APP_ROUTES.tasks,
    icon: ChecklistMinimalisticIcon,
    section: "workspace",
  },
  {
    label: "اعضا",
    href: APP_ROUTES.members,
    icon: UsersGroupRoundedIcon,
    section: "workspace",
  },
  {
    label: "تیم‌ها",
    href: APP_ROUTES.teams,
    icon: UsersGroupTwoRoundedIcon,
    exact: true,
    section: "workspace",
  },

  {
    label: "برچسب‌ها",
    href: APP_ROUTES.labels,
    icon: TagIcon,
    section: "management",
  },
  {
    label: "قوانین تخصیص",
    href: APP_ROUTES.assignmentRules,
    icon: SettingsIcon,
    section: "management",
  },
  {
    label: "تاریخچه فعالیت‌ها",
    href: APP_ROUTES.activity,
    icon: HistoryIcon,
    section: "management",
  },
  {
    label: "عضویت‌ها",
    href: APP_ROUTES.memberships,
    icon: UserPlusIcon,
    section: "management",
  },
] as const satisfies readonly NavItem[]

const bySection = (section: NavSection): readonly NavItem[] =>
  navItems.filter((item) => item.section === section)

export const navGroups = {
  main: bySection("main"),
  workspace: bySection("workspace"),
  management: bySection("management"),
} as const

export const getTeamNavItems = (teamId: string) =>
  [
    {
      label: "خانه",
      href: APP_ROUTES.team.home(teamId),
      icon: HomeAngleIcon,
      exact: true,
    },
    {
      label: "وظایف",
      href: APP_ROUTES.team.tasks(teamId),
      icon: ChecklistMinimalisticIcon,
    },
    {
      label: "پروژه‌ها",
      href: APP_ROUTES.team.projects(teamId),
      icon: FolderIcon,
    },
    { label: "نماها", href: APP_ROUTES.team.views(teamId), icon: LayersIcon },
  ] as const satisfies readonly TeamNavItem[]

export const siteConfig = {
  name: "نتیکو",
  description: "پلتفرم مدیریت پروژه و همکاری تیمی",
  navGroups,
  getTeamNavItems,
} as const

export type SiteConfig = typeof siteConfig
