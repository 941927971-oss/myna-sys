import React from 'react';
import { 
  UserSquare2, 
  Search, 
  Plus, 
  ExternalLink, 
  ShieldCheck, 
  Globe, 
  ArrowLeft,
  X,
  RefreshCw,
  MoreVertical,
  Link2,
  Calendar,
  Download,
  ChevronDown
} from 'lucide-react';
import { cn } from '../../lib/utils';
import Pagination from '../Pagination';

const mockAccounts = [
  { id: 'ACC-001', name: '科技前沿号', platform: '今日头条', type: '企业号', status: 'authorized', backendUrl: 'https://mp.toutiao.com/', time: '2024-11-10 14:20' },
  { id: 'ACC-002', name: '财经观察家', platform: '微信公众号', type: '订阅号', status: 'authorized', backendUrl: 'https://mp.weixin.qq.com/', time: '2024-11-12 09:45' },
  { id: 'ACC-003', name: '数码达人', platform: '抖音', type: '个人号', status: 'expired', backendUrl: 'https://creator.douyin.com/', time: '2024-11-05 16:30' },
  { id: 'ACC-004', name: '实时热点君', platform: '微博', type: '认证官号', status: 'authorized', backendUrl: 'https://weibo.com/', time: '2024-11-13 10:15' },
  { id: 'ACC-005', name: '老司机评测', platform: '百度新闻', type: '百家号', status: 'authorized', backendUrl: 'https://baijiahao.baidu.com/', time: '2024-11-01 11:20' },
  { id: 'ACC-006', name: '乡村生活控', platform: '快手', type: '创作者', status: 'authorized', backendUrl: 'https://cp.kuaishou.com/', time: '2024-11-11 15:55' },
  { id: 'ACC-007', name: '时尚美妆播报', platform: '小红书', type: '专业号', status: 'authorized', backendUrl: 'https://creator.xiaohongshu.com/', time: '2024-11-13 14:00' },
  { id: 'ACC-008', name: '科学大课堂', platform: '知乎', type: '品牌号', status: 'authorized', backendUrl: 'https://www.zhihu.com/creator', time: '2024-11-08 13:40' },
];

export default function AccountManagement() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [embeddedUrl, setEmbeddedUrl] = React.useState<string | null>(null);
  const [embeddedTitle, setEmbeddedTitle] = React.useState<string>('');
  const [selectedAccount, setSelectedAccount] = React.useState<any>(null);
  const [activeMenuId, setActiveMenuId] = React.useState<string | null>(null);
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [showReauthModal, setShowReauthModal] = React.useState(false);
  const [reauthStep, setReauthStep] = React.useState(0);
  const [showRevokeModal, setShowRevokeModal] = React.useState(false);
  const [isRevoking, setIsRevoking] = React.useState(false);
  const [syncingId, setSyncingId] = React.useState<string | null>(null);
  const [showSyncSuccess, setShowSyncSuccess] = React.useState(false);
  const [viewingAnalytics, setViewingAnalytics] = React.useState<any>(null);
  
  const pageSize = 8;
  const filteredAccounts = mockAccounts.filter(acc => 
    acc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.platform.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const paginatedAccounts = filteredAccounts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const openBackend = (url: string, name: string) => {
    setEmbeddedUrl(url);
    setEmbeddedTitle(name);
  };

  const renderContent = () => {
    if (viewingAnalytics) {
      return <AccountAnalytics account={viewingAnalytics} onClose={() => setViewingAnalytics(null)} />;
    }

    if (embeddedUrl) {
      return (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in fade-in duration-300">
          <div className="h-16 border-b border-[#F0F0F0] flex items-center justify-between px-8 bg-white/80 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setEmbeddedUrl(null)}
                className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h2 className="text-[14px] font-black text-[#000000D9] tracking-tight">{embeddedTitle} - 平台后台内嵌视图</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <Globe size={10} className="text-[#52C41A]" />
                  <span className="text-[10px] font-bold text-[#00000040] truncate max-w-[400px]">{embeddedUrl}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FFFBE6] text-[#FA8C16] rounded-[6px] border border-[#FFE58F]/50">
                 <ShieldCheck size={14} />
                 <span className="text-[10px] font-bold">安全连接已建立</span>
              </div>
              <button className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000040]">
                 <RefreshCw size={18} />
              </button>
              <button 
                onClick={() => setEmbeddedUrl(null)}
                className="p-2 hover:bg-[#FFF2F0] text-[#FF4D4F] rounded-[8px] transition-all ml-2"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="flex-1 bg-[#FAFAFA] relative overflow-hidden">
            <iframe 
              src={embeddedUrl} 
              className="w-full h-full border-none"
              title="Platform Backend"
            />
          </div>
        </div>
      );
    }

    if (selectedAccount) {
      return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => setSelectedAccount(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]">
               <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-black text-[#000000D9] tracking-tight">账号授权详情</h1>
              <p className="text-[14px] text-[#00000073] font-medium">查看并管理 {selectedAccount.name} 的授权细节与平台配置</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 space-y-6">
                <div className="card-base p-8">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-[#E6F4FF] text-[#1677FF] rounded-[8px]">
                         <ShieldCheck size={20} />
                      </div>
                      <h2 className="text-[18px] font-black text-[#000000D9]">核心信息</h2>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">账号名称</p>
                         <p className="font-bold text-[#000000D9]">{selectedAccount.name}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">所属平台</p>
                         <p className="font-bold text-[#000000D9]">{selectedAccount.platform}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">账号 ID</p>
                         <p className="font-bold text-[#000000D9]">{selectedAccount.id}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">授权状态</p>
                         <div className="flex items-center gap-2">
                            <span className={cn(
                              "w-2 h-2 rounded-full",
                              selectedAccount.status === 'authorized' ? "bg-[#52C41A]" : "bg-[#FF4D4F]"
                            )} />
                            <p className="font-bold text-[#000000D9]">{selectedAccount.status === 'authorized' ? '有效授权' : '授权已过期'}</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="card-base p-8">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-[#FFFBE6] text-[#FA8C16] rounded-[8px]">
                         <RefreshCw size={20} />
                      </div>
                      <h2 className="text-[18px] font-black text-[#000000D9]">授权历史</h2>
                   </div>
                   <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                         <div key={i} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0]">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#00000040]">
                                  <Link2 size={14} />
                               </div>
                               <div>
                                  <p className="text-[12px] font-bold text-[#000000D9]">系统自动刷新授权</p>
                                  <p className="text-[10px] text-[#00000040]">2024-11-{14-i} 09:30:15</p>
                               </div>
                            </div>
                            <span className="text-[10px] font-black text-[#52C41A] uppercase tracking-widest bg-[#F6FFED] px-2 py-1 rounded-[6px]">成功</span>
                         </div>
                      ))}
                   </div>
                </div>
             </div>

             <div className="space-y-6">
                <div className="card-base p-8">
                   <h2 className="text-[18px] font-black text-[#000000D9] mb-6">快捷操作</h2>
                   <div className="space-y-3">
                      <button 
                        onClick={() => openBackend(selectedAccount.backendUrl, selectedAccount.name)}
                        className="w-full p-4 rounded-[12px] bg-[#FAFAFA] hover:bg-[#F5F5F5] border border-[#F0F0F0] transition-all flex items-center justify-between text-[#000000D9] group"
                      >
                         <div className="flex items-center gap-3">
                            <ExternalLink size={18} className="text-[#1677FF] group-hover:scale-110 transition-transform" />
                            <span className="text-[14px] font-bold">进入平台后台</span>
                         </div>
                         <ArrowLeft className="rotate-180 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" size={14} />
                      </button>
                    <div 
                      onClick={() => {
                        if (syncingId === selectedAccount.id) return;
                        setSyncingId(selectedAccount.id);
                        setShowSyncSuccess(false);
                        setTimeout(() => {
                          setSyncingId(null);
                          setShowSyncSuccess(true);
                        }, 3000);
                      }}
                      className={cn(
                        "w-full p-4 rounded-[12px] transition-all flex items-center justify-between group cursor-pointer",
                        showSyncSuccess ? "bg-[#F6FFED] border border-[#B7EB8F] text-[#52C41A]" : "bg-[#FAFAFA] hover:bg-[#F5F5F5] border border-[#F0F0F0] text-[#000000D9]"
                      )}
                    >
                       <div className="flex items-center gap-3">
                          <RefreshCw size={18} className={cn(showSyncSuccess ? "text-[#52C41A]" : "text-[#1677FF]", syncingId === selectedAccount.id && "animate-spin")} />
                          <div className="text-left">
                            <span className="text-[14px] font-bold block">{syncingId === selectedAccount.id ? '正在同步云端数据...' : showSyncSuccess ? '账号数据同步已完成' : '同步账号数据'}</span>
                            {syncingId === selectedAccount.id && (
                              <span className="text-[9px] text-[#00000040] font-medium animate-pulse">正在提取最新分发指标与粉丝数据</span>
                            )}
                            {showSyncSuccess && !syncingId && (
                              <span className="text-[9px] text-[#52C41A] font-medium tracking-tight">已更新至最新状态 • 2024-11-13</span>
                            )}
                          </div>
                       </div>
                       {showSyncSuccess && !syncingId && (
                         <button 
                           onClick={(e) => { e.stopPropagation(); setViewingAnalytics(selectedAccount); }}
                           className="px-3 py-1.5 bg-[#52C41A] text-white rounded-[6px] text-[10px] font-black hover:bg-emerald-700 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-emerald-500/20"
                         >
                           查看数据
                         </button>
                       )}
                    </div>
                      <button 
                        onClick={() => {
                          setShowReauthModal(true);
                          setReauthStep(0);
                        }}
                        className="w-full p-4 rounded-[12px] bg-[#FAFAFA] hover:bg-[#F5F5F5] border border-[#F0F0F0] transition-all flex items-center justify-between text-[#000000D9] group"
                      >
                         <div className="flex items-center gap-3">
                            <RefreshCw size={18} className="text-[#FA8C16]" />
                            <span className="text-[14px] font-bold">重新进行授权</span>
                         </div>
                      </button>
                      <button 
                        onClick={() => setShowRevokeModal(true)}
                        className="w-full p-4 rounded-[12px] bg-[#FFF2F0] hover:bg-rose-100 border border-[#FFCCC7] transition-all flex items-center justify-between text-[#FF4D4F] group"
                      >
                         <div className="flex items-center gap-3">
                            <X size={18} />
                            <span className="text-[14px] font-bold">撤销账号授权</span>
                         </div>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-[#000000D9] leading-tight">账号管理</h1>
            <p className="text-[14px] text-[#00000073] mt-1 font-medium italic">集中管理各分发平台的账号授权，支持快速直达平台后台进行深度操作</p>
          </div>
          <div className="flex gap-3">
            <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040] transition-colors group-focus-within:text-[#1677FF]" size={18} />
              <input
                type="text"
                placeholder="搜索账号或平台..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border-2 border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:border-[#1677FF] transition-all w-64 font-bold shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
              />
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-[8px] flex items-center gap-2 font-black hover:bg-slate-800 transition-all text-[14px] shadow-xl shadow-slate-900/20"
            >
              <Plus size={20} />
              <span>新增账号授权</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedAccounts.map(account => (
            <div 
              key={account.id} 
              onClick={() => setSelectedAccount(account)}
              className="card-base p-6 hover:shadow-xl transition-all group relative overflow-visible border-transparent hover:border-blue-100 flex flex-col cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={cn(
                  "p-3 rounded-[12px]",
                  account.status === 'authorized' ? "bg-[#E6F4FF] text-[#1677FF] shadow-[0_0_15px_rgba(37,99,235,0.1)]" : "bg-[#FFF2F0] text-[#FF4D4F] shadow-[0_0_15px_rgba(225,29,72,0.1)]"
                )}>
                  <UserSquare2 size={24} />
                </div>
                <div className="relative">
                   <button 
                     onClick={(e) => {
                       e.stopPropagation();
                       setActiveMenuId(activeMenuId === account.id ? null : account.id);
                     }}
                     className="p-2 text-[#00000040] hover:text-[#00000073] rounded-[6px] transition-colors cursor-pointer hover:bg-[#FAFAFA]"
                   >
                      <MoreVertical size={18} />
                   </button>
                   {activeMenuId === account.id && (
                     <>
                       <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); }} />
                       <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-[12px] shadow-2xl border border-[#F0F0F0] py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setViewingAnalytics(account); setActiveMenuId(null); }}
                            className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#1677FF] hover:bg-[#FAFAFA] flex items-center gap-2"
                          >
                             预览账号数据
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); setSelectedAccount(account); setActiveMenuId(null); }}
                            className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#000000D9] hover:bg-[#FAFAFA] flex items-center gap-2"
                          >
                             授权配置详情
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              setActiveMenuId(null);
                              setSelectedAccount(account);
                              setShowReauthModal(true);
                              setReauthStep(0);
                            }}
                            className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#000000D9] hover:bg-[#FAFAFA] flex items-center gap-2"
                          >
                             重新授权
                          </button>
                          <div className="h-px bg-[#FAFAFA] my-1 mx-2" />
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              setActiveMenuId(null);
                              setSelectedAccount(account);
                              setShowRevokeModal(true);
                            }}
                            className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#FF4D4F] hover:bg-[#FFF2F0] flex items-center gap-2"
                          >
                             取消授权
                          </button>
                       </div>
                     </>
                   )}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-[#000000D9] truncate">{account.name}</h3>
                  {account.status === 'authorized' ? (
                    <ShieldCheck size={14} className="text-[#52C41A]" />
                  ) : (
                    <RefreshCw size={14} className="text-[#FF4D4F] animate-spin-slow" />
                  )}
                </div>
                <p className="text-[10px] text-[#00000040] font-black uppercase tracking-widest italic">{account.platform} • {account.type}</p>
                
                <div className="mt-4 p-3 bg-[#FAFAFA]/80 rounded-[12px] border border-[#F0F0F0] space-y-2">
                   <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-[#00000040]">授权状态</span>
                      <span className={account.status === 'authorized' ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}>
                        {account.status === 'authorized' ? '有效授权' : '授权已过期'}
                      </span>
                   </div>
                   <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-[#00000040]">最近活跃</span>
                      <span className="text-[#00000073]">{account.time}</span>
                   </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50">
                <button 
                  onClick={(e) => {
                     e.stopPropagation();
                     openBackend(account.backendUrl, account.name);
                  }}
                  className="w-full py-2.5 bg-slate-900 text-white rounded-[8px] text-[12px] font-black flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-900/10 group/btn"
                >
                  进入平台后台
                  <ExternalLink size={14} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Pagination 
            total={filteredAccounts.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={() => {}}
          />
        </div>
      </>
    );
  };

  return (
    <div className="space-y-6">
      {renderContent()}

      {/* Add Account Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
           <div className="bg-white rounded-[32px] w-full max-w-lg relative overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
              <div className="p-8">
                 <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-3">
                       <div className="p-2 bg-[#E6F4FF] text-[#1677FF] rounded-[8px]">
                          <Plus size={20} />
                       </div>
                       <h2 className="text-xl font-black text-[#000000D9]">新增账号授权</h2>
                    </div>
                    <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000040]">
                       <X size={20} />
                    </button>
                 </div>

                 <div className="space-y-6">
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">选择分发平台</p>
                       <div className="grid grid-cols-2 gap-3">
                          {['今日头条', '微信公众号', '抖音', '微博', '百度新闻', '快手', '小红书', '知乎'].map(p => (
                             <button key={p} className="p-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#000000D9] hover:border-[#1677FF] hover:bg-[#E6F4FF] transition-all text-left">
                                {p}
                             </button>
                          ))}
                       </div>
                    </div>
                    
                    <div className="p-4 bg-[#FFFBE6] rounded-[12px] border border-[#FFE58F] flex gap-3">
                       <ShieldCheck className="text-[#FA8C16] shrink-0" size={18} />
                       <p className="text-[10px] font-medium text-[#FA8C16] leading-relaxed">
                          点击“前往授权”后，系统将引导您至对应平台的官方 OAuth 授权页面。授权完成后，Agent 将自动获得该平台的内容发布权限。
                       </p>
                    </div>

                    <button className="w-full py-4 bg-slate-900 text-white rounded-[12px] font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20">
                       前往平台授权
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Re-authorization Modal */}
      {showReauthModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowReauthModal(false)} />
           <div className="bg-white rounded-[32px] w-full max-w-lg relative overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
              <div className="p-8">
                 <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-3">
                       <div className="p-2 bg-[#FFFBE6] text-[#FA8C16] rounded-[8px]">
                          <RefreshCw size={20} className={reauthStep === 1 ? "animate-spin" : ""} />
                       </div>
                       <h2 className="text-xl font-black text-[#000000D9]">重新进行授权</h2>
                    </div>
                    <button onClick={() => setShowReauthModal(false)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000040]">
                       <X size={20} />
                    </button>
                 </div>

                 {reauthStep === 0 && (
                   <div className="space-y-6">
                      <div className="p-6 bg-[#FAFAFA] rounded-3xl border border-[#F0F0F0] text-center">
                         <p className="text-[14px] text-[#00000073] font-medium leading-relaxed">
                            您正在为 <span className="font-black text-[#000000D9]">{selectedAccount?.name || '当前账号'}</span> 重新发起授权。这通常用于修复过期的授权或更新权限范围。
                         </p>
                      </div>
                      <div className="space-y-4">
                         <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-blue-100 text-[#1677FF] rounded-full flex items-center justify-center text-[10px] font-black shrink-0">1</div>
                            <p className="text-[12px] text-[#00000073] font-bold">点击下方按钮跳转至官方平台登录授权页面</p>
                         </div>
                         <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-blue-100 text-[#1677FF] rounded-full flex items-center justify-center text-[10px] font-black shrink-0">2</div>
                            <p className="text-[12px] text-[#00000073] font-bold">在平台侧确认授权 scope 包含：内容读取、发布、评论管理</p>
                         </div>
                         <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-blue-100 text-[#1677FF] rounded-full flex items-center justify-center text-[10px] font-black shrink-0">3</div>
                            <p className="text-[12px] text-[#00000073] font-bold">授权成功后将自动返回此处完成 Token 更新</p>
                         </div>
                      </div>
                      <button 
                        onClick={() => {
                           setReauthStep(1);
                           setTimeout(() => {
                              setReauthStep(2);
                           }, 3000);
                        }}
                        className="w-full py-4 bg-slate-900 text-white rounded-[12px] font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-2"
                      >
                         <ExternalLink size={18} />
                         前往平台进行授权
                      </button>
                   </div>
                 )}

                 {reauthStep === 1 && (
                   <div className="py-20 flex flex-col items-center justify-center space-y-6">
                      <div className="relative">
                         <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <ShieldCheck size={32} className="text-[#1677FF]" />
                         </div>
                      </div>
                      <div className="text-center">
                         <h3 className="text-[18px] font-black text-[#000000D9]">等待平台授权返回...</h3>
                         <p className="text-[12px] text-[#00000040] font-bold mt-2">正在验证 OAuth 回调安全凭证</p>
                      </div>
                   </div>
                 )}

                 {reauthStep === 2 && (
                   <div className="py-10 space-y-8 animate-in fade-in zoom-in-95 duration-500">
                      <div className="flex flex-col items-center text-center space-y-4">
                         <div className="w-20 h-20 bg-[#F6FFED] text-[#52C41A] rounded-full flex items-center justify-center">
                            <ShieldCheck size={48} />
                         </div>
                         <div>
                            <h3 className="text-xl font-black text-[#000000D9]">刷新授权成功</h3>
                            <p className="text-[12px] text-[#00000040] font-bold mt-2">新有效期至：2025-05-27 10:00:00</p>
                         </div>
                      </div>
                      <button 
                        onClick={() => setShowReauthModal(false)}
                        className="w-full py-4 bg-[#52C41A] text-white rounded-[12px] font-black hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/20"
                      >
                         确认并返回
                      </button>
                   </div>
                 )}
              </div>
           </div>
        </div>
      )}

      {/* Revoke Authorization Modal */}
      {showRevokeModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !isRevoking && setShowRevokeModal(false)} />
           <div className="bg-white rounded-[32px] w-full max-w-sm relative overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
              <div className="p-8 text-center">
                 <div className="w-16 h-16 bg-[#FFF2F0] text-[#FF4D4F] rounded-full flex items-center justify-center mx-auto mb-6">
                    <X size={32} />
                 </div>
                 <h2 className="text-xl font-black text-[#000000D9] mb-2">撤销账号授权？</h2>
                 <p className="text-[14px] text-[#00000073] font-medium mb-8 leading-relaxed">
                    撤销后，Agent 将无法代表该账号发布任何内容。此操作不可撤回，重新使用需再次进行 OAuth 授权。
                 </p>

                 <div className="flex gap-3">
                    <button 
                      onClick={() => setShowRevokeModal(false)}
                      disabled={isRevoking}
                      className="flex-1 py-3 bg-[#F5F5F5] text-[#00000073] rounded-[8px] font-bold hover:bg-[#E8E8E8] transition-all disabled:opacity-50"
                    >
                       取消
                    </button>
                    <button 
                      onClick={() => {
                        setIsRevoking(true);
                        setTimeout(() => {
                           setIsRevoking(false);
                           setShowRevokeModal(false);
                           setSelectedAccount(null);
                        }, 2000);
                      }}
                      disabled={isRevoking}
                      className="flex-1 py-3 bg-[#FF4D4F] text-white rounded-[8px] font-bold hover:bg-rose-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-rose-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                       {isRevoking && <RefreshCw size={14} className="animate-spin" />}
                       {isRevoking ? '撤销中...' : '确认撤销'}
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

function AccountAnalytics({ account, onClose }: { account: any, onClose: () => void }) {
  const [activeTab, setActiveTab] = React.useState('metrics');

  const getPlatformColors = (platform: string) => {
    switch (platform) {
      case '今日头条': return { bg: 'bg-[#E33D2D]', text: 'text-white' };
      case '微信公众号': return { bg: 'bg-[#07C160]', text: 'text-white' };
      case '抖音': return { bg: 'bg-[#000000]', text: 'text-white' };
      case '微博': return { bg: 'bg-[#FF8200]', text: 'text-white' };
      case '小红书': return { bg: 'bg-[#FF2442]', text: 'text-white' };
      default: return { bg: 'bg-slate-900', text: 'text-white' };
    }
  };

  const colors = getPlatformColors(account.platform);

  return (
    <div className="fixed inset-0 z-[120] bg-white flex flex-col animate-in slide-in-from-bottom duration-500 overflow-hidden">
      {/* Header - Simulated Backend Header */}
      <div className={cn("h-14 flex items-center justify-between px-6 shrink-0", colors.bg, colors.text)}>
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-[6px] transition-all">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-black tracking-tight">{account.platform} 管理后台</span>
            <span className="w-px h-3 bg-white/20" />
            <span className="text-[12px] font-bold opacity-80">{account.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-bold opacity-80">
            <RefreshCw size={12} className="animate-spin-slow" />
            <span>实时数据同步中</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-[6px] transition-all">
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Simulated Backend Sidebar */}
        <div className="w-64 border-r border-[#F0F0F0] bg-[#FAFAFA]/50 flex flex-col shrink-0 p-4 space-y-1">
          <div className="p-2 text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2">数据概览</div>
          {[
            { id: 'metrics', label: '核心指标', icon: ShieldCheck },
            { id: 'content', label: '内容管理', icon: Globe },
            { id: 'fans', label: '粉丝分析', icon: UserSquare2 },
            { id: 'income', label: '收益结算', icon: RefreshCw },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-[14px] font-bold transition-all",
                activeTab === item.id ? "bg-white border border-[#F0F0F0] text-[#000000D9] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:bg-[#F5F5F5]"
              )}
            >
              <item.icon size={16} className={activeTab === item.id ? "text-[#E33D2D]" : "text-[#00000040]"} />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content - Simulated Backend Dashboard */}
        <div className="flex-1 overflow-y-auto bg-[#FAFAFA]/30 p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            {activeTab === 'metrics' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-black text-[#000000D9]">核心指标概览</h2>
                    <p className="text-[14px] text-[#00000073] font-medium mt-1">更新时间：今天 14:30:22</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[12px] font-bold text-[#00000073] hover:bg-[#FAFAFA]">导出数据</button>
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-[6px] text-[12px] font-bold hover:bg-slate-800">刷新指标</button>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-4 gap-6">
                  {[
                    { label: '昨日阅读量', value: '124.5k', change: '+12.5%', icon: Globe, color: 'text-[#1677FF]' },
                    { label: '累计粉丝数', value: '89.2k', change: '+2.1k', icon: UserSquare2, color: 'text-[#52C41A]' },
                    { label: '昨日互动率', value: '4.82%', change: '-0.3%', icon: RefreshCw, color: 'text-[#FA8C16]' },
                    { label: '预估收益', value: '¥2,431', change: '+¥432', icon: ShieldCheck, color: 'text-[#FF4D4F]' },
                  ].map((m, i) => (
                    <div key={i} className="bg-white p-6 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[12px] font-bold text-[#00000040]">{m.label}</span>
                        <m.icon size={14} className={m.color} />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-[#000000D9]">{m.value}</span>
                        <span className={cn("text-[10px] font-bold", m.change.includes('+') ? "text-[#52C41A]" : "text-[#FF4D4F]")}>
                          {m.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart Area Simulation */}
                <div className="bg-white p-8 rounded-[32px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] relative overflow-hidden">
                   <div className="flex justify-between items-center mb-10">
                     <h3 className="font-black text-[#000000D9]">阅读趋势分析</h3>
                     <div className="flex bg-[#F5F5F5] p-1 rounded-[6px]">
                        {['7天', '14天', '30天'].map(d => (
                          <button key={d} className={cn("px-4 py-1.5 text-[10px] font-black rounded-[6px] transition-all", d === '7天' ? "bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] text-[#000000D9]" : "text-[#00000040] hover:text-[#00000073]")}>{d}</button>
                        ))}
                     </div>
                   </div>
                   <div className="h-64 border-b border-[#F0F0F0] flex items-end justify-between px-4 pb-0 opacity-40">
                      {[40, 60, 45, 80, 55, 90, 75, 40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                        <div key={i} className="w-12 bg-[#1677FF] rounded-t-lg transition-all hover:opacity-100" style={{ height: `${h}%` }} />
                      ))}
                   </div>
                   <div className="flex justify-between mt-4 px-4">
                      {['11-07', '11-08', '11-09', '11-10', '11-11', '11-12', '11-13'].map(d => (
                        <span key={d} className="text-[10px] font-bold text-slate-300">{d}</span>
                      ))}
                   </div>
                </div>

                {/* Bottom Grid */}
                <div className="grid grid-cols-2 gap-8">
                   <div className="bg-white p-8 rounded-[32px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                      <h3 className="font-black text-[#000000D9] mb-6">内容成分构成</h3>
                      <div className="space-y-4">
                        {[
                          { label: '图文文章', percent: 65, color: 'bg-[#1677FF]' },
                          { label: '短视频', percent: 25, color: 'bg-[#52C41A]' },
                          { label: '微头条', percent: 10, color: 'bg-[#FA8C16]' },
                        ].map(item => (
                          <div key={item.label} className="space-y-1.5">
                            <div className="flex justify-between text-[10px] font-bold">
                              <span className="text-[#00000073]">{item.label}</span>
                              <span className="text-[#000000D9]">{item.percent}%</span>
                            </div>
                            <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                              <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.percent}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="bg-white p-8 rounded-[32px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] relative group cursor-pointer hover:border-blue-200 transition-all">
                      <div className="absolute top-8 right-8 text-slate-300 group-hover:text-[#1677FF] transition-colors">
                        <ExternalLink size={20} />
                      </div>
                      <h3 className="font-black text-[#000000D9] mb-2">流量渠道来源</h3>
                      <p className="text-[12px] text-[#00000040] font-medium mb-8">分析用户的访问路径与推荐机制</p>
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 rounded-full border-[12px] border-[#F0F0F0] border-t-emerald-500 border-l-blue-500 rotate-45" />
                        <div className="space-y-2">
                           <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-[#1677FF]" />
                              <span className="text-[10px] font-bold text-[#00000073]">系统推荐 (72%)</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-[#52C41A]" />
                              <span className="text-[10px] font-bold text-[#00000073]">粉丝订阅 (18%)</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-[#F5F5F5]" />
                              <span className="text-[10px] font-bold text-[#00000073]">搜索直达 (10%)</span>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex justify-between items-center bg-white p-6 rounded-[24px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                  <div className="flex items-center gap-6 flex-1">
                    <h2 className="text-xl font-black text-[#000000D9] shrink-0">内容管理</h2>
                    <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                      <input 
                        type="text" 
                        placeholder="搜索标题或关键字..." 
                        className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:border-[#1677FF] transition-all font-bold"
                      />
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] cursor-pointer hover:bg-[#F5F5F5] transition-all">
                      <Calendar size={16} className="text-[#00000040]" />
                      <span className="text-[12px] font-bold text-[#00000073]">2024-11-01 至 2024-11-13</span>
                      <ChevronDown size={14} className="text-slate-300" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-5 py-2.5 bg-slate-900 text-white rounded-[8px] text-[12px] font-black flex items-center gap-2 hover:bg-slate-800 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-900/10">
                      <Download size={16} />
                      导出数据
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-[32px] border border-[#F0F0F0] overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                  <table className="w-full text-left">
                    <thead className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">内容详情</th>
                        <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center">状态</th>
                        <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center">阅读/播放</th>
                        <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center">互动</th>
                        <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-right">时间</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[1, 2, 3, 4, 5].map(i => (
                        <tr key={i} className="hover:bg-[#FAFAFA]/50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="flex gap-4">
                              <div className="w-16 h-12 bg-[#F5F5F5] rounded-[6px] shrink-0 overflow-hidden">
                                <img src={`https://picsum.photos/seed/${i + 100}/200/150`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="max-w-[300px]">
                                <h4 className="text-[14px] font-bold text-[#000000D9] line-clamp-1">探索 2024 AI 革命：如何通过内容分发实现高效转化</h4>
                                <p className="text-[10px] text-[#00000040] font-medium mt-1">图文 • 第 {i} 次分发</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="px-2 py-1 bg-[#F6FFED] text-[#52C41A] text-[10px] font-black rounded-[6px]">已同步</span>
                          </td>
                          <td className="px-6 py-4 text-center font-bold text-[14px] text-[#000000D9]">{(Math.random() * 50 + 10).toFixed(1)}k</td>
                          <td className="px-6 py-4 text-center font-bold text-[14px] text-[#000000D9]">{(Math.random() * 5 + 1).toFixed(1)}k</td>
                          <td className="px-6 py-4 text-right text-[10px] font-bold text-[#00000040]">2024-11-{14-i}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'fans' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <h2 className="text-2xl font-black text-[#000000D9]">粉丝分析</h2>
                
                <div className="grid grid-cols-3 gap-8">
                  <div className="card-base p-8 space-y-6">
                    <h3 className="font-black text-[#000000D9]">性别分布</h3>
                    <div className="flex items-center gap-6">
                       <div className="w-32 h-32 rounded-full border-[10px] border-emerald-400 border-t-blue-500 -rotate-90 flex items-center justify-center">
                         <div className="text-center">
                           <p className="text-[12px] font-black text-slate-300">活跃粉丝</p>
                           <p className="text-[18px] font-black text-[#000000D9]">82%</p>
                         </div>
                       </div>
                       <div className="space-y-3">
                         <div className="flex items-center gap-2">
                           <div className="w-3 h-3 rounded-full bg-[#1677FF]" />
                           <span className="text-[12px] font-bold text-[#00000073]">男性 (62%)</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <div className="w-3 h-3 rounded-full bg-emerald-400" />
                           <span className="text-[12px] font-bold text-[#00000073]">女性 (38%)</span>
                         </div>
                       </div>
                    </div>
                  </div>

                  <div className="col-span-2 card-base p-8 space-y-6">
                    <h3 className="font-black text-[#000000D9]">地域分布 (Top 5)</h3>
                    <div className="space-y-4">
                      {[
                        { city: '北京', count: '12,431', percent: 85 },
                        { city: '上海', count: '10,122', percent: 72 },
                        { city: '广州', count: '8,921', percent: 65 },
                        { city: '深圳', count: '7,432', percent: 58 },
                        { city: '杭州', count: '5,123', percent: 42 },
                      ].map(item => (
                        <div key={item.city} className="flex items-center gap-4">
                          <span className="w-12 text-[12px] font-bold text-[#00000073]">{item.city}</span>
                          <div className="flex-1 h-2 bg-[#FAFAFA] rounded-full overflow-hidden">
                            <div className="h-full bg-[#1677FF] rounded-full" style={{ width: `${item.percent}%` }} />
                          </div>
                          <span className="w-16 text-right text-[10px] font-black text-[#000000D9]">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card-base p-8">
                  <h3 className="font-black text-[#000000D9] mb-6">粉丝增长曲线</h3>
                  <div className="h-48 flex items-end justify-between px-2 opacity-30">
                    {[20, 25, 30, 45, 50, 48, 55, 60, 58, 65, 70, 75, 80, 85].map((h, i) => (
                      <div key={i} className="w-full bg-[#52C41A] mx-1 rounded-t-sm" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'income' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex justify-between items-end">
                   <h2 className="text-2xl font-black text-[#000000D9]">收益结算</h2>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">可提现余额</p>
                      <p className="text-3xl font-black text-[#000000D9]">¥ 12,432.50</p>
                   </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                     <p className="text-[10px] font-black opacity-50 uppercase tracking-widest mb-2">本月预计总收益</p>
                     <h3 className="text-3xl font-black mb-6">¥ 5,821</h3>
                     <button className="w-full py-3 bg-white/10 hover:bg-white/20 transition-all rounded-[8px] text-[12px] font-black backdrop-blur-md border border-white/10">立即申请结算</button>
                  </div>
                  <div className="col-span-2 card-base p-8">
                     <h3 className="font-black text-[#000000D9] mb-6">收益构成</h3>
                     <div className="grid grid-cols-3 gap-6">
                        {[
                          { label: '流量分成', value: '¥ 4,120', percent: 71 },
                          { label: '商业合作', value: '¥ 1,200', percent: 21 },
                          { label: '粉丝打赏', value: '¥ 481', percent: 8 },
                        ].map(m => (
                          <div key={m.label} className="space-y-2 p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0]">
                             <p className="text-[10px] font-bold text-[#00000073]">{m.label}</p>
                             <p className="text-xl font-black text-[#000000D9]">{m.value}</p>
                             <div className="h-1 bg-[#E8E8E8] rounded-full overflow-hidden">
                                <div className="h-full bg-slate-900 rounded-full" style={{ width: `${m.percent}%` }} />
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
                </div>

                <div className="card-base p-8">
                  <h3 className="font-black text-[#000000D9] mb-6">结算明细记录</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-center justify-between p-4 hover:bg-[#FAFAFA] transition-colors rounded-[12px]">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-[#F6FFED] text-[#52C41A] rounded-[8px] flex items-center justify-center">
                            <RefreshCw size={20} />
                          </div>
                          <div>
                            <p className="text-[14px] font-bold text-[#000000D9]">2024年11月 第 {4-i} 期流量结算</p>
                            <p className="text-[10px] text-[#00000040] font-medium">结算单号: ST-{1000 + i}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[14px] font-black text-[#000000D9]">+ ¥ 1,432.00</p>
                          <p className="text-[10px] text-[#52C41A] font-bold">已入账</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
