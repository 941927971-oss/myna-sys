import React from 'react';
import { 
  Search, 
  Share2, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ChevronRight,
  ExternalLink,
  Target,
  BarChart4,
  LayoutList,
  Filter,
  Monitor
} from 'lucide-react';
import { cn } from '../../lib/utils';
import Pagination from '../Pagination';

const mockDistRecords = [
  { id: 'DIST-2001', contentId: '1821962556248613245', title: '归墟核心算法升级报告...', channel: '今日头条', account: '官方技术号', status: 'success', time: '2024-11-13 14:25', views: 4205, clicks: 120, ctr: '2.85%' },
  { id: 'DIST-2002', contentId: '1821962556248613245', title: '归墟核心算法升级报告...', channel: '微信公众号', account: '技术大咖', status: 'success', time: '2024-11-13 14:30', views: 890, clicks: 85, ctr: '9.55%' },
  { id: 'DIST-2003', contentId: '1821962556248613246', title: '2024 春季全球开发者大会...', channel: '抖音', account: '媒体矩阵_01', status: 'pending', time: '2024-11-13 13:58', views: 0, clicks: 0, ctr: '0%' },
  { id: 'DIST-2004', contentId: '1821962556248613247', title: '震惊！这种司空见惯的食物...', channel: '微博', account: '生活百科', status: 'failed', time: '2024-11-13 12:05', views: 0, clicks: 0, ctr: '0%', error: '账号状态异常导致 API 授权失效' },
];

export default function DistributionRecords() {
  const [selectedRecord, setSelectedRecord] = React.useState<any>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">分发记录</h1>
          <p className="text-[14px] text-[#00000073] mt-1">查看千川分发后的内容流水及初步渠道效果数据回传</p>
        </div>
      </div>

      <div className="card-base">
        {/* Filters */}
        <div className="p-6 border-b border-slate-50 flex flex-wrap gap-4 items-center bg-[#FAFAFA]/20">
           <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
              <input type="text" placeholder="按分发 ID / 标题 / 分发账号 搜索..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] flex grow" />
           </div>
           <select className="bg-white border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] text-[#00000073] outline-none shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              <option>全部分发状态</option>
              <option>成功</option>
              <option>失败</option>
              <option>分发中</option>
           </select>
           <button className="flex items-center gap-2 text-[12px] font-black text-[#00000040] bg-white border border-[#F0F0F0] px-6 py-2.5 rounded-[8px] hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              <Filter size={18} />
              <span>高级搜索</span>
           </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1400px]">
            <thead>
              <tr className="bg-white border-b border-[#F0F0F0]">
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">分发 ID / 稿件信息</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">渠道 / 账号</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center whitespace-nowrap">分发状态</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-center">展现数</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-center">点击率</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">分发时间</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-right whitespace-nowrap sticky right-0 bg-white">详情</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {mockDistRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#FAFAFA] transition-colors group">
                   <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] flex items-center justify-center text-[#00000040]">
                            <LayoutList size={20} />
                         </div>
                         <div className="space-y-1">
                            <div className="flex items-center gap-2">
                               <p className="text-[14px] font-bold text-[#000000D9] truncate max-w-[280px]">{rec.title}</p>
                               <span className="text-[9px] font-mono font-black text-[#00000040]">#{rec.id}</span>
                            </div>
                            <p className="text-[10px] text-[#00000073] font-medium">原稿 ID: {rec.contentId}</p>
                         </div>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap">
                      <div className="space-y-1">
                         <p className="text-[14px] font-bold text-[#000000D9]">{rec.channel}</p>
                         <p className="text-[10px] text-[#1677FF] font-bold italic">{rec.account}</p>
                      </div>
                   </td>
                   <td className="px-8 py-5 text-center whitespace-nowrap">
                      <div className="flex flex-col items-center gap-1">
                         {rec.status === 'success' ? (
                           <span className="inline-flex items-center gap-1.2 px-2 py-0.5 rounded-full bg-[#F6FFED] text-[#52C41A] border border-[#B7EB8F] text-[10px] font-black"><CheckCircle2 size={10} /> 分发成功</span>
                         ) : rec.status === 'failed' ? (
                           <span className="inline-flex items-center gap-1.2 px-2 py-0.5 rounded-full bg-[#FFF2F0] text-[#FF4D4F] border border-[#FFCCC7] text-[10px] font-black"><XCircle size={10} /> 分发失败</span>
                         ) : (
                           <span className="inline-flex items-center gap-1.2 px-2 py-0.5 rounded-full bg-[#E6F4FF] text-[#1677FF] border border-blue-100 text-[10px] font-black italic animate-pulse">分发中...</span>
                         )}
                      </div>
                   </td>
                   <td className="px-8 py-5 text-center whitespace-nowrap">
                      <span className="text-[14px] font-mono font-black text-[#000000D9] tracking-tighter">{rec.views.toLocaleString()}</span>
                   </td>
                   <td className="px-8 py-5 text-center whitespace-nowrap">
                      <span className="text-[14px] font-mono font-black text-[#52C41A] italic">{rec.ctr}</span>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap text-[12px] text-[#00000073] font-mono italic">
                      {rec.time}
                   </td>
                   <td className="px-8 py-5 text-right whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#FAFAFA] transition-colors">
                      <button onClick={() => setSelectedRecord(rec)} className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-all" title="分发详情">
                         <Monitor size={18} />
                      </button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination 
          total={mockDistRecords.length}
          pageSize={10}
          currentPage={1}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
        />
      </div>

      {/* Record Side Drawer */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[150] flex justify-end">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedRecord(null)} />
           <div className="relative w-full max-w-4xl h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
              <div className="px-10 py-8 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/80">
                 <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#1677FF] rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-500/20 rotate-3 transform">
                       <Share2 size={28} />
                    </div>
                    <div>
                       <h2 className="text-2xl font-black text-[#000000D9] tracking-tight">分发流水明细</h2>
                       <p className="text-[12px] text-[#00000040] mt-1 font-mono italic underline decoration-blue-500">Trace ID: {selectedRecord.id}</p>
                    </div>
                 </div>
                 <button onClick={() => setSelectedRecord(null)} className="p-3 hover:bg-[#E8E8E8] rounded-full transition-all text-[#00000073]">
                    <ChevronRight size={28} />
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto p-12 space-y-12">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Basic Context */}
                    <div className="space-y-8">
                       <SectionTitle title="分发基本信息" icon={LayoutList} />
                       <div className="space-y-6">
                          <DetailItem label="分发目标账号" value={`${selectedRecord.channel} / ${selectedRecord.account}`} bold />
                          <DetailItem label="分发模式" value="API 自动化推送 (直接分发)" />
                          <DetailItem label="原始稿件链接">
                             <a href="#" className="flex items-center gap-2 text-[#1677FF] font-bold hover:underline">
                                点击跳转原始源 <ExternalLink size={14} />
                             </a>
                          </DetailItem>
                          <DetailItem label="分发后预览">
                             <a href="#" className="flex items-center gap-2 text-[#52C41A] font-bold hover:underline">
                                查看渠道落地页 <ExternalLink size={14} />
                             </a>
                          </DetailItem>
                       </div>
                    </div>

                    {/* Channel Performance (Mock Preview) */}
                    <div className="space-y-8">
                       <SectionTitle title="初步效果回传" icon={BarChart4} />
                       <div className="grid grid-cols-2 gap-4">
                          <MetricBox label="累计展现" val={selectedRecord.views} />
                          <MetricBox label="累计点击" val={selectedRecord.clicks} />
                          <MetricBox label="点击率" val={selectedRecord.ctr} color="text-[#52C41A]" />
                          <MetricBox label="收藏/转发" val="12" />
                       </div>
                       <div className="p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] border-l-4 border-l-blue-500">
                          <p className="text-[10px] font-black text-[#00000040] uppercase mb-2">更新状态</p>
                          <p className="text-[12px] text-[#00000073] font-medium italic leading-relaxed">
                             渠道效果每 15 分钟回传一次，当前数据同步于: {selectedRecord.time} (本地时间)
                          </p>
                       </div>
                    </div>
                 </div>

                 {/* Distribution Process Log */}
                 <div className="space-y-8">
                    <SectionTitle title="分发执行完整链路" icon={Clock} />
                    <div className="bg-slate-900 border-none shadow-2xl rounded-3xl p-8 text-white relative overflow-hidden group">
                       <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
                          <Target size={180} />
                       </div>
                       <div className="space-y-8 relative z-10">
                          <ProcessStep label="获取归墟成品包" status="done" time="0.02s" />
                          <ProcessStep label="Agent 匹配与分发决策" status="done" time="0.15s" />
                          <ProcessStep label="分发审核流水流水记录" status="done" time="0.05s" />
                          <ProcessStep label="执行目标平台 API 推送" status={selectedRecord.status === 'failed' ? 'error' : 'done'} time="1.2s" />
                          <ProcessStep label="等待渠道反馈回调" status={selectedRecord.status === 'success' ? 'done' : selectedRecord.status === 'failed' ? 'error' : 'pending'} time="2.5s" />
                       </div>
                       {selectedRecord.error && (
                         <div className="mt-8 p-6 bg-[#FF4D4F]/10 border border-rose-500/20 rounded-[12px] animate-in zoom-in-95">
                            <h5 className="flex items-center gap-2 text-rose-400 text-[12px] font-black uppercase mb-3">
                               <XCircle size={16} /> 最终执行错误
                            </h5>
                            <p className="text-[14px] font-bold text-rose-100 italic leading-relaxed">
                               {selectedRecord.error}
                            </p>
                         </div>
                       )}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

const SectionTitle = ({ title, icon: Icon }: any) => (
  <div className="flex items-center gap-2">
     <Icon size={20} className="text-[#1677FF]" />
     <h4 className="text-[12px] font-black uppercase tracking-widest text-[#00000040]">{title}</h4>
  </div>
);

const DetailItem = ({ label, value, children, bold }: any) => (
  <div className="space-y-1.5 grow">
     <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{label}</span>
     <div className={cn("text-[14px] text-[#000000D9] font-medium leading-tight", bold && "font-black text-[#000000D9]")}>
        {value || children}
     </div>
  </div>
);

const MetricBox = ({ label, val, color }: any) => (
  <div className="p-4 bg-[#FAFAFA] rounded-[12px] border border-[#F0F0F0] border-b-4 border-b-slate-200">
     <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">{label}</p>
     <p className={cn("text-xl font-black text-[#000000D9] font-mono tracking-tighter", color)}>{val}</p>
  </div>
);

const ProcessStep = ({ label, status, time }: any) => (
  <div className="flex items-center justify-between group">
     <div className="flex items-center gap-4">
        <div className={cn(
          "w-3 h-3 rounded-full transition-all duration-500",
          status === 'done' ? "bg-[#52C41A] shadow-[0_0_10px_rgba(16,185,129,0.8)]" : 
          status === 'error' ? "bg-[#FF4D4F] shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse" : 
          "bg-white/20 animate-pulse"
        )} />
        <span className={cn(
          "text-[12px] font-bold transition-colors",
          status === 'done' ? "text-white" : status === 'error' ? "text-rose-400" : "text-white/40"
        )}>{label}</span>
     </div>
     <span className="text-[10px] font-mono text-white/20 font-black italic translate-x-2 group-hover:translate-x-0 transition-transform">{time}</span>
  </div>
);
