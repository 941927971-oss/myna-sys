import React from 'react';
import { 
  Search, 
  Filter, 
  Clock, 
  XCircle, 
  ExternalLink,
  ChevronRight,
  Globe,
  Calendar,
  AlertTriangle,
  RotateCw,
  FileX,
  ShieldAlert,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import Pagination from './Pagination';

type TabType = 'not_crawled' | 'modeling_failed' | 'audit_rejected';

interface CrawlRecord {
  id: string;
  sourceName: string;
  platform: string;
  title: string;
  originalLink: string;
  publishTime: string;
  status: string;
  reason?: string;
}

const mockData: CrawlRecord[] = [
  // 未抓取
  { id: '1', sourceName: '科技每日推送', platform: '今日头条', title: '2024年全球半导体市场深度调研报告', originalLink: 'https://toutiao.com/a123', publishTime: '2024-11-13 14:20', status: 'pending' },
  { id: '2', sourceName: '新华网', platform: '微信公众号', title: '加快数字中国建设，赋能高质量发展', originalLink: 'https://mp.weixin.qq.com/s/456', publishTime: '2024-11-13 13:45', status: 'crawling' },
  { id: '3', sourceName: '数码达人', platform: '抖音', title: '新款折叠屏手机深度测评：到底值不值得买？', originalLink: 'https://douyin.com/v/789', publishTime: '2024-11-13 11:30', status: 'failed' },
  
  // 建模失败
  { id: '4', sourceName: '金融卫士', platform: '微博', title: '股市大波动后的避险指南', originalLink: 'https://weibo.com/s/111', publishTime: '2024-11-13 10:05', status: 'modeling_failed', reason: '结构提取异常：未识别到正文' },
  { id: '5', sourceName: '开源中国', platform: '今日头条', title: '2024 开发者趋势报告', originalLink: 'https://toutiao.com/a222', publishTime: '2024-11-13 08:45', status: 'crawling' },
  { id: '6', sourceName: '户外生活', platform: '微信公众号', title: '周末露营地推荐', originalLink: 'https://mp.weixin.qq.com/s/333', publishTime: '2024-11-13 08:20', status: 'failed', reason: '结构提取异常：页面结构发生变化' },

  // 机审拒绝
  { id: '7', sourceName: '科学周刊', platform: '抖音', title: '某种不愿透露姓名的秘密试验', originalLink: 'https://douyin.com/v/444', publishTime: '2024-11-13 07:55', status: 'audit_rejected', reason: '标题包含违禁词：触发[政治敏感]规则' },
  { id: '8', sourceName: '生活严选', platform: '微博', title: '全网第一好用的洗发水，没有之一', originalLink: 'https://weibo.com/s/555', publishTime: '2024-11-13 07:15', status: 'audit_rejected', reason: '正文包含违禁词：触发[新广告法-极限词]规则("全网第一")' },
  { id: '9', sourceName: '财经快讯', platform: '今日头条', title: '限时免费领取：100%赚钱的理财课', originalLink: 'https://toutiao.com/a666', publishTime: '2024-11-13 06:40', status: 'audit_rejected', reason: '标题包含违禁词：触发[诱导/虚假宣传]规则' },
];

const StatusBadge = ({ status, reason }: { status: string, reason?: string }) => {
  const configs: Record<string, any> = {
    'pending': { label: '未抓取', icon: Clock, color: 'text-[#00000073] bg-[#FAFAFA] border-[#F0F0F0]' },
    'crawling': { label: '正在抓取', icon: RotateCw, color: 'text-[#1677FF] bg-[#E6F4FF] border-blue-100', animate: 'animate-spin' },
    'failed': { label: '抓取失败', icon: XCircle, color: 'text-[#FF4D4F] bg-[#FFF2F0] border-[#FFCCC7]' },
    'modeling_failed': { label: '建模失败', icon: FileX, color: 'text-[#FA8C16] bg-[#FFFBE6] border-[#FFE58F]' },
    'audit_rejected': { label: '机审拒绝', icon: ShieldAlert, color: 'text-[#FF4D4F] bg-[#FFF2F0] border-rose-200 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] shadow-rose-100' },
  };

  const config = configs[status] || configs['pending'];
  const Icon = config.icon;

  return (
    <div className="flex flex-col gap-1">
      <div className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold uppercase", config.color)}>
        <Icon size={12} className={config.animate} />
        {config.label}
      </div>
      {reason && (
        <div className="flex items-center gap-1 text-[10px] text-[#00000040] font-medium max-w-[200px]">
          <Info size={10} className="shrink-0" />
          <span className="truncate" title={reason}>{reason}</span>
        </div>
      )}
    </div>
  );
};

export default function CrawlManagement() {
  const [records, setRecords] = React.useState<CrawlRecord[]>(mockData);
  const [activeTab, setActiveTab] = React.useState<TabType>('not_crawled');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [confirmAction, setConfirmAction] = React.useState<{type: 'ignore' | 'recrawl', ids: string[]} | null>(null);
  
  // Filter States
  const [searchAccount, setSearchAccount] = React.useState('');
  const [searchTitle, setSearchTitle] = React.useState('');
  const [platformFilter, setPlatformFilter] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('');
  const [dateRangeStart, setDateRangeStart] = React.useState('');
  const [dateRangeEnd, setDateRangeEnd] = React.useState('');

  const tabs: { id: TabType, label: string, count: number }[] = [
    { id: 'not_crawled', label: '未抓取', count: records.filter(r => ['pending', 'crawling', 'failed'].includes(r.status) && r.id < '4').length },
    { id: 'modeling_failed', label: '建模失败', count: records.filter(r => ['modeling_failed', 'crawling', 'failed'].includes(r.status) && r.id >= '4' && r.id <= '6').length },
    { id: 'audit_rejected', label: '机审拒绝', count: records.filter(r => ['audit_rejected', 'crawling', 'failed'].includes(r.status) && r.id > '6').length },
  ];

  const getData = () => {
    let preFiltered = [];
    switch (activeTab) {
      case 'not_crawled': 
        preFiltered = records.filter(r => ['pending', 'crawling', 'failed'].includes(r.status) && r.id < '4');
        break;
      case 'modeling_failed': 
        preFiltered = records.filter(r => ['modeling_failed', 'crawling', 'failed'].includes(r.status) && r.id >= '4' && r.id <= '6');
        break;
      case 'audit_rejected': 
        preFiltered = records.filter(r => ['audit_rejected', 'crawling', 'failed'].includes(r.status) && r.id > '6');
        break;
      default: 
        preFiltered = [];
    }
    
    return preFiltered.filter(content => {
      if (searchAccount && !content.sourceName.toLowerCase().includes(searchAccount.toLowerCase())) return false;
      if (searchTitle && !content.title.toLowerCase().includes(searchTitle.toLowerCase())) return false;
      
      const pLabelMap: Record<string, string> = {
        'toutiao': '今日头条',
        'wechat': '微信公众号',
        'douyin': '抖音',
        'weibo': '微博'
      };
      
      if (platformFilter && content.platform !== pLabelMap[platformFilter]) return false;
      if (statusFilter && content.status !== statusFilter) return false;
      
      if (dateRangeStart) {
        const pubDate = content.publishTime.split(' ')[0];
        if (pubDate < dateRangeStart) return false;
      }
      if (dateRangeEnd) {
        const pubDate = content.publishTime.split(' ')[0];
        if (pubDate > dateRangeEnd) return false;
      }
      return true;
    });
  };

  const currentRecords = getData();
  const paginatedRecords = currentRecords.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSelectAll = () => {
    if (selectedIds.length === paginatedRecords.length && paginatedRecords.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedRecords.map(r => r.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  React.useEffect(() => {
    setSelectedIds([]);
  }, [activeTab, currentPage, pageSize]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">抓取管理</h1>
          <p className="text-[14px] text-[#00000073] mt-1">管理未抓取、建模失败及机审未通过的稿件流转状态</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          {activeTab === 'audit_rejected' ? (
            <button 
              disabled={selectedIds.length === 0}
              onClick={() => setConfirmAction({ type: 'ignore', ids: selectedIds })}
              className="flex-1 sm:flex-none bg-white border border-[#F0F0F0] text-[#00000073] px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>忽略选中项 {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}</span>
            </button>
          ) : (
            <>
              <button 
                disabled={selectedIds.length === 0}
                onClick={() => setConfirmAction({ type: 'ignore', ids: selectedIds })}
                className="flex-1 sm:flex-none bg-white border border-[#F0F0F0] text-[#00000073] px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>忽略选中项 {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}</span>
              </button>
              <button 
                disabled={selectedIds.length === 0}
                onClick={() => setConfirmAction({ type: 'recrawl', ids: selectedIds })}
                className="flex-1 sm:flex-none bg-[#1677FF] text-white px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium hover:bg-blue-700 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCw size={18} />
                <span>重新抓取选中项 {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="card-base flex flex-col min-h-[600px]">
        {/* Tabs */}
        <div className="border-b border-[#F0F0F0] flex p-1 bg-[#FAFAFA]/50 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setCurrentPage(1);
              }}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-[14px] font-bold transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-[#F0F0F0]" 
                  : "text-[#00000073] hover:text-[#000000D9] hover:bg-[#F5F5F5]"
              )}
            >
              {tab.label}
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[10px] sm:inline-block hidden",
                activeTab === tab.id ? "bg-[#E6F4FF] text-[#1677FF]" : "bg-[#E8E8E8] text-[#00000073]"
              )}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-[#F0F0F0] flex flex-col xl:flex-row gap-4 xl:items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
            <input 
              type="text" 
              placeholder="搜索账号名称..." 
              value={searchAccount}
              onChange={(e) => setSearchAccount(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
            />
          </div>
          
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
            <input 
              type="text" 
              placeholder="搜索标题..." 
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-4 w-full xl:w-auto">
            <select 
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="flex-1 sm:flex-none bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-4 py-2 text-[14px] text-[#00000073] outline-none focus:ring-2 focus:ring-[#1677FF]/20"
            >
              <option value="">全部平台</option>
              <option value="toutiao">今日头条</option>
              <option value="wechat">微信公众号</option>
              <option value="douyin">抖音</option>
              <option value="weibo">微博</option>
            </select>

            {activeTab !== 'audit_rejected' && (
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex-1 sm:flex-none bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-4 py-2 text-[14px] text-[#00000073] outline-none focus:ring-2 focus:ring-[#1677FF]/20"
              >
                <option value="">全部状态</option>
                {activeTab === 'not_crawled' && (
                  <>
                    <option value="pending">未抓取</option>
                    <option value="crawling">正在抓取</option>
                    <option value="failed">抓取失败</option>
                  </>
                )}
                {activeTab === 'modeling_failed' && (
                  <>
                    <option value="modeling_failed">建模失败</option>
                    <option value="crawling">正在抓取</option>
                    <option value="failed">抓取失败</option>
                  </>
                )}
              </select>
            )}

            <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-1.5 text-[14px] w-full sm:w-auto focus-within:ring-2 focus-within:ring-[#1677FF]/20">
              <span className="text-[#00000073] whitespace-nowrap">时间</span>
              <input 
                 type="date" 
                 value={dateRangeStart}
                 onChange={(e) => setDateRangeStart(e.target.value)}
                 className="bg-transparent outline-none text-[#000000D9] w-full xl:w-auto cursor-pointer" 
              />
              <span className="text-slate-300">-</span>
              <input 
                 type="date" 
                 value={dateRangeEnd}
                 onChange={(e) => setDateRangeEnd(e.target.value)}
                 className="bg-transparent outline-none text-[#000000D9] w-full xl:w-auto cursor-pointer" 
              />
            </div>
            
            <button 
              onClick={() => {
                 setSearchAccount('');
                 setSearchTitle('');
                 setPlatformFilter('');
                 setStatusFilter('');
                 setDateRangeStart('');
                 setDateRangeEnd('');
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-[14px] text-[#FF4D4F] hover:bg-[#FFF2F0] hover:text-[#FF4D4F] px-4 py-2 rounded-[6px] border border-[#F0F0F0] hover:border-rose-200 transition-colors whitespace-nowrap"
            >
              重置
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-[14px] text-white bg-[#1677FF] px-6 py-2 rounded-[6px] border border-[#1677FF] whitespace-nowrap hover:bg-blue-700 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
              搜索
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1 scrollbar-thin scrollbar-thumb-slate-200">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#FAFAFA]/50">
                <th className="px-6 py-4 w-12">
                  <input 
                    type="checkbox" 
                    className="rounded border-[#D9D9D9] text-[#1677FF] focus:ring-[#1677FF]/20 cursor-pointer w-4 h-4"
                    checked={paginatedRecords.length > 0 && selectedIds.length === paginatedRecords.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">账号名称</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">平台</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">标题</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">原文链接</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">发布时间</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">状态</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {paginatedRecords.map((record) => (
                <tr key={record.id} className={cn("hover:bg-[#FAFAFA] transition-colors group", selectedIds.includes(record.id) ? "bg-[#E6F4FF]/30" : "")}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input 
                      type="checkbox" 
                      className="rounded border-[#D9D9D9] text-[#1677FF] focus:ring-[#1677FF]/20 cursor-pointer w-4 h-4"
                      checked={selectedIds.includes(record.id)}
                      onChange={() => toggleSelect(record.id)}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-[14px] font-bold text-[#000000D9]">{record.sourceName}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-[6px] bg-[#E6F4FF] flex items-center justify-center text-[10px] font-bold text-[#1677FF]">
                        {record.platform[0]}
                      </div>
                      <span className="text-[14px] text-[#00000073]">{record.platform}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[14px] text-[#000000D9] font-medium truncate max-w-[200px]" title={record.title}>
                      {record.title}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <a 
                      href={record.originalLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#1677FF] hover:underline flex items-center gap-1 group/link"
                    >
                      <span className="truncate max-w-[150px]">{record.originalLink}</span>
                      <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-[14px] text-[#00000073] font-mono">
                    {record.publishTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={record.status} reason={record.reason} />
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                       {activeTab !== 'audit_rejected' && record.status !== 'crawling' && (
                         <button onClick={() => setConfirmAction({ type: 'recrawl', ids: [record.id] })} className="text-[12px] font-bold text-[#1677FF] hover:bg-[#E6F4FF] px-2 py-1 rounded transition-colors">重新抓取</button>
                       )}
                       <button onClick={() => setConfirmAction({ type: 'ignore', ids: [record.id] })} className="text-[12px] font-bold text-[#00000040] hover:bg-[#F5F5F5] px-2 py-1 rounded transition-colors">忽略</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {paginatedRecords.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-[#00000040]">
              <FileX size={48} className="mb-4 opacity-20" />
              <p>暂无{tabs.find(t => t.id === activeTab)?.label}数据</p>
            </div>
          )}
        </div>

        <Pagination 
          total={currentRecords.length}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[8px] shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <h3 className="text-[18px] font-bold text-[#000000D9] mb-2">
                确认{confirmAction.type === 'ignore' ? '忽略' : '重新抓取'}
              </h3>
              <p className="text-[14px] text-[#00000073]">
                您确定要{confirmAction.type === 'ignore' ? '忽略' : '重新抓取'}选中的 {confirmAction.ids.length} 项内容吗？此操作不可撤销。
              </p>
            </div>
            <div className="px-6 py-4 bg-[#FAFAFA] border-t border-[#F0F0F0] flex justify-end gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 text-[14px] font-medium text-[#00000073] hover:bg-[#E8E8E8] bg-[#F5F5F5] rounded-[6px] transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  // Execute logic
                  if (confirmAction.type === 'ignore') {
                    setRecords(prev => prev.filter(r => !confirmAction.ids.includes(r.id)));
                  } else {
                    setRecords(prev => prev.map(r => {
                      if (confirmAction.ids.includes(r.id)) {
                        return { ...r, status: 'crawling' };
                      }
                      return r;
                    }));
                  }
                  setSelectedIds([]);
                  setConfirmAction(null);
                }}
                className={cn(
                  "px-4 py-2 text-[14px] font-medium text-white rounded-[6px] transition-colors",
                  confirmAction.type === 'ignore' ? "bg-[#FF4D4F] hover:bg-rose-700" : "bg-[#1677FF] hover:bg-blue-700"
                )}
              >
                确认{confirmAction.type === 'ignore' ? '忽略' : '重新抓取'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
