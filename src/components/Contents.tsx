import React from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  ShieldCheck, 
  ShieldAlert, 
  Clock, 
  Eye, 
  ExternalLink,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  MinusCircle,
  PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import ContentDetailModal from './ContentDetailModal';
import Pagination from './Pagination';
import { TENCENT_NLP_CATEGORIES, CONTENT_TYPES } from '../constants';

const contents = [
  { 
    id: '1821962556248612867', 
    title: '百川智能发布海纳模块，助力内容获取效率提升', 
    type: 'article', 
    author: '科技每日推送', 
    authorLevel: '自媒体',
    authorIndustry: '科技',
    category: '科技', 
    risk: 'low', 
    status: 'passed', 
    exportStatus: 'exported',
    exportDestination: '内部APP, 微信公众号',
    publishTime: '2024-11-13 14:15',
    storageTime: '2024-11-13 14:20',
    storageDuration: '5min',
    fullText: '百川智能今日正式发布“海纳”内容获取模块。该模块旨在解决大模型训练及应用过程中，高质量中文语料获取难、清洗慢、成本高等核心痛点。\n\n据介绍，海纳模块集成了自研的分布式爬虫引擎、智能解析算法以及多维度的内容质量评估模型。通过该模块，开发者可以实现对全网公开信息的分钟级抓取与结构化处理，大幅提升了数据准备阶段s的效率。\n\n目前，海纳模块已在多家头部互联网企业完成内测，反馈良好。',
    tags: ['大模型', '百川智能', '数据获取'],
    sensitiveWords: ['核心痛点', '抓取'],
    platform: '微信公众号'
  },
  {
    id: '1821962556248612880',
    title: '【机审中】2024年全球半导体市场展望：国产替代进程加速',
    type: 'article',
    author: '行业资讯站',
    authorLevel: '自媒体',
    authorIndustry: '科技',
    category: '科技',
    risk: 'low',
    status: 'pending',
    exportStatus: 'not_exported',
    exportDestination: '-',
    publishTime: '2024-11-13 14:45',
    storageTime: '2024-11-13 15:00',
    storageDuration: '10min',
    fullText: '2024年全球半导体市场正处于复杂的周期性波动中。一方面，AI算力需求的爆发式增长带动了先进制程芯片的供不应求；另一方面，传统消费电子芯片市场仍处于去库存的尾声。国产半导体企业在这一背景下正通过自主创新加速替代进程...',
    tags: ['半导体', '国产芯片', '市场研究'],
    sensitiveWords: [],
    platform: '今日头条'
  },
  { 
    id: '1821962556248612868', 
    title: '2024全球AI开发者大会在京开幕：图文直击现场', 
    type: 'image-text', 
    author: '新华网', 
    authorLevel: '央媒',
    authorIndustry: '新闻',
    category: '新闻', 
    risk: 'low', 
    status: 'passed', 
    exportStatus: 'exported',
    exportDestination: '官方网站',
    publishTime: '2024-11-13 13:30',
    storageTime: '2024-11-13 13:45',
    storageDuration: '15min',
    description: '2024全球AI开发者大会（GAIDC）今日在北京国家会议中心隆开幕。本次大会以“智能涌现，共创未来”为主题，吸引了来自全球30多个国家和地区的数万名开发者参与。',
    images: [
      'https://picsum.photos/seed/gaidc1/800/450',
      'https://picsum.photos/seed/gaidc2/800/450',
      'https://picsum.photos/seed/gaidc3/800/450',
      'https://picsum.photos/seed/gaidc4/800/450'
    ],
    tags: ['AI', '开发者大会', '北京'],
    sensitiveWords: ['智能涌现'],
    platform: '微博'
  },
  { 
    id: '1821962556248612870', 
    title: '某品牌手机发布会现场直播：折叠屏新标杆', 
    type: 'video', 
    author: '数码达人', 
    authorLevel: '自媒体',
    authorIndustry: '数码',
    category: '数码', 
    risk: 'low', 
    status: 'passed', 
    exportStatus: 'not_exported',
    exportDestination: '-',
    publishTime: '2024-11-13 11:00',
    storageTime: '2024-11-13 11:30',
    storageDuration: '30min',
    description: '本场发布会重点展示了该品牌最新的折叠屏旗舰手机。新机采用了自研的碳纤维铰链技术，重量仅为210g，刷新了行业纪录。同时，在影像系统上也与知名相机品牌进行了深度合作。',
    tags: ['手机', '折叠屏', '发布会'],
    sensitiveWords: ['行业纪录'],
    platform: '抖音'
  },
  { 
    id: '1821962556248612871', 
    title: '非法集资陷阱揭秘：如何守护你的钱包（附专家讲解视频）', 
    type: 'text-video', 
    author: '金融卫士', 
    authorLevel: '政务',
    authorIndustry: '金融',
    category: '金融', 
    risk: 'high', 
    status: 'rejected', 
    exportStatus: 'not_exported',
    exportDestination: '-',
    publishTime: '2024-11-13 09:00',
    storageTime: '2024-11-13 10:05',
    storageDuration: '65min',
    fullText: '近年来，非法集资手段层出不穷，从传统的“高收益理财”到现在的“元宇宙投资”、“养老服务”等，让许多投资者防不胜防。\n\n专家提醒：凡是承诺高额回报、无风险、保本付息的投资项目，基本都是陷阱。请广大市民提高警惕，守好自己的钱袋子。',
    tags: ['反诈', '非法集资', '金融安全'],
    sensitiveWords: ['非法集资', '高收益理财', '元宇宙投资', '养老服务', '陷阱'],
    platform: 'B站'
  },
  { id: '1821962556248612872', title: '2024年度十佳开源项目揭晓', type: 'article', author: '开源中国', authorLevel: '自媒体', authorIndustry: '科技', category: '科技', risk: 'low', status: 'passed', exportStatus: 'exported', exportDestination: '技术社区', publishTime: '2024-11-13 08:30', storageTime: '2024-11-13 08:45', storageDuration: '15min', tags: ['开源', '软件', '年度榜单'], sensitiveWords: [], platform: '百家号' },
  { id: '1821962556248612873', title: '冬季滑雪安全指南：新手必看', type: 'article', author: '户外生活', authorLevel: '自媒体', authorIndustry: '体育', category: '体育', risk: 'low', status: 'passed', exportStatus: 'not_exported', exportDestination: '-', publishTime: '2024-11-13 08:00', storageTime: '2024-11-13 08:20', storageDuration: '20min', tags: ['滑雪', '运动安全', '冬季'], sensitiveWords: [], platform: '今日头条' },
  { id: '1821962556248612874', title: '全球气候变化报告：海平面上升超预期', type: 'article', author: '科学周刊', authorLevel: '自媒体', authorIndustry: '科学', category: '科学', risk: 'medium', status: 'passed', exportStatus: 'exported', exportDestination: '科普平台', publishTime: '2024-11-13 07:30', storageTime: '2024-11-13 07:55', storageDuration: '25min', tags: ['气候变化', '环保', '科学报告'], sensitiveWords: [], platform: '微博' },
  { id: '1821962556248612875', title: '深夜食堂：这碗面温暖了整个冬天', type: 'article', author: '美食记', authorLevel: '自媒体', authorIndustry: '生活', category: '生活', risk: 'low', status: 'passed', exportStatus: 'exported', exportDestination: '生活频道', publishTime: '2024-11-13 07:00', storageTime: '2024-11-13 07:15', storageDuration: '15min', tags: ['美食', '生活方式', '感悟'], sensitiveWords: [], platform: '微信公众号' },
  { id: '1821962556248612876', title: 'A股今日缩量回调，半导体板块领跌', type: 'article', author: '财经快讯', authorLevel: '自媒体', authorIndustry: '财经', category: '财经', risk: 'low', status: 'passed', exportStatus: 'exported', exportDestination: '财经专栏', publishTime: '2024-11-13 06:30', storageTime: '2024-11-13 06:40', storageDuration: '10min', tags: ['股市', '财经', '半导体'], sensitiveWords: [], platform: '今日头条' },
  { id: '1821962556248612877', title: '某地突发4.5级地震，暂无人员伤亡报告', type: 'article', author: '应急管理', authorLevel: '政务', authorIndustry: '新闻', category: '新闻', risk: 'low', status: 'passed', exportStatus: 'exported', exportDestination: '应急广播', publishTime: '2024-11-13 06:00', storageTime: '2024-11-13 06:05', storageDuration: '5min', tags: ['地震', '突发新闻', '安全'], sensitiveWords: [], platform: '武汉市人民政府网' },
  { id: '1821962556248612878', title: '2025年春运火车票今日开售', type: 'article', author: '铁路12306', authorLevel: '政务', authorIndustry: '生活', category: '生活', risk: 'low', status: 'passed', exportStatus: 'exported', exportDestination: '12306客户端', publishTime: '2024-11-13 05:30', storageTime: '2024-11-13 05:45', storageDuration: '15min', tags: ['春运', '火车票', '出行'], sensitiveWords: [], platform: '微博' },
  { id: '1821962556248612879', title: '国产大飞机C919再签新订单', type: 'article', author: '航空观察', authorLevel: '自媒体', authorIndustry: '科技', category: '科技', risk: 'low', status: 'passed', exportStatus: 'not_exported', exportDestination: '-', publishTime: '2024-11-13 05:00', storageTime: '2024-11-13 05:20', storageDuration: '20min', tags: ['航空', 'C919', '中国制造'], sensitiveWords: [], platform: '湖北省住房和城乡建设厅' },
];

const RiskBadge = ({ level }: { level: string }) => {
  switch (level) {
    case 'low': return <span className="status-badge bg-[#F6FFED] text-[#52C41A] whitespace-nowrap">低风险</span>;
    case 'medium': return <span className="status-badge bg-[#FFFBE6] text-[#FA8C16] whitespace-nowrap">中风险</span>;
    case 'high': return <span className="status-badge bg-[#FFF2F0] text-[#FF4D4F] whitespace-nowrap">高风险</span>;
    default: return null;
  }
};

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'passed': return <span className="flex items-center gap-1 text-[#52C41A] font-medium text-[12px] whitespace-nowrap"><CheckCircle2 size={14} /> 已通过</span>;
    case 'pending': return <span className="flex items-center gap-1 text-[#FA8C16] font-medium text-[12px] whitespace-nowrap"><Clock size={14} /> 待审核</span>;
    case 'rejected': return <span className="flex items-center gap-1 text-[#FF4D4F] font-medium text-[12px] whitespace-nowrap"><XCircle size={14} /> 已拒绝</span>;
    default: return null;
  }
};

const ExportBadge = ({ status, isDelisted }: { status: string; isDelisted?: boolean }) => {
  if (isDelisted) {
    return <span className="status-badge bg-rose-50 text-[#FF4D4F] border border-rose-100 whitespace-nowrap font-bold">已下架收回</span>;
  }
  switch (status) {
    case 'exported': return <span className="status-badge bg-[#E6F4FF] text-[#1677FF] border border-blue-100 whitespace-nowrap">已出库</span>;
    case 'not_exported': return <span className="status-badge bg-[#FAFAFA] text-[#00000073] border border-[#F0F0F0] whitespace-nowrap">未出库</span>;
    default: return null;
  }
};

export default function Contents() {
  const [contentList, setContentList] = React.useState<any[]>(contents);
  const [selectedContent, setSelectedContent] = React.useState<any>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  
  // Delist & Toast States
  const [contentToTakeDown, setContentToTakeDown] = React.useState<any>(null);
  const [contentToPutUp, setContentToPutUp] = React.useState<any>(null);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => current === msg ? null : current);
    }, 4000);
  };
  
  // Filter States
  const [searchTitleScope, setSearchTitleScope] = React.useState<'title' | 'content'>('title');
  const [searchTitleOrContent, setSearchTitleOrContent] = React.useState('');
  const [searchId, setSearchId] = React.useState('');
  const [searchAuthor, setSearchAuthor] = React.useState('');
  const [contentType, setContentType] = React.useState('all');
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [categorySearchQuery, setCategorySearchQuery] = React.useState('');
  const [riskFilter, setRiskFilter] = React.useState('全部风险');
  const [exportStatusFilter, setExportStatusFilter] = React.useState('全部状态');
  const [dateRangeStart, setDateRangeStart] = React.useState('');
  const [dateRangeEnd, setDateRangeEnd] = React.useState('');
  const [isAdvancedFiltersExpanded, setIsAdvancedFiltersExpanded] = React.useState(false);
  const [platformFilter, setPlatformFilter] = React.useState('');
  const [platformChannelFilter, setPlatformChannelFilter] = React.useState('');

  const platforms = ['抖音', 'B站', '今日头条', '微信公众号', '微博', '百家号', '武汉市人民政府网', '湖北省住房和城乡建设厅'];
  const platformChannels = ['政务公开', '通知公告', '政策解读', '新闻动态'];

  const filteredContents = contentList.filter(content => {
    // 只有机审已通过的稿件才可以出现在此内容库中
    if (content.status !== 'passed') return false;

    if (searchTitleOrContent) {
      const q = searchTitleOrContent.toLowerCase();
      if (searchTitleScope === 'title') {
        if (!content.title.toLowerCase().includes(q)) return false;
      } else {
        if (!content.title.toLowerCase().includes(q) && !(content.fullText && content.fullText.toLowerCase().includes(q))) return false;
      }
    }
    
    if (searchId && !content.id.toLowerCase().includes(searchId.toLowerCase())) return false;
    if (searchAuthor && !content.author.toLowerCase().includes(searchAuthor.toLowerCase())) return false;
    
    if (contentType !== 'all') {
      if (contentType === 'image_text' && content.type !== 'article' && content.type !== 'image-text') return false;
      if (contentType === 'video' && content.type !== 'video' && content.type !== 'text-video') return false;
    }

    if (selectedCategories.length > 0 && !selectedCategories.some(cat => content.category.includes(cat))) return false;

    if (riskFilter !== '全部风险' && !content.risk.includes(riskFilter === '低风险' ? 'low' : riskFilter === '中风险' ? 'medium' : 'high')) return false;
    
    if (exportStatusFilter !== '全部状态' && !content.exportStatus.includes(exportStatusFilter === '已出库' ? 'exported' : 'not_exported')) return false;

    if (platformFilter && content.platform !== platformFilter) return false;
    // Note: platformChannelFilter is added to UI but we don't have channel data in mock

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

  const paginatedContents = filteredContents.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">内容库</h1>
          <p className="text-[14px] text-[#00000073] mt-1">查看所有已入库内容的机审结果与详情</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none bg-white border border-[#F0F0F0] text-[#00000073] px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium hover:bg-[#FAFAFA] transition-all">
            <ExternalLink size={18} />
            <span>导出数据</span>
          </button>
        </div>
      </div>

      <div className="card-base flex flex-col min-h-[600px] !overflow-visible">
        <div className="p-6 border-b border-[#F0F0F0] space-y-6 !overflow-visible">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-4">
              {/* Title / Content Source Search */}
              <div className="flex bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] overflow-hidden focus-within:ring-2 focus-within:ring-[#1677FF]/20 max-w-[320px] flex-auto">
                <select
                  value={searchTitleScope}
                  onChange={(e) => setSearchTitleScope(e.target.value as any)}
                  className="bg-[#F5F5F5] border-r border-[#F0F0F0] px-3 py-2.5 text-[12px] text-[#00000073] font-bold outline-none cursor-pointer hover:bg-[#E8E8E8] transition-colors"
                >
                  <option value="title">按标题</option>
                  <option value="content">按标题正文</option>
                </select>
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder="输入关键词..." 
                    value={searchTitleOrContent}
                    onChange={(e) => setSearchTitleOrContent(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-transparent text-[14px] focus:outline-none"
                  />
                </div>
              </div>

              {/* ID Search */}
              <div className="relative flex-auto max-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                <input 
                  type="text" 
                  placeholder="搜索稿件ID..." 
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                />
              </div>

              {/* Author Search */}
              <div className="relative flex-auto max-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                <input 
                  type="text" 
                  placeholder="搜索账号/信源..." 
                  value={searchAuthor}
                  onChange={(e) => setSearchAuthor(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                />
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button 
                  onClick={() => setIsAdvancedFiltersExpanded(!isAdvancedFiltersExpanded)}
                  className="flex items-center gap-1.5 text-[12px] font-bold text-[#1677FF] bg-[#E6F4FF] px-4 py-2.5 rounded-[8px] hover:bg-blue-100 transition-colors"
                >
                  <span>{isAdvancedFiltersExpanded ? '收起筛选项' : '展开筛选项'}</span>
                  {isAdvancedFiltersExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <button 
                  onClick={() => {
                     setSearchTitleScope('title');
                     setSearchTitleOrContent('');
                     setSearchId('');
                     setSearchAuthor('');
                     setContentType('all');
                     setSelectedCategories([]);
                     setRiskFilter('全部风险');
                     setExportStatusFilter('全部状态');
                     setDateRangeStart('');
                     setDateRangeEnd('');
                     setCategorySearchQuery('');
                     setPlatformFilter('');
                     setPlatformChannelFilter('');
                  }}
                  className="flex flex-1 sm:flex-none items-center justify-center gap-2 text-[12px] font-black text-[#FF4D4F] bg-[#FFF2F0] px-4 py-2.5 rounded-[8px] border border-[#FFCCC7] whitespace-nowrap hover:bg-rose-100 transition-all uppercase tracking-widest"
                >
                  <XCircle size={14} />
                  <span>重置</span>
                </button>
                <button 
                  className="flex flex-1 sm:flex-none items-center justify-center gap-2 text-[12px] font-black text-white bg-[#1677FF] px-6 py-2.5 rounded-[8px] border border-[#1677FF] whitespace-nowrap hover:bg-blue-700 transition-all uppercase tracking-widest shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow"
                >
                  <Search size={14} />
                  <span>搜索</span>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {isAdvancedFiltersExpanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="flex flex-col gap-4 !overflow-visible"
                >
                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#F0F0F0]">
              {/* Content Type Filter */}
              <select 
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[12px] font-bold text-[#00000073] outline-none hover:border-[#1677FF] focus:border-[#1677FF] transition-colors cursor-pointer"
              >
                {CONTENT_TYPES.map(type => (
                  <option key={type.id} value={type.id}>{type.label}</option>
                ))}
              </select>

              {/* Risk Filter */}
              <select 
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[12px] font-bold text-[#00000073] outline-none hover:border-[#1677FF] focus:border-[#1677FF] transition-colors cursor-pointer"
              >
                <option>全部风险</option>
                <option>低风险</option>
                <option>中风险</option>
                <option>高风险</option>
              </select>

              {/* Export Status Filter */}
              <select
                value={exportStatusFilter}
                onChange={(e) => setExportStatusFilter(e.target.value)}
                className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[12px] font-bold text-[#00000073] outline-none hover:border-[#1677FF] focus:border-[#1677FF] transition-colors cursor-pointer"
              >
                <option>全部出库状态</option>
                <option>已出库</option>
                <option>未出库</option>
              </select>

              {/* Platform Filter */}
              <div className="relative group z-[100]">
                <input
                  type="text"
                  placeholder="搜索平台..."
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  onFocus={() => {}}
                  className="bg-[#FAFAFA] w-[140px] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[12px] font-bold text-[#00000073] outline-none hover:border-[#1677FF] focus:border-[#1677FF] transition-colors"
                />
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#F0F0F0] rounded-[8px] shadow-lg z-50 opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible transition-all max-h-48 overflow-y-auto">
                  <div className="py-1">
                    <button
                      onClick={() => setPlatformFilter('')}
                      className="w-full text-left px-4 py-2 text-[12px] text-[#000000D9] hover:bg-[#F5F5F5] font-medium"
                    >
                      全部平台
                    </button>
                    {platforms.filter(p => p.includes(platformFilter) || platformFilter === '').map(p => (
                      <button
                        key={p}
                        onClick={() => {
                          setPlatformFilter(p);
                          setPlatformChannelFilter('');
                        }}
                        className="w-full text-left px-4 py-2 text-[12px] text-[#000000D9] hover:bg-[#F5F5F5]"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Channel Filter (Conditional) */}
              {(platformFilter === '武汉市人民政府网' || platformFilter === '湖北省住房和城乡建设厅') && (
                <select
                  value={platformChannelFilter}
                  onChange={(e) => setPlatformChannelFilter(e.target.value)}
                  className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[12px] font-bold text-[#00000073] outline-none hover:border-[#1677FF] focus:border-[#1677FF] transition-colors cursor-pointer"
                >
                  <option value="">全部频道</option>
                  {platformChannels.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              )}

              {/* Date Range Filter */}
              <div className="flex flex-wrap items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-3 py-2 focus-within:ring-2 focus-within:ring-[#1677FF]/20 hover:border-[#1677FF] transition-colors">
                <span className="text-[12px] text-[#00000073] font-bold whitespace-nowrap">发布时间</span>
                <input 
                  type="date" 
                  value={dateRangeStart}
                  onChange={(e) => setDateRangeStart(e.target.value)}
                  className="bg-transparent text-[12px] text-[#000000D9] outline-none font-mono cursor-pointer"
                />
                <span className="text-slate-300 text-[12px]">-</span>
                <input 
                  type="date" 
                  value={dateRangeEnd}
                  onChange={(e) => setDateRangeEnd(e.target.value)}
                  className="bg-transparent text-[12px] text-[#000000D9] outline-none font-mono cursor-pointer"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-start flex-col gap-4">
              <div className="flex items-center gap-4 w-full">
                <div className="relative group flex-1">
                  <div className="flex items-center gap-3">
                     <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap pl-1">分类筛选:</label>
                     <div className="relative flex-1">
                        <input 
                          type="text" 
                          placeholder="输入三级树匹配 (例如: 科技 > 人工智能 > 大模型)..."
                          value={categorySearchQuery}
                          onChange={(e) => setCategorySearchQuery(e.target.value)}
                          className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] outline-none pr-10 focus:ring-2 focus:ring-[#1677FF]/20"
                        />
                        <Search size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00000040]" />
                     </div>
                  </div>
                  
                  {categorySearchQuery && (
                    <div className="absolute left-24 right-0 top-full mt-2 bg-white border border-[#F0F0F0] rounded-[12px] shadow-2xl p-2 z-[60] max-h-60 overflow-y-auto">
                      {Array.from(new Set(contentList.map(c => String(c.category))))
                        .filter((cat: string) => cat.toLowerCase().includes(categorySearchQuery.toLowerCase()))
                        .map(cat => (
                        <button
                          key={cat}
                          onClick={() => {
                            if (!selectedCategories.includes(cat)) {
                              setSelectedCategories([...selectedCategories, cat]);
                            }
                            setCategorySearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-[#FAFAFA] rounded-[8px] text-[12px] font-bold text-[#00000073] truncate"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            
              {/* Selected Categories */}
              {selectedCategories.length > 0 && (
                <div className="flex flex-wrap gap-1.5 ml-24">
                  {selectedCategories.map(cat => (
                    <div key={cat} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[12px] font-bold border border-blue-100">
                      <span className="truncate max-w-[400px]">{cat}</span>
                      <button onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== cat))}>
                        <span className="text-blue-400 hover:text-[#1677FF]">✕</span>
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={() => setSelectedCategories([])}
                    className="text-[10px] font-bold text-[#00000040] hover:text-[#FF4D4F] underline decoration-slate-200 hover:decoration-rose-200 underline-offset-2 ml-2 self-center"
                  >
                    清除已选分类
                  </button>
                </div>
              )}
            </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="overflow-x-auto flex-1 scrollbar-thin scrollbar-thumb-slate-200">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="bg-[#FAFAFA]/50">
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">内容ID/标题</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">信源</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">平台</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">分类/标签</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">风险等级</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">出库状态</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">发布时间</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider whitespace-nowrap">入库时长</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right sticky right-0 bg-[#FAFAFA]/50 z-20 shadow-[-4px_0_8px_rgba(0,0,0,0.02)] whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {paginatedContents.map((content) => (
                <tr key={content.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="max-w-[300px]">
                      <p className="font-medium text-[#000000D9] truncate" title={content.title}>{content.title}</p>
                      <p className="text-[12px] text-[#00000040] mt-1 font-mono">ID: {content.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[10px] font-bold text-[#00000073]">
                        {content.author.charAt(0)}
                      </div>
                      <span className="text-[14px] text-[#00000073] whitespace-nowrap">{content.author}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                       <span className={cn(
                          "px-2 py-0.5 rounded-[4px] text-[10px] font-bold bg-[#FAFAFA] border border-[#F0F0F0]",
                          content.platform === '微信公众号' && "text-[#52C41A] border-green-200 bg-green-50",
                          content.platform === '今日头条' && "text-[#F04142] border-red-200 bg-red-50",
                          content.platform === '抖音' && "text-slate-900 border-slate-200 bg-slate-100",
                          content.platform === '微博' && "text-[#FF8200] border-orange-200 bg-orange-50",
                          content.platform === 'B站' && "text-[#FB7299] border-pink-200 bg-pink-50"
                       )}>
                          {content.platform || '-'}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-[#E6F4FF] text-[#1677FF] px-1.5 py-0.5 rounded font-bold uppercase whitespace-nowrap">{content.category}</span>
                      <div className="flex flex-wrap gap-1">
                        {content.tags.map(tag => (
                          <span key={tag} className="text-[9px] text-[#00000040] whitespace-nowrap">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <RiskBadge level={content.risk} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <ExportBadge status={content.exportStatus} isDelisted={content.isDelisted} />
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono whitespace-nowrap">{content.publishTime}</td>
                  <td className="px-6 py-4 text-[14px] text-[#00000073] font-medium whitespace-nowrap">{content.storageDuration}</td>
                  <td className="px-6 py-4 text-right sticky right-0 bg-white group-hover:bg-[#FAFAFA] transition-colors z-10 shadow-[-4px_0_8px_rgba(0,0,0,0.02)] whitespace-nowrap">
                    <div className="flex justify-end gap-2 shrink-0">
                      <button 
                        onClick={() => setSelectedContent(content)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#1677FF] bg-[#E6F4FF] hover:bg-blue-100 px-3 py-1.5 rounded-[6px] transition-all whitespace-nowrap"
                      >
                        <Eye size={14} />
                        查看详情
                      </button>
                      {content.isDelisted ? (
                        <button 
                          onClick={() => setContentToPutUp(content)}
                          className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#52C41A] bg-[#F6FFED] hover:bg-green-100 border border-[#B7EB8F] px-3 py-1.5 rounded-[6px] transition-all whitespace-nowrap"
                        >
                          <PlusCircle size={14} />
                          重新上架
                        </button>
                      ) : (
                        <button 
                          onClick={() => setContentToTakeDown(content)}
                          className="inline-flex items-center gap-1.5 text-[12px] font-bold bg-[#FFF2F0] text-[#FF4D4F] hover:bg-red-50 border border-[#FFCCC7] px-3 py-1.5 rounded-[6px] transition-all whitespace-nowrap"
                        >
                          <MinusCircle size={14} />
                          下架
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination 
          total={filteredContents.length}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
      </div>

      <AnimatePresence>
        {selectedContent && (
          <ContentDetailModal 
            content={selectedContent} 
            onClose={() => setSelectedContent(null)} 
            onSave={(updated) => {
              setContentList(prev => prev.map(item => item.id === updated.id ? updated : item));
              setSelectedContent(updated);
              showToast("稿件编辑保存成功！");
            }}
          />
        )}
      </AnimatePresence>

      {/* Delist confirmation modal */}
      <AnimatePresence>
        {contentToTakeDown && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContentToTakeDown(null)}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-md p-6 rounded-[16px] shadow-2xl border border-[#F0F0F0] space-y-6 z-10"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FFF2F0] border border-[#FFCCC7] flex items-center justify-center shrink-0">
                  <span className="text-[#FF4D4F] font-bold text-lg">⚠️</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-[16px] font-bold text-[#000000D9]">确认要下架此稿件吗？</h3>
                  <p className="text-[12px] text-[#00000073] leading-relaxed">
                    下架稿件将执行以下操作：
                  </p>
                  <div className="bg-[#FAFAFA] p-3 rounded-lg border border-[#F0F0F0] text-[11px] text-[#000000A6] space-y-1">
                    <p className="font-bold text-[#FF4D4F]">❖ 收回千川中各规则内还未分发的稿件</p>
                    <p>❖ 该稿件在内容库的状态变更为已下架收回</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setContentToTakeDown(null)}
                  className="px-4 py-2 bg-white border border-[#F0F0F0] hover:bg-[#FAFAFA] text-[12px] font-bold text-[#00000073] rounded-[8px] transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    const targetContent = contentToTakeDown;
                    setContentList(prev => prev.map(item => {
                      if (item.id === targetContent.id) {
                        return {
                          ...item,
                          isDelisted: true
                        };
                      }
                      return item;
                    }));
                    setContentToTakeDown(null);
                    showToast(`“${targetContent.title.slice(0, 12)}...”下架成功，已成功收回千川中未分发的稿件！`);
                  }}
                  className="px-4 py-2 bg-[#FF4D4F] text-white hover:bg-[#D32F2F] text-[12px] font-bold rounded-[8px] transition-all shadow-[0_4px_12px_rgba(255,77,79,0.15)]"
                >
                  确认下架
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Relist confirmation modal */}
      <AnimatePresence>
        {contentToPutUp && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContentToPutUp(null)}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-md p-6 rounded-[16px] shadow-2xl border border-[#F0F0F0] space-y-6 z-10"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F6FFED] border border-[#B7EB8F] flex items-center justify-center shrink-0">
                  <span className="text-[#52C41A] font-bold text-lg">💡</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-[16px] font-bold text-[#000000D9]">确认要重新上架此稿件吗？</h3>
                  <p className="text-[12px] text-[#00000073] leading-relaxed">
                    重新上架稿件将执行以下操作：
                  </p>
                  <div className="bg-[#FAFAFA] p-3 rounded-lg border border-[#F0F0F0] text-[11px] text-[#000000A6] space-y-1">
                    <p className="font-bold text-[#52C41A]">❖ 稿件自动重新开始运行并通过千川规则匹配校验</p>
                    <p>❖ 重新进入可出库内容流与自动/手动分发序列</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setContentToPutUp(null)}
                  className="px-4 py-2 bg-white border border-[#F0F0F0] hover:bg-[#FAFAFA] text-[12px] font-bold text-[#00000073] rounded-[8px] transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    const targetContent = contentToPutUp;
                    setContentList(prev => prev.map(item => {
                      if (item.id === targetContent.id) {
                        return {
                          ...item,
                          isDelisted: false
                        };
                      }
                      return item;
                    }));
                    setContentToPutUp(null);
                    showToast(`“${targetContent.title.slice(0, 12)}...”重新上架成功，正在重新走一遍千川分发规则！`);
                  }}
                  className="px-4 py-2 bg-[#52C41A] text-white hover:bg-green-600 text-[12px] font-bold rounded-[8px] transition-all shadow-[0_4px_12px_rgba(82,196,26,0.15)]"
                >
                  确认上架
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating alert Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-6 left-1/2 z-[120] px-6 py-3.5 bg-slate-900 text-white text-[13px] font-bold rounded-[12px] shadow-2xl border border-slate-800 flex items-center gap-2.5"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs shrink-0">✓</div>
            <span className="truncate max-w-sm">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
