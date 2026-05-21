import React from 'react';
import { 
  BarChart4, 
  TrendingUp, 
  Award, 
  Share2, 
  ArrowUpRight, 
  ArrowDownRight,
  Globe,
  PieChart as PieChartIcon,
  Calendar,
  Download,
  ChevronDown
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { cn } from '../../lib/utils';

const overviewStats = [
  { label: '累计分发稿件', v: '1,542,890', trend: 12.5 },
  { label: '渠道总展现', v: '85.4M', trend: 5.2 },
  { label: '累计互动 (点赞/评)', v: '4.2M', trend: -2.1 },
  { label: '平均转化率', v: '4.85%', trend: 0.8 },
];

const dailyTrendData = [
  { date: '11-07', haina: 4500, guixu: 4400, qianchuan: 4200 },
  { date: '11-08', haina: 5200, guixu: 5100, qianchuan: 4800 },
  { date: '11-09', haina: 4800, guixu: 4700, qianchuan: 4500 },
  { date: '11-10', haina: 6100, guixu: 5900, qianchuan: 5600 },
  { date: '11-11', haina: 5500, guixu: 5400, qianchuan: 5100 },
  { date: '11-12', haina: 7200, guixu: 6900, qianchuan: 6500 },
  { date: '11-13', haina: 6800, guixu: 6500, qianchuan: 6200 },
];

const platformPerformance = [
  { name: '今日头条', views: 45000000, ctr: '2.5%', cost: 0.45, color: '#3b82f6' },
  { name: '微信公众号', views: 8500000, ctr: '8.2%', cost: 1.25, color: '#52c41a' },
  { name: '抖音', views: 25000000, ctr: '1.8%', cost: 0.85, color: '#0f172a' },
  { name: '微博', views: 5400000, ctr: '0.9%', cost: 0.22, color: '#ff4d4f' },
  { name: '百家号', views: 3200000, ctr: '1.2%', cost: 0.15, color: '#2563eb' },
  { name: '大鱼号', views: 2800000, ctr: '1.1%', cost: 0.12, color: '#fa8c16' },
];

export default function QianchuanStatistics() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9] leading-tight">效果统计分析</h1>
          <p className="text-[14px] text-[#00000073] mt-1">深度洞察内容分发链路的各环节数据表现与初步渠道投产比</p>
        </div>
        <div className="flex gap-3">
           <div className="flex items-center gap-2 px-4 py-2 bg-white border border-[#F0F0F0] rounded-[8px] cursor-pointer hover:bg-[#FAFAFA] transition-all">
              <Calendar size={14} className="text-[#00000040]" />
              <span className="text-[12px] font-bold text-[#00000073]">2024-11-01 至 2024-11-13</span>
              <ChevronDown size={14} className="text-slate-300" />
           </div>
           <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-[8px] text-[12px] font-bold shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-900/10 hover:bg-slate-800 transition-all">
              <Download size={14} />
              <span>下载分析报告</span>
           </button>
        </div>
      </div>

      {/* Grid Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {overviewStats.map((stat, idx) => (
           <div key={idx} className="card-base p-6 bg-white flex flex-col gap-2 group transition-all hover:border-[#1677FF]">
              <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">{stat.label}</span>
              <div className="flex items-baseline gap-2">
                 <h2 className="text-2xl font-black text-[#000000D9] tracking-tighter">{stat.v}</h2>
                 <div className={cn(
                   "flex items-center text-[10px] font-black",
                   stat.trend > 0 ? "text-[#52C41A]" : "text-[#FF4D4F]"
                 )}>
                    {stat.trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {Math.abs(stat.trend)}%
                 </div>
              </div>
              <div className="mt-2 h-1 w-full bg-[#FAFAFA] rounded-full overflow-hidden">
                 <div className={cn(
                   "h-full rounded-full transition-all duration-1000",
                   stat.trend > 0 ? "bg-[#52C41A]" : "bg-[#FF4D4F]"
                 )} style={{ width: '40%' }}></div>
              </div>
           </div>
         ))}
      </div>

      {/* Processing vs Distribution Trend */}
      <div className="card-base p-10">
         <div className="flex justify-between items-center mb-10">
            <div>
               <h3 className="text-xl font-bold text-[#000000D9] tracking-tight">全链路流量流转趋势</h3>
               <p className="text-[12px] text-[#00000040] mt-1">对比 Haina 入库、Guixu 加工、Qianchuan 分发的实时流水总量</p>
            </div>
            <div className="flex gap-6">
               <LegendItem label="海纳入库" color="#52c41a" />
               <LegendItem label="归墟加工" color="#3b82f6" />
               <LegendItem label="千川分发" color="#6366f1" />
            </div>
         </div>
         <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={dailyTrendData}>
                  <defs>
                    <linearGradient id="colorHaina" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#52c41a" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#52c41a" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorGuixu" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorQianchuan" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 600}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 600}} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="haina" stroke="#52c41a" strokeWidth={3} fillOpacity={1} fill="url(#colorHaina)" />
                  <Area type="monotone" dataKey="guixu" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorGuixu)" />
                  <Area type="monotone" dataKey="qianchuan" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorQianchuan)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
         {/* Top Platforms */}
         <div className="card-base p-8">
            <h3 className="text-[18px] font-bold text-[#000000D9] mb-8 flex items-center gap-2">
               <Globe size={20} className="text-[#1677FF]" />
               渠道价值评估分析
            </h3>
            <div className="space-y-6">
               {platformPerformance.map((item, idx) => (
                 <div key={idx} className="group">
                    <div className="flex justify-between items-end mb-3">
                       <div className="flex flex-col">
                          <span className="text-[14px] font-black text-[#000000D9]">{item.name}</span>
                          <span className="text-[10px] text-[#00000040] font-bold uppercase tracking-tighter">平均点击率: {item.ctr}</span>
                       </div>
                       <div className="flex flex-col items-end">
                          <span className="text-[12px] font-mono font-bold text-[#00000073]">{(item.views/1000000).toFixed(1)}M 浏览</span>
                          <span className="text-[9px] font-black text-[#52C41A] uppercase tracking-widest italic">成功率: 99.8%</span>
                       </div>
                    </div>
                    <div className="h-2 w-full bg-[#FAFAFA] rounded-full overflow-hidden relative border border-[#F0F0F0]">
                       <div className="h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.3)]" style={{ width: `${60 + (platformPerformance.length - idx) * 5}%`, backgroundColor: item.color }}></div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Efficiency Stats */}
         <div className="card-base p-8 flex flex-col">
            <h3 className="text-[18px] font-bold text-[#000000D9] mb-8 flex items-center gap-2">
               <TrendingUp size={20} className="text-indigo-600" />
               处理效率漏斗
            </h3>
            <div className="flex-1 flex flex-col justify-between items-center py-4">
               <FunnelStep label="海纳已获取全文" val="12,580" color="bg-[#52C41A]" width="w-full" />
               <div className="h-6 flex items-center justify-center opacity-20"><ArrowDownRight size={14} className="rotate-45" /></div>
               <FunnelStep label="归墟质量分通过" val="11,245" color="bg-[#1677FF]" width="w-[85%]" />
               <div className="h-6 flex items-center justify-center opacity-20"><ArrowDownRight size={14} className="rotate-45" /></div>
               <FunnelStep label="千川分发执行中" val="10,890" color="bg-indigo-500" width="w-[75%]" />
               <div className="h-6 flex items-center justify-center opacity-20"><ArrowDownRight size={14} className="rotate-45" /></div>
               <FunnelStep label="回访互动判定" val="6,245" color="bg-slate-900" width="w-[50%]" />
            </div>
         </div>
      </div>
    </div>
  );
}

const LegendItem = ({ label, color }: any) => (
  <div className="flex items-center gap-2">
     <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
     <span className="text-[10px] font-black text-[#00000040] font-mono tracking-widest uppercase">{label}</span>
  </div>
);

const FunnelStep = ({ label, val, color, width }: any) => (
  <div className={cn("relative p-4 rounded-[12px] flex items-center justify-between shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-transform hover:scale-[1.02]", color, width)}>
     <span className="text-[12px] font-black text-white/70 uppercase tracking-widest">{label}</span>
     <span className="text-[18px] font-black text-white font-mono">{val}</span>
  </div>
);
