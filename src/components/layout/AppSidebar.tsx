import {
  LayoutDashboard, Bug, Cloud, BookOpen, Brain, Store, Newspaper,
  BugOff, CalendarDays, Users, Bot, TestTube, Landmark, Settings, Sprout
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { key: 'dashboard', url: '/', icon: LayoutDashboard },
  { key: 'diseaseDetection', url: '/disease-detection', icon: Bug },
  { key: 'weather', url: '/weather', icon: Cloud },
  { key: 'cropGuide', url: '/crop-guide', icon: BookOpen },
  { key: 'smartRecommendation', url: '/smart-recommendation', icon: Brain },
  { key: 'mandiPrices', url: '/mandi-prices', icon: Store },
  { key: 'agricultureNews', url: '/agriculture-news', icon: Newspaper },
  { key: 'pestGuide', url: '/pest-guide', icon: BugOff },
  { key: 'farmingCalendar', url: '/farming-calendar', icon: CalendarDays },
  { key: 'community', url: '/community', icon: Users },
  { key: 'aiAssistant', url: '/ai-assistant', icon: Bot },
  { key: 'soilTesting', url: '/soil-testing', icon: TestTube },
  { key: 'governmentSchemes', url: '/government-schemes', icon: Landmark },
  { key: 'settings', url: '/settings', icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { t } = useI18n();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <div className="p-4 flex items-center gap-3 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
          <Sprout className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && <span className="font-bold text-lg text-foreground tracking-tight">Agrimitrr</span>}
      </div>
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === '/'}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!collapsed && <span>{t(item.key)}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
