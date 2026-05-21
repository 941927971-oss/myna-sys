import React from 'react';
import { 
  Search, 
  Copy, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight,
  ExternalLink,
  History,
  FileClock,
  ArrowRight,
  Sliders,
  Settings,
  ArrowLeft,
  Crown,
  MousePointer2,
  Zap,
  Target,
  Send,
  MessageSquare,
  Lightbulb,
  Trash2,
  ListTree,
  ChevronUp,
  ChevronDown,
  BarChart3,
  Bot,
  FileText,
  Microscope,
  ShieldCheck,
  Sparkles,
  Clock,
  Globe,
  Plus
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

type ViewType = 'list' | 'detail' | 'config' | 'tester';

const similarityGroups = [
  { 
    id: 'GRP-2001', 
    mainContentId: '1821962556248613245', 
    mainTitle: '归墟核心算法升级：基于向量检索的全局查重能力提升 400%', 
    count: 12, 
    maxSimilarity: 98, 
    type: '完全重复', 
    strategy: '保留最新', 
    updateTime: '2024-11-13 14:25',
    reason: '标题相似度 98%, 正文高度重合 (95%)',
    selectionReason: '信源等级：官方发布 > 转发内容',
    clusterSummary: '该事件共涉及 12 篇稿件，覆盖 5 个信源，主要围绕归墟算法升级展开。'
  },
  { 
    id: 'GRP-2002', 
    mainContentId: '1821962556248613246', 
    mainTitle: '2024 春季全球开发者大会现场精彩瞬间剪辑', 
    count: 5, 
    maxSimilarity: 82, 
    type: '高度相似', 
    strategy: '保留优质', 
    updateTime: '2024-11-13 13:58',
    reason: '向量相似度 82%, 核心关键词匹配 90%',
    selectionReason: '质量分：高清视频资源 + 完整标签库',
    clusterSummary: '开发者大会现场多角度报道，系统自动识别并选定包含视频附件的稿件作为主稿。'
  },
];

const sourcePriority = [
  { id: 'S1', name: '新华社/人民日报 (权威信源)', type: 'WHITE_LIST' },
  { id: 'S2', name: '行业垂直媒体 (专业领域)', type: 'NORMAL' },
  { id: 'S3', name: '各大门户网站', type: 'NORMAL' },
  { id: 'S4', name: '自媒体账号', type: 'GREY_LIST' },
];

export default function SimilarityCenter() {
  const [view, setView] = React.useState<ViewType>('list');
  const [selectedGroupId, setSelectedGroupId] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<'dedup' | 'selection' | 'push'>('dedup');
  const [pushMode, setPushMode] = React.useState('STRICT');
  const [timePriority, setTimePriority] = React.useState<'latest' | 'earliest'>('latest');
  const [isAddingSource, setIsAddingSource] = React.useState(false);
  const [sourceSearch, setSourceSearch] = React.useState('');

  // Config States
  const [titleThreshold, setTitleThreshold] = React.useState(80);
  const [bodyThreshold, setBodyThreshold] = React.useState(70);
  const [timeWindow, setTimeWindow] = React.useState(336);
  const [range, setRange] = React.useState('global');

  // Priority State
  const [priorities, setPriorities] = React.useState(sourcePriority);

  const movePriority = (index: number, direction: 'up' | 'down') => {
    const newPriorities = [...priorities];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newPriorities.length) return;
    const temp = newPriorities[index];
    newPriorities[index] = newPriorities[targetIndex];
    newPriorities[targetIndex] = temp;
    setPriorities(newPriorities);
  };

  const renderConfig = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-4">
        <button onClick={() => setView('list')} className="p-2 hover:bg-[#F5F5F5] rounded-[6px] text-[#00000073] transition-colors">
           <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-[#000000D9]">查重与推送策略配置</h2>
          <p className="text-[14px] text-[#00000073]">定义全系统查重标准、主稿选择权重及推送过滤逻辑</p>
        </div>
      </div>

      <div className="flex bg-white p-1 rounded-[12px] border border-[#F0F0F0] flex-wrap sm:inline-flex shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] gap-1 sm:gap-0">
        {[
          { id: 'dedup', label: '查重规则', icon: Target },
          { id: 'selection', label: '主稿选择', icon: Crown },
          { id: 'push', label: '推送模式', icon: Send },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-[8px] text-[14px] font-bold transition-all whitespace-nowrap",
              activeTab === tab.id ? "bg-slate-900 text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]" : "text-[#00000073] hover:text-[#000000D9] hover:bg-[#FAFAFA]"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'dedup' && (
            <div className="card-base p-8 space-y-8 animate-in fade-in duration-300">
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-[#000000D9] border-b border-[#F0F0F0] pb-4">
                  <Sliders size={20} className="text-[#1677FF]" />
                  <h3 className="font-bold">相似度阈值设定</h3>
                </div>
                
                <div className="space-y-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <label className="text-[12px] font-black text-[#00000040] uppercase tracking-widest">标题相似度阈值</label>
                      <span className="text-[18px] font-black text-[#1677FF]">{titleThreshold}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={titleThreshold} 
                      onChange={(e) => setTitleThreshold(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[#F5F5F5] rounded-[6px] appearance-none cursor-pointer accent-blue-600" 
                    />
                    <p className="text-[10px] text-[#00000040]">系统将根据编辑距离与语义嵌入(Embedding)综合计算标题重合比例。</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <label className="text-[12px] font-black text-[#00000040] uppercase tracking-widest">正文核心相似度阈值</label>
                      <span className="text-[18px] font-black text-[#1677FF]">{bodyThreshold}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={bodyThreshold} 
                      onChange={(e) => setBodyThreshold(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[#F5F5F5] rounded-[6px] appearance-none cursor-pointer accent-blue-600" 
                    />
                    <p className="text-[10px] text-[#00000040]">正文查重采用向量检索技术，重点针对事实性陈述进行比对。</p>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-2 text-[#000000D9] border-b border-[#F0F0F0] pb-4">
                  <History size={20} className="text-[#1677FF]" />
                  <h3 className="font-bold">查重窗口与范围</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[12px] font-black text-[#00000040] uppercase tracking-widest">时间搜索窗口 (小时)</label>
                    <input 
                      type="number" 
                      value={timeWindow} 
                      onChange={(e) => setTimeWindow(parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-[#F0F0F0] rounded-[8px] bg-[#FAFAFA] focus:bg-white outline-none ring-offset-2 focus:ring-2 focus:ring-[#1677FF]/20" 
                    />
                    <p className="text-[10px] text-[#00000040]">在此时间间隔内的两篇内容才会被触发聚合判定。</p>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[12px] font-black text-[#00000040] uppercase tracking-widest">查重搜索范围</label>
                    <select 
                      value={range} 
                      onChange={(e) => setRange(e.target.value)}
                      className="w-full px-4 py-2 border border-[#F0F0F0] rounded-[8px] bg-[#FAFAFA] focus:bg-white outline-none cursor-pointer ring-offset-2 focus:ring-2 focus:ring-[#1677FF]/20"
                    >
                      <option value="global">全局内容库 (推荐)</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'selection' && (
            <div className="card-base p-8 space-y-8 animate-in fade-in duration-300">
              <section className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-4">
                  <div className="flex items-center gap-2 text-[#000000D9]">
                    <ListTree size={20} className="text-[#1677FF]" />
                    <h3 className="font-bold">信源优先级排序</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <button 
                        onClick={() => setIsAddingSource(!isAddingSource)}
                        className="px-3 py-1.5 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[10px] font-black uppercase flex items-center gap-1.5 hover:bg-blue-100 transition-colors border border-blue-100"
                      >
                        <Plus size={12} /> 新增指定信源
                      </button>
                      
                      {isAddingSource && (
                        <div className="absolute right-0 mt-2 w-64 bg-white border border-[#F0F0F0] rounded-[12px] shadow-2xl z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                          <div className="relative mb-3">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                            <input 
                              type="text" 
                              placeholder="搜索并添加信源..." 
                              value={sourceSearch}
                              onChange={(e) => setSourceSearch(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] outline-none focus:bg-white focus:ring-2 focus:ring-[#1677FF]/10 transition-all font-medium"
                              autoFocus
                            />
                          </div>
                          <div className="space-y-1 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                            {[
                              { id: 'L1', name: '澎湃新闻', type: 'NORMAL' },
                              { id: 'L2', name: '财新网', type: 'WHITE_LIST' },
                              { id: 'L3', name: '今日头条', type: 'NORMAL' },
                              { id: 'L4', name: '网易新闻', type: 'NORMAL' },
                              { id: 'L5', name: '腾讯新闻', type: 'NORMAL' },
                            ].filter(s => s.name.includes(sourceSearch) && !priorities.some(p => p.name === s.name)).map(source => (
                              <button 
                                key={source.id}
                                onClick={() => {
                                  setPriorities([...priorities, { ...source, id: `S${Date.now()}` }]);
                                  setIsAddingSource(false);
                                  setSourceSearch('');
                                }}
                                className="w-full flex items-center justify-between p-2 hover:bg-[#E6F4FF] rounded-[6px] text-left transition-colors group"
                              >
                                <span className="text-[12px] font-bold text-[#000000D9]">{source.name}</span>
                                <Plus size={12} className="text-slate-300 group-hover:text-[#1677FF]" />
                              </button>
                            ))}
                            {sourceSearch && [
                              { id: 'L1', name: '澎湃新闻', type: 'NORMAL' },
                              { id: 'L2', name: '财新网', type: 'WHITE_LIST' },
                              { id: 'L3', name: '今日头条', type: 'NORMAL' },
                              { id: 'L4', name: '网易新闻', type: 'NORMAL' },
                              { id: 'L5', name: '腾讯新闻', type: 'NORMAL' },
                            ].filter(s => s.name.includes(sourceSearch) && !priorities.some(p => p.name === s.name)).length === 0 && (
                              <p className="text-[10px] text-[#00000040] text-center py-4 italic">未找到匹配信源或已添加</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] bg-[#FAFAFA] text-[#00000040] px-2 py-1.5 rounded-[6px] font-bold uppercase border border-[#F0F0F0]">通过按钮调整权重</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {priorities.map((source, index) => (
                    <div key={source.id} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] group hover:border-blue-200 transition-all">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#E8E8E8] text-[#00000073] font-mono text-[10px] font-bold">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-[14px] font-bold text-[#000000D9]">{source.name}</p>
                          <p className="text-[10px] text-[#00000040] font-medium tracking-tight">类型: {source.type === 'WHITE_LIST' ? '白名单' : source.type === 'GREY_LIST' ? '灰名单' : '普通信源'}</p>
                        </div>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => movePriority(index, 'up')} className="p-1 hover:bg-white rounded border border-[#F0F0F0] text-[#00000040] hover:text-[#1677FF]"><ChevronUp size={16} /></button>
                        <button onClick={() => movePriority(index, 'down')} className="p-1 hover:bg-white rounded border border-[#F0F0F0] text-[#00000040] hover:text-[#1677FF]"><ChevronDown size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-2 text-[#000000D9] border-b border-[#F0F0F0] pb-4">
                  <Clock size={20} className="text-[#1677FF]" />
                  <h3 className="font-bold">时间时效性</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'latest', title: '最新优先', desc: '首选发布时间最晚的内容作为主稿推送。', icon: Zap },
                    { id: 'earliest', title: '最早优先', desc: '首选发布时间最早的内容作为主稿（抢首发）。', icon: Clock },
                  ].map(option => (
                    <div 
                      key={option.id}
                      onClick={() => setTimePriority(option.id as any)}
                      className={cn(
                        "p-4 border rounded-[12px] transition-all cursor-pointer group shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]",
                        timePriority === option.id 
                          ? "bg-white border-[#1677FF] ring-2 ring-[#1677FF]/20" 
                          : "bg-[#FAFAFA]/50 border-[#F0F0F0] hover:bg-white hover:border-blue-200"
                      )}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={cn(
                          "p-2 rounded-[6px] transition-colors font-bold",
                          timePriority === option.id ? "bg-[#1677FF] text-white" : "bg-[#E6F4FF] text-[#1677FF] group-hover:bg-[#1677FF] group-hover:text-white"
                        )}>
                          <option.icon size={16} />
                        </div>
                        <h4 className="font-black text-[14px] text-[#000000D9]">{option.title}</h4>
                      </div>
                      <p className="text-[10px] text-[#00000073] leading-relaxed font-medium">{option.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'push' && (
            <div className="card-base p-8 space-y-8 animate-in fade-in duration-300">
               <section className="space-y-6">
                <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-4">
                  <div className="flex items-center gap-2 text-[#000000D9]">
                    <Zap size={20} className="text-[#1677FF]" />
                    <h3 className="font-bold">推送命中决策模式</h3>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-[#E6F4FF] border border-blue-100 rounded-full">
                     <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">当前生效:</span>
                     <span className="text-[10px] font-black text-[#1677FF]">
                       {pushMode === 'STRICT' ? '严格去重' : 
                        pushMode === 'BATCH' ? '增量推送' : 
                        pushMode === 'DIVERSITY' ? '信源多样性' : '时间衰减限制'}
                     </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { id: 'STRICT', title: '严格去重 (默认)', desc: '每个内容组物理上只允许推送 1 条主稿。', icon: ShieldCheck },
                     { id: 'BATCH', title: '增量推送模式', desc: '若新稿件信息增量（关键实体/结论）超过 20%，允许复推。', icon: Zap },
                     { id: 'DIVERSITY', title: '信源多样性模式', desc: '同一事件支持最多推送 3 条来自不同视角的信源。', icon: Copy },
                     { id: 'TIME', title: '时间衰减限制', desc: '同一事件在 12 小时内不进行二次曝光推送。', icon: Clock },
                   ].map(mode => (
                     <div 
                       key={mode.id} 
                       onClick={() => setPushMode(mode.id)}
                       className={cn(
                         "p-4 border rounded-[12px] transition-all cursor-pointer group shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]",
                         pushMode === mode.id 
                           ? "bg-white border-[#1677FF] ring-2 ring-[#1677FF]/20" 
                           : "bg-[#FAFAFA]/50 border-[#F0F0F0] hover:bg-white hover:border-blue-200"
                       )}
                     >
                        <div className="flex items-center gap-3 mb-2">
                           <div className={cn(
                             "p-2 rounded-[6px] transition-colors",
                             pushMode === mode.id ? "bg-[#1677FF] text-white" : "bg-[#E6F4FF] text-[#1677FF] group-hover:bg-[#1677FF] group-hover:text-white"
                           )}>
                              <mode.icon size={16} />
                           </div>
                           <h4 className="font-bold text-[#000000D9]">{mode.title}</h4>
                        </div>
                        <p className="text-[12px] text-[#00000073] leading-relaxed">{mode.desc}</p>
                     </div>
                   ))}
                </div>
              </section>

              <section className="p-6 bg-slate-900 rounded-[2rem] text-white space-y-4 shadow-2xl">
                 <div className="flex items-center gap-2">
                    <Sparkles className="text-blue-400" size={18} />
                    <h4 className="text-[12px] font-black uppercase tracking-widest text-[#00000040]">全域重复内容管控机制</h4>
                 </div>
                 <p className="text-[14px] text-[#00000040] leading-relaxed font-medium">
                    当前配置将应用于所有入库环节。系统将优先通过语义向量聚类计算，对判定为重复的内容进行“逻辑合并”，仅根据加权策略选择最优主推内容，以此显著减少下游分发侧的信息过载。
                 </p>
                 <div className="pt-4 flex justify-end">
                    <button onClick={() => setView('list')} className="px-6 py-2.5 bg-[#1677FF] text-white hover:bg-blue-700 rounded-[8px] font-bold transition-all shadow-xl shadow-blue-500/20 active:scale-95">
                      确认发布配置并生效
                    </button>
                 </div>
              </section>
            </div>
          )}
        </div>

        <div className="space-y-6">
           <div className="card-base p-6 border-l-4 border-l-amber-500 bg-[#FFFBE6]/20 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-2 text-[#FA8C16] mb-3">
                 <AlertTriangle size={18} />
                 <h4 className="font-bold text-[14px] underline decoration-amber-200 decoration-2 underline-offset-4">配置生效风险说明</h4>
              </div>
              <ul className="space-y-3">
                 {[
                   '阈值设置过高会导致重复内容仍有较大几率出现漏网之鱼',
                   '阈值设置过低可能误杀同一突发事件下具有不同维度的深度报道',
                   '白名单信源优先级过高可能导致第一时间抓取到的原创快报被覆盖',
                 ].map((note, i) => (
                   <li key={i} className="flex gap-2 text-[12px] text-[#FA8C16]/80 italic leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                      {note}
                   </li>
                 ))}
              </ul>
           </div>

           <div className="card-base p-6 space-y-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              <h4 className="text-[12px] font-black uppercase tracking-widest text-[#00000040] flex items-center gap-2">
                <Microscope size={14} className="text-[#1677FF]" /> 查重算法可解释说明
              </h4>
              <div className="space-y-3">
                 <div className="p-3 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
                    <p className="text-[10px] font-bold text-[#00000073] mb-1">主竞选择计算模型</p>
                    <p className="text-[12px] font-mono text-[#000000D9] text-center py-2 px-1 bg-white border border-[#F0F0F0] rounded-[6px] shadow-inner">
                      Score = ∑(Weight_i * Factor_i)
                    </p>
                 </div>
                 <p className="text-[12px] text-[#00000073] leading-relaxed indent-4">
                    系统不仅进行字符编辑距离匹配，还会通过 DeepNLP 模型提取核心观点。两个稿件若核心结论或立场相反，即使文本相似度 &gt; 90% 也会被判定为“差异化内容”。
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderTester = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
       <div className="flex items-center gap-4">
        <button onClick={() => setView('list')} className="p-2 hover:bg-[#F5F5F5] rounded-[6px] text-[#00000073] transition-colors">
           <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-[#000000D9]">重复内容仿真测试工具</h2>
          <p className="text-[14px] text-[#00000073]">输入待分析文稿，模拟系统查重判定、主稿选择及全链路推送决策过程</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="card-base p-6 space-y-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
               <FileText size={18} className="text-[#1677FF]" /> 测试用例文稿输入
            </h3>
            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1.5 block">模拟标题</label>
                  <input type="text" className="w-full px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 transition-all outline-none" placeholder="输入待测试的文稿标题..." />
               </div>
               <div>
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1.5 block">模拟正文内容</label>
                  <textarea className="w-full px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 transition-all outline-none h-64 resize-none" placeholder="粘贴输入待测试的正文内容..." />
               </div>
               <button className="w-full py-4 bg-slate-900 text-white rounded-[12px] font-black text-[14px] hover:translate-y-[-2px] hover:shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95">
                  <Bot size={20} />
                  开始多维度仿真分析
               </button>
            </div>
         </div>

         <div className="space-y-6">
            <div className="card-base p-8 border-2 border-dashed border-[#F0F0F0] flex flex-col items-center justify-center min-h-[400px] text-slate-300">
               <div className="bg-[#FAFAFA] p-6 rounded-full mb-4">
                  <Search size={48} className="opacity-10" />
               </div>
               <p className="text-[14px] font-bold text-[#00000040]">等待仿真指令...</p>
               <p className="text-[12px] mt-2 italic text-slate-300 text-center max-w-[280px]">在左侧输入模拟文稿后点击开始，系统将秒级扫描全库并给出命中分析报告。</p>
            </div>

            <div className="card-base p-6 space-y-4 bg-[#E6F4FF]/30 border-blue-100 shadow-inner">
               <h4 className="text-[12px] font-black text-[#1677FF] flex items-center gap-2 uppercase tracking-widest">
                  <Lightbulb size={16} /> 仿真模型计算提示
               </h4>
               <p className="text-[12px] text-blue-800/70 leading-relaxed italic">
                  本仿真模拟将 100% 还原系统在生产环境下的判定逻辑。包含：聚类中心点匹配、向量相似度分值排行、信源加权计算以及针对当前推送频率的冷却期模拟。
               </p>
            </div>
         </div>
      </div>
    </div>
  );

  if (view === 'config') return renderConfig();
  if (view === 'tester') return renderTester();

  if (selectedGroupId) {
    const group = similarityGroups.find(g => g.id === selectedGroupId);
    return (
      <div className="space-y-6 animate-in slide-in-from-right duration-300">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setSelectedGroupId(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors text-[#00000073]">
             <ArrowLeft size={20} />
          </button>
          <div className="flex-1 flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-[#000000D9]">相似组详情: {selectedGroupId}</h1>
              <p className="text-[14px] text-[#00000073] tracking-tight">查看该事件组下的聚类路径、推送决策及主稿推选依据</p>
            </div>
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-[#F5F5F5] text-[#00000073] rounded-[6px] text-[12px] font-bold hover:bg-[#E8E8E8] transition-colors">手动拆分分发</button>
               <button className="px-4 py-2 bg-[#FFF2F0] text-[#FF4D4F] rounded-[6px] text-[12px] font-bold hover:bg-rose-100 border border-[#FFCCC7] transition-colors shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">批量废弃拦截</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
             <div className="card-base p-6 border-l-4 border-l-blue-600 bg-[#E6F4FF]/30 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                <div className="flex justify-between items-start mb-4">
                   <h4 className="text-[10px] font-black text-[#1677FF] uppercase tracking-widest">当前主稿 (选定推送)</h4>
                   <span className="p-1 px-2 rounded-full bg-[#1677FF] text-white text-[9px] font-black uppercase tracking-tighter shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/30">主推主稿</span>
                </div>
                <div className="space-y-4">
                   <p className="font-bold text-[#000000D9] leading-tight text-[18px] group-hover:text-[#1677FF] transition-colors">{group?.mainTitle}</p>
                   <p className="text-[10px] text-[#00000040] font-mono italic p-1 bg-white inline-block rounded border border-blue-50">内容 ID: {group?.mainContentId}</p>
                   
                   <div className="p-3 bg-white/60 rounded-[8px] border border-blue-100/50 shadow-inner">
                      <p className="text-[10px] font-bold text-[#1677FF] mb-1.5 flex items-center gap-1.5"><Crown size={10} /> 判定为主稿的核心理由</p>
                      <p className="text-[12px] text-[#000000D9] leading-relaxed font-semibold italic">{group?.selectionReason}</p>
                   </div>

                   <div className="pt-2 flex items-center justify-between border-t border-[#F0F0F0]/50">
                     <span className="text-[10px] font-bold text-[#00000040] uppercase tracking-widest">相似稿件汇总</span>
                     <span className="text-xl font-black text-[#000000D9]">{group?.count} <span className="text-[10px] font-medium opacity-40">篇稿件</span></span>
                   </div>
                </div>
             </div>

             <div className="card-base p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                <h4 className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-4 border-b border-slate-50 pb-2">去重控制日志 (可解释性)</h4>
                <div className="space-y-6">
                   <div className="space-y-2 relative pl-4 border-l-2 border-[#F0F0F0]">
                      <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-[#1677FF] shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                      <p className="text-[10px] font-black text-[#00000040] uppercase tracking-tighter">相似判定结果</p>
                      <p className="text-[12px] font-bold text-[#000000D9] leading-relaxed bg-[#FAFAFA] p-2 rounded-[6px]">{group?.reason}</p>
                   </div>
                   <div className="space-y-2 relative pl-4 border-l-2 border-[#F0F0F0]">
                      <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-[#52C41A] shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                      <p className="text-[10px] font-black text-[#00000040] uppercase tracking-tighter">推送决策逻辑</p>
                      <div className="flex items-center gap-2 p-2.5 bg-[#F6FFED]/50 border border-[#B7EB8F] rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                         <div className="p-1 px-2 bg-[#52C41A] text-white rounded-[6px] text-[9px] font-black">严格拦截 (STRICT)</div>
                         <p className="text-[11px] font-bold text-emerald-800">已推送 1 条主稿，其余静默沉寂</p>
                      </div>
                      <p className="text-[10px] text-[#00000040] mt-1 italic leading-relaxed">依据系统级推送策略：本事件已由主推渠道发力，后续相似版本不再进行重复分发曝光。</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
             <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-[#000000D9] flex items-center gap-2 underline decoration-slate-200 underline-offset-4 decoration-2">
                   相似事件库实时采集明细 <span className="text-[12px] font-black text-[#00000040] font-mono italic">({group?.count})</span>
                </h3>
                <div className="flex gap-2">
                   <select className="bg-white border border-[#F0F0F0] rounded px-2 py-1 text-[10px] font-black outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] cursor-pointer hover:bg-[#FAFAFA] transition-colors">
                      <option>按语义相似度降序</option>
                      <option>按采集时间降序</option>
                   </select>
                </div>
             </div>
             {[1, 2, 3, 4].map(i => (
               <div key={i} className="card-base p-5 hover:shadow-xl hover:shadow-slate-200/40 transition-all group relative border-l-4 border-l-transparent hover:border-l-blue-500 overflow-hidden">
                  {i === 1 ? (
                    <div className="absolute top-0 right-0 z-10">
                       <span className="px-5 py-6 bg-[#1677FF] text-white text-[9px] font-black inline-block rotate-45 translate-x-6 -translate-y-6 shadow-xl">当前主稿</span>
                    </div>
                  ) : null}
                  <div className="flex gap-5">
                    <div className="w-14 h-14 bg-[#FAFAFA] rounded-[12px] flex-shrink-0 flex items-center justify-center border border-[#F0F0F0] group-hover:bg-[#E6F4FF] group-hover:scale-110 transition-all duration-500">
                       <Copy size={24} className={cn("transition-colors", i === 1 ? "text-[#1677FF]" : "text-slate-200 group-hover:text-blue-300")} />
                    </div>
                    <div className="flex-1 min-w-0 pr-4">
                       <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                          <span className="text-[9px] font-mono font-black text-[#00000040] bg-[#F5F5F5] px-1.5 py-0.5 rounded tracking-tighter">文稿 ID: {1000 + i}</span>
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[9px] font-black tracking-widest uppercase",
                            i === 1 ? "bg-[#1677FF] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20" : "bg-[#E6F4FF] text-[#1677FF] border border-blue-100"
                          )}>匹配得分: {i === 1 ? '100%' : `${99 - i}.42%`}</span>
                          <span className="text-[10px] font-bold text-[#00000040] flex items-center gap-1.5 border border-[#F0F0F0] px-2 rounded-full">
                             <Globe size={10} /> 澎湃新闻 - 系统自动汇聚
                          </span>
                       </div>
                       <h5 className={cn(
                         "font-bold tracking-tight leading-snug truncate group-hover:text-[#1677FF] transition-colors duration-300",
                         i === 1 ? "text-[#000000D9] text-[16px]" : "text-[#000000D9]"
                       )}>
                          {i === 2 && '【内容精选】'} 归墟内容库全球搜索能力大幅度增强，查重模型准确率刷新行业记录，性能突破千万级并发支持
                       </h5>
                       <div className="flex items-center gap-6 pt-3">
                          <div className="flex items-center gap-1.5 text-[10px] text-[#00000040] font-bold bg-[#FAFAFA] px-2 py-0.5 rounded-[6px] border border-[#F0F0F0]">
                             <FileClock size={12} className="text-slate-300" /> {group?.updateTime}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-[#00000073] font-black tracking-tighter italic">
                             <CheckCircle2 size={12} className="text-[#52C41A]" /> 质量得分: {i === 1 ? '98' : '92'}
                          </div>
                          {i === 2 && (
                             <div className="flex items-center gap-1.5 text-[10px] text-[#1677FF] font-black italic bg-[#E6F4FF]/50 px-2 py-0.5 rounded-full border border-blue-100 animate-pulse">
                                <Sparkles size={10} /> 识别到核心增量结论 (+12%)
                             </div>
                          )}
                       </div>
                    </div>
                    <div className="self-center flex flex-col gap-2">
                       <button className={cn(
                         "p-2.5 rounded-[8px] transition-all border shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] flex items-center justify-center",
                         i === 1 ? "bg-[#1677FF] text-white border-blue-700 cursor-default" : "bg-white text-[#00000040] hover:text-[#1677FF] border-[#F0F0F0] hover:border-blue-200 active:scale-90"
                       )} title={i === 1 ? "当前主稿" : "设为主稿"}>
                          <Crown size={16} />
                       </button>
                       <button className="p-2.5 rounded-[8px] bg-white text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] transition-all border border-[#F0F0F0] hover:border-rose-200 active:scale-90 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" title="移出此组">
                          <Trash2 size={16} />
                       </button>
                    </div>
                  </div>
               </div>
             ))}
             <button className="w-full py-4 bg-[#FAFAFA] border-2 border-dashed border-[#F0F0F0] rounded-[2rem] text-[14px] font-bold text-[#00000040] hover:border-blue-200 hover:text-[#1677FF] hover:bg-[#E6F4FF]/30 transition-all duration-300 shadow-inner group">
                <span className="flex items-center justify-center gap-2 group-hover:scale-105 transition-transform">
                   探索此组下的隐藏相似项 (余下的 8 个) <ChevronDown size={16} />
                </span>
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="flex items-center gap-3">
             <div className="p-2 bg-[#1677FF] text-white rounded-[8px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20">
                <Copy size={24} />
             </div>
             <h1 className="text-2xl font-bold text-[#000000D9] tracking-tight">相似内容中心</h1>
          </div>
          <p className="text-[14px] text-[#00000073] mt-1.5 font-medium">全局重复稿件智能聚合管理、多维策略推选与全链路推送分发管控</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
           <button onClick={() => setView('tester')} className="flex-1 sm:flex-none px-5 py-2.5 bg-slate-900 text-white rounded-[8px] font-bold shadow-xl shadow-slate-900/10 hover:translate-y-[-2px] transition-all text-[14px] flex items-center justify-center gap-2.5 active:scale-95 group">
              <Bot size={18} className="group-hover:rotate-12 transition-transform" />
              <span>仿真测试实验室</span>
           </button>
           <button onClick={() => setView('config')} className="flex-1 sm:flex-none px-5 py-2.5 bg-[#1677FF] text-white rounded-[8px] font-bold shadow-xl shadow-blue-500/30 hover:bg-blue-700 hover:translate-y-[-2px] transition-all text-[14px] flex items-center justify-center gap-2.5 active:scale-95 group">
              <Settings size={18} className="group-hover:rotate-90 transition-transform duration-500" />
              <span>查重策略中枢</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-6">
          <div className="card-base p-6 bg-white border border-[#F0F0F0] col-span-1 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <h4 className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-6 border-b border-[#F0F0F0] pb-2 flex items-center justify-between">
              全域运行仪表板 <BarChart3 size={12} />
            </h4>
            <div className="space-y-6">
               {[
                 { label: '查重系统扫描覆盖', value: '99.9%', trend: '运行正常', color: 'text-[#1677FF]', bg: 'bg-[#E6F4FF]/50' },
                 { label: '当日拦截重复内容', value: '4,528', trend: '+18%', color: 'text-[#FF4D4F]', bg: 'bg-[#FFF2F0]/50' },
                 { label: '流量载量缩减率', value: '72%', trend: '极佳', color: 'text-[#52C41A]', bg: 'bg-[#F6FFED]/50' },
               ].map((stat, i) => (
                  <div key={i} className={cn("p-4 rounded-[12px] border border-transparent hover:border-[#F0F0F0] transition-all", stat.bg)}>
                    <p className="text-[9px] font-black text-[#00000073] uppercase tracking-[0.1em] mb-1.5">{stat.label}</p>
                    <div className="flex justify-between items-baseline">
                      <p className={cn("text-2xl font-black italic tracking-tighter", stat.color)}>{stat.value}</p>
                      <span className="text-[10px] font-black text-[#00000040] tracking-tighter">{stat.trend}</span>
                    </div>
                  </div>
               ))}
            </div>
            <div className="mt-6 pt-6 border-t border-[#F0F0F0]">
               <div className="flex items-center gap-2 p-3 bg-slate-900 rounded-[12px] text-white group cursor-pointer hover:bg-[#1677FF] transition-colors">
                  <Bot size={16} className="text-blue-400 group-hover:text-white" />
                  <span className="text-[10px] font-black uppercase tracking-widest">查看 AI 聚类分析报告</span>
                  <ChevronRight size={14} className="ml-auto opacity-40" />
               </div>
            </div>
          </div>

          <div 
            onClick={() => {
              setView('config');
              setActiveTab('push');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="card-base p-7 bg-white border border-[#F0F0F0] rounded-[2.5rem] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] relative overflow-hidden group cursor-pointer hover:border-[#1677FF] hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500"
          >
             <div className="absolute top-0 right-0 w-24 h-24 bg-[#E6F4FF] rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-100 transition-all duration-700"></div>
             <div className="flex items-center gap-2 text-[#00000040] mb-4 border-b border-slate-50 pb-2">
                <ShieldCheck size={16} className="group-hover:text-[#1677FF] transition-colors" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">当前执行模式</h4>
                <span className="ml-auto text-[8px] font-black text-[#1677FF] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 uppercase"> 点击配置 <Settings size={10} /></span>
             </div>
             <div className="relative z-10 space-y-4">
                <p className="text-2xl font-black italic tracking-tighter text-[#000000D9] leading-none group-hover:text-[#1677FF] transition-colors">
                   {pushMode === 'STRICT' ? '严格去重' : 
                    pushMode === 'BATCH' ? '增量推送模式 (BATCH)' : 
                    pushMode === 'DIVERSITY' ? '信源多样性模式 (DIVERSITY)' : '时间衰减限制 (TIME)'}
                </p>
                <div className="p-2.5 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
                   <p className="text-[12px] text-[#00000073] leading-relaxed font-medium italic">
                      {pushMode === 'STRICT' ? '“系统正执行物理过滤：对于语义重合度高于 85% 的稿件，仅允许最高信源权重的主稿进行分发曝光。”' : 
                       pushMode === 'BATCH' ? '“系统正执行增量检测：当新稿件含有超过 20% 的非重复关键信息点时，将打破聚合限制进行分发。”' : 
                       pushMode === 'DIVERSITY' ? '“系统正执行视角互补：允许同一事件下至多 3 篇来自不同立场或维度的稿件同时生效。”' : 
                       '“系统正执行窗口冷却：同一组内的内容在 12 小时内不分发第二篇，确保用户获取信息的节奏有序。”'}
                   </p>
                </div>
             </div>
          </div>
        </div>

        <div className="card-base md:col-span-3 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
          <div className="p-6 border-b border-[#F0F0F0] flex items-center gap-4 bg-white sticky top-0 z-20">
             <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00000040] group-focus-within:text-[#1677FF] transition-colors" size={16} />
                <input type="text" placeholder="按内容标题、主稿ID（如 1821962556248613245）或相似组ID（GRP-XXX）进行全局检索..." className="w-full pl-12 pr-4 py-3 bg-[#FAFAFA] border border-transparent rounded-[12px] text-[14px] outline-none focus:bg-white focus:ring-4 focus:ring-[#1677FF]/10 focus:border-[#1677FF] transition-all font-medium" />
             </div>
             <div className="flex gap-2">
               <button className="flex items-center gap-2 text-[12px] font-black text-[#00000073] bg-white border border-[#F0F0F0] px-5 py-3 rounded-[12px] hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] active:scale-95 uppercase tracking-widest">
                  批量处理
               </button>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA]/50">
                  <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-[0.2em] whitespace-nowrap italic">标题</th>
                  <th className="px-6 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-[0.2em] text-center whitespace-nowrap">重复数量</th>
                  <th className="px-6 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-[0.2em] whitespace-nowrap">状态</th>
                  <th className="px-6 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-[0.2em] whitespace-nowrap">主稿选择策略</th>
                  <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-[0.2em] text-right whitespace-nowrap">最新稿件发布时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {similarityGroups.map((group) => (
                  <tr key={group.id} className="hover:bg-[#E6F4FF]/30 transition-all cursor-pointer group/row" onClick={() => setSelectedGroupId(group.id)}>
                    <td className="px-8 py-6 whitespace-nowrap">
                       <div className="space-y-1.5">
                          <p className="text-[14px] font-bold text-[#000000D9] truncate max-w-[340px] group-hover/row:text-[#1677FF] transition-colors leading-tight">{group.mainTitle}</p>
                          <div className="flex items-center gap-3">
                             <span className="text-[9px] text-[#00000040] font-black font-mono italic tracking-tight bg-[#F5F5F5] px-1.5 py-0.5 rounded leading-none">ID: {group.id}</span>
                             <span className="w-1 h-1 rounded-full bg-[#00000040]"></span>
                             <span className="text-[9px] font-black text-[#00000040] uppercase tracking-tighter">核心实体 ID: {group.mainContentId}</span>
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-6 text-center whitespace-nowrap">
                       <div className="flex flex-col items-center gap-1.5">
                          <span className="text-2xl font-black text-[#000000D9] leading-none font-mono tracking-tighter">{group.count}</span>
                          <span className="text-[9px] text-[#FF4D4F] font-black italic bg-[#FFF2F0] px-2 py-0.5 rounded-full border border-[#FFCCC7] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] shadow-rose-500/10">匹配度 {group.maxSimilarity}%</span>
                       </div>
                    </td>
                    <td className="px-6 py-6 whitespace-nowrap">
                       <div className="space-y-2">
                          <span className={cn(
                            "px-2.5 py-1 rounded-[6px] text-[10px] font-black border uppercase tracking-tighter inline-block shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]",
                            group.type === '完全重复' ? "bg-[#FF4D4F] text-white border-rose-700" : "bg-[#FA8C16] text-white border-amber-600"
                          )}>{group.type}</span>
                          <p className="text-[10px] text-[#00000073] font-bold italic whitespace-normal max-w-[160px] leading-relaxed opacity-70">判定依据：{group.reason}</p>
                       </div>
                    </td>
                    <td className="px-6 py-6 whitespace-nowrap">
                       <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                             <Crown size={12} className="text-[#1677FF]" />
                             <span className="text-[14px] font-black text-[#000000D9] tracking-tight underline decoration-blue-200 decoration-2 underline-offset-4">{group.strategy}</span>
                          </div>
                          <p className="text-[10px] text-[#00000040] truncate max-w-[150px] font-bold italic pl-5">{group.selectionReason}</p>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right whitespace-nowrap">
                       <div className="flex flex-col items-end gap-1.5">
                          <div className="flex items-center justify-end gap-2 text-[10px] text-[#00000073] font-black font-mono bg-[#FAFAFA] px-2 py-1 rounded-[6px] border border-[#F0F0F0]">
                             <Clock size={10} className="text-slate-300" /> {group.updateTime}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-black text-[#1677FF] group-hover/row:translate-x-1.5 transition-transform duration-300 uppercase tracking-widest">
                             管理组详情 <ChevronRight size={14} className="text-blue-400" />
                          </div>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-8 mt-4 border-t border-slate-50 bg-[#FAFAFA]/30 flex justify-between items-center rounded-b-3xl">
             <p className="text-[12px] text-[#00000040] font-bold italic">显示 2 个相似内容组 • 已优化覆盖率: 99.4%</p>
             <div className="flex items-center gap-1">
                {[1, 2, 3].map(i => (
                  <button key={i} className={cn("w-8 h-8 rounded-[8px] text-[12px] font-black transition-all", i === 1 ? "bg-slate-900 text-white" : "hover:bg-[#E8E8E8] text-[#00000040]")}>{i}</button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
