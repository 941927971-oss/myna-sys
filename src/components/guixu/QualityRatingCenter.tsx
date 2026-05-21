import React from 'react';
import { 
  Search, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  ShieldCheck,
  Zap,
  BookOpen,
  PieChart as PieChartIcon,
  TrendingUp,
  Award
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const rules = [
  { id: 'R1', name: '原创度', weight: 25, desc: '检测内容是否为库内首发、搬运识别', criteria: '库内查重 > 80%，原创度扣分' },
  { id: 'R2', name: '完整度', weight: 20, desc: '检测标题、描述、标签等元数据完整性', criteria: '标题长度过短，完整度扣分' },
  { id: 'R3', name: '可读性', weight: 15, desc: 'AI 语义解析，识别乱码、语法错误', criteria: '检测到较大面积乱码，可读性扣分' },
  { id: 'R4', name: '时效性', weight: 15, desc: '分析事件背景及发布时间偏移', criteria: '过期资讯自动降分' },
  { id: 'R5', name: '媒体质量', weight: 15, desc: '信源权重及历史产出质量判定', criteria: '高权重信源自带加分' },
  { id: 'R6', name: '合规性', weight: 10, desc: '政策敏感及内容合规性扫描', criteria: '高风险内容直接降至 E 级' },
];

const mockRatingData = [
  { id: '1', title: '小米 SU7 核心竞争力分析：雷军的最后一次创业', grade: 'A', score: 96, original: 98, complete: 95, readable: 92, time: 94, media: 99, risk: 'low' },
  { id: '2', title: '如何评价新款单反相机的对焦性能', grade: 'C', score: 68, original: 45, complete: 88, readable: 85, time: 50, media: 72, risk: 'low' },
  { id: '3', title: '赚钱秘密大曝光，速看！(附下载链接)', grade: 'E', score: 12, original: 10, complete: 30, readable: 20, time: 15, media: 5, risk: 'high' },
];

export default function QualityRatingCenter() {
  const [activeView, setActiveView] = React.useState<'list' | 'rules'>('list');
  const [selectedItem, setSelectedItem] = React.useState<any>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">质量评分中心</h1>
          <p className="text-[14px] text-[#00000073] mt-1">查看、解释和追踪内容质量评分结果，透明化评分逻辑</p>
        </div>
        <div className="flex bg-white p-1 rounded-[8px] border border-[#F0F0F0] self-start sm:self-auto">
           <button 
             onClick={() => setActiveView('list')}
             className={cn("px-4 py-2 rounded-[6px] text-[14px] font-bold transition-all", activeView === 'list' ? "bg-[#1677FF] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20" : "text-[#00000073] hover:bg-[#FAFAFA]")}
           >
             评分结果
           </button>
           <button 
             onClick={() => setActiveView('rules')}
             className={cn("px-4 py-2 rounded-[6px] text-[14px] font-bold transition-all", activeView === 'rules' ? "bg-[#1677FF] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20" : "text-[#00000073] hover:bg-[#FAFAFA]")}
           >
             评分规则
           </button>
        </div>
      </div>

      {activeView === 'list' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <StatCard title="平均质量分" value="84.2" icon={TrendingUp} color="text-[#1677FF]" />
             <StatCard title="优质内容占比 (A/B)" value="52.4%" icon={Award} color="text-[#FA8C16]" />
             <StatCard title="已处理评分总量" value="1,248,582" icon={Sparkles} color="text-indigo-500" />
          </div>

          <div className="card-base overflow-hidden">
            <div className="p-6 border-b border-[#F0F0F0] flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                <input type="text" placeholder="按标题搜索评分结果..." className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none" />
              </div>
              <select className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073]">
                <option>全部等级</option>
                <option>A (优质)</option>
                <option>B (良好)</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
               <thead>
                 <tr className="bg-[#FAFAFA]/50">
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">标题</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center whitespace-nowrap">质量分/等级</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">原创度</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">完整度</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">可读性</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-right whitespace-nowrap">操作</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-[#F0F0F0]">
                  {mockRatingData.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                      <td className="px-6 py-4">
                        <p className="text-[14px] font-bold text-[#000000D9] truncate max-w-[300px]">{item.title}</p>
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex flex-col items-center gap-1">
                            <span className={cn(
                              "w-6 h-6 rounded flex items-center justify-center text-[10px] font-black text-white",
                              item.grade === 'A' ? "bg-[#52C41A]" : item.grade === 'C' ? "bg-[#FA8C16]" : "bg-[#FF4D4F]"
                            )}>{item.grade}</span>
                            <span className="text-[10px] font-mono font-bold text-[#00000073]">{item.score}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4">
                        <ProgressBar score={item.original} />
                      </td>
                      <td className="px-6 py-4">
                        <ProgressBar score={item.complete} />
                      </td>
                      <td className="px-6 py-4">
                        <ProgressBar score={item.readable} />
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button onClick={() => setSelectedItem(item)} className="text-[#1677FF] hover:bg-[#E6F4FF] px-3 py-1.5 rounded-[6px] text-[12px] font-bold transition-all underline underline-offset-4">
                            评分详情
                         </button>
                      </td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        </div>
      </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="lg:col-span-1 space-y-4">
              <div className="card-base p-6 bg-slate-900 border-none shadow-xl">
                 <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">核心评分权重分布</h4>
                 <div className="space-y-6">
                    {rules.map(rule => (
                      <div key={rule.id} className="space-y-2">
                        <div className="flex justify-between items-center text-[12px]">
                           <span className="font-bold text-slate-300">{rule.name}</span>
                           <span className="font-mono text-blue-400 font-black">{rule.weight}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-[#1677FF] shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${rule.weight * 4}%` }}></div>
                        </div>
                      </div>
                    ))}
                 </div>
                 <div className="mt-8 pt-6 border-t border-slate-800">
                    <h5 className="text-[10px] font-black text-[#00000073] uppercase tracking-widest mb-3">评分计算公式</h5>
                    <div className="bg-slate-800/50 rounded-[6px] p-3 border border-slate-800 font-mono text-[10px] text-white leading-relaxed">
                       综合得分 = Σ (维度得分_n × 权重_n)
                    </div>
                 </div>
              </div>
              <div className="card-base p-6 border-l-4 border-l-blue-500">
                 <h4 className="font-bold text-[14px] text-[#000000D9] mb-2 flex items-center gap-2">
                    <ShieldCheck size={16} className="text-[#1677FF]" />
                    安全红线规则
                 </h4>
                 <p className="text-[12px] text-[#00000073] leading-relaxed">
                    任何命中“合规性”红线的稿件将直接强制降为 E 级并拦截分发，无论其他维度评分高低。
                 </p>
              </div>
           </div>

           <div className="lg:col-span-3 space-y-6">
              {rules.map(rule => (
                <div key={rule.id} className="card-base p-8 hover:border-[#1677FF] transition-all group">
                   <div className="flex justify-between items-start mb-6">
                      <div className="flex gap-4">
                         <div className="w-12 h-12 bg-[#FAFAFA] rounded-[8px] flex items-center justify-center text-[#1677FF] group-hover:bg-[#1677FF] group-hover:text-white transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                            <Sparkles size={24} />
                         </div>
                         <div>
                            <h3 className="text-[18px] font-bold text-[#000000D9]">{rule.name} (权重 {rule.weight}%)</h3>
                            <p className="text-[14px] text-[#00000073] mt-1">{rule.desc}</p>
                         </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#E6F4FF] text-[#1677FF] text-[10px] font-bold uppercase tracking-widest border border-blue-100">生效中</span>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50">
                      <div>
                         <h5 className="flex items-center gap-2 text-[12px] font-black text-[#00000040] uppercase tracking-widest mb-3">
                            <Zap size={14} className="text-[#FA8C16]" />
                            判罚标准
                         </h5>
                         <p className="text-[14px] text-[#00000073] font-medium">{rule.criteria}</p>
                      </div>
                      <div className="bg-[#FAFAFA] rounded-[8px] p-4">
                         <h5 className="flex items-center gap-2 text-[12px] font-black text-[#00000040] uppercase tracking-widest mb-3">
                            <BookOpen size={14} className="text-[#1677FF]" />
                            规则示例
                         </h5>
                         <ul className="text-[12px] text-[#00000073] space-y-2">
                            <li className="flex items-start gap-2">
                               <CheckCircle2 size={12} className="text-[#52C41A] mt-0.5" />
                               <span>正文内容少于 100 字：-10 分</span>
                            </li>
                            <li className="flex items-start gap-2">
                               <CheckCircle2 size={12} className="text-[#52C41A] mt-0.5" />
                               <span>多媒体素材缺失：-15 分</span>
                            </li>
                         </ul>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-8 bg-slate-900/60 backdrop-blur-sm">
           <div className="card-base w-full max-w-4xl max-h-full overflow-y-auto flex flex-col animate-in zoom-in-95 duration-200">
              <div className="px-8 py-6 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/80">
                 <h2 className="text-xl font-bold flex items-center gap-2">
                    <PieChartIcon size={24} className="text-[#1677FF]" />
                    评分维度全方位解析
                 </h2>
                 <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-[#E8E8E8] rounded-full transition-colors font-black text-[#00000040]">关闭</button>
              </div>
              <div className="p-10 space-y-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                            { subject: '原创度', A: selectedItem.original, full: 100 },
                            { subject: '完整度', A: selectedItem.complete, full: 100 },
                            { subject: '可读性', A: selectedItem.readable, full: 100 },
                            { subject: '时效性', A: selectedItem.time, full: 100 },
                            { subject: '媒体质量', A: selectedItem.media, full: 100 },
                          ]}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b', fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} axisLine={false} tick={false} />
                            <Radar name={selectedItem.title} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                          </RadarChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="space-y-6">
                        <div>
                           <h4 className="text-[14px] font-black text-[#00000040] uppercase tracking-widest mb-4 italic underline decoration-blue-500 decoration-2">评分诊断结论</h4>
                           <div className="p-6 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] border-l-4 border-l-blue-600 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                              <p className="text-[14px] text-[#000000D9] leading-relaxed">
                                 该稿件在<strong>原创度</strong>与<strong>媒体质量</strong>维度契合度极高。尽管时效性评分较低，但凭借极高的可读性与原创深度，依然能够评定为 <strong>{selectedItem.grade}级</strong>。
                              </p>
                           </div>
                        </div>
                        <div className="space-y-3">
                           <ScoreRow label="原创度权重得分" val={`${(selectedItem.original * 0.25).toFixed(1)} / 25`} />
                           <ScoreRow label="完整度权重得分" val={`${(selectedItem.complete * 0.20).toFixed(1)} / 20`} />
                           <ScoreRow label="其他合计得分" val={`${(selectedItem.score - selectedItem.original*0.25 - selectedItem.complete*0.2).toFixed(1)} / 55`} />
                           <div className="pt-4 border-t border-[#F0F0F0] flex justify-between items-center text-[18px] font-black italic">
                              <span className="text-[#000000D9] ">最终综合分</span>
                              <span className="text-[#1677FF] text-3xl font-mono">{selectedItem.score}</span>
                           </div>
                        </div>
                     </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="card-base p-6 flex flex-col justify-center gap-1 hover:border-[#1677FF] transition-colors cursor-default">
    <div className="flex justify-between items-center mb-2">
      <span className="text-[#00000040] font-black text-[10px] uppercase tracking-widest">{title}</span>
      <Icon className={cn("opacity-40", color)} size={20} />
    </div>
    <div className="text-2xl font-black text-[#000000D9] tracking-tight">{value}</div>
  </div>
);

const ProgressBar = ({ score }: { score: number }) => (
  <div className="flex items-center gap-2">
     <div className="flex-1 min-w-[60px] h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
        <div className={cn(
          "h-full rounded-full transition-all duration-1000",
          score > 80 ? "bg-[#52C41A]" : score > 50 ? "bg-[#1677FF]" : "bg-[#FA8C16]"
        )} style={{ width: `${score}%` }}></div>
     </div>
     <span className="text-[10px] font-mono font-bold text-[#00000073]">{score}</span>
  </div>
);

const ScoreRow = ({ label, val }: any) => (
  <div className="flex justify-between items-center py-2 border-b border-dashed border-[#F0F0F0] last:border-0 grow">
     <span className="text-[12px] font-bold text-[#00000073]">{label}</span>
     <span className="text-[12px] font-mono font-black text-[#000000D9]">{val}</span>
  </div>
);
