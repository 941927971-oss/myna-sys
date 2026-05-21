import React from 'react';
import { Bot, ShieldAlert, CheckCircle2, AlertTriangle, Search, Filter, Microscope, Activity, TrendingUp, Fingerprint } from 'lucide-react';
import { cn } from '../../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const chartData = [
  { name: '04-23', detected: 45, risky: 12 },
  { name: '04-24', detected: 52, risky: 15 },
  { name: '04-25', detected: 48, risky: 8 },
  { name: '04-26', detected: 61, risky: 22 },
  { name: '04-27', detected: 55, risky: 14 },
  { name: '04-28', detected: 67, risky: 19 },
  { name: '04-29', detected: 42, risky: 7 },
];

const pieData = [
  { name: '涉政', value: 40, color: '#f43f5e' },
  { name: '低俗', value: 25, color: '#fa8c16' },
  { name: '广告', value: 20, color: '#3b82f6' },
  { name: '其它', value: 15, color: '#94a3b8' },
];

export default function AIReportView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center bg-white p-6 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[12px] bg-[#1677FF] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
            <Microscope size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">AI 辅助审校中心</h1>
            <p className="text-[14px] text-[#00000073] font-medium mt-1">基于大模型的实时内容安全扫描与风险量化分析</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-[8px] border border-[#F0F0F0] text-[14px] font-bold text-[#00000073] bg-white hover:bg-[#FAFAFA] transition-all">
            导出报告
          </button>
          <button className="px-4 py-2 rounded-[8px] bg-slate-900 text-white text-[14px] font-bold hover:bg-slate-800 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]">
            即时深度扫描
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 card-base p-6 bg-white">
          <div className="flex justify-between items-center mb-10">
             <div>
                <h3 className="font-bold text-[#000000D9]">风险拦截趋势</h3>
                <p className="text-[12px] text-[#00000040] mt-1">近 7 日 AI 内容安全检测数据概览</p>
             </div>
             <div className="flex gap-6">
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-[#1677FF]"></div>
                   <span className="text-[12px] text-[#00000073] font-medium">检测总量</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-[#FF4D4F]"></div>
                   <span className="text-[12px] text-[#00000073] font-medium">高风险拦截</span>
                </div>
             </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorDetected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="detected" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorDetected)" />
                  <Area type="monotone" dataKey="risky" stroke="#f43f5e" strokeWidth={3} fillOpacity={0} />
               </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6 bg-white">
           <h3 className="font-bold text-[#000000D9] mb-6">风险分布占比</h3>
           <div className="h-[240px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="space-y-3 mt-6">
              {pieData.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-[12px] text-[#00000073] font-medium">{item.name}</span>
                   </div>
                   <span className="text-[12px] font-bold text-[#000000D9]">{item.value}%</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="card-base bg-white">
         <div className="px-8 py-5 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-black text-[#000000D9] tracking-tight">AI 风险实时监控流</h3>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={14} />
               <input 
                 type="text" 
                 placeholder="快速过滤..." 
                 className="pl-9 pr-4 py-1.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[10px] focus:outline-none" 
               />
            </div>
         </div>
         <div className="divide-y divide-slate-50">
            {[
              { id: 'SC-8812', title: '《突发：某地区...》', platform: '机审拦截', reason: '存在误导性标题风险', risk: '高', score: 88, time: '2分钟前' },
              { id: 'SC-8813', title: '《2026年半导体...》', platform: '风险提醒', reason: '数据来源疑似过时，建议人工核实', risk: '中', score: 45, time: '12分钟前' },
              { id: 'SC-8814', title: '《春季健身指南》', platform: '安全通过', reason: '无明显合规风险', risk: '低', score: 10, time: '25分钟前' },
              { id: 'SC-8815', title: '《某项公共政策...》', platform: '合规预警', reason: '触及敏感词库：涉及XX城市规划', risk: '中', score: 52, time: '40分钟前' },
            ].map((item, i) => (
              <div key={i} className="px-8 py-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-all cursor-pointer group">
                 <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-12 h-12 rounded-[8px] flex items-center justify-center text-white",
                      item.risk === '高' ? "bg-[#FF4D4F]" : item.risk === '中' ? "bg-[#FA8C16]" : "bg-[#52C41A]"
                    )}>
                       <Fingerprint size={24} />
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-[14px] font-black text-[#000000D9]">{item.title}</h4>
                          <span className={cn(
                            "px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-widest",
                            item.risk === '高' ? "bg-[#FFF2F0] text-[#FF4D4F]" : item.risk === '中' ? "bg-[#FFFBE6] text-[#FA8C16]" : "bg-[#F6FFED] text-[#52C41A]"
                          )}>
                            {item.risk}风险
                          </span>
                       </div>
                       <p className="text-[12px] text-[#00000040] font-medium">{item.reason}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-8">
                    <div className="text-right">
                       <p className="text-[12px] font-black text-[#000000D9]">{item.score} <span className="text-[10px] text-[#00000040]">分</span></p>
                       <p className="text-[10px] text-[#00000040] uppercase font-black tracking-tighter">AI 威胁指标</p>
                    </div>
                    <div className="w-[1px] h-10 bg-[#F5F5F5]"></div>
                    <button className="px-4 py-2 rounded-[6px] bg-white border border-[#F0F0F0] text-[12px] font-bold text-[#00000073] group-hover:bg-[#1677FF] group-hover:text-white group-hover:border-[#1677FF] transition-all">
                       溯源分析
                    </button>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
