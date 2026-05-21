import React from 'react';
import { 
  Zap, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Database,
  Share2,
  FileText,
  BarChart3,
  Globe,
  Sparkles
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { cn } from '../../lib/utils';
import ProcessingRecords from './ProcessingRecords';
import { ChevronLeft } from 'lucide-react';

const stats = [
  { title: '今日处理量', value: '24,582', trend: 12.5, icon: Database, color: 'bg-[#1677FF]' },
  { title: '待处理内容', value: '1,204', trend: -5.2, icon: Activity, color: 'bg-[#FA8C16]' },
  { title: '处理成功率', value: '99.8%', trend: 0.1, icon: CheckCircle2, color: 'bg-[#52C41A]' },
  { title: '入库同步率', value: '98.5%', trend: 1.2, icon: Share2, color: 'bg-[#1677FF]' },
];

const gradeData = [
  { name: 'A级 (优质)', 占比: 15, color: '#52c41a' },
  { name: 'B级 (良好)', 占比: 35, color: '#3b82f6' },
  { name: 'C级 (普通)', 占比: 30, color: '#fa8c16' },
  { name: 'D级 (低质)', 占比: 15, color: '#ff4d4f' },
  { name: 'E级 (违规)', 占比: 5, color: '#7c3aed' },
];

const typeData = [
  { name: '图文', value: 4500 },
  { name: '视频', value: 3200 },
  { name: '文章', value: 2100 },
];

const trendData = [
  { name: '周一', 处理量: 4000, 同步量: 3800 },
  { name: '周二', 处理量: 3000, 同步量: 2900 },
  { name: '周三', 处理量: 2000, 同步量: 1950 },
  { name: '周四', 处理量: 2780, 同步量: 2700 },
  { name: '周五', 处理量: 1890, 同步量: 1800 },
  { name: '周六', 处理量: 2390, 同步量: 2300 },
  { name: '周日', 处理量: 3490, 同步量: 3400 },
];

const GuixuWorkspace = () => {
  const [activeSubTab, setActiveSubTab] = React.useState<'dashboard' | 'records'>('dashboard');

  if (activeSubTab === 'records') {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveSubTab('dashboard')}
            className="p-2 hover:bg-[#F5F5F5] rounded-[8px] text-[#00000073] transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">加工记录</h1>
            <p className="text-[14px] text-[#00000073] mt-1">查看归墟对内容的处理流水，监控每一次计算环节的真实反馈</p>
          </div>
        </div>
        <ProcessingRecords />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="card-base p-6 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all border-l-4 border-l-transparent hover:border-l-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[14px] text-[#00000073] font-medium">{item.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-[#000000D9]">{item.value}</h3>
                <div className={cn(
                  "flex items-center gap-1 text-[12px] mt-2 font-medium",
                  item.trend > 0 ? "text-[#52C41A]" : "text-[#FF4D4F]"
                )}>
                  <span>{item.trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {Math.abs(item.trend)}% 较昨日</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]", item.color)}>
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
            <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
              <BarChart3 size={18} className="text-[#1677FF]" />
              近7天处理与同步趋势
            </h3>
            <div className="flex items-center gap-4 text-[12px]">
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#1677FF]"></span> 归墟处理</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-400"></span> 千川同步</div>
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorProc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="处理量" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorProc)" />
                <Area type="monotone" dataKey="同步量" stroke="#52c41a" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6">
          <h3 className="font-bold text-[#000000D9] mb-6 flex items-center gap-2">
            <Sparkles size={18} className="text-[#FA8C16]" />
            质量等级分布
          </h3>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="占比"
                >
                  {gradeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 mt-4">
            {gradeData.map((item) => (
              <div key={item.name} className="flex items-center gap-3 text-[12px]">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                <span className="text-[#00000073] font-medium truncate">{item.name}</span>
                <span className="text-[#000000D9] font-bold ml-auto">{item.占比}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-base p-6">
           <h3 className="font-bold text-[#000000D9] mb-6 flex items-center gap-2">
            <AlertTriangle size={18} className="text-[#FF4D4F]" />
            处理异常告警
          </h3>
          <div className="space-y-4">
            {[
              { type: '同步错误', msg: '归墟 → 千川 Kafka 推送延迟超过 5s', time: '10:24', level: 'high' },
              { type: '质量波动', msg: '最近一小时 A/B 级内容产出跌破 5%', time: '09:45', level: 'medium' },
              { type: '采集异常', msg: '海纳部分信源（推特/YT）采集波动', time: '08:12', level: 'low' },
            ].map((alert, idx) => (
              <div key={idx} className={cn(
                "p-3 rounded-[6px] flex items-start gap-3 border transition-colors",
                alert.level === 'high' ? "bg-[#FFF2F0] border-[#FFCCC7] text-[#FF4D4F]" : 
                alert.level === 'medium' ? "bg-[#FFFBE6] border-[#FFE58F] text-[#FA8C16]" : 
                "bg-[#FAFAFA] border-[#F0F0F0] text-[#00000073]"
              )}>
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{alert.type}</span>
                    <span className="text-[10px] opacity-60 font-mono">{alert.time}</span>
                  </div>
                  <p className="text-[12px] mt-1 font-medium leading-relaxed">{alert.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-base lg:col-span-2">
          <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center">
            <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
              <FileText size={18} className="text-indigo-500" />
              最近加工记录
            </h3>
            <button 
              onClick={() => setActiveSubTab('records')}
              className="text-[12px] font-bold text-[#1677FF] hover:underline"
            >
              查看全部日志
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px] whitespace-nowrap">
              <thead>
                <tr className="bg-[#FAFAFA]/50">
                  <th className="px-6 py-3 font-bold text-[#00000073] uppercase tracking-wider text-[10px]">内容ID / 标题</th>
                  <th className="px-6 py-3 font-bold text-[#00000073] uppercase tracking-wider text-[10px]">类型</th>
                  <th className="px-6 py-3 font-bold text-[#00000073] uppercase tracking-wider text-[10px]">质量分/等级</th>
                  <th className="px-6 py-3 font-bold text-[#00000073] uppercase tracking-wider text-[10px]">相似识别</th>
                  <th className="px-6 py-3 font-bold text-[#00000073] uppercase tracking-wider text-[10px]">当前状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {[
                  { id: 'GX0012', title: '深度解读：百川智能新一代长上下文模型...', type: '文章', score: 92, grade: 'A', dup: '无重复', status: '千川同步成功' },
                  { id: 'GX0013', title: '2024 春季新品发布会现场直击视频', type: '视频', score: 85, grade: 'B', dup: '疑似相似(60%)', status: '待审核' },
                  { id: 'GX0014', title: '某品牌手机参数泄露，真实性存疑...', type: '图文', score: 45, grade: 'D', dup: '完全重复', status: '已拦截' },
                  { id: 'GX0015', title: '五一假期全国旅游数据预测报告', type: '图文', score: 78, grade: 'C', dup: '无重复', status: '归墟处理中' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#000000D9] text-[14px] truncate max-w-[240px]">{row.title}</p>
                      <p className="text-[12px] text-[#00000040] mt-0.5">{row.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded bg-[#F5F5F5] text-[#00000073] text-[12px] font-medium">{row.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white",
                          row.grade === 'A' ? "bg-[#52C41A]" : 
                          row.grade === 'B' ? "bg-[#1677FF]" : 
                          row.grade === 'C' ? "bg-[#FA8C16]" : "bg-[#FF4D4F]"
                        )}>{row.grade}</span>
                        <span className="text-[14px] font-bold text-[#00000073]">{row.score}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[12px] font-medium",
                        row.dup === '无重复' ? "text-[#52C41A]" : "text-[#FA8C16]"
                      )}>{row.dup}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          row.status.includes('成功') ? "bg-[#52C41A]" : "bg-[#1677FF]"
                        )}></div>
                        <span className="text-[12px] font-medium text-[#00000073]">{row.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuixuWorkspace;
