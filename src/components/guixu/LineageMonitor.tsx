import React from 'react';
import { 
  Zap, 
  Database, 
  Share2, 
  Activity, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Search,
  Filter,
  ChevronLeft,
  Calendar
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { cn } from '../../lib/utils';

const latencyData = [
  { time: '10:00', haina: 0.5, guixu: 2.1, qianchuan: 1.2 },
  { time: '12:00', haina: 0.7, guixu: 4.8, qianchuan: 1.5 },
  { time: '14:00', haina: 0.6, guixu: 2.5, qianchuan: 1.1 },
  { time: '16:00', haina: 1.2, guixu: 3.2, qianchuan: 1.8 },
];

const allAlerts = [
  { id: 1, node: 'Guixu-Engine-A2', msg: '分值计算逻辑触发 CPU 软限制阀值 (85%)', time: '2024-11-13 14:20:12', level: 'warning', category: '计算' },
  { id: 2, node: 'Kafka-Consumer-G1', msg: '消费滞后时间上升至 0.5s，请检查该分区负载', time: '2024-11-13 14:15:05', level: 'low', category: '中间件' },
  { id: 3, node: 'ES-Cluster-Write', msg: '磁盘 IOPS 达到物理上限，入库排队中', time: '2024-11-13 13:58:20', level: 'warning', category: '存储' },
  { id: 4, node: 'Haina-Crawler-04', msg: '代理池可用数低于 10%，请求成功率下降', time: '2024-11-13 10:30:00', level: 'warning', category: '采集' },
  { id: 5, node: 'Qianchuan-Auth', msg: '微信 API Token 刷新失败，正在重试', time: '2024-11-13 09:15:42', level: 'high', category: '同步' },
  { id: 6, node: 'Guixu-Model-V2', msg: '相似度识别模型加载内存占用过高', time: '2024-11-13 08:45:10', level: 'medium', category: '计算' },
  { id: 7, node: 'Kafka-Broker-2', msg: '网络分区抖动，心跳包偶发丢失', time: '2024-11-12 23:10:00', level: 'low', category: '中间件' },
];

export default function LineageMonitor() {
  const [viewMode, setViewMode] = React.useState<'summary' | 'all-alerts'>('summary');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterType, setFilterType] = React.useState('全部');

  if (viewMode === 'all-alerts') {
    const filteredAlerts = allAlerts.filter(a => 
      (a.msg.includes(searchQuery) || a.node.includes(searchQuery)) && 
      (filterType === '全部' || a.category === filterType)
    );

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setViewMode('summary')}
            className="p-2 hover:bg-[#F5F5F5] rounded-[8px] text-[#00000073] transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">全部告警记录</h1>
            <p className="text-[14px] text-[#00000073] mt-1">查看系统链路中产生的所有历史告警与异常日志</p>
          </div>
        </div>

        <div className="card-base flex flex-col min-h-[600px]">
          <div className="p-4 border-b border-[#F0F0F0] flex flex-wrap gap-4 items-center bg-[#FAFAFA]/30">
            <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
              <input 
                type="text" 
                placeholder="搜索关键词或节点..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] cursor-pointer">
              <Calendar size={16} />
              <span>选择日期范围</span>
            </div>
            <select 
              className="bg-white border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] outline-none"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option>全部</option>
              <option>采集</option>
              <option>计算</option>
              <option>存储</option>
              <option>中间件</option>
              <option>同步</option>
            </select>
          </div>

          <div className="overflow-x-auto flex-1 p-6">
            <div className="space-y-4">
              {filteredAlerts.length > 0 ? filteredAlerts.map((alert) => (
                <div key={alert.id} className={cn(
                  "p-4 rounded-[8px] border flex items-start gap-4 transition-all hover:bg-[#FAFAFA]",
                  alert.level === 'high' ? "bg-[#FFF2F0] border-[#FFCCC7]" :
                  alert.level === 'warning' ? "bg-[#FFFBE6] border-[#FFE58F]" : "bg-[#E6F4FF] border-blue-100"
                )}>
                  <div className={cn(
                    "p-2 rounded-[6px] shrink-0",
                    alert.level === 'high' ? "bg-[#FF4D4F] text-white" :
                    alert.level === 'warning' ? "bg-[#FA8C16] text-white" : "bg-[#1677FF] text-white"
                  )}>
                    <AlertCircle size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#00000040]">{alert.node}</span>
                        <span className="px-1.5 py-0.5 rounded bg-white text-[10px] font-bold text-[#00000073] border border-[#F0F0F0]">{alert.category}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#00000040]">{alert.time}</span>
                    </div>
                    <p className="text-[14px] font-bold text-[#000000D9] mt-1">{alert.msg}</p>
                  </div>
                </div>
              )) : (
                <div className="h-64 flex flex-col items-center justify-center text-[#00000040] gap-2">
                  <Search size={48} className="opacity-20" />
                  <p className="text-[14px]">未找到相关告警记录</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">链路监控</h1>
          <p className="text-[14px] text-[#00000073] mt-1">展示内容在“海纳 → 归墟 → 千川”之间的实时流转状态与性能监控数据</p>
        </div>
      </div>

      {/* Real-time Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard label="Kafka 消费偏移量" val="452,104" status="normal" sub="Lag: 0.02s" />
        <StatusCard label="ES 写入延迟" val="12ms" status="normal" sub="平均检索耗时" />
        <StatusCard label="处理延迟告警" val="2" status="warning" sub="归墟计算瓶颈(Node-A2)" />
        <StatusCard label="今日同步成功率" val="99.98%" status="normal" sub="千川渠道全量连通" />
      </div>

      {/* Pipeline Visualizer */}
      <div className="card-base p-10 bg-white border-2 border-slate-50">
        <h3 className="text-[12px] font-black text-[#00000040] uppercase tracking-widest mb-12">实时链路拓扑</h3>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0 relative">
          
          <MonitorNode 
            label="海纳" 
            desc="内容源获取层" 
            icon={Zap} 
            color="emerald" 
            metrics={[{ l: 'TPS', v: '1.2k/s' }, { l: '错误数', v: '0' }]} 
          />

          <LinkArrow active />

          <MonitorNode 
            label="归墟" 
            desc="质量评分与加工" 
            icon={Database} 
            color="blue" 
            metrics={[{ l: '延迟', v: '2.5s' }, { l: 'CPU占用', v: '68%' }]} 
            hasAlert
          />

          <LinkArrow active />

          <MonitorNode 
            label="千川" 
            desc="分发运营层" 
            icon={Share2} 
            color="indigo" 
            metrics={[{ l: '成功率', v: '99.9%' }, { l: '重试次数', v: '12' }]} 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-base p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
              <Clock size={18} className="text-[#1677FF]" />
              链路处理耗时 (耗时趋势)
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-[#52C41A] italic">平均值: 3.8s</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="haina" fill="#52c41a" radius={[4, 4, 0, 0]} barSize={30} stackId="a" />
                <Bar dataKey="guixu" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} stackId="a" />
                <Bar dataKey="qianchuan" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={30} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
              <Activity size={18} className="text-[#FF4D4F]" />
              最近告警记录
            </h3>
            <button 
              onClick={() => setViewMode('all-alerts')}
              className="text-[12px] font-bold text-[#1677FF] hover:underline"
            >
              查看全部
            </button>
          </div>
          <div className="space-y-4">
             {allAlerts.slice(0, 3).map((alert, idx) => (
               <div key={idx} className={cn(
                 "p-4 rounded-[8px] border flex items-start gap-4 transition-all hover:-translate-y-1 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]",
                 alert.level === 'warning' ? "bg-[#FFFBE6] border-[#FFE58F]" : "bg-[#E6F4FF] border-blue-100"
               )}>
                 <div className={cn(
                   "p-2 rounded-[6px]",
                   alert.level === 'warning' ? "bg-[#FA8C16] text-white" : "bg-[#1677FF] text-white"
                 )}>
                   <AlertCircle size={16} />
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-start">
                       <span className="text-[10px] font-black uppercase tracking-widest text-[#00000040]">{alert.node}</span>
                       <span className="text-[10px] font-mono font-bold text-[#00000040]">{alert.time}</span>
                    </div>
                    <p className="text-[14px] font-bold text-[#000000D9] mt-1">{alert.msg}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const StatusCard = ({ label, val, status, sub }: any) => (
  <div className="card-base p-6 bg-white flex flex-col gap-2">
    <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">{label}</span>
    <div className="flex items-end gap-2">
       <span className="text-2xl font-black text-[#000000D9] tracking-tight">{val}</span>
       <span className={cn(
         "text-[10px] font-bold pb-1",
         status === 'normal' ? "text-[#52C41A]" : "text-[#FA8C16]"
       )}>{status === 'normal' ? '正常' : '告警'}</span>
    </div>
    <p className="text-[12px] text-[#00000040] italic">📌 {sub}</p>
  </div>
);

const MonitorNode = ({ label, desc, icon: Icon, color, metrics, hasAlert }: any) => (
  <div className={cn(
    "w-64 p-6 rounded-3xl border-4 bg-white transition-all duration-500 hover:scale-105 hover:shadow-2xl z-10",
    color === 'emerald' ? "border-[#B7EB8F] hover:border-emerald-500 shadow-emerald-500/10" :
    color === 'blue' ? "border-blue-100 hover:border-[#1677FF] shadow-blue-500/10" :
    "border-indigo-100 hover:border-indigo-500 shadow-indigo-500/10",
    hasAlert && "ring-4 ring-rose-500/20 ring-offset-4 animate-pulse group border-rose-500"
  )}>
    <div className="flex justify-between items-start mb-6">
       <div className={cn(
         "p-3 rounded-[12px]",
         color === 'emerald' ? "bg-[#52C41A] text-white" :
         color === 'blue' ? "bg-[#1677FF] text-white" :
         "bg-indigo-500 text-white",
         hasAlert && "bg-[#FF4D4F]"
       )}>
          <Icon size={24} />
       </div>
       {hasAlert && <span className="text-[9px] font-black bg-[#FF4D4F] text-white px-2 py-1 rounded-full uppercase tracking-tighter">检测到问题</span>}
    </div>
    <div className="space-y-4">
       <div>
          <h4 className="text-[18px] font-black text-[#000000D9]">{label}</h4>
          <p className="text-[12px] text-[#00000040] font-medium">{desc}</p>
       </div>
       <div className="grid grid-cols-2 gap-3">
          {metrics.map((m: any, idx: number) => (
            <div key={idx} className="p-2 bg-[#FAFAFA] rounded-[6px]">
               <p className="text-[8px] font-black text-[#00000040] uppercase tracking-widest">{m.l}</p>
               <p className="text-[12px] font-black text-[#000000D9] font-mono">{m.v}</p>
            </div>
          ))}
       </div>
    </div>
  </div>
);

const LinkArrow = ({ active }: { active: boolean }) => (
  <div className="hidden lg:flex items-center flex-1 h-px bg-[#E8E8E8] relative group px-4">
     <div className={cn(
       "h-full bg-[#1677FF] shadow-[0_0_10px_rgba(59,130,246,0.6)] transition-all duration-1000",
       active ? "w-full animate-pulse" : "w-0"
     )} />
     <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center">
        <ArrowRight size={10} className="text-[#1677FF]" />
     </div>
  </div>
);
