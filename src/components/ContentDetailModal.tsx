import React from 'react';
import { X, User, Calendar, Tag, ShieldCheck, ShieldAlert, FileText, Image as ImageIcon, Video, UserCheck, Globe, Info, ExternalLink, Share2, Edit, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ContentDetailModalProps {
  content: any;
  onClose: () => void;
  onSave?: (updatedContent: any) => void;
}

export default function ContentDetailModal({ content, onClose, onSave }: ContentDetailModalProps) {
  if (!content) return null;

  const [isEditing, setIsEditing] = React.useState(false);
  const [editTitle, setEditTitle] = React.useState(content.title || '');
  const [editDescription, setEditDescription] = React.useState(content.description || content.summary || '');
  const [editFullText, setEditFullText] = React.useState(content.fullText || '');

  React.useEffect(() => {
    setEditTitle(content.title || '');
    setEditDescription(content.description || content.summary || '');
    setEditFullText(content.fullText || '');
    setIsEditing(false);
  }, [content]);

  const highlightSensitiveWords = (text: string) => {
    if (!text || !content.sensitiveWords || content.sensitiveWords.length === 0) return text;
    
    // Create a regex to match all sensitive words
    const escapedWords = content.sensitiveWords.map((word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedWords.join('|')})`, 'gi');
    
    const parts = text.split(regex);
    
    return parts.map((part: string, i: number) => {
      if (content.sensitiveWords.some((word: string) => word.toLowerCase() === part.toLowerCase())) {
        return (
          <span 
            key={i} 
            className="bg-rose-100/80 text-[#FF4D4F] px-1 rounded border-b border-rose-300 font-medium"
            title="检测到敏感词"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const renderContentBody = () => {
    switch (content.type) {
      case 'article':
        return (
          <div className="prose prose-slate max-w-none">
            <div className="bg-[#FAFAFA] p-6 rounded-[8px] border border-[#F0F0F0]">
              <h3 className="text-xl font-bold text-[#000000D9] mb-4">{content.title}</h3>
              <div className="space-y-4 text-[#000000D9] leading-relaxed">
                {content.fullText ? content.fullText.split('\n').map((p: string, i: number) => (
                  <p key={i}>{highlightSensitiveWords(p)}</p>
                )) : <p>暂无详细文本内容。</p>}
              </div>
            </div>
          </div>
        );
      case 'image-text':
        return (
          <div className="space-y-6">
            <div className="bg-[#FAFAFA] p-6 rounded-[8px] border border-[#F0F0F0]">
              <h3 className="text-xl font-bold text-[#000000D9] mb-4">{content.title}</h3>
              <p className="text-[#000000D9] mb-6 leading-relaxed">{highlightSensitiveWords(content.description)}</p>
              <div className="grid grid-cols-2 gap-4">
                {content.images?.map((img: string, i: number) => (
                  <div key={i} className="aspect-video rounded-[6px] overflow-hidden border border-[#F0F0F0] bg-white group">
                    <img 
                      src={img} 
                      alt={`content-${i}`} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'video':
        return (
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-[8px] overflow-hidden aspect-video relative group flex items-center justify-center border border-slate-800 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-white/30 transition-all border border-white/30">
                <Video size={32} fill="currentColor" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[14px] font-medium truncate">{content.title}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-[#1677FF]" />
                  </div>
                  <span className="text-[10px] font-mono">02:45 / 08:12</span>
                </div>
              </div>
            </div>
            <div className="bg-[#FAFAFA] p-6 rounded-[8px] border border-[#F0F0F0]">
              <h3 className="text-[18px] font-bold text-[#000000D9] mb-2">视频简介</h3>
              <p className="text-[#00000073] text-[14px] leading-relaxed">{highlightSensitiveWords(content.description) || '该视频暂无详细文字说明。'}</p>
            </div>
          </div>
        );
      case 'text-video':
        return (
          <div className="space-y-6">
            <div className="bg-[#FAFAFA] p-6 rounded-[8px] border border-[#F0F0F0]">
              <h3 className="text-xl font-bold text-[#000000D9] mb-4">{content.title}</h3>
              <div className="space-y-6">
                <div className="bg-slate-900 rounded-[6px] overflow-hidden aspect-video relative flex items-center justify-center border border-slate-800">
                  <Video size={48} className="text-white/20" />
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded">视频附件</div>
                </div>
                <div className="text-[#000000D9] leading-relaxed space-y-4">
                  {content.fullText ? content.fullText.split('\n').map((p: string, i: number) => (
                    <p key={i}>{highlightSensitiveWords(p)}</p>
                  )) : <p>暂无详细文本内容。</p>}
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="p-12 text-center text-[#00000040]">未知内容类型</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay - No blur, slightly darker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40"
      />
      
      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-white w-full max-w-4xl h-full shadow-2xl flex flex-col overflow-hidden"
      >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#F0F0F0] flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-[8px] flex items-center justify-center",
                content.type === 'article' ? "bg-[#E6F4FF] text-[#1677FF]" :
                content.type === 'video' ? "bg-purple-50 text-purple-600" :
                content.type === 'image-text' ? "bg-[#F6FFED] text-[#52C41A]" :
                "bg-[#FFFBE6] text-[#FA8C16]"
              )}>
                {content.type === 'article' ? <FileText size={20} /> :
                 content.type === 'video' ? <Video size={20} /> :
                 content.type === 'image-text' ? <ImageIcon size={20} /> :
                 <Video size={20} />}
              </div>
              <div>
                <h2 className="text-[18px] font-bold text-[#000000D9]">稿件详情查看</h2>
                <p className="text-[12px] text-[#00000073] font-mono">ID: {content.id}</p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] text-[#00000040] hover:text-[#00000073] transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {isEditing ? (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-3 bg-[#1677FF] rounded-full" />
                        <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-wider">编辑标题</label>
                      </div>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="请输入稿件标题..."
                        className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-3 text-[14px] font-bold text-[#000000D9] focus:bg-white focus:border-[#1677FF] hover:border-[#1677FF] outline-none transition-all focus:ring-2 focus:ring-[#1677FF]/20"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-3 bg-[#1677FF] rounded-full" />
                        <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-wider">编辑摘要</label>
                      </div>
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        rows={4}
                        placeholder="请输入稿件摘要..."
                        className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[14px] font-medium text-[#000000D9] leading-relaxed focus:bg-white focus:border-[#1677FF] hover:border-[#1677FF] outline-none transition-all focus:ring-2 focus:ring-[#1677FF]/20"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-3 bg-[#1677FF] rounded-full" />
                        <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-wider">
                          {content.type === 'article' || content.type === 'text-video' ? '编辑正文' : '编辑描述/正文'}
                        </label>
                      </div>
                      <textarea
                        value={editFullText}
                        onChange={(e) => setEditFullText(e.target.value)}
                        rows={12}
                        placeholder="请输入稿件详细正文或相关描述..."
                        className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] p-4 text-[13px] font-mono leading-relaxed text-[#000000D9] focus:bg-white focus:border-[#1677FF] hover:border-[#1677FF] outline-none transition-all focus:ring-2 focus:ring-[#1677FF]/20"
                        style={{ minHeight: '300px' }}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <section>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-1 h-4 bg-[#1677FF] rounded-full" />
                        <h3 className="text-[14px] font-bold text-[#000000D9] uppercase tracking-wider">稿件摘要</h3>
                      </div>
                      <div className="bg-[#FFFBE6]/50 p-6 rounded-[8px] border border-[#FFE58F]/50 italic text-[#000000D9] text-[14px] leading-relaxed">
                        {content.description || content.summary || '系统智能生成摘要中...'}
                      </div>
                    </section>

                    <section>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-1 h-4 bg-[#1677FF] rounded-full" />
                        <h3 className="text-[14px] font-bold text-[#000000D9] uppercase tracking-wider">稿件正文</h3>
                      </div>
                      {renderContentBody()}
                    </section>

                    <section className="bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-1 h-4 bg-[#1677FF] rounded-full" />
                        <h3 className="text-[14px] font-bold text-[#000000D9] uppercase tracking-wider">机审分析</h3>
                      </div>
                      <div className="space-y-4">
                        {content.sensitiveWords && content.sensitiveWords.length > 0 && (
                          <div className="p-3 bg-white rounded-[6px] border border-[#F0F0F0]">
                            <div className="flex items-center gap-3 mb-2">
                              <ShieldAlert size={18} className="text-[#FF4D4F]" />
                              <span className="text-[14px] font-medium text-[#000000D9]">敏感词命中 ({content.sensitiveWords.length})</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {content.sensitiveWords.map((word: string) => (
                                <span key={word} className="text-[10px] font-bold text-[#FF4D4F] bg-[#FFF2F0] px-2 py-0.5 rounded border border-[#FFCCC7]">
                                  {word}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between p-3 bg-white rounded-[6px] border border-[#F0F0F0]">
                          <div className="flex items-center gap-3">
                            <Tag size={18} className="text-[#1677FF]" />
                            <span className="text-[14px] font-medium text-[#000000D9]">智能标签</span>
                          </div>
                          <div className="flex gap-2">
                            {content.tags?.map((tag: string) => (
                              <span key={tag} className="text-[10px] bg-[#F5F5F5] text-[#00000073] px-2 py-0.5 rounded">{tag}</span>
                            )) || <span className="text-[12px] text-[#00000040]">无标签</span>}
                          </div>
                        </div>
                      </div>
                    </section>
                  </>
                )}
              </div>

              {/* Right: Sidebar Info */}
              <div className="space-y-6">
                {/* Manuscript Basic Info */}
                <div className="bg-white rounded-[8px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] overflow-hidden">
                  <div className="px-4 py-3 bg-[#FAFAFA] border-b border-[#F0F0F0] flex items-center gap-2">
                    <Info size={16} className="text-[#00000040]" />
                    <span className="text-[12px] font-bold text-[#000000D9] uppercase tracking-wider">基础信息</span>
                  </div>
                  <div className="p-4 grid grid-cols-2 gap-x-4 gap-y-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">内容类型</span>
                      <span className="text-[12px] font-bold text-[#000000D9]">{content.type}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">内容分类</span>
                      <span className="text-[12px] font-bold text-[#000000D9]">{content.category}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">发布时间</span>
                      <span className="text-[12px] font-bold text-[#000000D9] font-mono">{content.publishTime}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">入库时间</span>
                      <span className="text-[12px] font-bold text-[#000000D9] font-mono">{content.storageTime}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">入库时长</span>
                      <span className="text-[12px] font-bold text-[#1677FF]">{content.storageDuration}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase">出库状态</span>
                      <span className={cn(
                        "text-[12px] font-bold",
                        content.exportStatus === 'exported' ? "text-[#1677FF]" : "text-[#00000040]"
                      )}>
                        {content.exportStatus === 'exported' ? '已出库' : '未出库'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest leading-none mb-1">输出 RSS 渠道</span>
                      {content.exportDestination && content.exportDestination !== '-' ? (
                        <div className="flex flex-wrap gap-1.5">
                          {content.exportDestination.split(',').map((dest: string, idx: number) => (
                             <span key={idx} className="px-2 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded text-[10px] font-bold border border-[#F0F0F0]">
                               {dest.trim()}
                             </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[12px] font-bold text-[#000000D9]">-</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Source Info */}
                <div className="bg-white rounded-[8px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] overflow-hidden">
                  <div className="px-4 py-3 bg-[#FAFAFA] border-b border-[#F0F0F0] flex items-center gap-2">
                    <Globe size={16} className="text-[#00000040]" />
                    <span className="text-[12px] font-bold text-[#000000D9] uppercase tracking-wider">信源基本信息</span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#F0F0F0] flex items-center justify-center text-[18px] font-bold text-[#00000040] overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${content.author}`} alt={content.author} />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#000000D9] text-[14px]">{content.author}</h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          <UserCheck size={12} className="text-[#1677FF]" />
                          <span className="text-[10px] text-[#00000073]">官方认证信源</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3 pt-3 border-t border-slate-50">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-[#00000040] uppercase">信任等级</span>
                        <span className="text-[10px] font-bold text-[#1677FF] bg-[#E6F4FF] px-2 py-0.5 rounded">
                          {content.authorLevel || '自媒体'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-[#00000040] uppercase">所属行业</span>
                        <span className="text-[10px] font-bold text-[#00000073]">{content.authorIndustry || '科技'}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 py-2 bg-[#FAFAFA] hover:bg-[#F5F5F5] text-[#00000073] text-[12px] font-bold rounded-[6px] transition-colors border border-[#F0F0F0] flex items-center justify-center gap-2">
                      <ExternalLink size={12} />
                      查看信源主页
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA]/50 flex justify-end gap-3">
            {isEditing ? (
              <>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-white border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-all"
                >
                  取消
                </button>
                <button 
                  onClick={() => {
                    if (onSave) {
                      onSave({
                        ...content,
                        title: editTitle,
                        description: editDescription,
                        summary: editDescription,
                        fullText: editFullText,
                      });
                    }
                    setIsEditing(false);
                  }}
                  className="px-6 py-2 bg-[#1677FF] text-white rounded-[8px] text-[14px] font-bold shadow-[0_6.5px_16px_0_rgba(22,119,255,0.15)] hover:bg-blue-700 transition-all flex items-center gap-1.5"
                >
                  <Save size={16} />
                  保存
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-[8px] text-[14px] font-bold shadow-[0_4px_12px_rgba(245,158,11,0.2)] transition-all flex items-center gap-1.5"
                >
                  <Edit size={16} />
                  编辑此稿件
                </button>
                <button 
                  onClick={onClose}
                  className="px-6 py-2 bg-white border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-all"
                >
                  关闭窗口
                </button>
                <button className="px-6 py-2 bg-[#1677FF] text-white rounded-[8px] text-[14px] font-bold shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20 hover:bg-blue-700 transition-all">
                  导出稿件
                </button>
              </>
            )}
          </div>
        </motion.div>
    </div>
  );
}
