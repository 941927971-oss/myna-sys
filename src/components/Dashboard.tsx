import React from 'react';
import { cn } from '../lib/utils';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Activity,
  Zap,
  Globe,
  ShieldAlert
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: '00:00', value: 400 },
  { name: '04:00', value: 300 },
  { name: '08:00', value: 900 },
  { name: '12:00', value: 1200 },
  { name: '16:00', value: 1500 },
  { name: '20:00', value: 1100 },
  { name: '23:59', value: 800 },
];

const pieData = [
  { name: '通过', value: 85, color: '#52c41a' },
  { name: '待审', value: 10, color: '#fa8c16' },
  { name: '拒绝', value: 5, color: '#ff4d4f' },
];

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <div className="card-base p-6">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[14px] text-[#00000073] font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
        <div className={cn(
          "flex items-center gap-1 text-[12px] mt-2 font-medium",
          trend > 0 ? "text-[#52C41A]" : "text-[#FF4D4F]"
        )}>
          {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          <span>{Math.abs(trend)}% 较昨日</span>
        </div>
      </div>
      <div className={cn("p-3 rounded-[8px]", color)}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="今日入库内容" 
          value="12,842" 
          trend={12.5} 
          icon={Zap} 
          color="bg-[#1677FF]" 
        />
        <StatCard 
          title="活跃信源" 
          value="856" 
          trend={3.2} 
          icon={Globe} 
          color="bg-[#1677FF]" 
        />
        <StatCard 
          title="机审通过率" 
          value="94.2%" 
          trend={-0.5} 
          icon={CheckCircle2} 
          color="bg-[#52C41A]" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-base p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <h3 className="font-bold text-[#000000D9]">入库趋势</h3>
            <div className="flex items-center gap-2 text-[12px] text-[#00000073]">
              <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 hover:border-[#1677FF] transition-colors">
                <span className="text-[#00000040] font-medium">开始:</span>
                <input 
                  type="datetime-local" 
                  className="bg-transparent outline-none focus:ring-0 cursor-pointer text-[#000000D9]"
                  defaultValue="2024-11-13T00:00"
                />
              </div>
              <div className="w-4 h-px bg-[#00000040]"></div>
              <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 hover:border-[#1677FF] transition-colors">
                <span className="text-[#00000040] font-medium">结束:</span>
                <input 
                  type="datetime-local" 
                  className="bg-transparent outline-none focus:ring-0 cursor-pointer text-[#000000D9]"
                  defaultValue="2024-11-13T23:59"
                />
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area name="数量" type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6">
          <h3 className="font-bold text-[#000000D9] mb-6">机审状态分布</h3>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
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
          <div className="space-y-3 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[14px]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[#00000073]">{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Logs & Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-base">
          <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center">
            <h3 className="font-bold text-[#000000D9]">抓取管理</h3>
            <button 
              onClick={() => (window as any).setActiveTab?.('crawl-mgmt')}
              className="group flex items-center gap-1.5 text-[12px] font-bold text-[#1677FF] hover:text-[#1677FF] bg-[#E6F4FF] hover:bg-blue-100 px-3 py-1.5 rounded-[6px] transition-all"
            >
              <span>查看全部</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {[
              { id: 1, author: '科技每日推送', title: '第一次跟父皇录抖音', time: '2分钟前', status: 'success' },
              { id: 2, author: '新华网', title: '全球气候峰会今日开幕', time: '5分钟前', status: 'success' },
              { id: 3, author: '自媒体-小王', title: '如何评价新款手机性能', time: '12分钟前', status: 'warning' },
              { id: 4, author: '澎湃新闻', title: '城市更新计划正式启动', time: '15分钟前', status: 'success' },
            ].map((log) => (
              <div key={log.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    log.status === 'success' ? "bg-[#52C41A]" : "bg-[#FA8C16]"
                  )}></div>
                  <div>
                    <p className="text-[14px] font-medium text-[#000000D9] truncate max-w-[200px]">{log.title}</p>
                    <p className="text-[12px] text-[#00000073]">{log.author} • {log.time}</p>
                  </div>
                </div>
                <span className={cn(
                  "status-badge",
                  log.status === 'success' ? "bg-[#F6FFED] text-[#52C41A]" : "bg-[#FFFBE6] text-[#FA8C16]"
                )}>
                  {log.status === 'success' ? '入库成功' : '待机审'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-base">
          <div className="px-6 py-4 border-b border-[#F0F0F0]">
            <h3 className="font-bold text-[#000000D9]">信源健康状态</h3>
          </div>
          <div className="p-6 space-y-6">
            {[
              { name: '爬虫集群-A', status: 'online', load: 45 },
              { name: '抖音官方API', status: 'online', load: 12 },
              { name: 'RSS采集器', status: 'warning', load: 88 },
              { name: 'Kafka推送服务', status: 'online', load: 32 },
            ].map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between text-[14px]">
                  <div className="flex items-center gap-2">
                    <Activity size={14} className={item.status === 'online' ? "text-[#52C41A]" : "text-[#FA8C16]"} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="text-[#00000073]">负载: {item.load}%</span>
                </div>
                <div className="w-full h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-500",
                      item.load > 80 ? "bg-[#FF4D4F]" : item.load > 50 ? "bg-[#FA8C16]" : "bg-[#1677FF]"
                    )}
                    style={{ width: `${item.load}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
