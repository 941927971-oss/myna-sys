import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  FileText, 
  ChevronRight,
  Sparkles,
  Copy,
  History,
  ShieldAlert,
  Clock,
  ExternalLink,
  Target,
  BarChart4,
  CheckCircle2,
  X,
  Crown,
  Globe,
  FileClock,
  Trash2,
  ChevronDown,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../../lib/utils';
import Pagination from '../Pagination';
import { motion, AnimatePresence } from 'framer-motion';
import { TENCENT_NLP_CATEGORIES, CONTENT_TYPES } from '../../constants';

const mockContents = [
  { 
    id: '1821962556248613245', 
    title: '归墟核心算法升级：基于向量检索的全局查重能力提升 400%', 
    type: '文章', 
    author: '技术中心', 
    category: '技术', 
    tags: ['AI', '算法'],
    publishTime: '2024-11-13 14:20', 
    score: 95, 
    grade: 'A', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 

    exportStatus: 'exported',
    updateTime: '2024-11-13 14:25'
  },
  { 
    id: '1821962556248613246', 
    title: '2024 春季全球开发者大会现场精彩瞬间剪辑', 
    type: '视频', 
    author: '媒体矩阵', 
    category: '科技', 
    tags: ['开发者', '现场'],
    publishTime: '2024-11-13 13:10', 
    score: 82, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '强时效', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 13:58'
  },
  { 
    id: '1821962556248613247', 
    title: '震惊！这种司空见惯的食物竟然会导致健康隐患', 
    type: '图文', 
    author: '外部信源', 
    category: '生活', 
    tags: ['健康', '误区'],
    publishTime: '2024-11-13 11:45', 
    score: 38, 
    grade: 'D', 
    isDuplicate: false, 
    timeliness: '弱时效', 
    risk: 'medium', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 12:00'
  },
  { 
    id: '1821962556248613248', 
    title: '深度解析：2024年人工智能行业发展的五大趋势', 
    type: '文章', 
    author: '行业分析部', 
    category: '科技', 
    tags: ['AI', '趋势'],
    publishTime: '2024-11-13 10:30', 
    score: 91, 
    grade: 'A', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-13 10:45'
  },
  { 
    id: '1821962556248613249', 
    title: '如何快速制作出刷屏全网的短视频？', 
    type: '视频', 
    author: '影像工作室', 
    category: '娱乐', 
    tags: ['短视频', '技巧'],
    publishTime: '2024-11-13 09:15', 
    score: 75, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '强时效', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 09:40'
  },
  { 
    id: '1821962556248613250', 
    title: '周末好去处：探索城市周边被遗忘的古道', 
    type: '图文', 
    author: '旅游达人', 
    category: '旅游', 
    tags: ['古道', '周边游'],
    publishTime: '2024-11-13 08:00', 
    score: 88, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-13 08:30'
  },
  { 
    id: '1821962556248613251', 
    title: '最新发现：这种微生物可能改变未来的能源结构', 
    type: '文章', 
    author: '科学早报', 
    category: '科学', 
    tags: ['微生物', '能源'],
    publishTime: '2024-11-12 22:45', 
    score: 93, 
    grade: 'A', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-12 23:10'
  },
  { 
    id: '1821962556248613252', 
    title: '股市动态：科技板块领涨，市场信心回升', 
    type: '图文', 
    author: '金融周刊', 
    category: '财经', 
    tags: ['股市', '科技'],
    publishTime: '2024-11-12 21:20', 
    score: 65, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '强时效', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-12 21:50'
  },
  { 
    id: '1821962556248613253', 
    title: '关于某知名企业近期风波的各方声音综述', 
    type: '文章', 
    author: '深度报道组', 
    category: '商业', 
    tags: ['商业', '内幕'],
    publishTime: '2024-11-12 19:10', 
    score: 86, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '强时效', 
    risk: 'medium', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-12 20:05'
  },
  { 
    id: '1821962556248613254', 
    title: '美食推荐：隐藏在深巷中的正宗老火锅', 
    type: '图文', 
    author: '吃货小分队', 
    category: '美食', 
    tags: ['火锅', '探店'],
    publishTime: '2024-11-12 18:30', 
    score: 80, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-12 19:00'
  },
  { 
    id: '1821962556248613255', 
    title: '教育改革新动向：跨学科学习成为新常态', 
    type: '文章', 
    author: '教育观察', 
    category: '教育', 
    tags: ['教育', '改革'],
    publishTime: '2024-11-12 16:45', 
    score: 89, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-12 17:15'
  },
  { 
    id: '1821962556248613256', 
    title: '深夜食堂：一碗热汤面对都市职场人的慰藉', 
    type: '图文', 
    author: '情感专栏', 
    category: '情感', 
    tags: ['情感', '治愈'],
    publishTime: '2024-11-12 15:20', 
    score: 78, 
    grade: 'B', 
    isDuplicate: false, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'exported',
    updateTime: '2024-11-12 16:00'
  },
  { 
    id: '1821962556248613301', 
    title: '【深度】归墟内容库全球搜索能力大幅度增强，查重模型准确率刷新行业记录', 
    type: '文章', 
    author: '科技前沿', 
    category: '技术', 
    tags: ['AI', '算法', '查重'],
    publishTime: '2024-11-13 14:30', 
    score: 92, 
    grade: 'A', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:30'
  },
  { 
    id: '1821962556248613302', 
    title: '技术大变革：归墟发布新一代高并发向量检索去重引擎', 
    type: '文章', 
    author: '极客社区', 
    category: '技术', 
    tags: ['技术', '检索'],
    publishTime: '2024-11-13 14:35', 
    score: 91, 
    grade: 'A', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:35'
  },
  { 
    id: '1821962556248613303', 
    title: '归墟核心算法再迎重大更新，支持千万级别数据流实时查重', 
    type: '文章', 
    author: '数智观察', 
    category: '技术', 
    tags: ['算法', '数据流'],
    publishTime: '2024-11-13 14:40', 
    score: 89, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:40'
  },
  { 
    id: '1821962556248613401', 
    title: '直击2024开发者盛会：归墟算法展示多模态内容去重最新硬核成果', 
    type: '视频', 
    author: '硅谷快讯', 
    category: '科技', 
    tags: ['开发者', '现场'],
    publishTime: '2024-11-13 14:02', 
    score: 80, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '强时效', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:02'
  },
  { 
    id: '1821962556248613402', 
    title: 'AI新势力！2024春季开发者大会，多角度深度剖析向量数据库最新场景落地', 
    type: '视频', 
    author: '新浪科技', 
    category: '科技', 
    tags: ['开发者', '数据库'],
    publishTime: '2024-11-13 14:05', 
    score: 78, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '强时效', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:05'
  },
  { 
    id: '1821962556248613403', 
    title: '干货爆棚！一文带你看懂今年开发者大会上发布的重磅功能与最佳实践', 
    type: '视频', 
    author: '极客公园', 
    category: '科技', 
    tags: ['开发者', '大会'],
    publishTime: '2024-11-13 14:10', 
    score: 75, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:10'
  },
  { 
    id: '1821962556248613304', 
    title: '重磅：归墟高并发向量检索去重系统测试报告公开，领先同类产品数倍', 
    type: '文章', 
    author: '评测实验室', 
    category: '技术', 
    tags: ['AI', '算法', '评测'],
    publishTime: '2024-11-13 14:45', 
    score: 85, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:45'
  },
  { 
    id: '1821962556248613305', 
    title: '大厂首选：解析新一代归墟向量检索引擎的查重算法内核', 
    type: '文章', 
    author: '开发者周刊', 
    category: '技术', 
    tags: ['算法', '引擎'],
    publishTime: '2024-11-13 14:50', 
    score: 88, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:50'
  },
  { 
    id: '1821962556248613306', 
    title: 'AI原创保护新常态：归墟技术如何定义全网内容查重高标杆', 
    type: '文章', 
    author: '版权联盟', 
    category: '技术', 
    tags: ['AI', '版权'],
    publishTime: '2024-11-13 14:52', 
    score: 82, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:52'
  },
  { 
    id: '1821962556248613307', 
    title: '查重率高达99.9%！归墟多模态算法为数字媒体版权保驾护航', 
    type: '文章', 
    author: '华尔街数码', 
    category: '技术', 
    tags: ['算法', '版权'],
    publishTime: '2024-11-13 14:55', 
    score: 80, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:55'
  },
  { 
    id: '1821962556248613308', 
    title: '视频、文字、图片一键查重，归墟算法到底有多强？用户体验评测来了', 
    type: '图文', 
    author: '极客先锋', 
    category: '科技', 
    tags: ['评测', '体验'],
    publishTime: '2024-11-13 15:00', 
    score: 83, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 15:00'
  },
  { 
    id: '1821962556248613309', 
    title: '归墟内容分析算法解读：语义特征级查重的硬核技术路线设计', 
    type: '文章', 
    author: '前沿学者', 
    category: '技术', 
    tags: ['算法', '路线'],
    publishTime: '2024-11-13 15:05', 
    score: 86, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 15:05'
  },
  { 
    id: '1821962556248613310', 
    title: '数字内容生产力飞跃！归墟全能级查重算法正式赋能大厂内容生态', 
    type: '文章', 
    author: '电商头条', 
    category: '商业', 
    tags: ['商业', '内容'],
    publishTime: '2024-11-13 15:10', 
    score: 81, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 15:10'
  },
  { 
    id: '1821962556248613311', 
    title: '如何看待归墟发布的千万级向量检索算法？能彻底解决内容洗稿问题吗？', 
    type: '文章', 
    author: '科技论坛', 
    category: '科技', 
    tags: ['算法', '洗稿'],
    publishTime: '2024-11-13 15:15', 
    score: 79, 
    grade: 'B', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 15:15'
  },
  { 
    id: '1821962556248613404', 
    title: '【干货集锦】2024 春季开发者盛会：多终端多模态算法技术演讲录像回放', 
    type: '视频', 
    author: '代码之光', 
    category: '科技', 
    tags: ['开发者', '视频'],
    publishTime: '2024-11-13 14:15', 
    score: 72, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:15'
  },
  { 
    id: '1821962556248613405', 
    title: '开发者大会前沿观察：多模态技术对内容风控的实际提升效果', 
    type: '文章', 
    author: '安全实验室', 
    category: '技术', 
    tags: ['安全', '会后'],
    publishTime: '2024-11-13 14:20', 
    score: 70, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:20'
  },
  { 
    id: '1821962556248613406', 
    title: '直击痛点：多模态与多终端如何在企业级去重中保持高效联动？', 
    type: '文章', 
    author: '架构之美', 
    category: '技术', 
    tags: ['架构', '大会'],
    publishTime: '2024-11-13 14:25', 
    score: 74, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:25'
  },
  { 
    id: '1821962556248613407', 
    title: '大会回顾篇：新一代端到端去重引擎在2024春季盛会的最佳实践分享', 
    type: '图文', 
    author: '极客风暴', 
    category: '科技', 
    tags: ['实践', '回顾'],
    publishTime: '2024-11-13 14:30', 
    score: 71, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:30'
  },
  { 
    id: '1821962556248613408', 
    title: '如何低成本接入多端多模态检索技术？看看开发者大会的官方拆解方案', 
    type: '文章', 
    author: '开源先锋', 
    category: '技术', 
    tags: ['方案', '多终端'],
    publishTime: '2024-11-13 14:35', 
    score: 73, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:35'
  },
  { 
    id: '1821962556248613409', 
    title: '多终端去重实录：春季盛会深度解析从百微秒到毫秒级的高并发演进', 
    type: '视频', 
    author: '高并发论道', 
    category: '科技', 
    tags: ['高并发', '演进'],
    publishTime: '2024-11-13 14:40', 
    score: 69, 
    grade: 'D', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:40'
  },
  { 
    id: '1821962556248613410', 
    title: '多终端多模态查重新思路：春季大会带来的新一轮原创保护浪潮', 
    type: '文章', 
    author: '内容生态圈', 
    category: '商业', 
    tags: ['原创', '保护'],
    publishTime: '2024-11-13 14:45', 
    score: 76, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:45'
  },
  { 
    id: '1821962556248613411', 
    title: '大咖访谈录：对话2024春季盛会算法负责人，探秘多端去重的技术路线', 
    type: '文章', 
    author: '行业风向标', 
    category: '科技', 
    tags: ['访谈', '算法'],
    publishTime: '2024-11-13 14:50', 
    score: 75, 
    grade: 'C', 
    isDuplicate: true, 
    timeliness: '长尾', 
    risk: 'low', 
    exportStatus: 'not_exported',
    updateTime: '2024-11-13 14:50'
  }
];

const GradeBadge = ({ grade }: { grade: string }) => {
  const colors: Record<string, string> = {
    'A': 'bg-[#52C41A]',
    'B': 'bg-[#1677FF]',
    'C': 'bg-[#FA8C16]',
    'D': 'bg-[#FF4D4F]',
    'E': 'bg-slate-900',
  };
  return <span className={cn("w-6 h-6 rounded flex items-center justify-center text-[10px] font-black text-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]", colors[grade])}>{grade}</span>;
};

const ExportBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'exported': return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-[#E6F4FF] text-[#1677FF] border-blue-100 whitespace-nowrap">已出库</span>;
    case 'not_exported': return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-[#FAFAFA] text-[#00000073] border-[#F0F0F0] whitespace-nowrap">未出库</span>;
    default: return null;
  }
};

const similarityGroupsData = [
  { 
    id: 'GRP-2001', 
    mainContentId: '1821962556248613245', 
    mainTitle: '归墟核心算法升级：基于向量检索的全局查重能力提升 400%', 
    count: 12, 
    maxSimilarity: 98, 
    type: '完全重复', 
    strategy: '保留最新', 
    updateTime: '2024-11-13 14:25',
    reason: '标题相似度 98%, 正文高度重合 (95%)',
    selectionReason: '信源等级：官方发布 > 转发内容',
    clusterSummary: '该事件共涉及 12 篇稿件，覆盖 5 个信源，主要围绕归墟算法升级展开。',
    subArticles: [
      { id: '1821962556248613245', title: '归墟核心算法升级：基于向量检索的全局查重能力提升 400%', match: '100%', author: '技术中心', platform: '官方公众号', score: 95, time: '2024-11-13 14:25' },
      { id: '1821962556248613301', title: '【深度】归墟内容库全球搜索能力大幅度增强，查重模型准确率刷新行业记录', match: '98.42%', author: '科技前沿', platform: '今日头条', score: 92, time: '2024-11-13 14:30' },
      { id: '1821962556248613302', title: '技术大变革：归墟发布新一代高并发向量检索去重引擎', match: '95.10%', author: '极客社区', platform: '百家号', score: 91, time: '2024-11-13 14:35' },
      { id: '1821962556248613303', title: '归墟核心算法再迎重大更新，支持千万级别数据流实时查重', match: '92.30%', author: '数智观察', platform: '搜狐号', score: 89, time: '2024-11-13 14:40' },
      { id: '1821962556248613304', title: '重磅：归墟高并发向量检索去重系统测试报告公开，领先同类产品数倍', match: '89.50%', author: '评测实验室', platform: '华强北之家', score: 85, time: '2024-11-13 14:45' },
      { id: '1821962556248613305', title: '大厂首选：解析新一代归墟向量检索引擎的查重算法内核', match: '87.20%', author: '开发者周刊', platform: 'CSDN科技', score: 88, time: '2024-11-13 14:50' },
      { id: '1821962556248613306', title: 'AI原创保护新常态：归墟技术如何定义全网内容查重高标杆', match: '85.40%', author: '版权联盟', platform: '今日版权', score: 82, time: '2024-11-13 14:52' },
      { id: '1821962556248613307', title: '查重率高达99.9%！归墟多模态算法为数字媒体版权保驾护航', match: '83.10%', author: '华尔街数码', platform: '企鹅号', score: 80, time: '2024-11-13 14:55' },
      { id: '1821962556248613308', title: '视频、文字、图片一键查重，归墟算法到底有多强？用户体验评测来了', match: '80.12%', author: '极客先锋', platform: '大风号', score: 83, time: '2024-11-13 15:00' },
      { id: '1821962556248613309', title: '归墟内容分析算法解读：语义特征级查重的硬核技术路线设计', match: '78.50%', author: '前沿学者', platform: '知乎专栏', score: 86, time: '2024-11-13 15:05' },
      { id: '1821962556248613310', title: '数字内容生产力飞跃！归墟全能级查重算法正式赋能大厂内容生态', match: '75.20%', author: '电商头条', platform: '网易号', score: 81, time: '2024-11-13 15:10' },
      { id: '1821962556248613311', title: '如何看待归墟发布的千万级向量检索算法？能彻底解决内容洗稿问题吗？', match: '72.10%', author: '科技论坛', platform: '一点资讯', score: 79, time: '2024-11-13 15:15' }
    ]
  },
  { 
    id: 'GRP-2002', 
    mainContentId: '1821962556248613246', 
    mainTitle: '2024 春季全球开发者大会现场精彩瞬间剪辑', 
    count: 12, 
    maxSimilarity: 82, 
    type: '高度相似', 
    strategy: '保留优质', 
    updateTime: '2024-11-13 13:58',
    reason: '向量相似度 82%, 核心关键词匹配 90%',
    selectionReason: '质量分：高清视频资源 + 完整标签库',
    clusterSummary: '开发者大会现场多角度报道，系统自动识别并选定包含视频附件的稿件作为主稿。该相似组共包含 12 篇相似稿件。',
    subArticles: [
      { id: '1821962556248613246', title: '2024 春季全球开发者大会现场精彩瞬间剪辑', match: '100%', author: '媒体矩阵', platform: '微信视频号', score: 82, time: '2024-11-13 13:58' },
      { id: '1821962556248613401', title: '直击2024开发者盛会：归墟算法展示多模态内容去重最新硬核成果', match: '82.15%', author: '硅谷快讯', platform: '快手号', score: 80, time: '2024-11-13 14:02' },
      { id: '1821962556248613402', title: 'AI新势力！2024春季开发者大会，多角度深度剖析向量数据库最新场景落地', match: '80.40%', author: '新浪科技', platform: '微博客户端', score: 78, time: '2024-11-13 14:05' },
      { id: '1821962556248613403', title: '干货爆棚！一文带你看懂今年开发者大会上发布的重磅功能与最佳实践', match: '78.90%', author: '极客公园', platform: '腾讯视频客户端', score: 75, time: '2024-11-13 14:10' },
      { id: '1821962556248613404', title: '【干货集锦】2024 春季开发者盛会：多终端多模态算法技术演讲录像回放', match: '75.30%', author: '代码之光', platform: '哔哩哔哩', score: 72, time: '2024-11-13 14:15' },
      { id: '1821962556248613405', title: '开发者大会前沿观察：多模态技术对内容风控的实际提升效果', match: '73.40%', author: '安全实验室', platform: '今日头条', score: 70, time: '2024-11-13 14:20' },
      { id: '1821962556248613406', title: '直击痛点：多模态与多终端如何在企业级去重中保持高效联动？', match: '72.10%', author: '架构之美', platform: '百家号', score: 74, time: '2024-11-13 14:25' },
      { id: '1821962556248613407', title: '大会回顾篇：新一代端到端去重引擎在2024春季盛会的最佳实践分享', match: '71.55%', author: '极客风暴', platform: '搜狐号', score: 71, time: '2024-11-13 14:30' },
      { id: '1821962556248613408', title: '如何低成本接入多端多模态检索技术？看看开发者大会的官方拆解方案', match: '70.20%', author: '开源先锋', platform: '华强北之家', score: 73, time: '2024-11-13 14:35' },
      { id: '1821962556248613409', title: '多终端去重实录：春季盛会深度解析从百微秒到毫秒级的高并发演进', match: '69.80%', author: '高并发论道', platform: 'CSDN科技', score: 69, time: '2024-11-13 14:40' },
      { id: '1821962556248613410', title: '多终端多模态查重新思路：春季大会带来的新一轮原创保护浪潮', match: '68.50%', author: '内容生态圈', platform: '今日版权', score: 76, time: '2024-11-13 14:45' },
      { id: '1821962556248613411', title: '大咖访谈录：对话2024春季盛会算法负责人，探秘多端去重的技术路线', match: '67.10%', author: '行业风向标', platform: '哔哩哔哩', score: 75, time: '2024-11-13 14:50' }
    ]
  },
];

export default function GuixuContentLib() {
  const [contents, setContents] = React.useState(mockContents);
  const [similarityGroups, setSimilarityGroups] = React.useState(similarityGroupsData);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [selectedRatingId, setSelectedRatingId] = React.useState<string | null>(null);
  const [selectedLogId, setSelectedLogId] = React.useState<string | null>(null);
  const [selectedSimilarGroupId, setSelectedSimilarGroupId] = React.useState<string | null>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const [modalPage, setModalPage] = React.useState(1);
  const modalPageSize = 5;

  const [confirmMainItem, setConfirmMainItem] = React.useState<{ groupId: string; subArticleId: string; title: string } | null>(null);
  const [confirmDeleteItem, setConfirmDeleteItem] = React.useState<{ groupId: string; subArticleId: string; title: string; isMain: boolean } | null>(null);

  React.useEffect(() => {
    setModalPage(1);
  }, [selectedSimilarGroupId]);

  const selectedContent = React.useMemo(() => contents.find(c => c.id === selectedId), [selectedId, contents]);
  
  // Filter States
  const [contentType, setContentType] = React.useState('all');
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [categorySearchQuery, setCategorySearchQuery] = React.useState('');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredContents = contents.filter(content => {
    if (searchQuery && !content.title.toLowerCase().includes(searchQuery.toLowerCase()) && !content.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    if (contentType !== 'all') {
      if (contentType === 'image_text' && content.type !== '图文' && content.type !== '文章') return false;
      if (contentType === 'video' && content.type !== '视频') return false;
    }

    if (selectedCategories.length > 0 && !selectedCategories.some(cat => content.category.includes(cat.split(' > ').pop() || cat))) return false;

    return true;
  });

  const paginatedContents = filteredContents.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSetMain = (groupId: string, subArticleId: string) => {
    setSimilarityGroups(prevGroups => prevGroups.map(g => {
      if (g.id !== groupId) return g;

      const targetSub = g.subArticles.find(sub => sub.id === subArticleId);
      if (!targetSub) return g;

      const oldMainId = g.mainContentId;
      const restSubs = g.subArticles.filter(sub => sub.id !== subArticleId);
      
      const updatedTargetSub = {
        ...targetSub,
        match: '100%',
      };

      const updatedRestSubs = restSubs.map(sub => {
        if (sub.id === oldMainId) {
          return { ...sub, match: '95.00%' };
        }
        return sub;
      });

      return {
        ...g,
        mainContentId: subArticleId,
        mainTitle: targetSub.title,
        subArticles: [updatedTargetSub, ...updatedRestSubs],
      };
    }));

    setConfirmMainItem(null);
  };

  const handleDeleteSub = (groupId: string, subArticleId: string) => {
    setSimilarityGroups(prevGroups => prevGroups.map(g => {
      if (g.id !== groupId) return g;

      const updatedSubs = g.subArticles.filter(sub => sub.id !== subArticleId);
      let newMainId = g.mainContentId;
      let newMainTitle = g.mainTitle;

      if (g.mainContentId === subArticleId && updatedSubs.length > 0) {
        newMainId = updatedSubs[0].id;
        newMainTitle = updatedSubs[0].title;
        updatedSubs[0].match = '100%';
      }

      return {
        ...g,
        count: updatedSubs.length,
        mainContentId: newMainId,
        mainTitle: newMainTitle,
        subArticles: updatedSubs
      };
    }).filter(g => g.count > 0));

    setContents(prevContents => prevContents.map(c => {
      if (c.id === subArticleId) {
        return { ...c, isDuplicate: false };
      }
      return c;
    }));

    setConfirmDeleteItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">内容库</h1>
          <p className="text-[14px] text-[#00000073] mt-1">检索和查看所有已进入归墟加工链路的内容数据</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none bg-white border border-[#F0F0F0] text-[#00000073] px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-bold hover:bg-[#FAFAFA] transition-all text-[14px]">
            <Download size={18} />
            <span>导出报表</span>
          </button>
        </div>
      </div>

      <div className="card-base">
        {/* Filters */}
        <div className="p-6 border-b border-[#F0F0F0] space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
              <input 
                type="text" 
                placeholder="搜索标题 / ID / 账号..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" 
              />
            </div>
            
            {/* Content Type Filter */}
            <select 
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] font-bold text-[#00000073] outline-none"
            >
              {CONTENT_TYPES.map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>

            {/* NLP Category Multi-select Search */}
            <div className="relative col-span-2 group">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="搜索并多选内容分类 (Tencent NLP)..."
                  value={categorySearchQuery}
                  onFocus={() => setIsCategoryDropdownOpen(true)}
                  onChange={(e) => {
                    setCategorySearchQuery(e.target.value);
                    setIsCategoryDropdownOpen(true);
                  }}
                  className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] outline-none pr-10"
                />
                <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
              </div>
              
              <AnimatePresence>
                {isCategoryDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-[55]" 
                      onClick={() => setIsCategoryDropdownOpen(false)} 
                    />
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#F0F0F0] rounded-[12px] shadow-2xl p-2 z-[60] max-h-60 overflow-y-auto scrollbar-thin overflow-x-hidden"
                    >
                      {TENCENT_NLP_CATEGORIES.filter(c => 
                        c.toLowerCase().includes(categorySearchQuery.toLowerCase())
                      ).length > 0 ? (
                        TENCENT_NLP_CATEGORIES.filter(c => 
                          c.toLowerCase().includes(categorySearchQuery.toLowerCase())
                        ).map(cat => (
                          <button
                            key={cat}
                            onClick={() => {
                              if (!selectedCategories.includes(cat)) {
                                setSelectedCategories([...selectedCategories, cat]);
                              } else {
                                setSelectedCategories(selectedCategories.filter(c => c !== cat));
                              }
                              setCategorySearchQuery('');
                            }}
                            className={cn(
                              "w-full text-left px-3 py-2.5 rounded-[8px] text-[12px] font-bold transition-all flex items-center justify-between group/item",
                              selectedCategories.includes(cat) 
                                ? "bg-[#E6F4FF] text-[#1677FF]" 
                                : "text-[#00000073] hover:bg-[#FAFAFA]"
                            )}
                          >
                            <span className="truncate pr-4">{cat}</span>
                            {selectedCategories.includes(cat) && <CheckCircle2 size={14} />}
                          </button>
                        ))
                      ) : (
                        <div className="py-8 text-center text-[#00000040] text-[12px] font-bold">
                          未找到匹配的分类
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {selectedCategories.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedCategories.map(cat => (
                    <div key={cat} className="flex items-center gap-1.5 px-2 py-1 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[10px] font-black border border-blue-100">
                      <span className="truncate max-w-[150px]">{cat.split(' > ').pop()}</span>
                      <button onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== cat))}>
                        <X size={10} className="text-blue-400 hover:text-[#1677FF]" />
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={() => setSelectedCategories([])}
                    className="text-[10px] font-bold text-[#00000040] hover:text-[#FF4D4F] underline decoration-slate-200 underline-offset-2 ml-1"
                  >
                    清除全部
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-50">
            <select className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] font-bold text-[#00000073] outline-none">
              <option>质量等级: 全部</option>
              <option>A (优质)</option>
              <option>B (良好)</option>
              <option>C (普通)</option>
            </select>
            <select className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2.5 text-[14px] font-bold text-[#00000073] outline-none">
              <option>风险等级: 全部</option>
              <option>低风险</option>
              <option>中风险</option>
              <option>高风险</option>
            </select>
             <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2 text-[12px] font-bold text-[#00000073]">
               <Clock size={14} className="text-[#00000040]" />
               <span className="text-[#00000040] font-bold whitespace-nowrap">发布日期:</span>
               <input type="date" className="bg-transparent border-none outline-none focus:ring-0 w-full" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
             <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-4 h-4 rounded border border-[#D9D9D9] group-hover:border-[#1677FF] transition-colors"></div>
                  <span className="text-[14px] font-bold text-[#00000073]">仅看重复内容</span>
                </label>
             </div>
             <button 
               onClick={() => {
                 setSearchQuery('');
                 setContentType('all');
                 setSelectedCategories([]);
               }}
               className="flex items-center gap-2 text-[12px] font-black text-[#FF4D4F] bg-[#FFF2F0] px-6 py-2.5 rounded-[8px] hover:bg-rose-100 transition-all uppercase tracking-widest"
             >
                重置所有筛选
             </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200">
          <table className="w-full text-left border-collapse min-w-[1400px]">
            <thead>
              <tr className="bg-[#FAFAFA]/50">
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">内容 ID / 标题</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">账号</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">分类/标签</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-center">质量评分/等级</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">相似标记</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">出库状态</th>
                <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-right sticky right-0 bg-[#FAFAFA] shadow-[-4px_0_10px_rgba(0,0,0,0.03)]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {paginatedContents.map((content) => (
                <tr key={content.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="max-w-[400px]">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-1.5 py-0.5 rounded bg-[#F5F5F5] text-[#00000073] text-[9px] font-black uppercase tracking-tighter">{content.type}</span>
                        <span className="text-[10px] text-[#00000040] font-mono">#{content.id}</span>
                      </div>
                      <p className="font-bold text-[#000000D9] text-[14px] truncate" title={content.title}>{content.title}</p>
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
                    <div className="flex flex-col items-center gap-1">
                      <GradeBadge grade={content.grade} />
                      <span className="text-[10px] font-mono font-bold text-[#00000073]">{content.score}分</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {content.isDuplicate ? (
                       <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          const matchGroup = similarityGroups.find(g => g.mainContentId === content.id || g.subArticles?.some(sub => sub.id === content.id)) || similarityGroups[1];
                          setModalPage(1);
                          setSelectedSimilarGroupId(matchGroup.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#FFF2F0] text-[#FF4D4F] border border-[#FFCCC7] text-[10px] font-black hover:bg-[#FF4D4F] hover:text-white transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                       >
                         <Copy size={12} /> 发现重复
                       </button>
                    ) : (
                       <span className="text-[10px] text-[#00000040] font-bold opacity-40">唯一内容</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <ExportBadge status={content.exportStatus} />
                  </td>
                      <td className="px-6 py-4 text-right sticky right-0 bg-white group-hover:bg-[#FAFAFA] transition-colors shadow-[-4px_0_10px_rgba(0,0,0,0.03)] whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                       <button onClick={() => setSelectedId(content.id)} className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors" title="查看详情">
                         <Eye size={16} />
                       </button>
                       <button onClick={() => setSelectedRatingId(content.id)} className="p-2 text-[#00000040] hover:text-[#FA8C16] hover:bg-[#FFFBE6] rounded-[6px] transition-colors" title="评分明细">
                         <Sparkles size={16} />
                       </button>
                       <button onClick={() => setSelectedLogId(content.id)} className="p-2 text-[#00000040] hover:text-indigo-600 hover:bg-indigo-50 rounded-[6px] transition-colors" title="处理日志">
                         <History size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <Pagination 
          total={filteredContents.length}
          pageSize={pageSize}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Detail Drawer */}
      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[140] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-slate-900/40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="px-8 py-6 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/80">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#1677FF] rounded-[8px] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#000000D9]">内容详情</h2>
                    <p className="text-[12px] text-[#00000040] mt-0.5 font-mono">ID: {selectedId}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedId(null)} className="p-2 hover:bg-[#E8E8E8] rounded-full transition-colors text-[#00000073]">
                  <ChevronRight size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {selectedContent && (
                  <>
                      {/* Processing Lineage */}
                      <div className="bg-[#E6F4FF] border border-blue-100 rounded-[12px] p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                          <Target size={120} className="rotate-12" />
                        </div>
                        <h4 className="text-[12px] font-black text-blue-400 uppercase tracking-widest mb-6">加工链路状态</h4>
                        <div className="flex items-center justify-between px-6">
                            {[
                            { l: '稿件发布', t: '14:15:20', s: 'done' },
                            { l: '海纳接收', t: '14:20:05', s: 'done' },
                            { l: '入库时间', t: '14:21:12', s: 'done' },
                            { l: '出库时间', t: '14:21:45', s: 'done' },
                            ].map((step, idx, arr) => (
                            <React.Fragment key={idx}>
                                <div className="flex flex-col items-center gap-2 relative z-10">
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center border-2",
                                    step.s === 'done' ? "bg-[#1677FF] border-[#1677FF] text-white" : "bg-white border-blue-200 text-blue-200"
                                )}>
                                    {step.s === 'done' ? <ChevronRight size={16} /> : <div className="w-2 h-2 rounded-full bg-blue-100" />}
                                </div>
                                <span className="text-[10px] font-bold text-blue-900">{step.l}</span>
                                <span className="text-[9px] text-blue-400 font-mono">{step.t}</span>
                                </div>
                                {idx < arr.length - 1 && <div className="flex-1 h-0.5 bg-blue-100 mx-4 mt-[-20px]"></div>}
                            </React.Fragment>
                            ))}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Basic Info */}
                        <div className="space-y-6">
                            <SectionTitle title="基础信息" icon={FileText} color="text-[#1677FF]" />
                            <div className="card-base p-6 grid grid-cols-2 gap-x-6 gap-y-6">
                            <div className="col-span-2">
                                <DetailItem label="内容标题" value={selectedContent.title} bold />
                            </div>
                            <DetailItem label="作者/信源" value={selectedContent.author} />
                            <DetailItem label="发布时间" value={selectedContent.publishTime} />
                            <DetailItem label="内容分类" value={selectedContent.category} />
                            <DetailItem label="原始链接">
                                <a href="#" className="flex items-center gap-1 text-[#1677FF] font-bold hover:underline">
                                    查看原文 <ExternalLink size={12} />
                                </a>
                            </DetailItem>
                            </div>

                            <SectionTitle title="稿件详情" icon={FileText} color="text-indigo-500" />
                            <div className="card-base p-6 space-y-4 bg-[#FAFAFA]/50">
                            <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">正文摘要</p>
                            <p className="text-[14px] text-[#00000073] leading-relaxed italic border-l-2 border-[#1677FF] pl-4 py-1">
                                本研究介绍了一种创新的内容特征提取方案...
                            </p>
                            </div>
                        </div>

                        {/* Quality Info */}
                        <div className="space-y-6">
                            <SectionTitle title="质量评分拆解" icon={Sparkles} color="text-[#FA8C16]" />
                            <div className="card-base p-6 bg-white text-[#000000D9] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4">
                                <GradeBadge grade={selectedContent.grade} />
                                </div>
                                <div className="flex items-end gap-2 mb-6">
                                <span className="text-4xl font-black font-mono text-[#000000D9]">{selectedContent.score}</span>
                                <span className="text-[12px] text-[#00000040] mb-1.5 underline underline-offset-4">综合评分</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                <ScoreChip label="原创度" score={98} color="bg-[#52C41A]" />
                                <ScoreChip label="完整度" score={92} color="bg-[#1677FF]" />
                                <ScoreChip label="可读性" score={88} scoreColor="text-[#FA8C16]" color="bg-[#FA8C16]" />
                                <ScoreChip label="时效性" score={95} color="bg-indigo-500" />
                                </div>
                            </div>
                        </div>
                      </div>
                  </>
                )}

                {/* Similarity Info */}
                {selectedContent && (
                  <div className="space-y-6">
                    <SectionTitle title="相似内容识别" icon={Copy} color="text-indigo-500" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {selectedContent.isDuplicate ? (
                        <>
                          <div className="card-base p-4 border-l-4 border-l-rose-500">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">相似结论</p>
                            <p className="text-[14px] font-bold text-[#FF4D4F]">已发现 3 篇相似稿件</p>
                          </div>
                          <div className="card-base p-4">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">重复度</p>
                            <p className="text-xl font-black text-[#FF4D4F]">89% <span className="text-[12px] opacity-50 font-normal"></span></p>
                          </div>
                          <div className="card-base p-4">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">对比操作</p>
                            <button 
                              onClick={() => {
                                  const matchGroup = similarityGroups.find(g => g.mainContentId === selectedContent.id || g.subArticles?.some(sub => sub.id === selectedContent.id)) || similarityGroups[1];
                                  setModalPage(1);
                                  setSelectedSimilarGroupId(matchGroup.id);
                                  setSelectedId(null);
                              }}
                              className="flex items-center gap-1.5 text-[12px] font-bold text-[#1677FF] hover:text-[#1677FF] mt-1"
                            >
                                <ExternalLink size={12} /> 查看相似组详情
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="card-base p-4 border-l-4 border-l-emerald-500">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">相似结论</p>
                            <p className="text-[14px] font-bold text-[#52C41A]">全局库内无重复</p>
                          </div>
                          <div className="card-base p-4">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">相似稿件</p>
                            <p className="text-xl font-black text-[#000000D9]">0 <span className="text-[12px] opacity-50 font-normal">个</span></p>
                          </div>
                          <div className="card-base p-4">
                            <p className="text-[10px] font-black text-[#00000040] uppercase mb-1">建议保留版本</p>
                            <div className="flex items-center gap-2 mt-1">
                                <CheckCircle2 size={16} className="text-[#52C41A]" />
                                <span className="text-[12px] font-bold text-[#000000D9] underline underline-offset-2">当前版本已是最佳</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>


            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quality Rating Detail Drawer */}
      <AnimatePresence>
        {selectedRatingId && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRatingId(null)}
              className="absolute inset-0 bg-slate-900/40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="px-8 py-6 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FFFBE6]/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#FA8C16] rounded-[8px] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#000000D9]">质量评分明细</h2>
                    <p className="text-[12px] text-[#00000040] mt-0.5 font-mono">ID: {selectedRatingId}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedRatingId(null)} className="p-2 hover:bg-[#E8E8E8] rounded-full transition-colors text-[#00000073]">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#FAFAFA]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1 space-y-6">
                    <div className="card-base p-6 text-center bg-white">
                      <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-4">最终质量等效</p>
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-24 h-24 rounded-[2rem] bg-[#52C41A] flex items-center justify-center text-white text-5xl font-black shadow-xl shadow-emerald-200">
                          A
                        </div>
                        <div className="space-y-1">
                          <p className="text-3xl font-mono font-black text-[#000000D9]">95.42</p>
                          <p className="text-[12px] font-bold text-[#52C41A]">打败了 98% 的同类内容</p>
                        </div>
                      </div>
                    </div>

                    <div className="card-base p-6 bg-white">
                      <h4 className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-4">评分因子占比</h4>
                      <div className="space-y-4">
                        {[
                          { l: '内容相关性', v: 40 },
                          { l: '作者权威度', v: 25 },
                          { l: '时效紧迫度', v: 20 },
                          { l: '互动活跃度', v: 15 },
                        ].map((factor) => (
                           <div key={factor.l} className="space-y-1.5">
                              <div className="flex justify-between text-[10px] font-bold">
                                <span className="text-[#00000073]">{factor.l}</span>
                                <span className="text-[#000000D9]">{factor.v}%</span>
                              </div>
                              <div className="h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
                                <div className="h-full bg-[#1677FF]" style={{ width: `${factor.v}%` }} />
                              </div>
                           </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-6">
                    <div className="card-base p-6 bg-white h-fit">
                      <div className="flex items-center gap-2 mb-6">
                        <BarChart4 size={18} className="text-[#1677FF]" />
                        <h3 className="font-bold text-[#000000D9]">深度特征分值</h3>
                      </div>
                      <div className="space-y-6">
                        {[
                          { l: '标题语义吸引力', s: 98, d: '基于 LLM 评估，标题不仅包含核心关键词，且具有极高的点击欲望激发能力。' },
                          { l: '正文结构完整性', s: 92, d: '内容结构严谨，包含完整的导言、正文和结论，段落分明。' },
                          { l: '实体识别多维性', s: 85, d: '成功识别出超过 12 个关键行业实体，知识密度高。' },
                          { l: '多模态互补性', s: 88, d: '图文比例协调，图片与文字内容的语义对齐度为 0.92。' },
                        ].map((item, idx) => (
                          <div key={idx} className="p-4 rounded-[12px] bg-[#FAFAFA] border border-[#F0F0F0] space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-[14px] font-bold text-[#000000D9]">{item.l}</span>
                              <span className="text-[18px] font-mono font-black text-[#1677FF]">{item.s}</span>
                            </div>
                            <p className="text-[12px] text-[#00000073] leading-relaxed">{item.d}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="card-base p-6 bg-white border border-[#F0F0F0]">
                      <div className="flex items-center gap-2 mb-4">
                        <Target size={18} className="text-[#1677FF]" />
                        <h4 className="text-[14px] font-bold uppercase tracking-wider text-slate-950">千川分发参考</h4>
                      </div>
                      <p className="text-[12px] text-[#00000073] mb-6 leading-relaxed">
                        基于 A 级评分，该内容建议在千川平台作为“核心推送”资源，首屏推荐概率预估为 85%。
                      </p>
                      <div className="flex gap-4">
                        <div className="flex-1 p-3 rounded-[8px] bg-[#FAFAFA] border border-[#F0F0F0]">
                          <p className="text-[10px] text-[#00000040] mb-1">建议分发池</p>
                          <p className="text-[14px] font-bold text-[#1677FF]">顶级精品池</p>
                        </div>
                        <div className="flex-1 p-3 rounded-[8px] bg-[#FAFAFA] border border-[#F0F0F0]">
                          <p className="text-[10px] text-[#00000040] mb-1">推荐曝光系数</p>
                          <p className="text-[14px] font-bold text-[#1677FF]">× 1.85</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Processing Log Drawer */}
      <AnimatePresence>
        {selectedLogId && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLogId(null)}
              className="absolute inset-0 bg-slate-900/40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="px-8 py-6 border-b border-[#F0F0F0] flex justify-between items-center bg-indigo-50/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#1677FF] rounded-[8px] flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]">
                    <History size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#000000D9]">处理日志溯源</h2>
                    <p className="text-[12px] text-[#00000040] mt-0.5 font-mono">ID: {selectedLogId}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedLogId(null)} className="p-2 hover:bg-[#E8E8E8] rounded-full transition-colors text-[#00000073]">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 bg-[#FAFAFA]/20">
                <div className="max-w-2xl mx-auto space-y-8">
                  <div className="relative pl-8 border-l-2 border-[#F0F0F0] space-y-12 py-4">
                    {[
                      {
                        time: '2024-11-13 14:25:12',
                        node: '千川同步中心',
                        action: '推送成功',
                        details: '内容已成功推送到千川内容中台，同步 ID: QC-TX-8822109',
                        status: 'success',
                        icon: ExternalLink
                      },
                      {
                        time: '2024-11-13 14:23:45',
                        node: '归墟加工引擎',
                        action: '多模态特征提取完成',
                        details: '提取视频关键帧 12 帧，生成向量特征 512d。NLP 分类器预测分类：科技/人工智能。',
                        status: 'info',
                        icon: Sparkles
                      },
                      {
                        time: '2024-11-13 14:22:10',
                        node: '风险审核模块',
                        action: '自动过审',
                        details: '命中敏感词库(0)，版权冲突检测(低)，合规性评分：98/100。',
                        status: 'success',
                        icon: ShieldAlert
                      },
                      {
                        time: '2024-11-13 14:21:05',
                        node: '海纳中继服务器',
                        action: '原始稿件接收',
                        details: '接收到来自[媒体矩阵]的 POST 请求，原始数据包大小：4.2MB。',
                        status: 'info',
                        icon: Download
                      }
                    ].map((log, idx) => (
                      <div key={idx} className="relative group">
                        <div className={cn(
                          "absolute -left-[41px] top-0 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-all group-hover:scale-110",
                          log.status === 'success' ? "bg-[#52C41A]" : "bg-[#1677FF]"
                        )}>
                          <log.icon size={10} className="text-white" />
                        </div>
                        <div className="flex flex-col gap-2">
                           <div className="flex items-center justify-between">
                              <span className="text-[12px] font-mono font-black text-[#00000040]">{log.time}</span>
                              <span className="px-2 py-0.5 rounded bg-[#F5F5F5] text-[#00000073] text-[9px] font-black uppercase tracking-tight">{log.node}</span>
                           </div>
                           <div className="card-base p-5 group-hover:border-blue-200 transition-colors bg-white">
                              <h5 className="font-black text-[#000000D9] text-[14px] mb-2">{log.action}</h5>
                              <p className="text-[12px] text-[#00000073] leading-relaxed font-medium">{log.details}</p>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 相似内容组详情弹窗 */}
      <AnimatePresence>
        {selectedSimilarGroupId && (() => {
          const group = similarityGroups.find(g => g.id === selectedSimilarGroupId);
          const totalSubs = group?.subArticles || [];
          const totalPages = Math.ceil(totalSubs.length / modalPageSize);
          const startIndex = (modalPage - 1) * modalPageSize;
          const paginatedSubs = totalSubs.slice(startIndex, startIndex + modalPageSize);

          return (
            <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 animate-in fade-in duration-250">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSimilarGroupId(null)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-white rounded-[16px] shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-[#F0F0F0]"
              >
                {/* Header */}
                <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]/70">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#1677FF]/10 text-[#1677FF] rounded-[8px]">
                      <Copy size={20} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#000000D9]">相似组详情: {group?.id}</h3>
                      <p className="text-[12px] text-[#00000073]">查看该事件组下的聚类路径、推送决策及主稿推选依据</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedSimilarGroupId(null)} 
                    className="p-2 hover:bg-[#E8E8E8] rounded-full transition-colors text-[#00000073]"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Body with Scrolling */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[#000000D9] flex items-center gap-2 text-[14px]">
                      相似稿件 <span className="text-[12px] font-black text-[#00000040] font-mono">({group?.count})</span>
                    </h4>
                    <select className="bg-white border border-[#F0F0F0] rounded px-2 py-1 text-[10px] font-black outline-none shadow-sm cursor-pointer hover:bg-[#FAFAFA] transition-colors">
                      <option>按语义相似度降序</option>
                      <option>按采集时间降序</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    {paginatedSubs.map((sub: any) => {
                      const isMain = sub.id === group?.mainContentId;
                      return (
                        <div key={sub.id} className="card-base p-4 hover:shadow-lg hover:shadow-slate-200/20 transition-all group relative border-l-4 border-l-transparent hover:border-l-blue-500 overflow-hidden bg-white">
                          <div className="flex gap-4">
                            <div className="w-11 h-11 bg-[#FAFAFA] rounded-[8px] flex-shrink-0 flex items-center justify-center border border-[#F0F0F0] group-hover:bg-[#E6F4FF] group-hover:scale-105 transition-all duration-300">
                              <Copy size={18} className={cn("transition-colors", isMain ? "text-[#1677FF]" : "text-slate-200 group-hover:text-blue-300")} />
                            </div>
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="text-[9px] font-mono text-[#00000040] bg-[#F5F5F5] px-1.5 py-0.5 rounded font-bold">ID: {sub.id}</span>
                                <span className={cn(
                                  "px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-tight",
                                  isMain ? "bg-[#1677FF] text-white" : "bg-[#E6F4FF] text-[#1677FF] border border-blue-100"
                                )}>匹配度: {sub.match}</span>
                                <span className="text-[9px] text-[#00000040] flex items-center gap-1">
                                  <Globe size={9} /> {sub.author} - {sub.platform}
                                </span>
                              </div>
                              <h5 
                                onClick={() => {
                                  setSelectedId(sub.id);
                                }}
                                className="font-bold tracking-tight text-[#000000D9] text-[13px] leading-snug hover:text-[#1677FF] cursor-pointer transition-colors"
                                title="点击查看稿件详情"
                              >
                                {sub.title}
                              </h5>
                              <div className="flex items-center gap-4 pt-2">
                                <span className="text-[9px] text-[#00000040] font-mono">{sub.time}</span>
                                <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-2">
                                  质量得分: {sub.score}
                                  {isMain && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#E6F4FF] text-[#1677FF] border border-blue-200 text-[9px] font-bold">当前主稿</span>
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="self-center flex flex-col gap-1.5">
                              <button 
                                type="button"
                                disabled={isMain}
                                onClick={() => {
                                  if (group) {
                                    setConfirmMainItem({
                                      groupId: group.id,
                                      subArticleId: sub.id,
                                      title: sub.title
                                    });
                                  }
                                }}
                                title={isMain ? "当前已是主稿" : "设为主稿"}
                                className={cn(
                                  "p-1.5 rounded-[6px] transition-all border shadow-sm flex items-center justify-center",
                                  isMain ? "bg-[#1677FF] text-white border-blue-750 cursor-default" : "bg-white text-amber-500 hover:text-amber-600 border-amber-200 hover:bg-amber-50 active:scale-95"
                                )}
                              >
                                <Crown size={12} className={isMain ? "text-white" : "text-amber-500"} />
                              </button>
                              <button 
                                type="button"
                                onClick={() => {
                                  if (group) {
                                    setConfirmDeleteItem({
                                      groupId: group.id,
                                      subArticleId: sub.id,
                                      title: sub.title,
                                      isMain
                                    });
                                  }
                                }}
                                title="从相似组移出并取消相似状态"
                                className="p-1.5 rounded-[6px] bg-white text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] transition-all border border-[#F0F0F0] hover:border-rose-200 active:scale-95 shadow-sm"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer buttons with Pagination inside */}
                <div className="px-6 py-4 bg-[#FAFAFA] border-t border-[#F0F0F0] flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                  {/* Left part: Pagination controls */}
                  <div className="flex items-center gap-3">
                    {totalPages > 1 ? (
                      <>
                        <span className="text-xs font-black text-[#00000040] uppercase tracking-wider">
                          页码 {modalPage} / {totalPages} (共 {totalSubs.length} 条)
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={modalPage === 1}
                            onClick={() => setModalPage(prev => Math.max(1, prev - 1))}
                            className="px-3 py-1.5 text-xs font-bold text-[#000000D9] bg-white border border-[#F0F0F0] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm rounded"
                          >
                            上一页
                          </button>
                          <button
                            type="button"
                            disabled={modalPage === totalPages}
                            onClick={() => setModalPage(prev => Math.min(totalPages, prev + 1))}
                            className="px-3 py-1.5 text-xs font-bold text-[#000000D9] bg-white border border-[#F0F0F0] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm rounded"
                          >
                            下一页
                          </button>
                        </div>
                      </>
                    ) : (
                      <span className="text-xs font-black text-[#00000040] uppercase tracking-wider">
                        共 {totalSubs.length} 条相似稿件
                      </span>
                    )}
                  </div>

                  {/* Right part: Action buttons */}
                  <div className="flex justify-end gap-3 w-full sm:w-auto">
                    <button 
                      onClick={() => setSelectedSimilarGroupId(null)} 
                      className="px-4 py-2 border border-[#D9D9D9] text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px] text-[12px] font-medium transition-colors"
                    >
                      关闭
                    </button>
                    <button className="px-4 py-2 bg-[#FFF2F0] text-[#FF4D4F] border border-[#FFCCC7] hover:bg-rose-100 rounded-[6px] text-[12px] font-bold transition-colors">
                      批量废弃拦截
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {confirmMainItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setConfirmMainItem(null)} />
          <div className="relative bg-white rounded-[12px] p-6 max-w-md w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-2">
              <Crown className="text-amber-500" size={20} />
              确认设为主稿？
            </h3>
            <p className="text-[13px] text-slate-600 leading-relaxed mb-6">
              您确定要将稿件 <span className="font-semibold text-[#1677FF]">“{confirmMainItem.title}”</span> (ID: {confirmMainItem.subArticleId}) 设为当前相似组的主稿吗？设为新主稿后，它将被视为本组的核心版本。
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmMainItem(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-[6px] text-xs font-bold transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => handleSetMain(confirmMainItem.groupId, confirmMainItem.subArticleId)}
                className="px-4 py-2 bg-[#1677FF] hover:bg-blue-600 text-white rounded-[6px] text-xs font-bold transition-colors"
              >
                确认设为主稿
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDeleteItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setConfirmDeleteItem(null)} />
          <div className="relative bg-white rounded-[12px] p-6 max-w-md w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-red-650 flex items-center gap-2 mb-2">
              <ShieldAlert className="text-red-500" size={20} />
              确认移出相似组并取消相似状态？
            </h3>
            <p className="text-[13px] text-slate-600 leading-relaxed mb-6">
              确定要从相似组中移出稿件 <span className="font-semibold text-slate-900">“{confirmDeleteItem.title}”</span> (ID: {confirmDeleteItem.subArticleId}) 吗？
              这会人为取消该稿件与此组的相似状态，使其恢复为非相似的独立稿件。
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteItem(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-[6px] text-xs font-bold transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => handleDeleteSub(confirmDeleteItem.groupId, confirmDeleteItem.subArticleId)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-[6px] text-xs font-bold transition-colors"
                id="btn-confirm-delete"
              >
                确认移出并取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const SectionTitle = ({ title, icon: Icon, color }: any) => (
  <div className="flex items-center gap-2">
    <div className={cn("p-2 rounded-[6px] bg-[#FAFAFA]", color)}>
      <Icon size={18} />
    </div>
    <h3 className="font-bold text-[#000000D9] uppercase tracking-tight">{title}</h3>
  </div>
);

const DetailItem = ({ label, value, children, bold }: any) => (
  <div className="flex flex-col gap-1.5">
    <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">{label}</p>
    <div className={cn("text-[14px] text-[#000000D9] leading-tight", bold && "font-bold text-[#000000D9]")}>
       {value || children}
    </div>
  </div>
);

const ScoreChip = ({ label, score, color, scoreColor }: any) => (
  <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#FAFAFA] border border-[#F0F0F0]">
    <span className="text-[10px] font-bold text-[#00000073]">{label}</span>
    <div className="flex items-center gap-1.5">
       <div className="w-12 h-1 bg-[#E8E8E8] rounded-full overflow-hidden">
          <div className={cn("h-full", color)} style={{ width: `${score}%` }}></div>
       </div>
       <span className={cn("text-[10px] font-mono font-black", scoreColor || "text-[#000000D9]")}>{score}</span>
    </div>
  </div>
);
