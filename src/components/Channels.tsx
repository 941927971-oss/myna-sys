import React from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Globe, 
  Zap, 
  Rss, 
  Edit, 
  Trash2, 
  Settings, 
  ShieldCheck, 
  Calendar,
  ChevronRight,
  TrendingUp,
  Activity,
  ArrowLeft,
  Copy,
  PauseCircle,
  PlayCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import ChannelManagement from './haina/ChannelManagement';

const initialChannels = [
  { 
    id: 1, 
    name: '抖音官方API', 
    type: 'api', 
    platform: '短视频', 
    freq: 30, 
    status: 'enabled', 
    lastSync: '2024-11-13 20:46', 
    successRate: 98.5,
    desc: '直接对接抖音官方内容分发API，支持高并发数据同步。',
    totalCount: 1245023,
    avgLatency: '1.2s'
  },
  { 
    id: 2, 
    name: '微博爬虫集群', 
    type: 'crawler', 
    platform: '社交', 
    freq: 15, 
    status: 'enabled', 
    lastSync: '2024-11-13 20:50', 
    successRate: 92.1,
    desc: '分布式爬虫阵列，通过多个IP节点动态抓取微博热搜及特定博主动态。',
    totalCount: 856000,
    avgLatency: '3.5s'
  },
  { 
    id: 3, 
    name: '新浪新闻RSS', 
    type: 'rss', 
    platform: '新闻', 
    freq: 60, 
    status: 'disabled', 
    lastSync: '2024-11-12 18:30', 
    successRate: 100,
    desc: '基于标准RSS协议的新闻源订阅，实时性极高且内容规范。',
    totalCount: 45200,
    avgLatency: '0.5s'
  },
  { 
    id: 4, 
    name: '手动编辑录入', 
    type: 'manual', 
    platform: '全平台', 
    freq: 0, 
    status: 'enabled', 
    lastSync: '2024-11-13 15:20', 
    successRate: 100,
    desc: '运营人员手动上传及录入的内容，支持本地文件批量导入。',
    totalCount: 1200,
    avgLatency: '-'
  },
];

type ViewState = { type: 'list' } | { type: 'detail', id?: number };

const TypeIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'api': return <Zap size={18} className="text-[#1677FF]" />;
    case 'crawler': return <Globe size={18} className="text-indigo-500" />;
    case 'rss': return <Rss size={18} className="text-orange-500" />;
    default: return <Edit size={18} className="text-[#00000073]" />;
  }
};

export default function Channels() {
  const [channels, setChannels] = React.useState(initialChannels);
  const [view, setView] = React.useState<ViewState>({ type: 'list' });
  const [activeMenu, setActiveMenu] = React.useState<number | null>(null);

  const handleDelete = (id: number) => {
    if (confirm('确定要删除该信源吗？')) {
      setChannels(prev => prev.filter(c => c.id !== id));
    }
  };

  const toggleStatus = (id: number) => {
    setChannels(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === 'enabled' ? 'disabled' : 'enabled' } : c
    ));
  };

  if (view.type === 'detail') {
    const channel = channels.find(c => c.id === view.id);
    return (
      <ChannelManagement 
        channelId={view.id} 
        channelName={channel?.name}
        onBack={() => setView({ type: 'list' })} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">来源渠道管理</h1>
          <p className="text-[14px] text-[#00000073] mt-1">采集信源全生命周期监控与自动化策略配置</p>
        </div>
        <button 
          onClick={() => setView({ type: 'detail' })}
          className="w-full sm:w-auto bg-[#1677FF] hover:bg-blue-700 text-white px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20"
        >
          <Plus size={18} />
          <span>添加渠道</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        <div className="xl:col-span-3 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-white p-2 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
              <input 
                type="text" 
                placeholder="搜索渠道名称" 
                className="w-full pl-12 pr-4 py-2 bg-[#FAFAFA] border border-transparent rounded-[8px] text-[14px] focus:bg-white focus:border-[#1677FF] transition-all outline-none"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pr-2">
              <button className="p-2 text-[#00000040] hover:text-[#000000D9] hover:bg-[#F5F5F5] rounded-[6px] transition-all"><Filter size={18} /></button>
            </div>
          </div>

          {/* Grid View */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {channels.map((channel) => (
                <motion.div 
                  key={channel.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative bg-white border border-[#F0F0F0] rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Status Bar */}
                  <div className={cn(
                    "absolute top-0 left-0 w-full h-1",
                    channel.status === 'enabled' ? "bg-[#52C41A]" : "bg-[#00000040]"
                  )} />

                  <div className="p-6 space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-[#FAFAFA] rounded-[12px] group-hover:bg-[#E6F4FF] transition-colors">
                          <TypeIcon type={channel.type} />
                        </div>
                        <div>
                          <h3 className="font-black text-[#000000D9] mb-0.5 group-hover:text-[#1677FF] transition-colors">{channel.name}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00000040]">{channel.platform}</span>
                            <span className="w-1 h-1 bg-[#E8E8E8] rounded-full" />
                            <span className="text-[10px] items-center gap-1 flex font-mono text-[#00000073]">
                              <Activity size={10} />
                              {channel.freq > 0 ? `${channel.freq}m` : '手动'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(activeMenu === channel.id ? null : channel.id);
                          }}
                          className={cn(
                            "p-2 rounded-[8px] transition-all",
                            activeMenu === channel.id ? "bg-slate-900 text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]" : "text-[#00000040] hover:bg-[#F5F5F5] hover:text-[#000000D9]"
                          )}
                        >
                          <MoreVertical size={18} />
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                          {activeMenu === channel.id && (
                            <>
                              <div 
                                className="fixed inset-0 z-40" 
                                onClick={() => setActiveMenu(null)}
                              />
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                className="absolute right-0 top-12 w-48 bg-white border border-[#F0F0F0] rounded-[12px] shadow-2xl z-50 py-2 overflow-hidden"
                              >
                                <button 
                                  onClick={() => setView({ type: 'detail', id: channel.id })}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-[14px] text-[#00000073] hover:bg-[#FAFAFA] hover:text-[#1677FF] transition-colors"
                                >
                                  <Edit size={16} />
                                  <span>查看详情/编辑</span>
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-2 text-[14px] text-[#00000073] hover:bg-[#FAFAFA] hover:text-[#1677FF] transition-colors">
                                  <Copy size={16} />
                                  <span>复制配置</span>
                                </button>
                                <button 
                                  onClick={() => toggleStatus(channel.id)}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-[14px] text-[#00000073] hover:bg-[#FAFAFA] hover:text-[#1677FF] transition-colors"
                                >
                                  {channel.status === 'enabled' ? <PauseCircle size={16} /> : <PlayCircle size={16} />}
                                  <span>{channel.status === 'enabled' ? '临时禁用' : '激活信源'}</span>
                                </button>
                                <div className="h-px bg-[#F5F5F5] my-1" />
                                <button 
                                  onClick={() => handleDelete(channel.id)}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-[14px] text-[#FF4D4F] hover:bg-[#FFF2F0] transition-colors"
                                >
                                  <Trash2 size={16} />
                                  <span>彻底删除</span>
                                </button>
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <p className="text-[12px] text-[#00000073] leading-relaxed line-clamp-2">
                      {channel.desc}
                    </p>

                    <div className="grid grid-cols-2 gap-4 pb-2 border-b border-slate-50">
                      <div>
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">累积入库</p>
                        <p className="text-[18px] font-black text-[#000000D9] font-mono tracking-tight">
                          {channel.totalCount.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">同步成功率</p>
                        <div className="flex items-center gap-2">
                          <p className="text-[18px] font-black text-[#000000D9] font-mono tracking-tight">
                            {channel.successRate}%
                          </p>
                          <TrendingUp size={14} className="text-[#52C41A]" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          channel.status === 'enabled' ? "bg-[#52C41A]" : "bg-[#00000040] shadow-[0_0_8px_rgba(0,0,0,0.1)]"
                        )} />
                        <span className="text-[10px] font-bold text-[#00000040] uppercase tracking-widest">
                          {channel.status === 'enabled' ? '运行中' : '休息中'}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#00000040] font-mono italic">
                        Last: {channel.lastSync}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          <div className="card-base p-6 bg-white border border-[#F0F0F0] rounded-[2.5rem] space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E6F4FF] blur-[60px] rounded-full group-hover:bg-blue-100 transition-all" />
            <h4 className="text-[12px] font-black uppercase tracking-[0.2em] text-[#00000040]">实时健康度</h4>
            <div className="space-y-4 relative z-10">
              {[
                { label: '系统总体成功率', value: '96.8%', trend: '+0.5%' },
                { label: '每分钟抓取数', value: '42k', trend: '+12%' },
                { label: '活跃爬虫节点', value: '128', trend: 'Normal' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-end border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-[10px] font-bold text-[#00000040] mb-1">{stat.label}</p>
                    <p className="text-2xl font-black text-[#000000D9] font-mono tracking-tight">{stat.value}</p>
                  </div>
                  <span className="text-[10px] font-bold text-[#52C41A] bg-[#F6FFED] px-2 py-1 rounded-[6px] border border-[#B7EB8F]">{stat.trend}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-6 space-y-4">
            <h4 className="text-[12px] font-black uppercase tracking-widest text-[#00000040]">操作指南</h4>
            <div className="space-y-3">
              <div className="flex gap-3 text-[12px] leading-relaxed text-[#00000073]">
                <ShieldCheck size={16} className="text-[#1677FF] shrink-0" />
                <p>建议为高频信源单独配置认证 Token，避免触发平台反爬保护。</p>
              </div>
              <div className="p-3 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] flex items-center justify-between group cursor-pointer">
                <span className="text-[10px] font-bold text-[#00000073]">查看 API 文档</span>
                <ChevronRight size={14} className="text-[#00000040] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

