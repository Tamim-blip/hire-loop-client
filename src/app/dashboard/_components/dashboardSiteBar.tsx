'use client'

import Image from "next/image"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
  Bookmark,
  Briefcase,
  Building2,
  FileText,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Users,
  Wallet,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "cn"
import { useSession } from "@/lib/auth-client"
import {
  getInitials,
  normalizeUserRole,
  USER_ROLE_LABELS,
  type UserRole,
} from "@/lib/user"

type SidebarItem = {
  name: string
  url: string
  icon: LucideIcon
}

const NAV_ITEMS_BY_ROLE: Record<UserRole, SidebarItem[]> = {
  admin: [
    { name: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Users", url: "/dashboard/admin/users", icon: Users },
    { name: "Companies", url: "/dashboard/admin/companies", icon: Building2 },
    { name: "Jobs", url: "/dashboard/admin/jobs", icon: Briefcase },
    { name: "Payments", url: "/dashboard/admin/payments", icon: Wallet },
    { name: "Settings", url: "/dashboard/admin/settings", icon: Settings },
  ],
  seeker: [
    { name: "Dashboard", url: "/dashboard/seeker", icon: LayoutDashboard },
    { name: "Jobs", url: "/dashboard/seeker/jobs", icon: Briefcase },
    { name: "Saved Jobs", url: "/dashboard/seeker/saved", icon: Bookmark },
    { name: "Applications", url: "/dashboard/seeker/applications", icon: FileText },
    { name: "Billing", url: "/dashboard/seeker/billing", icon: Wallet },
    { name: "Settings", url: "/dashboard/seeker/settings", icon: Settings },
  ],
  recruiter: [
    { name: "Dashboard", url: "/dashboard/recruiter", icon: LayoutDashboard },
    { name: "My Company", url: "/dashboard/recruiter/company", icon: Building2 },
    { name: "Add Job", url: "/dashboard/recruiter/add-job", icon: PlusCircle },
    { name: "Manage Jobs", url: "/dashboard/recruiter/jobs", icon: Briefcase },
    { name: "Applications", url: "/dashboard/recruiter/applications", icon: FileText },
    { name: "Settings", url: "/dashboard/recruiter/settings", icon: Settings },
  ],
}

/** Accent colours per role, used by the role badge in the header. */
const ROLE_BADGE_CLASSES: Record<UserRole, string> = {
  admin:
    "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  recruiter:
    "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  seeker:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
}

function SidebarBrand() {
  return (
    <Link
      href="/"
      aria-label="HireLoop home"
      className="flex h-10 items-center px-2 transition-opacity hover:opacity-80 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
    >
      <Image
        src="/images/logo.png"
        alt="HireLoop"
        width={154}
        height={44}
        priority
        className="h-7 w-auto group-data-[collapsible=icon]:hidden"
      />
    </Link>
  )
}

function SidebarUser({
  name,
  email,
  image,
  role,
}: {
  name?: string | null
  email?: string | null
  image?: string | null
  role: UserRole | null
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
      <Avatar className="size-9 shrink-0">
        <AvatarImage src={image ?? undefined} alt={name ?? "User avatar"} />
        <AvatarFallback className="bg-violet-500/15 text-xs font-semibold text-violet-600 dark:text-violet-300">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
        <p className="truncate text-sm font-semibold text-sidebar-foreground">
          {name ?? "Your account"}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {email ?? "Loading…"}
        </p>
        {role && (
          <Badge
            variant="outline"
            className={cn("mt-1.5 h-5 px-1.5 text-[11px]", ROLE_BADGE_CLASSES[role])}
          >
            {USER_ROLE_LABELS[role]}
          </Badge>
        )}
      </div>
    </div>
  )
}

export function DashBoardSiteBar() {
  const { data: session } = useSession()
  const user = session?.user
  const role = user?.role ? normalizeUserRole(user.role) : null
  const navItems = role ? NAV_ITEMS_BY_ROLE[role] : []

  return (
    <Sidebar>
      <SidebarHeader className="gap-1 border-b border-sidebar-border pb-3">
        <SidebarBrand />
        <SidebarUser
          name={user?.name}
          email={user?.email}
          image={user?.image}
          role={role}
        />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  tooltip={item.name}
                  render={<Link href={item.url} />}
                >
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}
