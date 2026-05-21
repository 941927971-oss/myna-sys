import React from 'react';
import { 
  Globe, 
  Search, 
  Plus, 
  Settings2, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  Link2,
  Key,
  ShieldCheck,
  UserCheck,
  Eye,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';

import Pagination from '../Pagination';

const mockRSSSources = [
  { id: 'RSS-001', name: '今日头条科技订阅', type: 'RSS 专线', platform: '今日头条', account: '科技前沿号', pools: ['科技资讯池', '深度内容池'], status: 'online', time: '2024-11-13 14:20' },
  { id: 'RSS-002', name: '微信公众号财经频道', type: 'RSS 专线', platform: '微信公众号', account: '财经观察家', pools: ['宏观对冲池'], status: 'online', time: '2024-11-13 13:45' },
  { id: 'RSS-003', name: '抖音数码分发源', type: 'RSS 专线', platform: '抖音', account: '数码达人', pools: ['极客硬件池', '生活聚合池'], status: 'online', time: '2024-11-13 10:05' },
  { id: 'RSS-004', name: '微博实时热点通', type: 'RSS 专线', platform: '微博', account: '实时热点君', pools: ['热点爆料池'], status: 'warning', time: '2024-11-13 09:12' },
  { id: 'RSS-005', name: '百度新闻汽车观察', type: 'RSS 专线', platform: '百度新闻', account: '老司机评测', pools: ['汽车垂类池'], status: 'online', time: '2024-11-13 15:30' },
  { id: 'RSS-006', name: '快手三农生活荟', type: 'RSS 专线', platform: '快手', account: '新农人阿亮', pools: ['乡村生活池'], status: 'online', time: '2024-11-13 16:45' },
  { id: 'RSS-007', name: '小红书美妆趋势', type: 'RSS 专线', platform: '小红书', account: '时尚美妆播报', pools: ['时尚潮流池'], status: 'online', time: '2024-11-13 12:10' },
  { id: 'RSS-008', name: '知乎硬核科普', type: 'RSS 专线', platform: '知乎', account: '科学大课堂', pools: ['知识科普池'], status: 'online', time: '2024-11-13 11:20' },
  { id: 'RSS-009', name: '企鹅号娱乐速递', type: 'RSS 专线', platform: '企鹅号', account: '娱乐八卦圈', pools: ['娱乐前沿池'], status: 'online', time: '2024-11-13 10:55' },
  { id: 'RSS-010', name: '网易新闻房产动态', type: 'RSS 专线', platform: '网易新闻', account: '房产风向标', pools: ['房产资讯池'], status: 'warning', time: '2024-11-13 09:30' },
  { id: 'RSS-011', name: '搜狐科技先锋', type: 'RSS 专线', platform: '搜狐新闻', account: '科技先锋官', pools: ['科技资讯池'], status: 'online', time: '2024-11-13 14:15' },
  { id: 'RSS-012', name: 'Bilibili 泛娱乐源', type: 'RSS 专线', platform: 'Bilibili', account: 'UP主集合点', pools: ['泛娱乐池', '视频内容池'], status: 'online', time: '2024-11-13 13:20' },
  { id: 'RSS-013', name: '一点资讯生活家', type: 'RSS 专线', platform: '一点资讯', account: '生活百科君', pools: ['生活百科池'], status: 'online', time: '2024-11-13 11:40' },
  { id: 'RSS-014', name: '聚美优品新品订阅', type: 'RSS 专线', platform: '其他', account: '美妆小秘书', pools: ['美妆导购池'], status: 'online', time: '2024-11-13 15:50' },
  { id: 'RSS-015', name: '凤凰新闻国际动态', type: 'RSS 专线', platform: '凤凰新闻', account: '国际视察点', pools: ['国际新闻池'], status: 'online', time: '2024-11-13 16:10' },
  { id: 'RSS-016', name: '趣头条养生秘籍', type: 'RSS 专线', platform: '趣头条', account: '养生专家', pools: ['大健康池'], status: 'online', time: '2024-11-13 08:45' },
  { id: 'RSS-017', name: '爱奇艺影评专栏', type: 'RSS 专线', platform: '爱奇艺', account: '影评达人', pools: ['影评资讯池'], status: 'online', time: '2024-11-13 14:55' },
  { id: 'RSS-018', name: 'UC 浏览器热点', type: 'RSS 专线', platform: 'UC新闻', account: 'UC热点播报', pools: ['综合热点池'], status: 'online', time: '2024-11-13 17:20' },
];

export default function RSSManagement() {
  const [selectedRSS, setSelectedRSS] = React.useState<any>(null);
  const [activeMenuId, setActiveMenuId] = React.useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = React.useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const pageSize = 8;
  const paginatedSources = mockRSSSources.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // New RSS State
  const [newName, setNewName] = React.useState('');
  const [newPlatform, setNewPlatform] = React.useState('今日头条');
  const [newType, setNewType] = React.useState('RSS 专线');

  // Editable states for selected RSS
  const [editName, setEditName] = React.useState('');
  const [editType, setEditType] = React.useState('');
  const [showSecret, setShowSecret] = React.useState(false);

  React.useEffect(() => {
    if (selectedRSS) {
      setEditName(selectedRSS.name);
      setEditType(selectedRSS.type);
    }
  }, [selectedRSS]);

  const handleCreateRSS = () => {
    // Simulated creation
    console.log('Creating RSS:', { newName, newPlatform, newType });
    setIsAddingNew(false);
    setNewName('');
  };

  if (selectedRSS) {
    return (
      <div className="space-y-6 animate-in slide-in-from-right duration-500">
         <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setSelectedRSS(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]">
             <Link2 className="rotate-180" size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-[#000000D9] tracking-tight">RSS 配置详情</h1>
            <p className="text-[14px] text-[#00000073] font-medium">配置 RSS API 参数、回调接口及安全性定义</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="space-y-6">
              <div className="card-base p-8">
                 <SectionTitle title="基础配置" icon={Settings2} />
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    <div className="space-y-1.5 flex flex-col items-start grow">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">RSS 名称</span>
                       <input 
                         type="text" 
                         value={editName}
                         onChange={(e) => setEditName(e.target.value)}
                         className="text-[14px] font-bold text-[#000000D9] tracking-tight bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 w-full outline-none focus:border-[#1677FF] focus:bg-white transition-all"
                       />
                    </div>
                    <ConfigItem label="所属平台" value={selectedRSS.platform} />
                    <ConfigItem label="RSS ID" value={selectedRSS.id} />
                    <div className="space-y-1.5 flex flex-col items-start grow">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">分发类型</span>
                       <select 
                         value={editType}
                         onChange={(e) => setEditType(e.target.value)}
                         className="text-[14px] font-bold text-[#000000D9] tracking-tight bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 w-full outline-none focus:border-[#1677FF] focus:bg-white transition-all appearance-none cursor-pointer"
                       >
                          <option value="RSS 专线">RSS 专线</option>
                          <option value="API 专线">API 专线</option>
                          <option value="自联接">自联接</option>
                       </select>
                    </div>
                 </div>
              </div>

              <div className="card-base p-8">
                 <SectionTitle title="API 认证信息" icon={Key} />
                 <div className="mt-8 space-y-6">
                    <div className="p-5 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] relative group">
                       <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest absolute top-4 left-5">App ID</span>
                       <p className="text-[14px] font-mono font-bold mt-4">toutiao_app_live_8819203</p>
                       <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-[6px] opacity-0 group-hover:opacity-100 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                          <ExternalLink size={14} className="text-[#1677FF]" />
                       </button>
                    </div>
                    <div className="p-5 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] relative group">
                       <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest absolute top-4 left-5">App 密钥</span>
                       <p className="text-[14px] font-mono font-bold mt-4 tracking-widest">
                         {showSecret ? 'ABC-def-ghi-123-456-789' : '••••••••••••••••••••••••••••'}
                       </p>
                       <button 
                         onClick={() => setShowSecret(!showSecret)}
                         className={cn(
                           "absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-[6px] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]",
                           showSecret ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                         )}
                       >
                          <Eye size={14} className={showSecret ? "text-[#1677FF]" : "text-[#00000040]"} />
                       </button>
                    </div>
                 </div>
              </div>
           </div>

           <div className="space-y-6">
              <div className="card-base p-8">
                 <SectionTitle title="系统回调配置" icon={ExternalLink} />
                 <div className="mt-8 space-y-6">
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2">回调接口 (Webhook URL)</p>
                       <input 
                         type="text" 
                         defaultValue="https://api.qianchuan.com/callback/v1/toutiao"
                         className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[12px] text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all font-bold"
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                       <div className="p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px]">
                          <p className="text-[10px] font-black text-[#00000040] uppercase mb-2">频率限制</p>
                          <p className="text-xl font-bold text-[#000000D9] tracking-widest italic">100 <span className="text-[10px] opacity-40">REQ/M</span></p>
                       </div>
                       <div className="p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px]">
                          <p className="text-[10px] font-black text-[#00000040] uppercase mb-2">重试机制</p>
                          <p className="text-xl font-bold text-[#000000D9] tracking-widest italic">3 <span className="text-[10px] opacity-40">TIMES</span></p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="card-base p-8">
                 <SectionTitle title="RSS 能力说明" icon={ShieldCheck} />
                 <p className="text-[10px] text-[#00000040] font-medium mt-2 italic px-1">能力说明与平台接口保持契合，为展示项</p>
                 <div className="mt-6 grid grid-cols-2 gap-4">
                    <CapabilityTag label="全文字发布" active />
                    <CapabilityTag label="视频直传分发" active />
                    <CapabilityTag label="多图混排发布" active />
                    <CapabilityTag label="话题智能关联" />
                    <CapabilityTag label="自动打标分流" active />
                    <CapabilityTag label="文章原创识别" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9] leading-tight">RSS 管理</h1>
          <p className="text-[14px] text-[#00000073] mt-1">管理内容下发的目标外部平台 RSS，涵盖 API 配置与发布能力授权</p>
        </div>
        <button 
          onClick={() => setIsAddingNew(true)}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-[8px] flex items-center gap-2 font-black hover:bg-slate-800 transition-all text-[14px] shadow-xl shadow-slate-900/20"
        >
          <Plus size={20} />
          <span>接入新 RSS</span>
        </button>
      </div>

      {isAddingNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddingNew(false)} />
          <div className="relative bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-8 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black italic">接入新 RSS 订阅源</h3>
                </div>
                <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-white/10 rounded-[8px] transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-1.5 flex flex-col">
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">RSS 订阅源名称</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例如：今日头条-科技板块"
                  className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[14px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all shadow-inner"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">订阅平台</label>
                  <select 
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[12px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all cursor-pointer appearance-none"
                  >
                    <option>今日头条</option>
                    <option>微信公众号</option>
                    <option>抖音</option>
                    <option>微博</option>
                    <option>网易号</option>
                    <option>其他</option>
                  </select>
                </div>
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">连接策略</label>
                  <select 
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[12px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all cursor-pointer appearance-none"
                  >
                    <option>RSS 专线</option>
                    <option>API 专线</option>
                    <option>自联接</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => setIsAddingNew(false)}
                  className="flex-1 py-4 text-[12px] font-black text-[#00000040] hover:text-[#00000073] transition-colors"
                >
                  取消
                </button>
                <button 
                  onClick={handleCreateRSS}
                  className="flex-[2] bg-[#1677FF] hover:bg-blue-700 text-white py-4 rounded-[12px] text-[12px] font-black shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                >
                  确认并开始配置
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {paginatedSources.map(rss => (
           <div 
             key={rss.id} 
             onClick={() => setSelectedRSS(rss)}
             className="card-base p-6 hover:shadow-xl transition-all group relative overflow-visible cursor-pointer border-transparent hover:border-blue-100"
           >
              <div className={cn(
                "absolute top-0 right-0 w-16 h-16 opacity-5 -translate-y-4 translate-x-4 transition-transform group-hover:scale-150 rotate-12",
                rss.status === 'online' ? "text-[#52C41A]" : "text-[#FA8C16]"
              )}>
                 <Globe size={120} />
              </div>
              <div className="flex justify-between items-start mb-6">
                 <div className={cn(
                   "p-3 rounded-[12px]",
                   rss.status === 'online' ? "bg-[#F6FFED] text-[#52C41A] shadow-[0_0_15px_rgba(16,185,129,0.1)]" : "bg-[#FFFBE6] text-[#FA8C16] shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                 )}>
                    <Globe size={24} />
                 </div>
                 <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMenuId(activeMenuId === rss.id ? null : rss.id);
                      }}
                      className="p-2 text-[#00000040] hover:text-[#00000073] rounded-[6px] transition-colors cursor-pointer"
                    >
                       <MoreVertical size={18} />
                    </button>
                    {activeMenuId === rss.id && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); }} />
                        <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-[12px] shadow-2xl border border-[#F0F0F0] py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                          <button className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#000000D9] hover:bg-[#FAFAFA] flex items-center gap-2">
                             查看日志
                          </button>
                          <div className="h-px bg-[#FAFAFA] my-1 mx-2" />
                          <button className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#FF4D4F] hover:bg-[#FFF2F0] flex items-center gap-2">
                             停用此 RSS
                          </button>
                        </div>
                      </>
                    )}
                 </div>
              </div>
              <div>
                 <h3 className="font-bold text-[#000000D9] mb-1">{rss.name}</h3>
                 <p className="text-[10px] text-[#00000040] font-bold uppercase tracking-tight italic">{rss.platform} • {rss.type}</p>
                 
                 <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2 p-2 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
                       <UserCheck size={12} className="text-[#00000040]" />
                       <span className="text-[10px] font-bold text-[#00000073] truncate">账号：{rss.account}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                       {rss.pools.map((pool: string) => (
                          <span key={pool} className="px-2 py-0.5 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[9px] font-bold border border-blue-100 transition-all hover:bg-blue-100">
                            {pool}
                          </span>
                       ))}
                    </div>
                 </div>

                 <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
                    <div className="flex items-center gap-1.5">
                       <span className={cn(
                         "w-1.5 h-1.5 rounded-full animate-pulse",
                         rss.status === 'online' ? "bg-[#52C41A] shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-[#FA8C16] shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                       )} />
                       <span className="text-[10px] font-black uppercase text-[#00000040] tracking-widest">{rss.status === 'online' ? '运行中' : '异常'}</span>
                    </div>
                    <button 
                      onClick={(e) => {
                         e.stopPropagation();
                         setSelectedRSS(rss);
                      }}
                      className="text-[12px] font-black text-[#1677FF] hover:underline flex items-center gap-1"
                    >
                       配置详情 <ExternalLink size={12} />
                    </button>
                 </div>
              </div>
           </div>
         ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Pagination 
          total={mockRSSSources.length}
          pageSize={pageSize}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onPageSizeChange={() => {}}
        />
      </div>
    </div>
  );
}

const SectionTitle = ({ title, icon: Icon, light }: any) => (
  <div className="flex items-center gap-2">
     <Icon size={18} className={light ? "text-blue-400" : "text-[#1677FF]"} />
     <h4 className={cn("text-[12px] font-black uppercase tracking-widest", light ? "text-white/50" : "text-[#00000040]")}>{title}</h4>
  </div>
);

const ConfigItem = ({ label, value }: any) => (
  <div className="space-y-1.5 flex flex-col items-start grow">
     <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{label}</span>
     <span className="text-[14px] font-bold text-[#000000D9] tracking-tight">{value}</span>
  </div>
);

const CapabilityTag = ({ label, active }: { label: string, active?: boolean }) => (
  <div className={cn(
    "px-4 py-2 rounded-[8px] text-[12px] font-bold border transition-all flex items-center justify-center text-center",
    active ? "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]" : "bg-[#FAFAFA] text-[#00000040] border-[#F0F0F0] opacity-60"
  )}>
     {label}
  </div>
);
