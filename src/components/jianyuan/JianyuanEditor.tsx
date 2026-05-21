import React, { useState } from 'react';
import { 
  Save, 
  Send, 
  Bold, 
  Italic, 
  Link, 
  Image, 
  List, 
  RotateCcw,
  Type,
  Layout,
  Plus,
  Trash2,
  ChevronDown,
  Info,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../../lib/utils';

export default function JianyuanEditor() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [remark, setRemark] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccounts, setSelectedAccounts] = useState([
    { id: '1', name: '官方公众号', platform: 'WeChat', isDefault: true },
    { id: '2', name: '新闻客户端', platform: 'App', isDefault: true }
  ]);

  const platforms = [
    { id: 'WeChat', label: '微信公众号', color: 'bg-[#52C41A]' },
    { id: 'Douyin', label: '抖音', color: 'bg-slate-900' },
    { id: 'Weibo', label: '微博', color: 'bg-[#FF4D4F]' },
    { id: 'App', label: '自有客户端', color: 'bg-[#1677FF]' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="sticky top-[-16px] lg:top-[-32px] z-20 bg-[#F5F7FA]/95 backdrop-blur-md pt-4 lg:pt-8 pb-4 -mx-4 lg:-mx-8 px-4 lg:px-8 border-b border-[#F0F0F0] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 max-w-[1600px] mx-auto">
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">创作稿件</h1>
            <p className="text-[14px] text-[#00000073] font-medium mt-1">创建高价值新闻内容，并提交标准化三审流程</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-[#F0F0F0] bg-white text-[14px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              <Save size={18} /> 保存草稿
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#1677FF] text-white text-[14px] font-black hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
              <Send size={18} /> 提交一审
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-6">
          {/* Main Editor */}
          <div className="card-base bg-white overflow-hidden flex flex-col min-h-[600px]">
            <div className="p-4 border-b border-[#F0F0F0] flex flex-wrap items-center gap-2 bg-[#FAFAFA]/50">
              <div className="flex items-center gap-1 pr-4 border-r border-[#F0F0F0] mr-2">
                {[Bold, Italic, Link, List].map((Icon, i) => (
                  <button key={i} className="p-2 text-[#00000073] hover:bg-white hover:text-[#1677FF] rounded-[6px] transition-all">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 pr-4 border-r border-[#F0F0F0] mr-2">
                {[Image, Type, Layout].map((Icon, i) => (
                   <button key={i} className="p-2 text-[#00000073] hover:bg-white hover:text-[#1677FF] rounded-[6px] transition-all">
                     <Icon size={18} />
                   </button>
                ))}
              </div>
              <button className="p-2 text-[#00000073] hover:bg-white hover:text-[#FF4D4F] rounded-[6px] transition-all ml-auto">
                <RotateCcw size={18} />
              </button>
            </div>
            
            <div className="flex-1 p-8">
              <input
                type="text"
                placeholder="请输入稿件标题..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-3xl font-bold text-[#000000D9] border-none focus:outline-none placeholder:text-slate-200 mb-8"
              />
              <textarea
                placeholder="在这里输入内容..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full flex-1 text-[18px] text-[#000000D9] border-none focus:outline-none placeholder:text-slate-200 resize-none min-h-[400px]"
              />
            </div>
          </div>

          {/* Submission Config */}
          <div className="card-base bg-white p-8">
             <h3 className="text-[18px] font-bold text-[#000000D9] mb-6 flex items-center gap-2">
               <Info size={20} className="text-[#1677FF]" /> 提交流程配置
             </h3>
             <div className="space-y-6">
                <div>
                   <label className="text-[12px] font-black text-[#00000040] tracking-widest uppercase mb-3 block">提交备注 (提醒审核人)</label>
                   <textarea
                     placeholder="请填写稿件背景、风险点或需要审核人重点关注的内容..."
                     value={remark}
                     onChange={(e) => setRemark(e.target.value)}
                     className="w-full h-24 p-4 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[12px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 resize-none"
                   />
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Account Selector */}
          <div className="card-base bg-white p-6 sticky top-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[14px] font-bold text-[#000000D9]">分发账号清单</h3>
              <button className="p-1 px-2.5 rounded-[6px] bg-[#E6F4FF] text-[#1677FF] text-[10px] font-black uppercase tracking-tighter">匹配默认</button>
            </div>
            
            <div className="space-y-4 mb-8">
               {selectedAccounts.map(account => (
                 <div key={account.id} className="p-3 rounded-[8px] border border-[#F0F0F0] flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                       <span className={cn("w-1 h-8 rounded-full", account.platform === 'WeChat' ? "bg-[#52C41A]" : "bg-[#1677FF]")}></span>
                       <div>
                          <p className="text-[12px] font-bold text-[#000000D9]">{account.name}</p>
                          <p className="text-[10px] text-[#00000040] font-medium">{account.platform}</p>
                       </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-300 hover:text-[#FF4D4F] transition-all">
                       <Trash2 size={14} />
                    </button>
                 </div>
               ))}
                <div className="relative">
                  {isSearching ? (
                    <div className="space-y-2 animate-in fade-in zoom-in-95">
                      <div className="relative">
                        <input 
                          type="text" 
                          autoFocus
                          placeholder="搜索已有分发账号..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-[#FAFAFA] border border-blue-200 rounded-[8px] text-[12px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                        />
                        <Layout className="absolute left-3 top-2.5 text-[#1677FF] uppercase" size={14} />
                      </div>
                      <div className="max-h-[200px] overflow-y-auto p-1 bg-white border border-[#F0F0F0] rounded-[8px] shadow-xl shadow-slate-200/50 space-y-1">
                        {[
                          { id: '3', name: '体育头条号', platform: 'Toutiao' },
                          { id: '4', name: '快手政务中心', platform: 'Kuaishou' },
                          { id: '5', name: '央视频官方', platform: 'Yangshipin' }
                        ].filter(acc => acc.name.includes(searchQuery) || searchQuery === '').map(acc => (
                          <button 
                            key={acc.id}
                            onClick={() => {
                              setSelectedAccounts([...selectedAccounts, acc]);
                              setIsSearching(false);
                              setSearchQuery('');
                            }}
                            className="w-full p-2.5 flex items-center justify-between hover:bg-[#E6F4FF] rounded-[6px] text-left transition-all group/item"
                          >
                            <div className="flex flex-col">
                              <span className="text-[12px] font-bold text-[#000000D9]">{acc.name}</span>
                              <span className="text-[10px] text-[#00000040]">{acc.platform}</span>
                            </div>
                            <Plus size={14} className="text-slate-300 group-hover/item:text-[#1677FF]" />
                          </button>
                        ))}
                        {searchQuery && ![ '体育头条号', '快手政务中心', '央视频官方'].some(n => n.includes(searchQuery)) && (
                          <p className="p-4 text-[10px] text-[#00000040] text-center">未找到相关账号</p>
                        )}
                      </div>
                      <button 
                        onClick={() => setIsSearching(false)}
                        className="w-full py-2 text-[10px] font-bold text-[#00000040] hover:text-[#00000073]"
                      >
                        收起搜索
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsSearching(true)}
                      className="w-full py-3 rounded-[8px] border-2 border-dashed border-[#F0F0F0] text-[11px] font-bold text-[#00000040] hover:bg-[#FAFAFA] hover:border-[#F0F0F0] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Plus size={14} /> 添加分发渠道
                    </button>
                  )}
                </div>
            </div>

            <div className="mt-10 p-4 rounded-[12px] bg-[#E6F4FF] border border-blue-100">
               <div className="flex gap-2">
                  <CheckCircle2 size={16} className="text-[#1677FF] shrink-0" />
                  <p className="text-[10px] text-[#1677FF] leading-relaxed font-medium">
                    当前内容已接入 **AI 辅助检测**，提交后将自动生成风险评估报。
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
