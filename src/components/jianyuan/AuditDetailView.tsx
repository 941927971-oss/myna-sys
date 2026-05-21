import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  UserPlus, 
  Info, 
  Bot, 
  Eye, 
  Clock, 
  FileText,
  Share2,
  AlertCircle,
  TrendingDown,
  TrendingUp,
  ExternalLink,
  User,
  Calendar
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface AuditDetailViewProps {
  onBack: () => void;
}

export default function AuditDetailView({ onBack }: AuditDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'ai' | 'accounts' | 'logs'>('content');
  const [remark, setRemark] = useState('');

  const content = {
    title: '2026年全球科技峰会在深开幕，聚焦AI大模型与人形机器人',
    author: '张三',
    time: '2026-04-29 08:30',
    type: '科技新闻',
    stage: '一审中',
    body: `
      <p>今日，2026年全球科技峰会在深圳正式拉开帷幕。本次峰会吸引了来自全球50多个国家和地区的3000多名行业精英、专家学者和企业代表出席。</p>
      <p>峰会的核心议题聚焦于“AI大模型及其在产业端的规模化应用”以及“人形机器人的迭代与家庭场景落地”。</p>
      <p>现场展示了多款世界领先的人形机器人原型，其动作的流畅性与环境感知的灵敏度较往年有了质的飞跃。此外，多家顶级科技厂商发布了基于TB级参数量的超大规模语言模型，展示了在逻辑推理与复杂指令执行方面的卓越能力。</p>
      <p>特约评论员认为，2026年将成为通用人工智能（AGI）迈向实质性落地的一年。</p>
    `
  };

  const aiAnalysis = {
    riskLevel: '低',
    riskScore: 12,
    labels: ['客观中立', '结构完整', '时效性强'],
    sensitiveWords: [],
    qualityScore: 92,
    highlights: [
      { text: 'TB级参数量', comment: '数据引用需核实来源' },
      { text: '通用人工智能（AGI）', comment: '属于前沿概念，建议标注解释' }
    ]
  };

  const selectedAccounts = [
    { id: '1', name: '官方公众号', platform: 'WeChat', iconColor: 'bg-[#52C41A]' },
    { id: '2', name: '科技频道官方抖号', platform: 'Douyin', iconColor: 'bg-slate-900' },
    { id: '3', name: '新闻客户端', platform: 'App', iconColor: 'bg-[#1677FF]' }
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white rounded-[8px] transition-all text-[#00000073]"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-[#E6F4FF] text-[#1677FF] text-[10px] font-bold">稿件审校 / {content.stage}</span>
              <span className="text-[10px] text-[#00000040] font-mono">ID: C-001</span>
            </div>
            <h1 className="text-xl font-bold text-[#000000D9] line-clamp-1">{content.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-[8px] border border-[#F0F0F0] text-[14px] font-bold text-[#00000073] hover:bg-white transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <UserPlus size={16} /> 转交他人
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#FFF2F0] text-[#FF4D4F] text-[14px] font-bold hover:bg-rose-100 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] shadow-rose-100/50">
            <XCircle size={16} /> 驳回
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#1677FF] text-white text-[14px] font-bold hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
            <CheckCircle2 size={16} /> 审核通过 (通过一审)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pb-20">
        {/* Main Content Area */}
        <div className="xl:col-span-2 space-y-6">
          <div className="card-base bg-white overflow-hidden">
            <div className="flex border-b border-slate-50">
              {[
                { id: 'content', label: '正文内容', icon: FileText },
                { id: 'ai', label: 'AI 辅助报告', icon: Bot },
                { id: 'accounts', label: '分发账号列表', icon: Share2 },
                { id: 'logs', label: '审核日志', icon: Clock },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex items-center gap-2 px-6 py-4 text-[12px] font-bold transition-all relative",
                    activeTab === tab.id 
                      ? "text-[#1677FF] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-[#1677FF]" 
                      : "text-[#00000040] hover:text-[#00000073]"
                  )}
                >
                  <tab.icon size={14} /> {tab.label}
                </button>
              ))}
            </div>

            <div className="p-8">
              {activeTab === 'content' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <header className="border-b border-[#F0F0F0] pb-8">
                    <h1 className="text-3xl font-bold text-[#000000D9] leading-tight mb-4">{content.title}</h1>
                    <div className="flex items-center gap-6 text-[14px] text-[#00000040] font-medium">
                      <span className="flex items-center gap-1.5"><User size={14} /> 编辑：{content.author}</span>
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> 时间：{content.time}</span>
                      <span className="flex items-center gap-1.5"><Info size={14} /> 分类：{content.type}</span>
                    </div>
                  </header>
                  <article 
                    className="prose prose-slate max-w-none prose-p:text-[#00000073] prose-p:leading-loose prose-p:text-[18px]"
                    dangerouslySetInnerHTML={{ __html: content.body }}
                  />
                  <div className="pt-10 border-t border-slate-50">
                    <h4 className="text-[14px] font-bold text-[#000000D9] mb-4 flex items-center gap-2">
                       <FileText size={16} className="text-[#1677FF]"/> 封面图 / 附件资源
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                       <div className="aspect-video rounded-[8px] bg-[#F5F5F5] flex items-center justify-center border-2 border-dashed border-[#F0F0F0]">
                          <Eye className="text-slate-300" size={24} />
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 rounded-[12px] bg-[#E6F4FF]/50 border border-blue-100">
                         <div className="flex justify-between items-start mb-2">
                            <h4 className="text-[12px] font-bold text-[#1677FF]">综合质量评分</h4>
                            <Bot size={16} className="text-blue-300" />
                         </div>
                         <div className="flex items-end gap-2">
                            <span className="text-3xl font-black text-[#1677FF]">{aiAnalysis.qualityScore}</span>
                            <span className="text-[12px] text-blue-400 mb-1">分 (优秀)</span>
                         </div>
                      </div>
                      <div className={cn(
                        "p-4 rounded-[12px] border",
                        aiAnalysis.riskLevel === '低' ? "bg-[#F6FFED] border-[#B7EB8F]" : "bg-[#FFF2F0] border-[#FFCCC7]"
                      )}>
                         <div className="flex justify-between items-start mb-2">
                            <h4 className={cn("text-[12px] font-bold", aiAnalysis.riskLevel === '低' ? "text-[#52C41A]" : "text-[#FF4D4F]")}>政治/合规风险</h4>
                            <ShieldAlert size={16} className={aiAnalysis.riskLevel === '低' ? "text-emerald-300" : "text-rose-300"} />
                         </div>
                         <div className="flex items-end gap-2">
                            <span className={cn("text-3xl font-black", aiAnalysis.riskLevel === '低' ? "text-[#52C41A]" : "text-[#FF4D4F]")}>{aiAnalysis.riskLevel}</span>
                            <span className={cn("text-[12px] mb-1", aiAnalysis.riskLevel === '低' ? "text-emerald-400" : "text-rose-400")}>风险等级</span>
                         </div>
                      </div>
                      <div className="p-4 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0]">
                         <div className="flex justify-between items-start mb-2">
                            <h4 className="text-[12px] font-bold text-[#00000073]">敏感词命中</h4>
                            <AlertCircle size={16} className="text-slate-300" />
                         </div>
                         <div className="flex items-end gap-2">
                            <span className="text-3xl font-black text-[#000000D9]">{aiAnalysis.sensitiveWords.length}</span>
                            <span className="text-[12px] text-[#00000040] mb-1">处重合</span>
                         </div>
                      </div>
                   </div>

                   <div>
                      <h4 className="text-[14px] font-bold text-[#000000D9] mb-4">内容高亮与风险提示</h4>
                      <div className="space-y-3">
                         {aiAnalysis.highlights.map((h, i) => (
                           <div key={i} className="p-4 rounded-[8px] border border-[#F0F0F0] bg-white flex items-start gap-4">
                              <div className="w-1.5 h-10 rounded-full bg-amber-400"></div>
                              <div>
                                 <p className="text-[12px] font-black text-[#00000040] uppercase tracking-widest mb-1">提示片段</p>
                                 <p className="text-[14px] font-bold text-[#000000D9]">“{h.text}”</p>
                                 <p className="text-[12px] text-[#FA8C16] font-medium mt-1">建议：{h.comment}</p>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'accounts' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                   <div className="flex justify-between items-center bg-[#FAFAFA] p-4 rounded-[8px]">
                      <div>
                         <h4 className="text-[14px] font-bold text-[#000000D9]">拟分发账号列表</h4>
                         <p className="text-[12px] text-[#00000040] mt-0.5">根据作者身份已自动匹配默认账号</p>
                      </div>
                      <button className="px-3 py-1.5 bg-[#1677FF] text-white text-[12px] font-bold rounded-[6px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                        + 添加账号
                      </button>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedAccounts.map(account => (
                        <div key={account.id} className="p-4 rounded-[8px] border border-[#F0F0F0] flex items-center justify-between hover:border-blue-200 transition-colors group">
                           <div className="flex items-center gap-3">
                              <div className={cn("w-10 h-10 rounded-[6px] flex items-center justify-center text-white", account.iconColor)}>
                                 <Share2 size={20} />
                              </div>
                              <div>
                                 <p className="text-[14px] font-bold text-[#000000D9]">{account.name}</p>
                                 <p className="text-[10px] text-[#00000040] uppercase font-black">{account.platform}</p>
                              </div>
                           </div>
                           <button className="p-2 text-slate-300 hover:text-[#FF4D4F] opacity-0 group-hover:opacity-100 transition-all">
                              <XCircle size={18} />
                           </button>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {activeTab === 'logs' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                   <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#F5F5F5]">
                      {[
                        { stage: '一审通过', user: '管理员', opinion: '内容时效性强，数据引用规范，同意推向二审。', time: '2026-04-29 10:15', status: 'current' },
                        { stage: '提交一审', user: '张三', opinion: '峰会实时报导，重点关注AI与机器人部分。', time: '2026-04-29 08:30', status: 'past' },
                        { stage: '创建草稿', user: '张三', opinion: '--', time: '2026-04-29 08:05', status: 'past' },
                      ].map((log, i) => (
                        <div key={i} className="relative">
                           <div className={cn(
                             "absolute -left-[26px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-200",
                             log.status === 'current' ? "bg-[#1677FF] ring-blue-100" : "bg-[#00000040]"
                           )}></div>
                           <div className={cn(
                             "p-5 rounded-[12px] bg-[#FAFAFA]/50",
                             log.status === 'current' && "bg-white border border-blue-50 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] shadow-[0_2px_0_rgba(22,119,255,0.1)]/20"
                           )}>
                              <div className="flex justify-between items-start mb-3">
                                 <span className={cn("text-[12px] font-black uppercase tracking-widest", log.status === 'current' ? "text-[#1677FF]" : "text-[#00000040]")}>{log.stage}</span>
                                 <span className="text-[10px] text-slate-300 font-mono tracking-tighter">{log.time}</span>
                              </div>
                              <div className="flex items-center gap-3 mb-4">
                                 <div className="w-8 h-8 rounded-full bg-[#E8E8E8] overflow-hidden">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${log.user}`} alt="avatar" />
                                 </div>
                                 <span className="text-[14px] font-bold text-[#000000D9]">{log.user}</span>
                              </div>
                              <p className="text-[14px] text-[#00000073] italic bg-white/50 p-3 rounded-[8px] border border-slate-50">“ {log.opinion} ”</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          <div className="card-base bg-white p-6 sticky top-6">
            <h3 className="text-[14px] font-bold text-[#000000D9] mb-6 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#1677FF]" /> 本环节审核意见
            </h3>
            <textarea
              placeholder="请输入您的审核意见（必填）..."
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              className="w-full h-32 p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[12px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 resize-none mb-6"
            />
            
            <div className="space-y-4">
              <div className="p-4 rounded-[12px] border border-[#F0F0F0] bg-white">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-[12px] font-bold text-[#00000073]">当前流程看板</h4>
                  <span className="text-[10px] font-black text-[#1677FF] uppercase">三审流程</span>
                </div>
                <div className="space-y-3">
                   {[
                     { label: '编辑初稿', status: 'completed' },
                     { label: '一审 (进行中)', status: 'active' },
                     { label: '二审', status: 'upcoming' },
                     { label: '终审', status: 'upcoming' },
                   ].map((step, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          step.status === 'completed' ? "bg-[#52C41A]" :
                          step.status === 'active' ? "bg-[#1677FF] animate-pulse" : "bg-[#E8E8E8]"
                        )}></div>
                        <span className={cn(
                          "text-[12px] font-bold",
                          step.status === 'completed' ? "text-[#00000040] line-through" :
                          step.status === 'active' ? "text-[#1677FF]" : "text-[#00000040]"
                        )}>{step.label}</span>
                     </div>
                   ))}
                </div>
              </div>

              <div className="p-4 rounded-[12px] bg-[#FFFBE6] border border-[#FFE58F]">
                 <div className="flex gap-3">
                    <AlertCircle className="text-[#FA8C16] shrink-0" size={18} />
                    <div>
                       <h4 className="text-[12px] font-bold text-[#FA8C16]">审核规范提醒</h4>
                       <p className="text-[11px] text-[#FA8C16] mt-1 leading-relaxed">
                          请认真核实稿件中的技术参数和信源。涉及AI政策解读需参考《生成式人工智能服务管理暂行办法》。
                       </p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
