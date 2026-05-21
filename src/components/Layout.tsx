import React from 'react';
import { useAuth } from '../lib/auth';
import { 
  LayoutDashboard, 
  Globe, 
  Users, 
  FileText, 
  ShieldCheck, 
  BarChart3, 
  Settings,
  Bell,
  ChevronRight,
  Clock,
  Database,
  Sparkles,
  Copy,
  ListTree,
  FileClock,
  Microscope,
  MonitorStop,
  Bot,
  GanttChart,
  Share2,
  UserSquare2,
  History,
  Activity,
  AlertCircle,
  Menu,
  X,
  Shield,
  Key,
  Fingerprint,
  FileSearch,
  UserCheck,
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItemProps {
  key?: string;
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon: Icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "sidebar-item w-full text-left",
      active ? "sidebar-item-active" : "sidebar-item-inactive"
    )}
  >
    <Icon size={18} />
    {label && <span>{label}</span>}
  </button>
);

export type PlatformType = 'haina' | 'guixu' | 'jianyuan' | 'qianchuan' | 'settings';

export default function Layout({ 
  children, 
  activeTab, 
  setActiveTab,
  activePlatform,
  setActivePlatform
}: { 
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activePlatform: PlatformType;
  setActivePlatform: (platform: PlatformType) => void;
}) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  const allPlatforms = [
    { id: 'haina' as PlatformType, label: '海纳内容获取', icon: Globe },
    { id: 'guixu' as PlatformType, label: '归墟内容加工', icon: Database },
    { id: 'jianyuan' as PlatformType, label: '鉴渊内容审校', icon: Microscope },
    { id: 'qianchuan' as PlatformType, label: '千川内容分发', icon: Share2 },
  ];

  const platforms = allPlatforms.filter(p => {
    if (user?.role === 'SUPER_ADMIN') return true;
    if (user?.role === 'OPERATIONS') return true; // Ops can see all basic platforms as well
    if (user?.role === 'AUDITOR') return p.id === 'jianyuan';
    return false;
  });

  const menuItems: Record<string, any[]> = {
    haina: [
      { id: 'dashboard', label: '仪表盘', icon: LayoutDashboard },
      { id: 'channels', label: '来源渠道', icon: Globe, roles: ['SUPER_ADMIN'] },
      { id: 'authors', label: '信源管理', icon: Users, roles: ['SUPER_ADMIN'] },
      { id: 'contents', label: '内容库', icon: FileText },
      { id: 'crawl-mgmt', label: '抓取管理', icon: History, roles: ['SUPER_ADMIN'] },
      { id: 'audit', label: '机审配置', icon: ShieldCheck, roles: ['SUPER_ADMIN'] },
    ],
    guixu: [
      { id: 'workspace', label: '工作台', icon: LayoutDashboard },
      { id: 'content-lib', label: '内容库', icon: FileText },
      { id: 'quality-center', label: '质量评分中心', icon: Sparkles, roles: ['SUPER_ADMIN'] },
      { id: 'similarity-center', label: '相似内容中心', icon: Copy, roles: ['SUPER_ADMIN'] },
      { id: 'monitor', label: '链路监控', icon: MonitorStop, roles: ['SUPER_ADMIN'] },
    ],
    jianyuan: [
      { id: 'jianyuan-workbench', label: '工作台', icon: LayoutDashboard },
      { id: 'audit-list', label: '审校列表', icon: ListTree },
      { id: 'editor', label: '内容编辑', icon: FileClock },
      { id: 'ai-audit', label: 'AI 辅助审校', icon: Microscope },
      { id: 'audit-logs', label: '审校日志', icon: History, roles: ['SUPER_ADMIN', 'OPERATIONS'] },
      { id: 'config', label: '审校配置', icon: Settings, roles: ['SUPER_ADMIN'] },
    ],
    qianchuan: [
      { id: 'workbench', label: '工作台', icon: LayoutDashboard },
      { id: 'agent-mgmt', label: 'Agent 管理', icon: Bot, roles: ['SUPER_ADMIN'] },
      { id: 'rule-config', label: '规则配置', icon: GanttChart, roles: ['SUPER_ADMIN', 'OPERATIONS'] },
      { id: 'audit-mgmt', label: '审核管理', icon: ShieldCheck },
      { id: 'channel-mgmt', label: 'RSS 管理', icon: Share2, roles: ['SUPER_ADMIN'] },
      { id: 'push-mgmt', label: '推送管理', icon: Bell },
      { id: 'account-mgmt', label: '账号管理', icon: UserSquare2, roles: ['SUPER_ADMIN'] },
      { id: 'dist-records', label: '分发记录', icon: History },
      { id: 'statistics', label: '统计分析', icon: BarChart3 },
    ],
    settings: [
      { id: 'user-mgmt', label: '用户管理', icon: Users, roles: ['SUPER_ADMIN'] },
      { id: 'role-mgmt', label: '角色权限', icon: Key, roles: ['SUPER_ADMIN'] },
      { id: 'datascope-center', label: '数据权限配置', icon: ShieldCheck, roles: ['SUPER_ADMIN'] },
      { id: 'permission-dict', label: '权限说明矩阵', icon: FileSearch },
      { id: 'audit-center', label: '安全审计日志', icon: Fingerprint, roles: ['SUPER_ADMIN'] },
    ]
  };

  const currentMenuItems = (menuItems[activePlatform] || []).filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role);
  });

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F7FA] relative">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-[#00000073] z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 bg-white border-r border-[#F0F0F0] transition-all duration-300 flex flex-col z-50 lg:relative",
          isSidebarOpen ? "w-[208px]" : "w-16",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 flex items-center justify-center px-4 border-b border-[#F0F0F0] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-[8px]">
              <img src="/logo.png" alt="MYNA Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            {isSidebarOpen && (
              <span className="font-semibold text-[18px] tracking-tight text-[#000000D9]">MYNA</span>
            )}
          </div>
        </div>

        <nav className="flex-1 py-4 space-y-1 overflow-y-auto w-full no-scrollbar">
          {currentMenuItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={isSidebarOpen ? item.label : ''}
              active={activeTab === item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-[#F0F0F0] shrink-0">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-[8px] hover:bg-[#F5F5F5] text-[#00000073] transition-colors"
          >
            <ChevronRight className={cn("transition-transform duration-300", isSidebarOpen ? "rotate-180" : "rotate-0")} size={16} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full min-w-0">
        {/* Header */}
        <header className="h-16 glass-header flex items-center justify-between px-6 bg-white border-b border-[#F0F0F0] shrink-0">
          <div className="flex items-center gap-4 lg:gap-8 flex-1 overflow-hidden h-full">
            <button 
              className="lg:hidden p-2 hover:bg-[#F5F5F5] rounded-[8px] text-[#00000073]"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>

            {/* Top Platform Switcher */}
            <div className="flex items-center h-full overflow-x-auto no-scrollbar scroll-smooth">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => {
                    setActivePlatform(platform.id);
                    // Switch to default tab for each platform
                    if (platform.id === 'guixu') setActiveTab('workspace');
                    else if (platform.id === 'jianyuan') setActiveTab('jianyuan-workbench');
                    else if (platform.id === 'qianchuan') setActiveTab('workbench');
                    else setActiveTab('dashboard');
                  }}
                  className={cn(
                    "flex items-center gap-2 px-4 h-full text-[14px] leading-[22px] font-medium border-b-2 transition-all relative whitespace-nowrap",
                    activePlatform === platform.id 
                      ? "text-[#1677FF] border-[#1677FF] bg-[#E6F4FF]" 
                      : "text-[#000000D9] border-transparent hover:text-[#1677FF] hover:bg-[#F5F5F5]"
                  )}
                >
                  <platform.icon size={16} />
                  <span className="hidden sm:inline">{platform.label}</span>
                  <span className="sm:hidden">{platform.label.substring(0, 2)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user?.role === 'SUPER_ADMIN' && (
              <button 
                onClick={() => {
                  setActivePlatform('settings');
                  setActiveTab('user-mgmt');
                }}
                className={cn(
                  "p-2 rounded-[8px] transition-all relative flex items-center justify-center",
                  activePlatform === 'settings' ? "bg-[#1677FF] text-white shadow-[0_2px_0_rgba(22,119,255,0.1)]" : "text-[#00000073] hover:bg-[#F5F5F5] hover:text-[#1677FF]"
                )} 
                title="审核分发权限管理"
              >
                <Shield size={18} />
              </button>
            )}
            <button className="p-2 text-[#00000073] hover:bg-[#F5F5F5] hover:text-[#1677FF] rounded-[8px] relative transition-colors flex items-center justify-center">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF4D4F] rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-[#F0F0F0] relative h-8">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 hover:bg-[#F5F5F5] p-1 rounded-[8px] transition-all"
              >
                <div className="w-8 h-8 rounded-[8px] bg-[#1677FF] flex items-center justify-center text-white font-medium text-[14px]">
                  {user?.name.substring(0, 1) || 'U'}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-[14px] font-medium leading-[22px] text-[#000000D9]">{user?.name}</p>
                </div>
                <ChevronRight className={cn("text-[#00000073] transition-transform", showUserMenu ? "rotate-90" : "rotate-0")} size={14} />
              </button>

              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-[60]" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-[calc(100%+8px)] w-48 bg-white rounded-[8px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] border border-[#F0F0F0] py-2 z-[70] animate-in fade-in zoom-in-95 duration-200">
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-[14px] text-[#000000D9] hover:text-[#1677FF] hover:bg-[#FAFAFA] transition-all">
                      <Settings size={16} /> 个人中心
                    </button>
                    <button 
                      onClick={() => logout()}
                      className="w-full flex items-center gap-2 px-4 py-2 text-[14px] text-[#FF4D4F] hover:bg-[#FFF2F0] transition-all"
                    >
                      <LogOut size={16} /> 退出登录
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto bg-[#F5F7FA]">
          <div className="p-6 my-0 mx-auto max-w-[1440px] w-full min-w-[1280px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
