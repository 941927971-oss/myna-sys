import React from 'react';
import { 
  Search, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw,
  Code,
  LayoutList,
  History,
  Activity,
  Share2,
  Database,
  Sparkles
} from 'lucide-react';
import { cn } from '../../lib/utils';
import Pagination from '../Pagination';

const mockRecords = [
  { id: 'PROC-90801', contentId: '1821962556248613245', title: '归墟核心算法升级报告...', topic: 'CONTENT_INPUT_V1', stage: '质量评分', result: 'success', retry: 0, start: '14:20:00', end: '14:20:12', duration: 12500 },
  { id: 'PROC-90802', contentId: '1821962556248613246', title: '2024 春季全球开发者大会...', topic: 'CONTENT_INPUT_V1', stage: '相似识别', result: 'success', retry: 1, start: '13:58:10', end: '13:58:45', duration: 35000 },
  { id: 'PROC-90803', contentId: '1821962556248613247', title: '震惊！这种司空见惯的食物...', topic: 'CONTENT_INPUT_V1', stage: '千川同步', result: 'failed', retry: 3, start: '12:00:00', end: '12:00:05', duration: 5200 },
];

export default function ProcessingRecords() {
  const [selectedRecord, setSelectedRecord] = React.useState<any>(null);

  return (
    <>
      <div className="card-base flex flex-col min-h-[600px]">
        {/* Filters */}
        <div className="p-4 border-b border-[#F0F0F0] flex flex-wrap gap-4 items-center bg-[#FAFAFA]/30">
          <div className="relative flex-1 min-w-[300px]">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
             <input type="text" placeholder="按记录 ID 或 内容 ID 搜索..." className="w-full pl-10 pr-4 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none" />
          </div>
          <select className="bg-white border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] outline-none">
             <option>处理结果: 全部</option>
             <option>成功</option>
             <option>失败</option>
          </select>
          <select className="bg-white border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] outline-none">
             <option>处理阶段: 全部</option>
             <option>分类识别</option>
             <option>质量评分</option>
             <option>相似识别</option>
             <option>千川同步</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-[#F0F0F0]">
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">记录 ID / 内容 ID</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">处理阶段</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap text-center">处理结果</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap text-center">重试</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">耗时</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">完成时间</th>
                  <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] text-right sticky right-0 bg-white">详情</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                 {mockRecords.map((rec) => (
                   <tr key={rec.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap">
                         <div className="space-y-1">
                            <p className="text-[12px] font-medium text-[#00000040] font-mono">{rec.id}</p>
                            <p className="text-[14px] font-bold text-[#000000D9]">{rec.contentId}</p>
                         </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className="px-2 py-0.5 rounded bg-[#F5F5F5] text-[#00000073] text-[12px] font-medium">{rec.stage}</span>
                      </td>
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                         <div className="flex justify-center">
                            {rec.result === 'success' ? (
                              <CheckCircle2 size={16} className="text-[#52C41A]" />
                            ) : (
                              <XCircle size={16} className="text-[#FF4D4F]" />
                            )}
                         </div>
                      </td>
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                         <span className={cn(
                           "text-[12px] font-medium px-1.5 py-0.5 rounded",
                           rec.retry > 0 ? "bg-[#FFFBE6] text-[#FA8C16]" : "bg-[#FAFAFA] text-[#00000040]"
                         )}>{rec.retry} 次</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className="text-[12px] font-mono font-medium text-[#00000073] italic">{(rec.duration / 1000).toFixed(2)}s</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-[12px] text-[#00000073] font-mono">
                         {rec.end}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#FAFAFA] transition-colors">
                         <button onClick={() => setSelectedRecord(rec)} className="p-2 text-[#00000040] hover:text-[#1677FF] rounded-[6px] transition-colors">
                            <Terminal size={14} />
                         </button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
        
        <Pagination 
          total={mockRecords.length}
          pageSize={10}
          currentPage={1}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
        />
      </div>

      {/* JSON Viewer Sidebar */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[150] flex justify-end">
           <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]" onClick={() => setSelectedRecord(null)} />
           <div className="relative w-full max-w-2xl h-full bg-[#1e293b] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
              <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <Code size={18} className="text-emerald-400" />
                    <h3 className="text-white font-bold tracking-tight">流水明细 (RAW JSON)</h3>
                 </div>
                 <button onClick={() => setSelectedRecord(null)} className="text-white/40 hover:text-white transition-colors">
                    <RotateCcw size={16} />
                 </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10">
                 <div className="space-y-6">
                    {/* Visual Steps */}
                    <div className="bg-white/5 rounded-[8px] p-6 border border-white/5">
                       <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-6">处理时序图</h4>
                       <div className="space-y-6 relative">
                          <div className="absolute left-[7px] top-2 w-0.5 h-[calc(100%-16px)] bg-white/10" />
                          <TimelineStep label="KAFKA 消息接收" time="14:20:00.005" status="done" />
                          <TimelineStep label="信源资质合法性校验" time="14:20:00.125" status="done" />
                          <TimelineStep label="归墟质量评分计算" time="14:20:08.452" status="done" icon={Sparkles} />
                          <TimelineStep label="归墟相似内容向量比对" time="14:20:12.115" status="done" icon={History} />
                          <TimelineStep label="ES 搜索引擎入库" time="14:20:12.300" status="done" icon={Database} />
                          <TimelineStep label="千川内容分发平台同步" time="14:20:12.500" status="wait" icon={Share2} />
                       </div>
                    </div>

                    <div className="bg-slate-950 rounded-[8px] p-6 font-mono text-[11px] leading-relaxed relative overflow-hidden shadow-inner group">
                       <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-100 transition-opacity">
                          <button className="text-emerald-400 font-bold hover:underline">COPY JSON</button>
                       </div>
                       <pre className="text-emerald-400/90 whitespace-pre-wrap">
{`{
  "trace_id": "GX-TR-77182934",
  "content_id": "${selectedRecord.contentId}",
  "processing_meta": {
    "engine_version": "v3.2.0-stable",
    "node_id": "GX-W3-01",
    "duration_ms": ${selectedRecord.duration}
  },
  "scores": {
    "quality": 92.5,
    "similarity_max": 12.4,
    "risk_index": 0.05
  },
  "payload": {
    "title": "${selectedRecord.title}",
    "topic": "${selectedRecord.topic}",
    "msg_body_size": 42560,
    "has_video": true,
    "has_images": 5
  },
  "outputs": {
    "synced_to_qianchuan": ${selectedRecord.result === 'success' ? 'true' : 'false'},
    "storage_path": "hdfs://gx/archive/20241113/${selectedRecord.id}.avro"
  }
}`}
                       </pre>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </>
  );
}

const TimelineStep = ({ label, time, status, icon: Icon = Activity }: any) => (
  <div className="flex items-start gap-4 relative z-10 group">
    <div className={cn(
      "w-4 h-4 rounded-full border-2 mt-1",
      status === 'done' ? "bg-[#52C41A] border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-slate-800 border-slate-700"
    )} />
    <div className="flex-1 -mt-0.5">
       <div className="flex justify-between items-center mb-1">
          <span className={cn("text-[12px] font-bold", status === 'done' ? "text-white" : "text-white/40")}>{label}</span>
          <span className="text-[9px] font-mono text-white/20">{time}</span>
       </div>
       {Icon && <Icon size={12} className={cn("inline-block mr-1", status === 'done' ? "text-emerald-400" : "text-white/10")} />}
    </div>
  </div>
);
