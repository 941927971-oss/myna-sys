import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';
import { 
  Bot, 
  Search, 
  Plus, 
  Settings2, 
  Play, 
  Pause, 
  Trash2, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  GanttChart,
  ShieldCheck,
  Share2,
  Filter,
  Info,
  Pencil
} from 'lucide-react';
import { cn } from '../../lib/utils';

const mockAgents = [
  { id: 'AGT-001', name: '全媒体分发核心 Agent', desc: '负责科技/财经类内容的全渠道智能匹配与自动分发', industry: '科技/财经', ruleCount: 15, channelCount: 4, auditType: '自动审核', status: 'active', time: '2024-11-13 14:20' },
  { id: 'AGT-002', name: '快讯分发 Agent', desc: '极速处理时效性稿件，仅匹配头部权威平台', industry: '通用', ruleCount: 8, channelCount: 2, auditType: '人工审核', status: 'active', time: '2024-11-13 13:45' },
  { id: 'AGT-003', name: '垂直行业运营 Agent', desc: '针对特定深度垂直内容进行精准分发', industry: '行业深度', ruleCount: 24, channelCount: 6, auditType: '自动+人工', status: 'inactive', time: '2024-11-13 10:05' },
];

export default function AgentManagement() {
  const [selectedAgent, setSelectedAgent] = React.useState<any>(null);
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = React.useState(false);
  const [isCreating, setIsCreating] = React.useState(false);
  const [activeDrawer, setActiveDrawer] = React.useState<'rules' | 'strategy' | null>(null);
  const [selectedStrategy, setSelectedStrategy] = React.useState<any>(null);

  // Filter state
  const [searchQuery, setSearchQuery] = React.useState('');
  const [industryFilter, setIndustryFilter] = React.useState('全部行业');
  const [auditFilter, setAuditFilter] = React.useState('全部方式');
  const [statusFilter, setStatusFilter] = React.useState('全部状态');

  // New Agent Form state
  const [newAgent, setNewAgent] = React.useState({
    name: '',
    desc: '',
    industry: '科技/财经',
    auditType: '完全自动审核'
  });

  let content;

  if (selectedAgent) {
    content = (
      <div className="space-y-6 animate-in slide-in-from-right duration-500">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setSelectedAgent(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]">
             <ChevronRight className="rotate-180" size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">Agent 详情配置</h1>
            <p className="text-[14px] text-[#00000073] font-medium">配置 Agent 运行逻辑、匹配规则及分发策略</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-1 space-y-6">
              <div className="card-base p-8 bg-white border border-[#F0F0F0] relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-6 text-slate-50">
                    <Bot size={80} />
                 </div>
                 <div className="relative z-10 space-y-6">
                    <div>
                       <h4 className="text-[12px] font-bold text-[#1677FF] uppercase tracking-wider mb-2">Agent 核心标识</h4>
                       <h3 className="text-xl font-bold text-[#000000D9]">{selectedAgent.name}</h3>
                       <p className="text-[12px] text-[#00000040] mt-1 font-mono">UID: {selectedAgent.id}</p>
                    </div>
                    <div className="flex gap-2">
                       <span className="px-3 py-1 rounded bg-[#1677FF] text-white text-[12px] font-bold uppercase">活跃中</span>
                       <span className="px-3 py-1 rounded bg-[#F5F5F5] text-[#00000073] text-[12px] font-medium">{selectedAgent.industry}</span>
                    </div>
                    <div className="pt-6 border-t border-[#F0F0F0]">
                       <p className="text-[12px] text-[#00000073] leading-relaxed italic">{selectedAgent.desc}</p>
                    </div>
                 </div>
              </div>

              <div className="card-base p-6 border-l-4 border-l-blue-600">
                 <h4 className="text-[14px] font-bold text-[#000000D9] mb-6 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#1677FF]" />
                    审核流程定义
                 </h4>
                 <div className="p-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] space-y-4">
                    <div className="flex justify-between items-center">
                       <span className="text-[12px] font-bold text-[#00000073]">当前模式</span>
                       <span className="text-[12px] font-black text-[#000000D9]">{selectedAgent.auditType}</span>
                    </div>
                    <p className="text-[11px] text-[#00000040] leading-relaxed italic">
                       该 Agent 匹配的所有内容将默认进入其定义的审核管道进行预处理和最终决定。
                    </p>
                 </div>
              </div>
           </div>

           <div className="lg:col-span-2 space-y-8">
              <div className="card-base">
                 <div className="px-8 py-5 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/30">
                    <h3 className="font-bold text-[#000000D9] flex items-center gap-2 uppercase tracking-tight text-[14px]">
                       <GanttChart size={18} className="text-[#1677FF]" />
                       智能匹配规则组
                    </h3>
                    <button 
                      onClick={() => setActiveDrawer('rules')}
                      className="text-[12px] font-bold text-[#1677FF] hover:underline"
                    >
                      管理规则 15 条
                    </button>
                 </div>
                 <div className="p-8 space-y-6">
                    <RuleItem label="所属行业范围" value="科技 / 人工智能 / 财经数据 / 深度快报" />
                    <RuleItem label="内容质量等级" value="A级 以上优先，B级 普通推送" />
                    <RuleItem label="内容类型约束" value="文章、图文、深度长文 (不包含短视频)" />
                    <RuleItem label="分值下限" value="> 75 分" />
                 </div>
              </div>

              <div className="card-base">
                 <div className="px-8 py-5 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/30">
                    <h3 className="font-bold text-[#000000D9] flex items-center gap-2 uppercase tracking-tight text-[14px]">
                       <Share2 size={18} className="text-[#52C41A]" />
                       分发策略配置
                    </h3>
                 </div>
                 <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div 
                      onClick={() => {
                        setSelectedStrategy({ name: '今日头条', type: 'API 专线', details: '5 个授权账号 • 轮询分发' });
                        setActiveDrawer('strategy');
                      }}
                      className="p-5 border-2 border-slate-50 rounded-[12px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:border-[#B7EB8F] transition-all cursor-pointer"
                    >
                       <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">分发渠道: A</span>
                          <span className="text-[9px] font-bold text-[#52C41A] bg-[#F6FFED] px-2 py-0.5 rounded">API 专线</span>
                       </div>
                       <h5 className="font-bold text-[#000000D9] mb-1">今日头条</h5>
                       <p className="text-[12px] text-[#00000040] mb-4 truncate">5 个授权账号 • 轮询分发</p>
                    </div>
                    <div 
                      onClick={() => {
                        setSelectedStrategy({ name: '微信公众号', type: '公众号推送', details: '2 个授权账号 • 优先级策略' });
                        setActiveDrawer('strategy');
                      }}
                      className="p-5 border-2 border-slate-50 rounded-[12px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:border-[#B7EB8F] transition-all cursor-pointer"
                    >
                       <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">分发渠道: B</span>
                          <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">公众号推送</span>
                       </div>
                       <h5 className="font-bold text-[#000000D9] mb-1">微信公众号</h5>
                       <p className="text-[12px] text-[#00000040] mb-4 truncate">2 个授权账号 • 优先级策略</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  } else if (isCreating) {
    content = (
      <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-12">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setIsCreating(false)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000073]">
             <ChevronRight className="rotate-180" size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-[#000000D9] tracking-tight">新建运营 Agent</h1>
            <p className="text-[14px] text-[#00000073] font-medium">创建一个新的智能 Agent 以自动化处理内容分发任务</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-base p-8 space-y-8">
              <div className="space-y-4">
                <SectionTitle title="基础信息设置" icon={Info} />
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-[#000000D9]">Agent 名称</label>
                    <input 
                      type="text" 
                      value={newAgent.name}
                      onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                      placeholder="例如：科技类内容垂直分发 Agent" 
                      className="w-full px-4 py-3 rounded-[8px] border border-[#F0F0F0] outline-none focus:border-[#1677FF] transition-all text-[14px]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-[#000000D9]">业务描述</label>
                    <textarea 
                      value={newAgent.desc}
                      onChange={(e) => setNewAgent({ ...newAgent, desc: e.target.value })}
                      placeholder="简述该 Agent 的核心职责与管控范围..." 
                      className="w-full h-32 px-4 py-3 rounded-[8px] border border-[#F0F0F0] outline-none focus:border-[#1677FF] transition-all text-[14px] resize-none" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[12px] font-bold text-[#000000D9]">覆盖行业</label>
                    <select 
                      value={newAgent.industry}
                      onChange={(e) => setNewAgent({ ...newAgent, industry: e.target.value })}
                      className="w-full px-4 py-3 rounded-[8px] border border-[#F0F0F0] outline-none focus:border-[#1677FF] transition-all text-[14px]"
                    >
                       <option>科技/财经</option>
                       <option>娱乐/生活</option>
                       <option>通用/资讯</option>
                       <option>体育/垂直</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[12px] font-bold text-[#000000D9]">审核决策逻辑</label>
                    <select 
                      value={newAgent.auditType}
                      onChange={(e) => setNewAgent({ ...newAgent, auditType: e.target.value })}
                      className="w-full px-4 py-3 rounded-[8px] border border-[#F0F0F0] outline-none focus:border-[#1677FF] transition-all text-[14px]"
                    >
                       <option>完全自动审核</option>
                       <option>人工审核</option>
                       <option>机器初审+人工复核</option>
                    </select>
                 </div>
              </div>
            </div>

            <div className="card-base p-8 space-y-6">
               <div className="flex justify-between items-center">
                  <SectionTitle title="初始匹配规则 (可后期追加)" icon={GanttChart} />
                  <button className="text-[12px] font-bold text-[#1677FF] flex items-center gap-1">
                     <Plus size={14} /> 添加规则
                  </button>
               </div>
               <div className="space-y-4">
                  <div className="p-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="p-2 bg-white rounded-[6px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                           <ShieldCheck size={16} className="text-[#1677FF]" />
                        </div>
                        <span className="text-[14px] font-bold text-[#000000D9]">根据行业归属标签自动匹配内容</span>
                     </div>
                     <Trash2 size={16} className="text-slate-300 hover:text-[#FF4D4F] cursor-pointer" />
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
             <div className="card-base p-8 flex flex-col items-center text-center gap-6">
                <div className="w-20 h-20 bg-[#E6F4FF] rounded-3xl flex items-center justify-center text-[#1677FF]">
                   <Bot size={40} />
                </div>
                <div>
                   <h4 className="font-bold text-[#000000D9]">启动 Agent</h4>
                   <p className="text-[12px] text-[#00000040] mt-2 px-6">创建后 Agent 将立即根据规则扫描链路内容并应用审核策略</p>
                </div>
                <div className="w-full space-y-3">
                   <button onClick={() => setIsCreating(false)} className="w-full py-3.5 rounded-[8px] bg-[#1677FF] text-white font-black uppercase text-[12px] shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all">
                      完成并保存
                   </button>
                   <button onClick={() => setIsCreating(false)} className="w-full py-3.5 rounded-[8px] bg-white border border-[#F0F0F0] text-[#00000073] font-bold text-[12px] hover:bg-[#FAFAFA] transition-all">
                      取消
                   </button>
                </div>
             </div>

             <div className="p-6 bg-[#FFFBE6] rounded-3xl border border-[#FFE58F] space-y-3">
                <div className="flex items-center gap-2 text-[#FA8C16] font-bold text-[12px]">
                   <Info size={14} />
                   <span>注意事项</span>
                </div>
                <p className="text-[11px] text-[#FA8C16]/70 leading-relaxed italic">
                   所有分发动作都受限于已配置的渠道额度。如果 Agent 任务过重，建议分散配置到不同的 Channel 组中执行。
                </p>
             </div>
          </div>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="space-y-6 text-[#000000D9]">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9] tracking-tight">Agent 管理</h1>
            <p className="text-[14px] text-[#00000073] mt-1 font-medium">定义和管理内容运营 Agent，支持自动化匹配规则与分发策略配置</p>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="bg-[#1677FF] text-white px-6 py-2.5 rounded-[8px] flex items-center gap-2 font-bold hover:bg-blue-700 transition-all text-[14px] shadow-xl shadow-blue-500/20"
          >
            <Plus size={20} />
            <span>新建 Agent</span>
          </button>
        </div>

        <div className="card-base overflow-hidden">
          <div className="p-6 border-b border-[#F0F0F0] bg-white">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索 Agent 名称或行业关键词..." 
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA]/50 border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] focus:border-[#1677FF] transition-all" 
                />
              </div>
              <button 
                onClick={() => setIsAdvancedFilterOpen(!isAdvancedFilterOpen)}
                className={cn(
                  "p-2.5 border rounded-[8px] flex items-center gap-2 font-bold text-[14px] px-6 transition-all",
                  isAdvancedFilterOpen ? "bg-[#E6F4FF] border-blue-200 text-[#1677FF]" : "bg-white border-[#F0F0F0] text-[#00000073] hover:bg-[#FAFAFA]"
                )}
              >
                 <Filter size={18} /> 
                 <span>高级筛选</span>
                 {isAdvancedFilterOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            </div>

            {isAdvancedFilterOpen && (
              <div className="mt-6 pt-6 border-t border-[#F0F0F0] grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">行业属性</label>
                    <select 
                      value={industryFilter}
                      onChange={(e) => setIndustryFilter(e.target.value)}
                      className="w-full bg-white border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] text-[#00000073] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] focus:border-[#1677FF]"
                    >
                       <option>全部行业</option>
                       <option>科技/财经</option>
                       <option>通用</option>
                       <option>行业深度</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">审核方式</label>
                    <select 
                      value={auditFilter}
                      onChange={(e) => setAuditFilter(e.target.value)}
                      className="w-full bg-white border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] text-[#00000073] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] focus:border-[#1677FF]"
                    >
                       <option>全部方式</option>
                       <option>自动审核</option>
                       <option>人工审核</option>
                       <option>自动+人工</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">Agent 状态</label>
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full bg-white border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] text-[#00000073] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] focus:border-[#1677FF]"
                    >
                       <option>全部状态</option>
                       <option>运行中 (Active)</option>
                       <option>已停止 (Inactive)</option>
                    </select>
                 </div>
              </div>
            )}
          </div>

          <div className="overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-[#F0F0F0]">
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">Agent ID / 名称</th>
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">行业属性</th>
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap text-center">规则/渠道</th>
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap text-center">审核方式</th>
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap text-center">状态</th>
                  <th className="px-8 py-5 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right whitespace-nowrap sticky right-0 bg-white">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {mockAgents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] flex items-center justify-center text-[#00000040] group-hover:bg-[#1677FF] group-hover:text-white transition-all">
                            <Bot size={20} />
                         </div>
                         <div className="space-y-1">
                            <p className="text-[14px] font-bold text-[#000000D9]">{agent.name}</p>
                            <p className="text-[12px] text-[#00000040] font-mono">{agent.id}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <span className="px-3 py-1 rounded bg-[#F5F5F5] text-[#00000073] text-[12px] font-medium">{agent.industry}</span>
                    </td>
                    <td className="px-8 py-6 text-center whitespace-nowrap">
                      <div className="flex flex-col items-center gap-0.5">
                         <span className="text-[12px] font-bold text-[#000000D9]">{agent.ruleCount} 规则</span>
                         <span className="text-[12px] text-[#00000040] font-medium">{agent.channelCount} 渠道</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center whitespace-nowrap">
                      <span className="text-[12px] font-medium text-[#00000073]">{agent.auditType}</span>
                    </td>
                    <td className="px-8 py-6 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                         <div className={cn("w-2 h-2 rounded-full", agent.status === 'active' ? "bg-[#52C41A]" : "bg-[#00000040]")}></div>
                         <span className="text-[12px] font-bold text-[#00000040] uppercase tracking-wider">{agent.status === 'active' ? '生效中' : '已停用'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right whitespace-nowrap sticky right-0 bg-white">
                       <div className="flex items-center justify-end gap-3">
                          <button onClick={() => setSelectedAgent(agent)} className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px]" title="设置">
                             <Settings2 size={18} />
                          </button>
                          <button className="p-2 text-[#00000040] hover:text-[#52C41A] hover:bg-[#F6FFED] rounded-[6px]" title="启用/暂停">
                             {agent.status === 'active' ? <Pause size={18} /> : <Play size={18} />}
                          </button>
                          <button className="p-2 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[6px]" title="删除">
                             <Trash2 size={18} />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative">
      {content}
      {/* Drawer Overlay */}
      <AnimatePresence>
        {activeDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDrawer(null)}
              className="fixed inset-0 bg-slate-900/40 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/50">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-[8px]",
                    activeDrawer === 'rules' ? "bg-[#1677FF] text-white" : "bg-[#52C41A] text-white"
                  )}>
                    {activeDrawer === 'rules' ? <GanttChart size={20} /> : <Share2 size={20} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#000000D9]">
                      {activeDrawer === 'rules' ? '规则组详细列表' : `${selectedStrategy?.name} - 渠道详情`}
                    </h3>
                    <p className="text-[10px] text-[#00000040] font-bold uppercase tracking-widest mt-0.5">
                      {activeDrawer === 'rules' ? '管理面板' : '分发策略配置'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] hover:bg-blue-100 transition-colors" title="新增">
                    <Plus size={18} />
                  </button>
                  <button 
                    onClick={() => setActiveDrawer(null)}
                    className="p-2 hover:bg-[#E8E8E8] rounded-full transition-all text-[#00000040] hover:text-[#00000073]"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {activeDrawer === 'rules' ? (
                  <div className="space-y-4">
                    {[
                      { id: 'R1', title: '核心行业匹配', desc: '根据 AI 模型自动识别的内容标签，精准匹配科技、财经等核心领域关键词。', status: '生效中' },
                      { id: 'R2', title: '质量门槛过滤', desc: '综合质量评分低于 75 分的内容将自动拦截，不进入后续分发链路。', status: '生效中' },
                      { id: 'R3', title: '违禁词风控', desc: '调用归墟风控接口，对包含特定违禁词的内容进行人工审核阻断。', status: '生效中' },
                      { id: 'R4', title: '格式规范检测', desc: '验证文章段落、图片清晰度及视频编码格式是否符合平台分发标准。', status: '生效中' },
                      { id: 'R5', title: '版权冲突识别', desc: '基于全网索引库，识别原创度低于 40% 的非许可授权内容。', status: '警告' },
                    ].map((rule) => (
                      <div key={rule.id} className="p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] group hover:border-[#1677FF] transition-all relative">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[10px] font-mono text-[#1677FF] font-bold">#{rule.id}</span>
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              "px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter",
                              rule.status === '生效中' ? "bg-emerald-100 text-[#52C41A]" : "bg-amber-100 text-[#FA8C16]"
                            )}>{rule.status}</span>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-1 hover:text-[#1677FF]" title="修改"><Pencil size={12} /></button>
                              <button className="p-1 hover:text-[#FF4D4F]" title="删除"><Trash2 size={12} /></button>
                            </div>
                          </div>
                        </div>
                        <h4 className="text-[14px] font-bold text-[#000000D9] mb-1">{rule.title}</h4>
                        <p className="text-[11px] text-[#00000073] leading-relaxed font-medium">{rule.desc}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="p-5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-[12px] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-emerald-500/20">
                      <p className="text-[10px] font-black opacity-60 uppercase tracking-widest mb-1">分发模式</p>
                      <h4 className="text-[18px] font-black">{selectedStrategy?.type}</h4>
                      <p className="text-[12px] opacity-80 mt-2 font-medium">
                        当前策略已绑定 {selectedStrategy?.name === '今日头条' ? '5' : '2'} 个高质量权威账号，采用轮询与权重结合的方式进行下发。
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-1 h-4 bg-[#52C41A] rounded-full" />
                          <h5 className="text-[12px] font-black text-[#000000D9] uppercase tracking-tight">授权账号列表 & 推送方式</h5>
                        </div>
                        <button className="text-[10px] font-bold text-[#52C41A] flex items-center gap-1 hover:underline">
                          <Plus size={12} /> 新增账号
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {(selectedStrategy?.name === '今日头条' ? [
                          { id: 'TT-01', user: '科技观察实录', method: 'API 实时同步', time: '5min/次' },
                          { id: 'TT-02', user: '财经风云榜', method: '审核后自动下发', time: '即时' },
                          { id: 'TT-03', user: '人工智能前沿', method: 'API 实时同步', time: '2min/次' },
                          { id: 'TT-04', user: '数码实验室', method: '定时批量推送', time: '每小时' },
                          { id: 'TT-05', user: '极客视角', method: 'API 实时同步', time: '1min/次' },
                        ] : [
                          { id: 'WX-01', user: '百川智能官方号', method: '模版消息推送', time: '即时' },
                          { id: 'WX-02', user: '千川开发者社区', method: '图文群发助手', time: '每日/次' },
                        ]).map((account) => (
                          <div key={account.id} className="flex items-center justify-between p-4 bg-white border border-[#F0F0F0] rounded-[12px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all group">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[12px] font-bold text-[#00000040] group-hover:bg-[#F6FFED] group-hover:text-[#52C41A] transition-colors">
                                {account.user.charAt(0)}
                              </div>
                              <div className="space-y-0.5">
                                <p className="text-[14px] font-bold text-[#000000D9]">{account.user}</p>
                                <p className="text-[10px] text-[#00000040] font-mono tracking-tighter">ID: {account.id}</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <div className="text-right">
                                <p className="text-[10px] font-black text-[#52C41A]">{account.method}</p>
                                <p className="text-[9px] text-[#00000040] font-medium">{account.time}</p>
                              </div>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 text-[#00000040] hover:text-[#1677FF]" title="修改参数"><Pencil size={12} /></button>
                                <button className="p-1 text-[#00000040] hover:text-[#FF4D4F]" title="解绑账号"><Trash2 size={12} /></button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] space-y-4">
                       <div className="flex justify-between items-center">
                         <h5 className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">推送限制与权重</h5>
                         <button className="text-[10px] font-bold text-[#1677FF] hover:underline flex items-center gap-1">
                           <Pencil size={12} /> 编辑限制
                         </button>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                             <p className="text-[9px] font-bold text-[#00000073]">单账号日限额</p>
                             <p className="text-[14px] font-black text-[#000000D9]">50 <span className="text-[10px] opacity-40">篇</span></p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[9px] font-bold text-[#00000073]">失败重试次数</p>
                             <p className="text-[14px] font-black text-[#000000D9]">3 <span className="text-[10px] opacity-40">次</span></p>
                          </div>
                       </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-[#F0F0F0] bg-[#FAFAFA]/50">
                <button 
                  onClick={() => setActiveDrawer(null)}
                  className="w-full py-4 rounded-[8px] bg-slate-900 text-white font-black uppercase text-[12px] shadow-xl shadow-slate-900/20 hover:bg-black transition-all"
                >
                  确认并关闭详情
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

const SectionTitle = ({ title, icon: Icon }: any) => (
  <div className="flex items-center gap-2 mb-6">
    <div className="p-1.5 bg-[#E6F4FF] rounded-[6px]">
      <Icon size={18} className="text-[#1677FF]" />
    </div>
    <h4 className="text-[14px] font-black text-[#000000D9] uppercase tracking-tight">{title}</h4>
  </div>
);

const DetailItem = ({ label, value, children, bold }: any) => (
  <div className="space-y-1.5 flex flex-col items-start grow">
     <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{label}</span>
     <div className={cn("text-[14px] text-[#000000D9] font-medium leading-tight", bold && "font-black text-[#000000D9]")}>
        {value || children}
     </div>
  </div>
);

const RuleItem = ({ label, value }: any) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2 text-[10px] font-black text-[#00000040] uppercase tracking-widest">
       <div className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
       {label}
    </div>
    <div className="p-4 bg-[#FAFAFA] rounded-[8px] border border-dashed border-[#D9D9D9] text-[14px] font-bold text-[#000000D9]">
       {value}
    </div>
  </div>
);
