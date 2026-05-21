import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  Download, 
  ArrowRight, 
  User, 
  X, 
  CheckCircle2, 
  FileText, 
  Shield, 
  Globe, 
  Zap,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function JianyuanLogs() {
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [showManuscript, setShowManuscript] = useState(false);

  const manuscriptContent = {
    title: "全球科技报告：AI 革命下的新闻生产力变革",
    author: "九派新闻-张编辑",
    time: "2026-04-29 08:30:15",
    body: "随着大语言模型技术的日趋成熟，新闻行业正经历着前所未有的变革。从自动抓取线索到 AI 辅助审校，每一个环节都在重塑内容生产的边界...\n\n在本次调研中，我们发现超过 60% 的媒体机构已经开始尝试将 AI 引入三审流程。这不仅大幅提升了处理速度，更在价值观对齐和合规保护方面构筑了坚实的技术底座。\n\n然而，人工的决策终审依然不可替代。人的判断包含了对社会情绪的感知和复杂背景的解读，这是算法目前难以企及的高度。",
    tags: ["人工智能", "新闻行业", "趋势报告"]
  };

  const logs = [
    { id: 'L-001', type: '审核', user: '张主编', action: '二审通过', target: '《全球科技报告》', time: '2026-04-29 10:15:22', icon: History, color: 'text-[#1677FF]' },
    { id: 'L-002', type: '分发', user: '李运营', action: '一键分发成功', target: '《春季健身指南》', time: '2026-04-29 09:45:10', icon: ArrowRight, color: 'text-[#52C41A]' },
    { id: 'L-003', type: '驳回', user: '王终审', action: '三审驳回', target: '《AI 伦理探讨》', time: '2026-04-29 09:12:05', icon: History, color: 'text-[#FF4D4F]' },
    { id: 'L-004', type: '编辑', user: '张编辑', action: '创建稿件', target: '《足球锦标赛战报》', time: '2026-04-29 08:30:15', icon: History, color: 'text-[#00000040]' },
    { id: 'L-005', type: '配置', user: '超级管理员', action: '修改映射规则', target: '娱乐组映射', time: '2026-04-28 17:40:00', icon: History, color: 'text-purple-600' },
  ];

  const traceSteps = [
    { time: '2026-04-29 08:00', user: '张编辑', action: '稿件起草', desc: '在创作工作台完成原创内容构思与初稿撰写', icon: FileText, status: 'done' },
    { time: '2026-04-29 08:30', user: '张编辑', action: '内容完善', desc: '完成初步编辑与敏感词自检', icon: History, status: 'done' },
    { time: '2026-04-29 09:15', user: '一审机器人', action: 'AI 风险扫描', desc: '涉密/敏感词/广告识别通过', icon: Zap, status: 'done' },
    { time: '2026-04-29 09:45', user: '王审核', action: '人工一审', desc: '核实事实准确性', icon: User, status: 'done' },
    { time: '2026-04-29 10:15', user: '张主编', action: '人工二审', desc: '价值观引导合规确认', icon: CheckCircle2, status: 'current' },
    { time: '-', user: '内容部', action: '三审终签', desc: '等待签发中', icon: Shield, status: 'pending' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[12px] bg-slate-900 flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-200">
            <History size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">审校全链路日志</h1>
            <p className="text-[14px] text-[#00000073] font-medium mt-1">追溯每一篇稿件的生命周期与操作留痕</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] hover:bg-[#F5F5F5] transition-all">
          <Download size={18} /> 导出审计包
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card-base bg-white p-6">
            <h3 className="font-bold text-[#000000D9] mb-6">快捷筛选</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">关键字搜索</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={14} />
                  <input type="text" placeholder="标题、ID、操作人..." className="w-full pl-9 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" />
                </div>
              </div>
              <div>
                 <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">日志类型</label>
                 <select className="w-full px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] outline-none">
                    <option>全部类型</option>
                    <option>审核记录</option>
                    <option>分发操作</option>
                    <option>系统配置</option>
                 </select>
              </div>
              <div>
                 <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">时间范围</label>
                 <div className="flex items-center gap-2">
                    <button className="flex-1 px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] flex items-center gap-2 text-[#00000073]">
                      <Calendar size={12} /> 起始
                    </button>
                    <button className="flex-1 px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] flex items-center gap-2 text-[#00000073]">
                      <Calendar size={12} /> 截止
                    </button>
                 </div>
              </div>
              <button className="w-full py-3 bg-[#1677FF] text-white text-[12px] font-black rounded-[8px] hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)] mt-4">
                应用筛选条件
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="card-base bg-white overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">时间 / 操作 ID</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">操作人</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">动作</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">目标对象</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-right">详情</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#FAFAFA]/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-[12px] font-mono font-bold text-[#000000D9] flex items-center gap-1.5">
                            <Clock size={12} className="text-slate-300" /> {log.time}
                          </span>
                          <span className="text-[10px] text-[#00000040] font-mono italic">#{log.id}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-[#F5F5F5] flex items-center justify-center">
                              <User size={12} className="text-[#00000040]" />
                           </div>
                           <span className="text-[14px] font-bold text-[#000000D9]">{log.user}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                           <span className={cn("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest", log.color.replace('text', 'bg').replace('600', '50'))}>
                              {log.type}
                           </span>
                           <span className="text-[12px] font-bold text-[#00000073]">{log.action}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 max-w-[200px]">
                        <p className="text-[14px] text-[#00000073] font-medium truncate">{log.target}</p>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button 
                          onClick={() => setSelectedLog(log)}
                          className="text-[10px] font-black text-[#1677FF] uppercase tracking-widest hover:underline px-3 py-1.5 bg-[#E6F4FF] rounded-[6px] active:scale-95 transition-transform"
                        >
                           溯源
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Traceability Modal */}
      <AnimatePresence>
        {selectedLog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLog(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-[#FAFAFA]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-[#1677FF] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
                    <ArrowUpRight size={20} />
                  </div>
                  <div>
                    <h2 className="text-[18px] font-bold text-[#000000D9]">稿件全生命周期溯源</h2>
                    <p className="text-[10px] text-[#00000040] uppercase tracking-widest font-mono">追踪 ID: {selectedLog.id}88J90</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedLog(null)}
                  className="p-2 hover:bg-white rounded-[8px] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                >
                  <X size={20} className="text-[#00000040]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                 <div className="mb-8 p-4 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0] flex items-center justify-between">
                    <div>
                       <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">当前追踪目标</p>
                       <p className="text-[16px] font-bold text-[#000000D9]">{selectedLog.target}</p>
                    </div>
                    <button 
                      onClick={() => setShowManuscript(true)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#000000D9] hover:bg-[#FAFAFA] hover:border-[#D9D9D9] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] active:scale-95"
                    >
                       <ExternalLink size={14} /> 查看原稿
                    </button>
                 </div>

                 <div className="relative space-y-0">
                    <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-[#F5F5F5]"></div>
                    {traceSteps.map((step, idx) => (
                      <div key={idx} className="relative flex gap-6 pb-10 last:pb-0 group">
                         <div className={cn(
                           "relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border-4 border-white transition-all",
                           step.status === 'done' ? "bg-[#F6FFED] text-[#52C41A]" : 
                           step.status === 'current' ? "bg-[#1677FF] text-white scale-110 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]" :
                           "bg-[#FAFAFA] text-slate-300"
                         )}>
                            <step.icon size={20} />
                         </div>
                         <div className="flex-1 pt-1">
                            <div className="flex justify-between items-start mb-1">
                               <div className="flex items-center gap-2">
                                  <h4 className={cn("text-[14px] font-bold", step.status === 'pending' ? "text-[#00000040]" : "text-[#000000D9]")}>
                                    {step.action}
                                  </h4>
                                  {step.status === 'current' && (
                                    <span className="px-2 py-0.5 bg-blue-100 text-[#1677FF] text-[8px] font-black uppercase rounded-sm">正在审校中</span>
                                  )}
                                </div>
                                <span className="text-[10px] font-mono text-[#00000040]">{step.time}</span>
                            </div>
                            <p className="text-[12px] text-[#00000073] mb-2">{step.desc}</p>
                            <div className="flex items-center gap-2">
                               <User size={10} className="text-slate-300" />
                               <span className="text-[10px] font-bold text-[#00000040]">{step.user}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="p-6 bg-[#FAFAFA] border-t border-[#F0F0F0] flex gap-3">
                 <button className="flex-1 py-3 px-4 bg-white border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-all flex items-center justify-center gap-2">
                    <Download size={16} /> 导出证据链
                 </button>
                 <button className="flex-1 py-3 px-4 bg-slate-900 text-white rounded-[8px] text-[12px] font-bold hover:bg-slate-800 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-200">
                    一键追回/下架
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manuscript Preview Modal */}
      <AnimatePresence>
        {showManuscript && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 lg:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowManuscript(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="p-6 border-b border-[#F0F0F0] flex justify-between items-center bg-white sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[6px] bg-[#F6FFED] flex items-center justify-center text-[#52C41A]">
                    <FileText size={18} />
                  </div>
                  <h3 className="font-bold text-[#000000D9]">原稿预览</h3>
                </div>
                <button 
                  onClick={() => setShowManuscript(false)}
                  className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all"
                >
                  <X size={20} className="text-[#00000040]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 md:p-12">
                <div className="max-w-3xl mx-auto space-y-8">
                  <header className="space-y-4 border-b border-[#F0F0F0] pb-8 text-center md:text-left">
                    <h1 className="text-3xl font-black text-[#000000D9] leading-tight">
                      {manuscriptContent.title}
                    </h1>
                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-[14px] text-[#00000073]">
                      <div className="flex items-center gap-1.5 font-medium text-[#000000D9]">
                        <User size={14} className="text-[#00000040]" />
                        {manuscriptContent.author}
                      </div>
                      <div className="w-1 h-1 bg-[#00000040] rounded-full" />
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {manuscriptContent.time}
                      </div>
                    </div>
                  </header>

                  <div className="prose prose-slate prose-lg max-w-none">
                    {manuscriptContent.body.split('\n\n').map((para, i) => (
                      <p key={i} className="text-[#000000D9] leading-relaxed mb-6 last:mb-0">
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="pt-8 border-t border-[#F0F0F0] flex flex-wrap gap-2">
                    {manuscriptContent.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-[#E6F4FF] text-[#1677FF] text-[12px] font-bold rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#FAFAFA] border-t border-[#F0F0F0] flex justify-end gap-3">
                 <button 
                  onClick={() => setShowManuscript(false)}
                  className="px-6 py-2.5 bg-white border border-[#F0F0F0] text-[#00000073] rounded-[8px] text-[12px] font-bold hover:bg-[#FAFAFA] transition-all"
                 >
                    关闭预览
                 </button>
                 <button className="px-6 py-2.5 bg-[#1677FF] text-white rounded-[8px] text-[12px] font-bold hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)] flex items-center gap-2">
                    <Download size={14} /> 离线下载原件
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

