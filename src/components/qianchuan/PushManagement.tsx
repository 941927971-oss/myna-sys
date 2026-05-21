import React from 'react';
import { 
  Bell, 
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
  Send,
  Smartphone,
  User,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';

import Pagination from '../Pagination';

const mockPushConfigs = [
  { id: 'PUSH-001', name: '全站内容 API 推送', type: 'API 推送', target: '第三方内容分发系统', account: '系统管理员', status: 'online', time: '2024-11-13 14:20' },
  { id: 'PUSH-002', name: '实时热点客户端推送', type: '客户端推送', target: '千川移动 App', account: '运营中心', status: 'online', time: '2024-11-13 13:45' },
  { id: 'PUSH-003', name: '账号收益变动推送', type: '对应账号推送', target: '账号所有者', account: '财务系统', status: 'online', time: '2024-11-13 10:05' },
  { id: 'PUSH-004', name: '审核未通过告警', type: '客户端推送', target: '内审人员', account: '审核组', status: 'warning', time: '2024-11-13 09:12' },
  { id: 'PUSH-005', name: '分发成功状态同步', type: 'API 推送', target: '归墟监控系统', account: '技术部', status: 'online', time: '2024-11-13 15:30' },
  { id: 'PUSH-006', name: '粉丝增长日报推送', type: '对应账号推送', target: '创作者', account: '数据分析组', status: 'online', time: '2024-11-13 16:45' },
  { id: 'PUSH-007', name: '新任务分发提醒', type: '客户端推送', target: 'Agent 管理员', account: '任务调度器', status: 'online', time: '2024-11-13 12:10' },
  { id: 'PUSH-008', name: '系统维护公告', type: '全员推送', target: '全体用户', account: '系统运维', status: 'online', time: '2024-11-13 11:20' },
];

export default function PushManagement() {
  const [selectedPush, setSelectedPush] = React.useState<any>(null);
  const [activeMenuId, setActiveMenuId] = React.useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = React.useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const pageSize = 8;
  const paginatedConfigs = mockPushConfigs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // New Push State
  const [newName, setNewName] = React.useState('');
  const [newType, setNewType] = React.useState('API 推送');
  const [newTarget, setNewTarget] = React.useState('');

  // Editable states for selected Push
  const [editName, setEditName] = React.useState('');
  const [editType, setEditType] = React.useState('');
  const [showSecret, setShowSecret] = React.useState(false);

  React.useEffect(() => {
    if (selectedPush) {
      setEditName(selectedPush.name);
      setEditType(selectedPush.type);
    }
  }, [selectedPush]);

  const handleCreatePush = () => {
    // Simulated creation
    console.log('Creating Push:', { newName, newType, newTarget });
    setIsAddingNew(false);
    setNewName('');
    setNewTarget('');
  };

  const getPushIcon = (type: string) => {
    switch (type) {
      case 'API 推送': return Send;
      case '客户端推送': return Smartphone;
      case '对应账号推送': return User;
      default: return Bell;
    }
  };

  if (selectedPush) {
    const PushIcon = getPushIcon(selectedPush.type);
    return (
      <div className="space-y-6 animate-in slide-in-from-right duration-500">
         <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setSelectedPush(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]">
             <Link2 className="rotate-180" size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-[#000000D9] tracking-tight">推送配置详情</h1>
            <p className="text-[14px] text-[#00000073] font-medium">配置推送规则、接收终端及安全加密方式</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="space-y-6">
              <div className="card-base p-8">
                 <SectionTitle title="基础配置" icon={Settings2} />
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    <div className="space-y-1.5 flex flex-col items-start grow">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">推送标题</span>
                       <input 
                         type="text" 
                         value={editName}
                         onChange={(e) => setEditName(e.target.value)}
                         className="text-[14px] font-bold text-[#000000D9] tracking-tight bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 w-full outline-none focus:border-[#1677FF] focus:bg-white transition-all"
                       />
                    </div>
                    <ConfigItem label="推送目标" value={selectedPush.target} />
                    <ConfigItem label="配置 ID" value={selectedPush.id} />
                    <div className="space-y-1.5 flex flex-col items-start grow">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">推送方式</span>
                       <select 
                         value={editType}
                         onChange={(e) => setEditType(e.target.value)}
                         className="text-[14px] font-bold text-[#000000D9] tracking-tight bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 w-full outline-none focus:border-[#1677FF] focus:bg-white transition-all appearance-none cursor-pointer"
                       >
                          <option value="API 推送">API 推送</option>
                          <option value="客户端推送">客户端推送</option>
                          <option value="对应账号推送">对应账号推送</option>
                          <option value="全员推送">全员推送</option>
                       </select>
                    </div>
                 </div>
              </div>

              <div className="card-base p-8">
                 <SectionTitle title="推送安全凭证" icon={Key} />
                 <div className="mt-8 space-y-6">
                    <div className="p-5 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] relative group">
                       <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest absolute top-4 left-5">Endpoint Key</span>
                       <p className="text-[14px] font-mono font-bold mt-4">push_endpoint_v1_99203</p>
                       <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-[6px] opacity-0 group-hover:opacity-100 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                          <ExternalLink size={14} className="text-[#1677FF]" />
                       </button>
                    </div>
                    <div className="p-5 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] relative group">
                       <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest absolute top-4 left-5">校验密钥</span>
                       <p className="text-[14px] font-mono font-bold mt-4 tracking-widest">
                         {showSecret ? 'PUSH-SEC-DEF-GHI-998-221-443' : '••••••••••••••••••••••••••••'}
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
                 <SectionTitle title="接收设置" icon={Smartphone} />
                 <div className="mt-8 space-y-6">
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2">推送地址 / 渠道</p>
                       <input 
                         type="text" 
                         defaultValue={selectedPush.type === 'API 推送' ? "https://push.client.com/v1/notify" : "千川 APP 内部通道"}
                         className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[12px] text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all font-bold"
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                       <div className="p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px]">
                          <p className="text-[10px] font-black text-[#00000040] uppercase mb-2">延迟发送</p>
                          <p className="text-xl font-bold text-[#000000D9] tracking-widest italic">0 <span className="text-[10px] opacity-40">MIN</span></p>
                       </div>
                       <div className="p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px]">
                          <p className="text-[10px] font-black text-[#00000040] uppercase mb-2">优先级</p>
                          <p className="text-xl font-bold text-[#000000D9] tracking-widest italic text-[#1677FF]">HIGH</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="card-base p-8">
                 <SectionTitle title="推送能力详情" icon={ShieldCheck} />
                 <p className="text-[10px] text-[#00000040] font-medium mt-2 italic px-1">展示该项推送配置支持的富媒体能力</p>
                 <div className="mt-6 grid grid-cols-2 gap-4">
                    <CapabilityTag label="文本推送" active />
                    <CapabilityTag label="带图推送" active />
                    <CapabilityTag label="DeepLink 跳转" active />
                    <CapabilityTag label="静默推送" />
                    <CapabilityTag label="回执监控" active />
                    <CapabilityTag label="分平台差异化" />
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
          <h1 className="text-2xl font-bold text-[#000000D9] leading-tight">推送管理</h1>
          <p className="text-[14px] text-[#00000073] mt-1">管理系统的各类消息推送配置，支持自定义推送链路与接收方式</p>
        </div>
        <button 
          onClick={() => setIsAddingNew(true)}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-[8px] flex items-center gap-2 font-black hover:bg-slate-800 transition-all text-[14px] shadow-xl shadow-slate-900/20"
        >
          <Plus size={20} />
          <span>新建推送配置</span>
        </button>
      </div>

      {isAddingNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddingNew(false)} />
          <div className="relative bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-8 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black italic">新建推送策略</h3>
                </div>
                <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-white/10 rounded-[8px] transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-1.5 flex flex-col">
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">推送任务标题</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例如：实时高热内容 API 推送"
                  className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[14px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all shadow-inner"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">推送方式</label>
                  <select 
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[12px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all cursor-pointer appearance-none"
                  >
                    <option>API 推送</option>
                    <option>客户端推送</option>
                    <option>对应账号推送</option>
                    <option>全员推送</option>
                  </select>
                </div>
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest ml-1">接收端标识</label>
                  <input 
                    type="text" 
                    value={newTarget}
                    onChange={(e) => setNewTarget(e.target.value)}
                    placeholder="例如：千川用户 App"
                    className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[14px] font-bold text-[#000000D9] outline-none focus:border-[#1677FF] focus:bg-white transition-all shadow-inner"
                  />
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
                  onClick={handleCreatePush}
                  className="flex-[2] bg-[#1677FF] hover:bg-blue-700 text-white py-4 rounded-[12px] text-[12px] font-black shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                >
                  创建推送配置
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {paginatedConfigs.map(push => {
           const PushIcon = getPushIcon(push.type);
           return (
             <div 
               key={push.id} 
               onClick={() => setSelectedPush(push)}
               className="card-base p-6 hover:shadow-xl transition-all group relative overflow-visible cursor-pointer border-transparent hover:border-blue-100"
             >
                <div className={cn(
                  "absolute top-0 right-0 w-16 h-16 opacity-5 -translate-y-4 translate-x-4 transition-transform group-hover:scale-150 rotate-12",
                  push.status === 'online' ? "text-[#52C41A]" : "text-[#FA8C16]"
                )}>
                   <PushIcon size={120} />
                </div>
                <div className="flex justify-between items-start mb-6">
                   <div className={cn(
                     "p-3 rounded-[12px]",
                     push.status === 'online' ? "bg-[#F6FFED] text-[#52C41A] shadow-[0_0_15px_rgba(16,185,129,0.1)]" : "bg-[#FFFBE6] text-[#FA8C16] shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                   )}>
                      <PushIcon size={24} />
                   </div>
                   <div className="relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === push.id ? null : push.id);
                        }}
                        className="p-2 text-[#00000040] hover:text-[#00000073] rounded-[6px] transition-colors cursor-pointer"
                      >
                         <MoreVertical size={18} />
                      </button>
                      {activeMenuId === push.id && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); }} />
                          <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-[12px] shadow-2xl border border-[#F0F0F0] py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                            <button className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#000000D9] hover:bg-[#FAFAFA] flex items-center gap-2">
                               查看发送记录
                            </button>
                            <div className="h-px bg-[#FAFAFA] my-1 mx-2" />
                            <button className="w-full text-left px-4 py-2.5 text-[12px] font-bold text-[#FF4D4F] hover:bg-[#FFF2F0] flex items-center gap-2">
                               停用推送模块
                            </button>
                          </div>
                        </>
                      )}
                   </div>
                </div>
                <div>
                   <h3 className="font-bold text-[#000000D9] mb-1">{push.name}</h3>
                   <p className="text-[10px] text-[#00000040] font-bold uppercase tracking-tight italic">{push.type} • {push.target}</p>
                   
                   <div className="mt-4 space-y-3">
                      <div className="flex items-center gap-2 p-2 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
                         <UserCheck size={12} className="text-[#00000040]" />
                         <span className="text-[10px] font-bold text-[#00000073] truncate">操作：{push.account}</span>
                      </div>
                   </div>

                   <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
                      <div className="flex items-center gap-1.5">
                         <span className={cn(
                           "w-1.5 h-1.5 rounded-full animate-pulse",
                           push.status === 'online' ? "bg-[#52C41A] shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-[#FA8C16] shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                         )} />
                         <span className="text-[10px] font-black uppercase text-[#00000040] tracking-widest">{push.status === 'online' ? '活跃中' : '注意'}</span>
                      </div>
                      <button 
                        onClick={(e) => {
                           e.stopPropagation();
                           setSelectedPush(push);
                        }}
                        className="text-[12px] font-black text-[#1677FF] hover:underline flex items-center gap-1"
                      >
                         查看详情 <ExternalLink size={12} />
                      </button>
                   </div>
                </div>
             </div>
           );
         })}
      </div>

      <div className="mt-8 flex justify-center">
        <Pagination 
          total={mockPushConfigs.length}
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
