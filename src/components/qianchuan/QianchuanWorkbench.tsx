import React from 'react';
import { 
  Zap, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Bot,
  Share2,
  Users,
  ShieldCheck,
  Globe,
  Plus,
  Package
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { cn } from '../../lib/utils';

const stats = [
  { title: '今日接收内容', value: '18,245', trend: 8.5, icon: Zap, color: 'bg-[#1677FF]' },
  { title: '匹配数', value: '17,890', trend: 10.2, icon: Bot, color: 'bg-purple-600' },
  { title: '待人工审核', value: '45', trend: -15.8, icon: ShieldCheck, color: 'bg-[#FA8C16]' },
  { title: '分发数', value: '17,568', trend: 0.5, icon: CheckCircle2, color: 'bg-[#52C41A]' },
];

const platformData = [
  { name: '今日头条', value: 45, color: '#3b82f6' },
  { name: '微信公众号', value: 25, color: '#52c41a' },
  { name: '抖音', value: 20, color: '#0f172a' },
  { name: '微博', value: 10, color: '#ff4d4f' },
];

const distTrendData = [
  { name: '00:00', sent: 400, success: 380 },
  { name: '04:00', sent: 300, success: 290 },
  { name: '08:00', sent: 900, success: 850 },
  { name: '12:00', sent: 1200, success: 1180 },
  { name: '16:00', sent: 1500, success: 1490 },
  { name: '20:00', sent: 1100, success: 1050 },
  { name: '23:59', sent: 800, success: 780 },
];

export default function QianchuanWorkbench() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="card-base p-6 hover:shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] transition-all border-none bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[14px] text-[#00000073] font-medium">{item.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-[#000000D9]">{item.value}</h3>
                <div className={cn(
                  "flex items-center gap-1 text-[12px] mt-2 font-medium",
                  item.trend > 0 ? "text-[#52C41A]" : "text-[#FF4D4F]"
                )}>
                  {item.trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  <span>{Math.abs(item.trend)}% 较昨日</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-[8px]", item.color)}>
                <item.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-base p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#000000D9]">分发趋势统计</h3>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#1677FF]"></div>
                  <span className="text-[12px] text-[#00000073]">执行次数</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="text-[12px] text-[#00000073]">分发成功</span>
               </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={distTrendData}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Area name="执行次数" type="monotone" dataKey="sent" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorSent)" />
                <Area name="分发成功" type="monotone" dataKey="success" stroke="#34d399" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6">
          <h3 className="font-bold text-[#000000D9] mb-6">各平台分发占比</h3>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-6">
            {platformData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[12px] font-bold text-[#00000073]">{item.name}</span>
                </div>
                <span className="text-[12px] font-black text-[#000000D9]">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
        <div className="card-base">
          <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-[#000000D9]">待审核任务队列</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2F0] text-[#FF4D4F] text-[10px] font-bold">45 紧急</span>
          </div>
          <div className="divide-y divide-slate-50">
             {[
               { id: 'QA-7721', title: '小米 SU7 发布会火热开启...', platform: '今日头条', level: 'P1', time: '5分钟前' },
               { id: 'QA-7722', title: '深度报告：2024 AI 趋势展望', platform: '微信公众号', level: 'P2', time: '12分钟前' },
               { id: 'QA-7723', title: '数码开箱：万元手机值得买吗？', platform: '抖音', level: 'P1', time: '15分钟前' },
               { id: 'QA-7724', title: '财经周报：全球股市波动分析', platform: '微博', level: 'P3', time: '22分钟前' },
             ].map((task) => (
               <div key={task.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                     <div className={cn(
                       "w-1 h-10 rounded-full",
                       task.level === 'P1' ? "bg-[#FF4D4F]" : task.level === 'P2' ? "bg-[#FA8C16]" : "bg-[#1677FF]"
                     )}></div>
                     <div>
                        <h4 className="text-[14px] font-medium text-[#000000D9] truncate max-w-[280px]">{task.title}</h4>
                        <p className="text-[12px] text-[#00000040] mt-1">{task.platform} • {task.time}</p>
                     </div>
                  </div>
                  <button className="px-3 py-1.5 rounded-[6px] bg-[#E6F4FF] text-[#1677FF] text-[12px] font-medium opacity-0 group-hover:opacity-100 transition-all">立即审核</button>
               </div>
             ))}
          </div>
        </div>

        <div className="card-base">
          <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-[#000000D9]">RSS 状态监控</h3>
            <button onClick={() => (window as any).setActiveTab?.('channel-mgmt')} className="text-[12px] font-bold text-[#1677FF] hover:underline">查看全部 RSS</button>
          </div>
          <div className="p-6 space-y-6">
             {[
               { name: '头条 API 专线', status: 'online', success: 99.8, load: 45 },
               { name: '微信开放平台', status: 'online', success: 98.2, load: 32 },
               { name: '抖音企业号分发', status: 'online', success: 95.6, load: 88 },
               { name: '微博开放平台', status: 'warning', success: 82.4, load: 12 },
             ].map((item) => (
               <div key={item.name} className="space-y-2">
                  <div className="flex justify-between items-end text-[14px]">
                     <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          item.status === 'online' ? "bg-[#52C41A]" : "bg-[#FA8C16]"
                        )}></div>
                        <span className="font-medium text-[#000000D9]">{item.name}</span>
                     </div>
                     <span className="text-[12px] text-[#00000073]">成功率 {item.success}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#F5F5F5] rounded-full overflow-hidden">
                     <div className={cn(
                       "h-full transition-all duration-1000 rounded-full",
                       item.load > 80 ? "bg-[#FF4D4F]" : 
                       item.load > 50 ? "bg-[#FA8C16]" : 
                       "bg-[#1677FF]"
                     )} style={{ width: `${item.load}%` }}></div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const PackageIcon = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m7.5 4.27 9 5.15"/>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/>
    <path d="M12 22V12"/>
  </svg>
);
