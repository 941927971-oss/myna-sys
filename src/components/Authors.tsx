import React from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  ExternalLink,
  ChevronRight,
  LayoutGrid,
  List,
  AlertCircle,
  Info,
  Settings,
  X,
  Save,
  Globe,
  Tag,
  Clock,
  Shield,
  MapPin,
  Link2,
  Trash2,
  Edit,
  ArrowLeft,
  Briefcase,
  Users2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { cn } from '../lib/utils';
import Pagination from './Pagination';
import ContentDetailModal from './ContentDetailModal';
import { AnimatePresence } from 'motion/react';

const authors = [
  { id: 1, uid: 'A8K9M2', name: '科技每日推送', level: 'LEVEL_6', riskLevel: '低', industry: '科技', tags: ['数码', 'AI'], region: '广东', sourceLink: 'https://tech.push.com', todayCount: 45, createdAt: '2023-12-15 10:20', channelCount: 2, contentCount: 1256, status: 'active', accounts: [
    { id: 1, name: '科技每日推送', type: 'api', platform: '抖音', freq: 30, status: 'enabled', scrapedCount: 856, lastSync: '2024-11-13 20:46', risks: [] },
    { id: 5, name: 'TechPush', type: 'crawler', platform: 'B站', freq: 60, status: 'enabled', scrapedCount: 400, lastSync: '2024-11-13 19:30', risks: ['更新过少（中）'] }
  ]},
  { id: 2, uid: 'J8F2V9', name: '新华网', level: 'LEVEL_1', riskLevel: '低', industry: '新闻', tags: ['时政', '国际'], region: '北京', sourceLink: 'http://www.xinhuanet.com', todayCount: 120, createdAt: '2023-10-05 08:30', channelCount: 5, contentCount: 45210, status: 'active', accounts: [
    { id: 6, name: '新华网官方', type: 'crawler', platform: '微博', freq: 15, status: 'enabled', scrapedCount: 15210, lastSync: '2024-11-13 20:50', risks: [] },
    { id: 7, name: '新华网', type: 'api', platform: '今日头条', freq: 5, status: 'enabled', scrapedCount: 30000, lastSync: '2024-11-13 21:00', risks: ['响应过长（中）'] }
  ]},
  { id: 3, uid: 'Q9T1L5', name: '澎湃新闻', level: 'LEVEL_2', riskLevel: '低', industry: '新闻', tags: ['社会', '深度'], region: '上海', sourceLink: 'https://thepaper.cn', todayCount: 85, createdAt: '2023-11-20 14:15', channelCount: 3, contentCount: 12800, status: 'active', accounts: [
    { id: 8, name: '澎湃', type: 'api', platform: '澎湃新闻', freq: 10, status: 'enabled', scrapedCount: 12800, lastSync: '2024-11-13 20:45', risks: [] }
  ]},
  { id: 4, uid: 'X2P8N4', name: '自媒体-小王', level: 'LEVEL_6', riskLevel: '中', industry: '生活', tags: ['美食', '探店'], region: '成都', sourceLink: 'http://weibo.com/xiaowang', todayCount: 3, createdAt: '2024-03-01 09:00', channelCount: 1, contentCount: 85, status: 'warning', accounts: [
    { id: 9, name: '小王美食', type: 'crawler', platform: '微博', freq: 120, status: 'disabled', scrapedCount: 85, lastSync: '2024-11-12 10:00', risks: ['不可访问（高）', '结构改变（高）'] }
  ]},
  { id: 5, uid: 'M5R6D1', name: '风险账号-01', level: 'LEVEL_6', riskLevel: '高', industry: '未知', tags: ['垃圾内容'], region: '海外', sourceLink: 'unknown', todayCount: 0, createdAt: '2024-05-12 22:00', channelCount: 1, contentCount: 12, status: 'blocked', accounts: [
    { id: 10, name: '不明账号', type: 'crawler', platform: '未知', freq: 0, status: 'disabled', scrapedCount: 12, lastSync: '-', risks: ['反爬拦截（高）', '网站改版（高）'] }
  ]},
  { id: 6, uid: 'Y7H3C8', name: '人民日报', level: 'LEVEL_1', riskLevel: '低', industry: '新闻', tags: ['权威', '综合'], region: '北京', sourceLink: 'http://people.com.cn', todayCount: 150, createdAt: '2023-09-01 00:00', channelCount: 8, contentCount: 98500, status: 'active', accounts: [] },
];

const LevelBadge = ({ level }: { level: string }) => {
  const configs: any = {
    LEVEL_1: { label: '央级媒体', class: 'bg-red-50 text-red-700 border-red-100' },
    LEVEL_2: { label: '省级媒体', class: 'bg-orange-50 text-orange-700 border-orange-100' },
    LEVEL_3: { label: '市级媒体', class: 'bg-[#FFFBE6] text-[#FA8C16] border-[#FFE58F]' },
    LEVEL_4: { label: '区县级媒体', class: 'bg-[#E6F4FF] text-[#1677FF] border-blue-100' },
    LEVEL_5: { label: '认证媒体', class: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
    LEVEL_6: { label: '自媒体/其他媒体', class: 'bg-[#FAFAFA] text-[#00000073] border-[#F0F0F0]' },
  };
  const config = configs[level] || configs.LEVEL_6;
  return <span className={cn("status-badge border", config.class)}>{config.label}</span>;
};

const SourceAccountManagement = ({ author, onBack, onSelectAccount, onSettings }: { author: any, onBack: () => void, onSelectAccount: (acc: any) => void, onSettings: (acc: any) => void }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-[#F5F5F5] rounded-[6px] text-[#00000073] transition-colors"
        >
          <ChevronRight className="rotate-180" size={20} />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-[#000000D9]">{author.name}</h2>
            <span className="text-[12px] bg-[#F5F5F5] text-[#00000073] px-2 py-0.5 rounded font-mono">ID: {author.uid}</span>
            <span className={cn(
              "text-[10px] px-2 py-0.5 rounded font-bold border",
              author.riskLevel === '高' ? "bg-[#FFF2F0] text-[#FF4D4F] border-[#FFCCC7]" :
              author.riskLevel === '中' ? "bg-[#FFFBE6] text-[#FA8C16] border-[#FFE58F]" :
              "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]"
            )}>
              风险等级: {author.riskLevel}
            </span>
          </div>
          <p className="text-[14px] text-[#00000073] mt-1">查看该信源在不同平台抓取的账号及其抓取详情</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-[12px] text-[#00000040] font-medium">累计稿件</p>
          <p className="text-[18px] font-black text-[#000000D9] tracking-tight">{author.contentCount}</p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4">
      {author.accounts?.map((acc: any) => (
        <div key={acc.id} className="card-base group overflow-hidden">
          <div className="flex items-stretch">
            {/* Account Info */}
            <div 
              className="flex-1 p-6 cursor-pointer hover:bg-[#FAFAFA]/50 transition-colors"
              onClick={() => onSelectAccount(acc)}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-[#E6F4FF] flex items-center justify-center text-[#1677FF] font-bold">
                    {acc.platform[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#000000D9] group-hover:text-[#1677FF] transition-colors">{acc.name}</h3>
                    <p className="text-[12px] text-[#00000073] uppercase tracking-widest">{acc.platform} • {acc.type}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className={cn(
                    "status-badge text-[10px] py-0",
                    acc.status === 'enabled' ? "bg-[#F6FFED] text-[#52C41A]" : "bg-[#F5F5F5] text-[#00000073]"
                  )}>
                    {acc.status === 'enabled' ? '运行中' : '已停用'}
                  </span>
                  <p className="text-[10px] text-[#00000040] font-mono">Last Sync: {acc.lastSync}</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-6 pt-4 border-t border-slate-50">
                <div>
                  <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">抓取频率</p>
                  <p className="text-[14px] font-bold text-[#000000D9]">{acc.freq > 0 ? `${acc.freq}min` : '手动'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">抓取数量</p>
                  <p className="text-[14px] font-bold text-[#000000D9]">{acc.scrapedCount} <span className="text-[10px] font-medium text-[#00000040]">篇</span></p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">状态提示</p>
                  <div className="flex flex-wrap gap-1">
                    {acc.risks && acc.risks.length > 0 ? (
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#FFF2F0] border border-[#FFCCC7] text-[#FF4D4F] text-[10px] font-bold">
                        <AlertCircle size={12} />
                        有 {acc.risks.length} 个风险：{acc.risks.join(', ')}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#F6FFED] border border-[#B7EB8F] text-[#52C41A] text-[10px] font-bold">
                        <Info size={12} />
                        正常运行中
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="w-16 bg-[#FAFAFA] flex flex-col items-center justify-center border-l border-[#F0F0F0] group-hover:bg-[#E6F4FF] transition-colors py-2 gap-2">
              <button 
                onClick={() => onSelectAccount(acc)}
                className="p-2 text-[#00000040] hover:text-[#1677FF] transition-colors tooltip"
                title="查看抓取记录"
              >
                <ExternalLink size={20} />
              </button>
              <button 
                onClick={() => onSettings(acc)}
                className="p-2 text-[#00000040] hover:text-[#1677FF] transition-colors tooltip"
                title="账号设置"
              >
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
      )) || <div className="p-12 text-center text-[#00000040]">暂无关联账号数据</div>}
    </div>
  </div>
);

const AccountArticleList = ({ account, onBack }: { account: any, onBack: () => void }) => {
  const [selectedContent, setSelectedContent] = React.useState<any>(null);

  return (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
    <div className="flex items-center gap-4">
      <button 
        onClick={onBack}
        className="p-2 hover:bg-[#F5F5F5] rounded-[6px] text-[#00000073] transition-colors"
      >
        <ChevronRight className="rotate-180" size={20} />
      </button>
      <div>
        <h2 className="text-xl font-bold text-[#000000D9]">{account.name} - 抓取稿件详情</h2>
        <p className="text-[14px] text-[#00000073]">在该账号下抓取到的历史内容列表</p>
      </div>
    </div>

    <div className="card-base overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-[#FAFAFA]/50">
            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">标题</th>
            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">抓取时间</th>
            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">机审状态</th>
            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F0F0]">
          {[1, 2, 3, 4, 5].map((i) => {
            const title = i === 1 ? '关于 AI 算力平台的自动化部署实践指南' : 
                          i === 2 ? '内容中台架构演进：从单体到分布式分发' : 
                          '数字化转型的下半场：数据驱动的业务增长';
            const mockContent = {
              id: `mock-${i}`,
              title,
              type: 'article',
              author: account.name,
              authorLevel: '自媒体',
              authorIndustry: '科技',
              category: '科技',
              risk: 'low',
              status: 'passed',
              exportStatus: 'not_exported',
              exportDestination: '-',
              publishTime: `2024-11-13 14:2${i}`,
              storageTime: `2024-11-13 14:2${i}`,
              storageDuration: '10min',
              tags: ['科技', '互联网', '数字化'],
              sensitiveWords: [],
              fullText: '这是一篇测试文章的内容...'
            };

            return (
            <tr key={i} className="hover:bg-[#FAFAFA] transition-colors">
              <td className="px-6 py-4">
                <button 
                  onClick={() => setSelectedContent(mockContent)}
                  className="font-bold text-[#000000D9] text-left hover:text-[#1677FF] transition-colors truncate max-w-[400px]"
                >
                  {title}
                </button>
              </td>
              <td className="px-6 py-4 text-[12px] text-[#00000073] font-mono">2024-11-13 14:2{i}</td>
              <td className="px-6 py-4 text-[12px] text-[#52C41A] font-bold">审核通过</td>
              <td className="px-6 py-4 text-right">
                <button className="text-[12px] font-bold text-[#1677FF] hover:underline">原文链接</button>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    <AnimatePresence>
      {selectedContent && (
        <ContentDetailModal 
          content={selectedContent} 
          onClose={() => setSelectedContent(null)} 
        />
      )}
    </AnimatePresence>
  </div>
  );
};

const SettingsModal = ({ item, isOpen, onClose }: { item: any, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-[12px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-[6px] bg-[#1677FF] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20">
              <Settings size={18} />
            </div>
            <h3 className="font-bold text-[#000000D9]">设置账号基本信息</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#E8E8E8] rounded-full text-[#00000040] transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-2 gap-6">
            {/* Editable Fields */}
            <div className="space-y-4">
              <h4 className="text-[12px] font-black text-[#1677FF] uppercase tracking-widest flex items-center gap-2">
                <Shield size={14} /> 可修改信息
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">账号名称</label>
                  <input defaultValue={item.name} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">平台</label>
                  <input defaultValue={item.platform} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">抓取频率设置 (min)</label>
                  <input type="number" defaultValue={item.freq} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">源链接</label>
                  <div className="relative">
                    <Link2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                    <input defaultValue={item.sourceLink} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] pl-9 pr-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">源标签</label>
                  <div className="relative">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                    <input defaultValue={item.tags?.join(', ')} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] pl-9 pr-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">地区</label>
                  <div className="relative">
                    <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                    <input defaultValue={item.region} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] pl-9 pr-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#00000073] mb-1">媒体等级</label>
                  <select defaultValue={item.level} className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 outline-none transition-all">
                    <option value="LEVEL_1">央级媒体</option>
                    <option value="LEVEL_2">省级媒体</option>
                    <option value="LEVEL_3">市级媒体</option>
                    <option value="LEVEL_4">区县级媒体</option>
                    <option value="LEVEL_5">认证媒体</option>
                    <option value="LEVEL_6">自媒体/其他媒体</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Read-Only Fields */}
            <div className="space-y-4">
              <h4 className="text-[12px] font-black text-[#00000040] uppercase tracking-widest flex items-center gap-2">
                <Globe size={14} /> 只读业务数据
              </h4>
              <div className="bg-[#FAFAFA] rounded-[8px] p-4 space-y-4 border border-[#F0F0F0]">
                <div className="flex justify-between items-center p-2 rounded-[6px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-50">
                  <span className="text-[12px] font-medium text-[#00000073]">今日入库量</span>
                  <span className="text-[14px] font-black text-[#52C41A]">{item.todayCount || 0} <span className="text-[10px] font-medium text-[#00000040]">篇</span></span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-[6px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-50">
                  <span className="text-[12px] font-medium text-[#00000073]">创建时间</span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#00000073]">
                    <Clock size={12} className="text-[#00000040]" />
                    {item.createdAt}
                  </div>
                </div>
                <div className="flex justify-between items-center p-2 rounded-[6px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-50">
                  <span className="text-[12px] font-medium text-[#00000073]">最新入库时间</span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#00000073]">
                    <Clock size={12} className="text-[#00000040]" />
                    {item.lastSync}
                  </div>
                </div>
                <div className="flex justify-between items-center p-2 rounded-[6px] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-slate-50">
                  <span className="text-[12px] font-medium text-[#00000073]">风险等级</span>
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded font-black border",
                    item.sourceRisk === '高' ? "bg-[#FFF2F0] text-[#FF4D4F] border-[#FFCCC7]" :
                    item.sourceRisk === '中' ? "bg-[#FFFBE6] text-[#FA8C16] border-[#FFE58F]" :
                    "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]"
                  )}>
                    {item.sourceRisk}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA] flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-[14px] font-bold text-[#00000073] hover:bg-[#E8E8E8] rounded-[6px] transition-colors">
            取消
          </button>
          <button onClick={onClose} className="px-4 py-2 bg-[#1677FF] hover:bg-blue-700 text-white text-[14px] font-bold rounded-[6px] flex items-center gap-2 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20 transition-all">
            <Save size={16} />
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Authors() {
  const [selectedAuthor, setSelectedAuthor] = React.useState<any>(null);
  const [selectedAccount, setSelectedAccount] = React.useState<any>(null);
  const [settingsItem, setSettingsItem] = React.useState<any>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [viewMode, setViewMode] = React.useState<'card' | 'list'>('card');
  const [searchName, setSearchName] = React.useState('');
  const [searchUid, setSearchUid] = React.useState('');
  const [searchTags, setSearchTags] = React.useState('');
  const [searchIndustry, setSearchIndustry] = React.useState('');
  const [searchRegion, setSearchRegion] = React.useState('');
  const [searchSourceName, setSearchSourceName] = React.useState('');
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = React.useState(false);
  const [filterLevel, setFilterLevel] = React.useState('all');
  const [filterRisk, setFilterRisk] = React.useState('all');
  
  // Detail View State
  const [showAuthorDetail, setShowAuthorDetail] = React.useState(false);
  const [selectedAuthorForDetail, setSelectedAuthorForDetail] = React.useState<any>(null);
  const [authorToDeactivate, setAuthorToDeactivate] = React.useState<any>(null);
  const [activeCardMenu, setActiveCardMenu] = React.useState<number | null>(null);
  const [inputSourceForAccount, setInputSourceForAccount] = React.useState('');
  const [selectedLevel, setSelectedLevel] = React.useState('');
  const [inputName, setInputName] = React.useState('');
  const [inputIndustry, setInputIndustry] = React.useState('');
  const [inputRegion, setInputRegion] = React.useState('');
  const [inputTags, setInputTags] = React.useState('');
  const [inputFreq, setInputFreq] = React.useState<number | string>('');
  const [showSourceDropdown, setShowSourceDropdown] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const generatedAccId = React.useMemo(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, [showAuthorDetail]);
  
  const generatedSourceId = React.useMemo(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, [showAuthorDetail]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSourceDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  React.useEffect(() => {
    if (showAuthorDetail) {
      if (selectedAuthorForDetail) {
        setInputName(selectedAuthorForDetail.name || '');
        setSelectedLevel(selectedAuthorForDetail.level || '');
        setInputSourceForAccount(selectedAuthorForDetail.sourceName || '');
        setInputIndustry(selectedAuthorForDetail.industry || '');
        setInputRegion(selectedAuthorForDetail.region || '');
        setInputTags(selectedAuthorForDetail.tags?.join(', ') || '');
        setInputFreq(selectedAuthorForDetail.freq || '');
      } else {
        setInputName('');
        setSelectedLevel('');
        setInputSourceForAccount('');
        setInputIndustry('');
        setInputRegion('');
        setInputTags('');
        setInputFreq('');
      }
    }
  }, [showAuthorDetail, selectedAuthorForDetail]);

  const isSaveDisabled = !inputName || (!selectedLevel && (viewMode === 'card' || !inputSourceForAccount));

  const filteredAuthors = authors.filter(author => {
    const matchName = viewMode === 'card' 
      ? (!searchName || author.name.includes(searchName))
      : (!searchSourceName || author.name.includes(searchSourceName));
    const matchUid = viewMode === 'card'
      ? (!searchUid || author.uid.includes(searchUid))
      : true;
    const matchTags = !searchTags || (author.tags && author.tags.some(tag => tag.includes(searchTags)));
    const matchIndustry = !searchIndustry || (author.industry && author.industry.includes(searchIndustry));
    const matchRegion = !searchRegion || (author.region && author.region.includes(searchRegion));
    const matchLevel = filterLevel === 'all' || author.level === filterLevel;
    const matchRisk = filterRisk === 'all' || author.riskLevel === filterRisk;
    return matchName && matchUid && matchTags && matchIndustry && matchRegion && matchLevel && matchRisk;
  });

  const flattenedAccounts = filteredAuthors.flatMap(author => 
    (author.accounts || []).map(acc => ({
      ...acc,
      sourceId: author.id,
      sourceName: author.name,
      sourceUid: author.uid,
      sourceRisk: author.riskLevel,
      sourceLevel: author.level
    }))
  ).filter(acc => {
    if (viewMode !== 'list') return true;
    const matchAccName = !searchName || acc.name.includes(searchName);
    const matchAccUid = !searchUid || String(acc.id).includes(searchUid);
    return matchAccName && matchAccUid;
  });

  const paginatedAuthors = filteredAuthors.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const renderContent = () => {
    if (showAuthorDetail) {
      const author = selectedAuthorForDetail;
      return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setShowAuthorDetail(false);
                setSelectedAuthorForDetail(null);
              }}
              className="p-2 hover:bg-[#F5F5F5] rounded-[6px] text-[#00000073] transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-[#000000D9]">
                {author 
                  ? (viewMode === 'card' ? '编辑信源详情' : '编辑账号详情') 
                  : (viewMode === 'card' ? '添加新信源' : '添加新帐号')}
              </h2>
              <p className="text-[14px] text-[#00000073] mt-1">
                {viewMode === 'card' ? '配置信源的身份认证、行业分类及基本属性' : '配置账号的基础信息及所属信源'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="card-base p-6 space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-[#F0F0F0] text-[#1677FF]">
                  <Users2 size={20} />
                  <h3 className="font-bold uppercase tracking-wider text-[14px]">主体资料</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest flex items-center gap-1">
                      <span className="text-[#FF4D4F]">*</span>
                      {viewMode === 'card' ? '信源名称' : '账号名称'}
                    </label>
                    <input 
                      className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all"
                      placeholder={viewMode === 'card' ? "请输入信源名称" : "请输入账号名称"}
                      value={inputName}
                      onChange={(e) => setInputName(e.target.value)}
                    />
                  </div>
                  {viewMode === 'card' ? (
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">信源 ID (UID)</label>
                      <input 
                        className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all font-mono"
                        value={author?.uid || generatedSourceId}
                        disabled
                        readOnly
                      />
                    </div>
                  ) : (
                    <div className="space-y-1.5 relative" ref={dropdownRef}>
                      <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">所属信源</label>
                      <input 
                        className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all"
                        placeholder="搜索并选择所属信源，可为空"
                        value={inputSourceForAccount}
                        onChange={(e) => {
                          setInputSourceForAccount(e.target.value);
                          setShowSourceDropdown(true);
                          if (!e.target.value) {
                             setInputIndustry('');
                             setInputRegion('');
                             setInputTags('');
                             setSelectedLevel('');
                          }
                        }}
                        onFocus={() => setShowSourceDropdown(true)}
                      />
                      {showSourceDropdown && (
                        <div className="absolute top-full mt-1 w-full max-h-48 overflow-y-auto bg-white border border-[#F0F0F0] rounded-[8px] shadow-xl z-50">
                          {authors.filter(a => a.name.includes(inputSourceForAccount)).map(author => (
                            <button
                              key={author.id}
                              className="w-full text-left px-4 py-2 text-[14px] hover:bg-[#FAFAFA] text-[#000000D9] font-medium"
                              onClick={() => {
                                setInputSourceForAccount(author.name);
                                setInputIndustry(author.industry || '');
                                setInputRegion(author.region || '');
                                setInputTags(author.tags?.join(', ') || '');
                                setSelectedLevel(author.level || '');
                                setShowSourceDropdown(false);
                              }}
                            >
                              {author.name} <span className="text-[#00000040] text-[12px] ml-2">{author.uid}</span>
                            </button>
                          ))}
                          {authors.filter(a => a.name.includes(inputSourceForAccount)).length === 0 && (
                            <div className="px-4 py-3 text-[14px] text-[#00000073] text-center">无匹配信源</div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {viewMode === 'list' && (
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">账号 ID (UID)</label>
                      <input 
                        className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all font-mono"
                        value={author?.uid || generatedAccId}
                        disabled
                        readOnly
                      />
                    </div>
                  )}
                  {viewMode === 'list' && (
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">抓取频率 (分钟/次)</label>
                      <input 
                        type="number"
                        className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all"
                        placeholder="例如：30"
                        value={inputFreq}
                        onChange={(e) => setInputFreq(e.target.value)}
                      />
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">行业分类</label>
                    <select 
                      className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white outline-none transition-all disabled:bg-[#FAFAFA] disabled:text-[#00000040]"
                      value={inputIndustry}
                      onChange={(e) => setInputIndustry(e.target.value)}
                      disabled={viewMode === 'list' && !!inputSourceForAccount}
                    >
                      <option value="">请选择行业分类</option>
                      <option value="科技">科技</option>
                      <option value="新闻">新闻</option>
                      <option value="金融">金融</option>
                      <option value="数码">数码</option>
                      <option value="生活">生活</option>
                    </select>
                  </div>
                  {viewMode === 'card' && (
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">所属地域</label>
                      <input 
                        className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white outline-none transition-all disabled:bg-[#FAFAFA] disabled:text-[#00000040]"
                        placeholder="例如：北京/广东/海外"
                        value={inputRegion}
                        onChange={(e) => setInputRegion(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                {viewMode === 'list' && (
                  <div className="space-y-1.5">
                    <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">所属地域</label>
                    <input 
                      className="w-full px-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white outline-none transition-all disabled:bg-[#FAFAFA] disabled:text-[#00000040]"
                      placeholder="例如：北京/广东/海外"
                      value={inputRegion}
                      onChange={(e) => setInputRegion(e.target.value)}
                      disabled={!!inputSourceForAccount}
                    />
                  </div>
                )}
              </div>

              <div className="card-base p-6 space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-[#F0F0F0] text-[#1677FF]">
                  <Tag size={20} />
                  <h3 className="font-bold uppercase tracking-wider text-[14px]">标签与属性</h3>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">信源标签</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] focus:bg-white outline-none transition-all h-24 resize-none disabled:bg-[#FAFAFA] disabled:text-[#00000040]"
                    placeholder="请输入标签，以逗号分隔（例如：AI, 硬件, 深度测评）"
                    value={inputTags}
                    onChange={(e) => setInputTags(e.target.value)}
                    disabled={viewMode === 'list' && !!inputSourceForAccount}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-base p-6 space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-[#F0F0F0] text-[#1677FF]">
                  <Shield size={20} />
                  <h3 className="font-bold uppercase tracking-wider text-[14px]">媒体等级</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-3 bg-[#E6F4FF] border border-blue-100 rounded-[8px] text-[11px] text-[#1677FF] italic">
                    {viewMode === 'list' && inputSourceForAccount
                      ? '当前账号归属于已选信源，媒体等级与所属信源保持一致。'
                      : viewMode === 'list'
                        ? '未选择所属信源，将以当前填写的基础信息自动生成对应信源并绑定。媒体等级决定了该信源下所有渠道内容的初始权重。'
                        : '媒体等级决定了该信源下所有渠道内容的初始权重。'
                    }
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest flex items-center gap-1">
                      <span className="text-[#FF4D4F]">*</span>
                      等级选择
                    </label>
                    <select 
                      className="w-full px-4 py-2 bg-white border border-[#F0F0F0] rounded-[8px] outline-none disabled:bg-[#FAFAFA] disabled:text-[#00000040]" 
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      disabled={viewMode === 'list' && !!inputSourceForAccount}
                    >
                      <option value="">请选择媒体等级</option>
                      <option value="LEVEL_1">央级媒体 (Level 1)</option>
                      <option value="LEVEL_2">省级媒体 (Level 2)</option>
                      <option value="LEVEL_3">市级媒体 (Level 3)</option>
                      <option value="LEVEL_4">区县级媒体 (Level 4)</option>
                      <option value="LEVEL_5">认证媒体 (Level 5)</option>
                      <option value="LEVEL_6">自媒体/其他媒体 (Level 6)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-900 rounded-[2rem] text-white space-y-6">
                <div>
                  <h4 className="text-[12px] font-black uppercase tracking-widest text-[#FFFFFF] mb-2">管理动作</h4>
                  <p className="text-[12px] text-white">设置信源立即启用并开始关联账号抓取。</p>
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowAuthorDetail(false)}
                    disabled={isSaveDisabled}
                    className={cn(
                      "w-full py-3 rounded-[8px] font-bold transition-all shadow-xl",
                      isSaveDisabled 
                        ? "bg-slate-700 text-[#00000040] cursor-not-allowed shadow-none" 
                        : "bg-[#1677FF] hover:bg-blue-700 text-white shadow-blue-500/20"
                    )}
                  >
                    确认保存并应用
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedAccount) {
      return (
        <AccountArticleList 
          account={selectedAccount} 
          onBack={() => setSelectedAccount(null)} 
        />
      );
    }

    if (selectedAuthor) {
      return (
        <SourceAccountManagement 
          author={selectedAuthor} 
          onBack={() => setSelectedAuthor(null)} 
          onSelectAccount={setSelectedAccount}
          onSettings={setSettingsItem}
        />
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">{viewMode === 'card' ? '信源管理' : '账号管理'}</h1>
            <p className="text-[14px] text-[#00000073] mt-1">管理内容发布方、各平台关联账号及风险等级</p>
          </div>
          <div className="flex gap-3">
            <div className="flex bg-[#F5F5F5] p-1 rounded-[8px]">
               <button 
                 onClick={() => setViewMode('card')}
                 className={cn(
                   "px-4 py-1.5 rounded-[6px] transition-all text-[14px] font-bold",
                   viewMode === 'card' ? "bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] text-[#1677FF]" : "text-[#00000073] hover:text-[#000000D9]"
                 )}
               >
                 信源管理
               </button>
               <button 
                 onClick={() => setViewMode('list')}
                 className={cn(
                   "px-4 py-1.5 rounded-[6px] transition-all text-[14px] font-bold",
                   viewMode === 'list' ? "bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] text-[#1677FF]" : "text-[#00000073] hover:text-[#000000D9]"
                 )}
               >
                 账号管理
               </button>
            </div>
            <button 
              onClick={() => setShowAuthorDetail(true)}
              className="bg-[#1677FF] hover:bg-blue-700 text-white px-4 py-2 rounded-[6px] flex items-center gap-2 text-[14px] font-medium transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
            >
              <Plus size={18} />
              <span>{viewMode === 'card' ? '添加信源' : '添加账号'}</span>
            </button>
          </div>
        </div>

        <div className="card-base flex flex-col min-h-[600px]">
          <div className="p-4 border-b border-[#F0F0F0] flex flex-col gap-4">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-2 flex-wrap">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder={viewMode === 'card' ? "搜索信源名称..." : "搜索账号名称..."} 
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-48 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder={viewMode === 'card' ? "搜索信源ID..." : "搜索账号ID..."} 
                    value={searchUid}
                    onChange={(e) => setSearchUid(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-48 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                {viewMode === 'list' && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                    <input 
                      type="text" 
                      placeholder="搜索信源名称..." 
                      value={searchSourceName}
                      onChange={(e) => setSearchSourceName(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-48 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsAdvancedSearchOpen(!isAdvancedSearchOpen)}
                  className="flex items-center gap-2 px-3 py-2 text-[14px] text-[#00000073] bg-white hover:bg-[#FAFAFA] rounded-[6px] border border-[#F0F0F0] transition-colors"
                >
                  <Filter size={16} />
                  高级筛选
                  {isAdvancedSearchOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>
            </div>
            
            {isAdvancedSearchOpen && (
              <div className="flex flex-wrap gap-4 items-center animate-in fade-in slide-in-from-top-2 duration-200 pt-2 border-t border-slate-50">
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder="搜索标签..." 
                    value={searchTags}
                    onChange={(e) => setSearchTags(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-40 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder="搜索行业..." 
                    value={searchIndustry}
                    onChange={(e) => setSearchIndustry(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-40 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder="搜索地域..." 
                    value={searchRegion}
                    onChange={(e) => setSearchRegion(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-40 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                <select 
                  className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  value={filterLevel}
                  onChange={(e) => setFilterLevel(e.target.value)}
                >
                  <option value="all">全部媒体等级</option>
                  <option value="LEVEL_1">央级媒体</option>
                  <option value="LEVEL_2">省级媒体</option>
                  <option value="LEVEL_3">市级媒体</option>
                  <option value="LEVEL_4">区县级媒体</option>
                  <option value="LEVEL_5">认证媒体</option>
                  <option value="LEVEL_6">自媒体/其他媒体</option>
                </select>
                <select 
                  className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073] outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  value={filterRisk}
                  onChange={(e) => setFilterRisk(e.target.value)}
                >
                  <option value="all">全部风险等级</option>
                  <option value="低">低风险</option>
                  <option value="中">中风险</option>
                  <option value="高">高风险</option>
                </select>
              </div>
            )}
          </div>

          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6 flex-1">
              {paginatedAuthors.map((author) => (
                <div key={author.id} className="border border-[#F0F0F0] rounded-[8px] p-5 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all group relative bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#F0F0F0] flex items-center justify-center text-[18px] font-bold text-[#00000040] overflow-hidden text-clip">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${author.name}`} alt={author.name} />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#000000D9]">
                          {author.name}
                        </h3>
                        <p className="text-[10px] text-[#00000040] font-mono">{author.uid}</p>
                      </div>
                    </div>
                    <div className="relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCardMenu(activeCardMenu === author.id ? null : author.id);
                        }}
                        className={cn(
                          "p-1 rounded transition-all",
                          activeCardMenu === author.id ? "bg-slate-900 text-white" : "text-[#00000040] hover:bg-[#FAFAFA]"
                        )}
                      >
                        <MoreVertical size={16} />
                      </button>

                      {/* Dropdown Menu */}
                      {activeCardMenu === author.id && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setActiveCardMenu(null)} />
                          <div className="absolute right-0 top-8 w-40 bg-white border border-[#F0F0F0] rounded-[8px] shadow-xl z-50 py-1 overflow-hidden">
                            <button 
                              onClick={() => {
                                setSelectedAuthorForDetail(author);
                                setShowAuthorDetail(true);
                                setActiveCardMenu(null);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-[12px] text-[#00000073] hover:bg-[#FAFAFA] hover:text-[#1677FF]"
                            >
                              <Edit size={14} /> 编辑基础资料
                            </button>
                            <div className="h-px bg-[#F5F5F5] my-1" />
                            <button 
                              className="w-full flex items-center gap-2 px-4 py-2 text-[12px] text-[#FF4D4F] hover:bg-[#FFF2F0] font-bold"
                              onClick={() => {
                                setAuthorToDeactivate(author);
                                setActiveCardMenu(null);
                              }}
                            >
                              <Trash2 size={14} /> 停用信源
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <LevelBadge level={author.level} />
                      <span className={cn(
                        "status-badge border",
                        author.riskLevel === '高' ? "bg-[#FFF2F0] text-[#FF4D4F] border-[#FFCCC7]" :
                        author.riskLevel === '中' ? "bg-[#FFFBE6] text-[#FA8C16] border-[#FFE58F]" :
                        "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]"
                      )}>
                        风险: {author.riskLevel}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                       <div className="bg-[#FAFAFA] p-2 rounded-[6px]">
                          <p className="text-[10px] text-[#00000040] font-bold uppercase">内容总量</p>
                          <p className="text-[14px] font-black text-[#000000D9]">{author.contentCount}</p>
                       </div>
                       <div className="bg-[#FAFAFA] p-2 rounded-[6px]">
                          <p className="text-[10px] text-[#00000040] font-bold uppercase">行业分类</p>
                          <p className="text-[14px] font-black text-[#000000D9]">{author.industry}</p>
                       </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                    <div className="text-[12px] text-[#00000073]">
                      关联账号: <span className="font-bold text-[#000000D9]">{author.channelCount}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedAuthor(author)}
                      className="text-[12px] font-bold text-[#1677FF] hover:underline flex items-center gap-1"
                    >
                      管理账号 <ExternalLink size={10} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FAFAFA]/50">
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">账号名称</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">媒体等级</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">平台</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">所属信源</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">抓取频率</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">抓取数量</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase">账号风险提示</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase text-right">状态</th>
                    <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0]">
                  {flattenedAccounts.slice((currentPage - 1) * pageSize, currentPage * pageSize).map((acc: any) => (
                    <tr key={`${acc.sourceId}-${acc.id}`} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => setSelectedAccount(acc)}
                          className="font-bold text-[#000000D9] hover:text-[#1677FF] transition-colors"
                        >
                          {acc.name}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <LevelBadge level={acc.sourceLevel} />
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 rounded-[6px] bg-[#E6F4FF] text-[#1677FF] text-[12px] font-bold">{acc.platform}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-[14px] font-medium text-[#000000D9]">{acc.sourceName}</span>
                          <span className="text-[10px] text-[#00000040] font-mono">{acc.sourceUid}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[14px] text-[#00000073] font-medium">
                        {acc.freq > 0 ? `${acc.freq}min` : '手动'}
                      </td>
                      <td className="px-6 py-4 text-[14px] font-bold text-[#000000D9]">{acc.scrapedCount}</td>
                      <td className="px-6 py-4">
                        {acc.risks && acc.risks.length > 0 ? (
                          <div className="flex flex-wrap gap-1 max-w-[200px]">
                            {acc.risks.map((r: string, idx: number) => (
                              <div key={idx} className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#FFF2F0] border border-[#FFCCC7] text-[#FF4D4F] text-[10px] font-bold">
                                <AlertCircle size={10} />
                                <span>{r}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[#52C41A] font-bold text-[10px] flex items-center gap-1">
                            <Info size={12} /> 正常
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={cn(
                          "status-badge scale-90",
                          acc.status === 'enabled' ? "bg-[#F6FFED] text-[#52C41A]" : "bg-[#F5F5F5] text-[#00000073]"
                        )}>
                          {acc.status === 'enabled' ? '运行中' : '已停用'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-[#00000040]">
                        <div className="flex justify-end gap-1">
                          <button 
                            onClick={() => setSelectedAccount(acc)}
                            className="p-1.5 hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors border border-transparent hover:border-blue-100 tooltip"
                            title="查看记录"
                          >
                            <ExternalLink size={16} />
                          </button>
                          <button 
                            onClick={() => setSettingsItem(acc)}
                            className="p-1.5 hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors border border-transparent hover:border-blue-100 tooltip"
                            title="设置"
                          >
                            <Settings size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <Pagination 
            total={viewMode === 'card' ? filteredAuthors.length : flattenedAccounts.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderContent()}
      
      <SettingsModal 
        item={settingsItem} 
        isOpen={!!settingsItem} 
        onClose={() => setSettingsItem(null)} 
      />

      {!!authorToDeactivate && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-[12px] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-[#F0F0F0] bg-[#FAFAFA]/50">
              <div className="flex items-center gap-2 text-[#FF4D4F] font-bold">
                <AlertCircle size={18} />
                确认停用信源
              </div>
              <button 
                onClick={() => setAuthorToDeactivate(null)}
                 className="p-1 text-[#00000040] hover:text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px] transition-colors border border-transparent"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-[#00000073] mb-6">
                您确定要停用信源 <span className="font-bold text-[#000000D9]">{authorToDeactivate.name}</span> 吗？停用后，该信源下的所有账号将停止发文采集。
              </p>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setAuthorToDeactivate(null)}
                  className="px-6 py-2 text-[14px] font-bold text-[#00000073] bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] hover:bg-[#F5F5F5] transition-colors"
                >
                  取消
                </button>
                <button 
                  onClick={() => {
                    // TODO: Implement deactivate logic
                    setAuthorToDeactivate(null);
                  }}
                  className="px-6 py-2 text-[14px] font-bold text-white bg-[#FF4D4F] border border-rose-600 rounded-[8px] hover:bg-rose-700 transition-colors shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-rose-500/20 flex items-center gap-2"
                >
                  确认停用
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

