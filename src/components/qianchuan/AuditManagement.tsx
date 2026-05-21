import React from 'react';
import { 
  Search, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  ChevronRight,
  Filter,
  Eye,
  Edit3,
  History,
  Info,
  Calendar,
  Layers,
  FileText,
  ChevronDown,
  Check,
  X,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import Pagination from '../Pagination';
import { TENCENT_NLP_CATEGORIES, CONTENT_TYPES } from '../../constants';

const mockAuditTasks = [
  // 图文 (image_text) - 35 items
  { id: 'QA-001', title: '深度解读：百川智能长上下文模型如何重塑内容生态', source: '科技每日推送', platform: '今日头条', category: '科技 > 人工智能 > 大模型', tags: ['AI', '大模型'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 14:20', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-002', title: '2024 全球经济数据：通胀压力持续，主要央行维持高利率', source: '财经网', platform: '财联社', category: '财经 > 宏观经济 > 货币政策', tags: ['经济', '利率'], quality: 'B', score: 78, agent: '财经深度分发 Agent', pool: '宏观对冲池', rule: '全量人工复核', time: '2024-11-13 13:58', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-003', title: '震惊！每天喝这种水的害处超乎你想象', source: '某自媒体', platform: '微信公众号', category: '健康 > 养生 > 膳食健康', tags: ['谣言', '警惕'], quality: 'D', score: 35, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动拒绝-高危标签', time: '2024-11-13 13:45', status: 'rejected', reviewer: '机审', type: '图文' },
  { id: 'QA-005', title: '通胀压力下，全球央行加息节奏或将放缓', source: '财联社', platform: '财联社', category: '财经 > 宏观经济 > 货币政策', tags: ['财经', '宏观'], quality: 'B', score: 82, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 12:45', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-006', title: '苹果 M4 芯片深度实测：生产力工具的巅峰之作', source: '少数派', platform: '今日头条', category: '科技 > 硬件设备 > 智能手机', tags: ['苹果', 'M4', '芯片'], quality: 'A', score: 95, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-优质内容', time: '2024-11-13 12:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-007', title: '人工智能如何改变未来的教育模式？', source: '极客公园', platform: '今日头条', category: '科技 > 人工智能 > 大模型', tags: ['AI', '教育'], quality: 'A', score: 89, agent: '科技分发 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 12:15', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-008', title: '冬季护肤指南：告别干燥与过敏', source: '时尚芭莎', platform: '雪球', category: '健康 > 养生 > 膳食健康', tags: ['护肤', '健康'], quality: 'B', score: 76, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 11:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-009', title: '中国新能源车全球化之路：挑战与机遇并存', source: '汽车之家', platform: '财联社', category: '汽车 > 新能源车 > 自动驾驶', tags: ['新能源', '全球化'], quality: 'A', score: 91, agent: '汽车行业分发 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 11:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-010', title: '国产半导体设备突破：光刻核心部件实现国产化', source: '科技日报', platform: '今日头条', category: '科技 > 硬件设备 > 半导体', tags: ['半导体', '国产化'], quality: 'A', score: 94, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 11:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-011', title: 'A股市场情绪转暖，科技成长股领涨', source: '东方财富网', platform: '雪球', category: '财经 > 证券市场 > A股', tags: ['A股', '科技股'], quality: 'B', score: 74, agent: '财经深度分发 Agent', pool: '财经深度池', rule: '全量人工复核', time: '2024-11-13 10:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-012', title: '如何利用大模型提升个人工作效率？', source: '知乎', platform: '微信公众号', category: '科技 > 人工智能 > 自然语言处理', tags: ['大模型', '效率'], quality: 'A', score: 87, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 10:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-013', title: '5G-A 时代来临：不仅仅是更快的网速', source: '通信世界网', platform: '今日头条', category: '科技 > 互联网 > 移动互联网', tags: ['5G', '通信'], quality: 'B', score: 80, agent: '科技分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 10:15', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-014', title: '2024 Q3 智能手机市场报告：华为、小米份额回升', source: 'IDC 中国', platform: '财联社', category: '科技 > 硬件设备 > 智能手机', tags: ['手机', '市场份额'], quality: 'A', score: 90, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 09:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-015', title: '自动驾驶 L3 级落地的技术难点剖析', source: '雷锋网', platform: '百度', category: '汽车 > 新能源车 > 自动驾驶', tags: ['自动驾驶', 'L3'], quality: 'B', score: 79, agent: '汽车行业分发 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 09:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-016', title: '电商大考双 11：从价格战向服务战转型', source: '天下网商', platform: '今日头条', category: '科技 > 互联网 > 电子商务', tags: ['双11', '电商'], quality: 'B', score: 81, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 09:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-017', title: '港股迎来反弹，互联网巨头估值修复中', source: '智通财经', platform: '财联社', category: '财经 > 证券市场 > 港股', tags: ['港股', '互联网'], quality: 'B', score: 72, agent: '财经深度分发 Agent', pool: '财经深度池', rule: '全量人工复核', time: '2024-11-13 08:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-018', title: '智能家居的新未来：Matter 协议加速行业融合', source: '数码达人', platform: '今日头条', category: '科技 > 互联网 > 移动互联网', tags: ['智能家居', 'Matter'], quality: 'B', score: 83, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 08:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-019', title: '养老保险新政策解读：我们将迎来哪些变化？', source: '人民网', platform: '今日头条', category: '财经 > 宏观经济 > 财政政策', tags: ['养老', '政策'], quality: 'A', score: 96, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '自动通过-信源免审', time: '2024-11-13 08:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-020', title: '游戏行业 Q3 综述：老产品长青，新游爆款频出', source: '游戏葡萄', platform: '微博', category: '游戏 > 端游 > 英雄联盟', tags: ['游戏', '市场'], quality: 'B', score: 77, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 07:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-021', title: '人工智能在药物研发中的应用初显成效', source: '生辉网', platform: '百度', category: '健康 > 疾病查询 > 传染病', tags: ['AI', '制药'], quality: 'A', score: 93, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 07:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-022', title: '数据隐私法落地一周年：企业的合规之路', source: '钛媒体', platform: '今日头条', category: '科技 > 互联网 > 移动互联网', tags: ['隐私', '法律'], quality: 'B', score: 85, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 07:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-023', title: '低空经济腾飞：无人机外卖离我们还有多远？', source: '36氪', platform: '今日头条', category: '科技 > 硬件设备 > 智能手机', tags: ['无人机', '低空经济'], quality: 'A', score: 88, agent: '科技分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 06:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-024', title: '元宇宙概念退烧后，XR 产业如何寻找真实增长点？', source: 'VR 探索', platform: '微博', category: '科技 > 互联网 > 移动互联网', tags: ['XR', '元宇宙'], quality: 'B', score: 71, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 06:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-025', title: '气候变化对全球农业的潜在影响', source: '环保周刊', platform: '微博', category: '财经 > 宏观经济 > 财政政策', tags: ['环保', '农业'], quality: 'B', score: 75, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 06:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-026', title: '云原生架构深度实践：如何应对大规模并发？', source: 'InfoQ', platform: '百度', category: '科技 > 互联网 > 移动互联网', tags: ['架构', '云原生'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 05:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-027', title: '量子计算新突破：实现纠错后的逻辑逻辑比特', source: '物理学报', platform: '百度', category: '科技 > 硬件设备 > 半导体', tags: ['量子计算', '硬科技'], quality: 'A', score: 98, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 05:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-028', title: '新茶饮品牌出海：东南亚市场的激战', source: '零售氪', platform: '微信公众号', category: '财经 > 宏观经济 > 财政政策', tags: ['商业', '出海'], quality: 'B', score: 79, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 05:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-029', title: '职场心理健康：如何平衡工作与生活的热情？', source: '知乎', platform: '微信公众号', category: '健康 > 养生 > 膳食健康', tags: ['职场', '健康'], quality: 'B', score: 84, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 04:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-030', title: '零工经济的崛起：机遇与劳动保护的双重命题', source: '财新', platform: '财联社', category: '财经 > 宏观经济 > 财政政策', tags: ['经济', '就业'], quality: 'A', score: 87, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '全量人工复核', time: '2024-11-13 04:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-031', title: '人工智能生成内容（AIGC）的伦理红线', source: '科技评论', platform: '今日头条', category: '科技 > 人工智能 > 大模型', tags: ['AI', '伦理'], quality: 'A', score: 90, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 04:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-032', title: '城市数字化转型实践：智慧交通的杭州样本', source: '杭州日报', platform: '百度', category: '科技 > 互联网 > 移动互联网', tags: ['智慧城市', '交通'], quality: 'B', score: 83, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 03:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-033', title: '2024 年冬季流行色解析：从秀场到日常', source: 'VOGUE', platform: '微博', category: '娱乐 > 明星 > 艺人动态', tags: ['时尚', '穿搭'], quality: 'B', score: 76, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 03:30', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-034', title: '中国科幻电影的工业化进程：从流浪地球到更多可能', source: '电影公社', platform: '微博', category: '娱乐 > 影视 > 华语电影', tags: ['电影', '科幻'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 03:10', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-035', title: '马拉松热下的冷思考：全民运动的专业化与大众化', source: '虎扑体育', platform: '今日头条', category: '体育 > 足球 > 五大联赛', tags: ['运动', '健康'], quality: 'B', score: 81, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 02:50', status: 'pending', reviewer: '-', type: '图文' },
  { id: 'QA-036', title: '网络文学的出海版图：东南亚只是第一站', source: '阅文集团', platform: '微信公众号', category: '科技 > 互联网 > 移动互联网', tags: ['网文', '文化'], quality: 'B', score: 85, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 02:30', status: 'pending', reviewer: '-', type: '图文' },
  
  // 视频 (video) - 35 items
  { id: 'QA-004', title: '小米 SU7 核心竞争力分析：雷军的最后一次创业', source: '数码达人', platform: '抖音', category: '汽车 > 新新能源车 > 自动驾驶', tags: ['小米', 'SU7'], quality: 'A', score: 88, agent: '科技分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 13:10', status: 'passed', reviewer: '张文武', type: '视频' },
  { id: 'QA-101', title: '【Vlog】上海老弄堂里的人文烟火气', source: '生活家路飞', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['人文', '记录'], quality: 'A', score: 91, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-优质内容', time: '2024-11-13 15:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-102', title: '3 分钟掌握 10 个不可不知的 Excel 技巧', source: '高效办公课', platform: '视频号', category: '科技 > 互联网 > 移动互联网', tags: ['教程', '办公'], quality: 'B', score: 85, agent: '生活类常规分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 15:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-103', title: '无人机视角下的长白山初雪', source: '天空之眼', platform: '快手', category: '汽车 > 新能源车 > 自动驾驶', tags: ['风景', '无人机'], quality: 'A', score: 94, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 15:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-104', title: '复刻米其林三星主厨的秘制牛排教程', source: '美食侦探', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['美食', '做饭'], quality: 'B', score: 82, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 14:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-105', title: '猫咪迷惑行为大赏：铲屎官们的快乐源泉', source: '萌宠部落', platform: '快手', category: '健康 > 养生 > 膳食健康', tags: ['萌宠', '治愈'], quality: 'B', score: 78, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-内容安全', time: '2024-11-13 14:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-106', title: '华为 Mate 70 系列发布会 5 分钟速览', source: '数码辣评', platform: '视频号', category: '科技 > 硬件设备 > 智能手机', tags: ['华为', '新机'], quality: 'A', score: 96, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 14:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-107', title: '大凉山悬崖村支教老师的一天', source: '时代周刊官方', platform: '视频号', category: '财经 > 宏观经济 > 财政政策', tags: ['公益', '记录'], quality: 'A', score: 98, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '人工重点关注', time: '2024-11-13 14:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-108', title: '如何正确挑选第一台全画幅微单？', source: '摄影笔记', platform: '视频号', category: '科技 > 硬件设备 > 智能手机', tags: ['摄影', '相机'], quality: 'B', score: 84, agent: '生活类常规分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 13:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-109', title: '冬日围炉煮茶：属于年轻人的社交新仪式', source: '生活大玩家', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['生活', '社交'], quality: 'B', score: 79, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 13:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-110', title: '深度拆解：为什么这款游戏能火出圈？', source: '游戏陀螺', platform: '视频号', category: '游戏 > 端游 > 英雄联盟', tags: ['游戏', '分析'], quality: 'A', score: 90, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 13:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-111', title: '手把手教你制作冬日热红酒', source: '调酒师阿强', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['饮料', '教程'], quality: 'B', score: 81, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 13:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-112', title: '人工智能时代，程序员会被取代吗？', source: '码农老王', platform: '视频号', category: '科技 > 人工智能 > 大模型', tags: ['AI', '程序员'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '人工全量复核', time: '2024-11-13 12:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-113', title: '故宫初雪延时摄影：跨越紫禁城的绝美景色', source: '极致影像', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['故宫', '绝美'], quality: 'A', score: 95, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '自动通过-信源免审', time: '2024-11-13 12:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-114', title: '5 分钟晨间瑜伽：开启元气满满的一天', source: '每日瑜伽', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['运动', '瑜伽'], quality: 'B', score: 83, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 12:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-115', title: '特斯拉 FSD v12 全球首测视频', source: '马斯克中文网', platform: '视频号', category: '汽车 > 新能源车 > 自动驾驶', tags: ['特斯拉', 'FSD'], quality: 'A', score: 93, agent: '汽车行业分发 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 12:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-116', title: '那些被电影美化过的真实历史碎片', source: '硬核历史', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['历史', '科普'], quality: 'B', score: 86, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 11:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-117', title: '中国空间站实拍：在太空吃粽子是什么体验？', source: '中国载人航天', platform: '视频号', category: '科技 > 硬件设备 > 智能手机', tags: ['航天', '科普'], quality: 'A', score: 99, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-官方账号', time: '2024-11-13 11:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-118', title: '对话诺奖得主：基础研究的魅力及其转化', source: '科技名家', platform: '视频号', category: '科技 > 人工智能 > 自然语言处理', tags: ['科学', '访谈'], quality: 'A', score: 97, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '人工全量复核', time: '2024-11-13 11:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-119', title: '实测 10 款网红防冻液：谁才是真正的智商税？', source: '老爸测评', platform: '视频号', category: '汽车 > 行业动态 > 销量数据', tags: ['评测', '避坑'], quality: 'A', score: 90, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 11:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-120', title: '【混剪】这大概就是武侠电影的顶级巅峰', source: '剪影师', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['电影', '混剪'], quality: 'B', score: 87, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 10:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-121', title: '如何低成本打造一个属于自己的智能书房？', source: '我是大猩猩', platform: '视频号', category: '科技 > 互联网 > 移动互联网', tags: ['家居', '硬核'], quality: 'B', score: 82, agent: '生活类常规分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 10:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-122', title: '北京环球影城冬日限定攻略', source: '旅游小贴士', platform: '视频号', category: '娱乐 > 影视 > 综艺节目', tags: ['旅游', '攻略'], quality: 'B', score: 79, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 10:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-123', title: '为什么现在的电影越来越不好看了？', source: '电影毒辣', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['影评', '深度'], quality: 'B', score: 81, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 10:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-124', title: '实测不同价位的耳机是否有玄学区别？', source: '声学实验室', platform: '视频号', category: '科技 > 硬件设备 > 智能手机', tags: ['声学', '硬核'], quality: 'B', score: 85, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 09:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-125', title: '原来这就是极致的建筑美学', source: '造物主空间', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['建筑', '艺术'], quality: 'A', score: 91, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 09:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-126', title: '人工智能赋能养老：让科技更有温度', source: '新华社', platform: '视频号', category: '科技 > 人工智能 > 大模型', tags: ['AI', '养老'], quality: 'A', score: 94, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '自动通过-信源免审', time: '2024-11-13 09:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-127', title: '【记录】失信被执行人的忏悔与新生', source: '法治档案', platform: '视频号', category: '财经 > 宏观经济 > 财政政策', tags: ['法律', '社会'], quality: 'B', score: 75, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '人工全量复核', time: '2024-11-13 09:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-128', title: '手绘 10 分钟：中国古代服饰演变史', source: '书画大观', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['文化', '手绘'], quality: 'A', score: 92, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-优质内容', time: '2024-11-13 08:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-129', title: '带你体验数字人民币在各场景的使用', source: '金融报', platform: '视频号', category: '财经 > 宏观经济 > 货币政策', tags: ['数字人民币', '经济'], quality: 'B', score: 83, agent: '全媒体分发核心 Agent', pool: '财经深度池', rule: '常规人工抽检', time: '2024-11-13 08:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-130', title: '5 分钟带你读懂《三体》核心科技精髓', source: '科幻讲台', platform: '视频号', category: '娱乐 > 影视 > 华语电影', tags: ['三体', '科普'], quality: 'B', score: 86, agent: '科技分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 08:15', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-131', title: '【科普】为什么我们感冒总是好不了？', source: '科普中国', platform: '视频号', category: '健康 > 疾病查询 > 传染病', tags: ['健康', '科普'], quality: 'A', score: 90, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-官网账号', time: '2024-11-13 08:00', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-132', title: '挑战 100 元如何在上海吃撑一天', source: '阿毛逛吃', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['美食', '挑战'], quality: 'B', score: 71, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 07:45', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-133', title: '【街采】现在年轻人真的都不结婚了吗？', source: '生活实验室', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['社会', '访谈'], quality: 'B', score: 78, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '人工全量复核', time: '2024-11-13 07:30', status: 'pending', reviewer: '-', type: '视频' },
  { id: 'QA-134', title: '如何优雅地处理职场中的突发降温关系？', source: '心理咨询师', platform: '视频号', category: '健康 > 养生 > 膳食健康', tags: ['心理', '职场'], quality: 'B', score: 82, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 07:15', status: 'pending', reviewer: '-', type: '视频' },
  
  // 图文 + 视频 (both) - 35 items
  { id: 'QA-201', title: 'iPhone 16 Pro 深度拆解报告：内部结构的大变革 (含高清录播)', source: '爱拆解', platform: '多平台', category: '科技 > 硬件设备 > 智能手机', tags: ['iPhone', '评测'], quality: 'A', score: 96, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 16:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-202', title: '2024 游戏大赏入围名单正式公布（附带全部预告片合集）', source: '游民星空', platform: '微博', category: '游戏 > 端游 > 英雄联盟', tags: ['游戏', '大奖'], quality: 'A', score: 94, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 15:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-203', title: '实测：从川藏线到无人区，国产四驱系统的挑战纪录', source: '越野侠', platform: '多平台', category: '汽车 > 新能源车 > 自动驾驶', tags: ['四驱', '越野'], quality: 'A', score: 93, agent: '汽车行业分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 15:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-204', title: '手把手教你搭建一套完整的 AI 智能客服系统 (含视频演示)', source: 'B站技术宅', platform: '多平台', category: '科技 > 人工智能 > 自然语言处理', tags: ['AI', '实操'], quality: 'A', score: 91, agent: '科技分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 15:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-205', title: '这大概是目前为止分析《黑神话：悟空》最全的文档', source: '游戏日报', platform: '多平台', category: '游戏 > 端游 > 英雄联盟', tags: ['悟空', '国产游戏'], quality: 'A', score: 98, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-爆款内容', time: '2024-11-13 15:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-206', title: '揭秘：深海五千米下的“外星世界”', source: '国家地理', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['深海', '科学'], quality: 'A', score: 97, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 14:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-207', title: '那些影响世界历史的 50 个瞬间 (纪录片整理版)', source: '知行合一', platform: '多平台', category: '财经 > 宏观经济 > 财政政策', tags: ['历史', '文化'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 14:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-208', title: '智能工厂 3.0：当机器人学会自主决策 (现场直击)', source: '制造大国', platform: '多平台', category: '科技 > 互联网 > 移动互联网', tags: ['工业 4.0', '机器人'], quality: 'A', score: 89, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 14:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-209', title: '2024 春季新品流行趋势总结 (秀场原片+穿搭指南)', source: 'ELLE', platform: '多平台', category: '娱乐 > 明星 > 艺人动态', tags: ['趋势', '时尚'], quality: 'B', score: 86, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 14:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-210', title: '深度：马斯克的 Starship 为何是改变人类命运的赌博？', source: '太空指南', platform: '多平台', category: '科技 > 硬件设备 > 智能手机', tags: ['SpaceX', '火星'], quality: 'A', score: 95, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-精品稿件', time: '2024-11-13 13:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-211', title: '实测 50 款市售猫粮：数据说话，别再乱交智商税', source: '宠物医生', platform: '多平台', category: '健康 > 养生 > 膳食健康', tags: ['宠物', '真实数据'], quality: 'A', score: 91, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 13:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-212', title: '从“淄博烧烤”到“哈尔滨冰雪节”：网红城市的长红密码', source: '文旅观察', platform: '多平台', category: '财经 > 宏观经济 > 财政政策', tags: ['旅游', '城市化'], quality: 'A', score: 88, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 13:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-213', title: '极地探险记：格陵兰岛正在融化的秘密', source: '气候极客', platform: '多平台', category: '财经 > 宏观经济 > 财政政策', tags: ['气候', '环保'], quality: 'A', score: 93, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '自动通过-信源免审', time: '2024-11-13 13:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-214', title: '2024 AIGC 产业全景报告：机会都在哪？', source: '投研社', platform: '多平台', category: '科技 > 人工智能 > 大模型', tags: ['AIGC', '报告'], quality: 'A', score: 97, agent: '财经深度分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 12:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-215', title: '如果你也想开一家属于自己的咖啡店，请看完这个视频 (全案手册)', source: '创业那些事', platform: '多平台', category: '财经 > 宏观经济 > 财政政策', tags: ['创业', '实战'], quality: 'B', score: 85, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 12:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-216', title: '量子力学真的能解释意识吗？顶级物理学家访谈实录', source: '量子频道', platform: '多平台', category: '科技 > 硬件设备 > 半导体', tags: ['科学', '深度'], quality: 'A', score: 92, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '人工全量复核', time: '2024-11-13 12:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-217', title: '这可能是 2024 年最值得一看的十部纪录片', source: '影迷汇', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['纪录片', '推荐'], quality: 'B', score: 87, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 12:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-218', title: '【深度】为什么算法推荐会让我们陷入信息茧房？', source: '传媒内参', platform: '多平台', category: '科技 > 互联网 > 移动互联网', tags: ['算法', '社会'], quality: 'A', score: 89, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '全量人工复核', time: '2024-11-13 11:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-219', title: '大英博物馆那些本不该属于在那里的顶级国宝', source: '历史长河', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['历史', '国宝'], quality: 'A', score: 94, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 11:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-220', title: '【测评】实测不同价位的机械键盘真的有区别吗？', source: '数码实验室', platform: '多平台', category: '科技 > 硬件设备 > 智能手机', tags: ['数码', '评测'], quality: 'B', score: 84, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 11:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-221', title: '那些被遗忘的伟大建筑 (4K 航拍合辑)', source: '造景师', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['建筑', '艺术'], quality: 'A', score: 96, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-信源免审', time: '2024-11-13 11:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-222', title: '对话任正非：华为的冬天与春天', source: '商业领袖', platform: '多平台', category: '科技 > 硬件设备 > 智能手机', tags: ['华为', '思想'], quality: 'A', score: 99, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-大V信源', time: '2024-11-13 10:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-223', title: '那些拯救过人类文明的医学发现全记录', source: '科学的力量', platform: '多平台', category: '健康 > 疾病查询 > 传染病', tags: ['科学', '历史'], quality: 'A', score: 95, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 10:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-224', title: '中国新农村的一天：直播带货如何改变命运？', source: '纪录片家', platform: '多平台', category: '财经 > 宏观经济 > 财政政策', tags: ['农村', '产业'], quality: 'A', score: 91, agent: '全媒体分发核心 Agent', pool: '宏观对冲池', rule: '常规人工抽检', time: '2024-11-13 10:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-225', title: '手绘系列：10 分钟看懂漫威十年宇宙版图', source: '漫威迷', platform: '多平台', category: '娱乐 > 影视 > 综艺节目', tags: ['漫威', '解析'], quality: 'B', score: 87, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 10:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-226', title: '这大概是目前市面上最全的智能家居装修闭坑指南', source: '装修家', platform: '多平台', category: '科技 > 互联网 > 移动互联网', tags: ['装修', '干货'], quality: 'B', score: 86, agent: '生活类常规分发 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 09:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-227', title: '那些年我们一起追过的神仙网球赛 (名场面混剪)', source: '球类专家', platform: '多平台', category: '体育 > 篮球 > NBA', tags: ['体育', '热血'], quality: 'B', score: 84, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 09:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-228', title: '深度揭秘：顶级奢侈品背后的隐藏工艺 (含暗访视频)', source: '奢侈品观察', platform: '多平台', category: '娱乐 > 明星 > 艺人动态', tags: ['奢侈品', '工艺'], quality: 'A', score: 90, agent: '全媒体分发核心 Agent', pool: '生活聚合池', rule: '人工全量复核', time: '2024-11-13 09:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-229', title: '如果你错过了比特币，这些 Web3 概念你一定要懂 (白皮书解读)', source: '加密极客', platform: '多平台', category: '财经 > 证券市场 > 美股', tags: ['Web3', '金融'], quality: 'A', score: 93, agent: '财经深度分发 Agent', pool: '财经深度池', rule: '常规人工抽检', time: '2024-11-13 09:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-230', title: '如何优雅地利用碎片化时间阅读 100 本好书？ (内含书单)', source: '时间管理者', platform: '多平台', category: '健康 > 养生 > 膳食健康', tags: ['读书', '成长'], quality: 'A', score: 91, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-信源免审', time: '2024-11-13 08:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-231', title: '探秘：世界上最大的废弃游乐园 (无人机影像实测)', source: '城市探险家', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['城市探险', '废墟'], quality: 'B', score: 79, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '常规人工抽检', time: '2024-11-13 08:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-232', title: '【深度】为什么现在的国产剧越来越不好看了？ (含行业访谈录)', source: '编剧视角', platform: '多平台', category: '娱乐 > 影视 > 华语电影', tags: ['剧评', '行业'], quality: 'B', score: 83, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 08:15', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-233', title: '原来这就叫做顶级厨艺 (4K 慢动作美食混剪)', source: '吃货大本营', platform: '多平台', category: '健康 > 养生 > 膳食健康', tags: ['美食', '极致'], quality: 'A', score: 95, agent: '生活类常规分发 Agent', pool: '生活聚合池', rule: '自动通过-信源免审', time: '2024-11-13 08:00', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-234', title: '实测：1000 元以下的智能投影仪到底能不能买？', source: '数码实验室', platform: '多平台', category: '科技 > 硬件设备 > 智能手机', tags: ['投影仪', '真话'], quality: 'B', score: 81, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '常规人工抽检', time: '2024-11-13 07:45', status: 'pending', reviewer: '-', type: '图文 + 视频' },
  { id: 'QA-235', title: '那些被历史埋没的女性科学家们 (含传记短片)', source: '科学的力量', platform: '多平台', category: '科技 > 人工智能 > 自然语言处理', tags: ['女性', '科学'], quality: 'A', score: 96, agent: '全媒体分发核心 Agent', pool: '科技资讯池', rule: '自动通过-信源免审', time: '2024-11-13 07:30', status: 'pending', reviewer: '-', type: '图文 + 视频' },
];

const WorkbenchInfoItem = ({ label, value, mono, isVersion, highlight }: any) => (
  <div className="flex flex-col gap-1">
    <p className="text-[9px] font-black text-[#00000040] uppercase tracking-widest leading-none">{label}</p>
    <div className={cn(
      "text-[12px] font-bold w-fit",
      mono ? "font-mono" : "",
      isVersion ? "text-[#1677FF]" : "text-[#000000D9]",
      highlight ? "text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded" : ""
    )}>
      {value}
    </div>
  </div>
);

const POOLS = ['全部内容池', '科技资讯池', '宏观对冲池', '生活聚合池', '财经深度池'];
const AUDIT_STATUSES = [
  { id: 'pending', label: '待审核', color: 'text-[#FA8C16]' },
  { id: 'passed', label: '审核通过', color: 'text-[#52C41A]' },
  { id: 'rejected', label: '审核拒绝', color: 'text-[#FF4D4F]' },
];

export default function AuditManagement() {
  const [activeTab, setActiveTab] = React.useState<'pending' | 'history'>('pending');
  const [contentType, setContentType] = React.useState('all');
  const [activePool, setActivePool] = React.useState('全部内容池');
  const [statusFilter, setStatusFilter] = React.useState('pending');
  const [selectedTask, setSelectedTask] = React.useState<any>(null);
  const [isPoolDropdownOpen, setIsPoolDropdownOpen] = React.useState(false);
  
  const [poolSearchQuery, setPoolSearchQuery] = React.useState('');

  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;

  // Workbench Editing State
  const [editingTitle, setEditingTitle] = React.useState('');
  const [editingSummary, setEditingSummary] = React.useState('');
  const [editingBody, setEditingBody] = React.useState('');
  const [currentVersion, setCurrentVersion] = React.useState(1);
  const [isEditing, setIsEditing] = React.useState(false);
  const [passedPools, setPassedPools] = React.useState<string[]>(['科技资讯池', '全球热点池']);
  const [newPoolSearch, setNewPoolSearch] = React.useState('');
  const [showPoolInput, setShowPoolInput] = React.useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = React.useState('');
  const [fullTextQuery, setFullTextQuery] = React.useState('');
  const [accountFilter, setAccountFilter] = React.useState('');
  const [platformFilter, setPlatformFilter] = React.useState('');
  const [sensitiveWordsFilter, setSensitiveWordsFilter] = React.useState('');
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [categorySearchQuery, setCategorySearchQuery] = React.useState('');
  const [qualityFilter, setQualityFilter] = React.useState('');
  const [tagsFilter, setTagsFilter] = React.useState('');
  const [dateRange, setDateRange] = React.useState({ start: '', end: '' });
  
  const [showAdvancedFilters, setShowAdvancedFilters] = React.useState(false);

  // Open Workbench
  const openWorkbench = (task: any) => {
    setSelectedTask(task);
    setEditingTitle(task.title);
    setEditingSummary(task.summary || '这是稿件的自动化摘要，摘要内容在大语言模型（LLM）加速迭代的今天，长上下文管理能力已成为兵家必争之地。百川智能通过创新的分布式注意力机制，大幅度优化了模型对于海量信息的理解深度与召回精度。');
    setEditingBody(task.content || '在大语言模型（LLM）加速迭代的今天，长上下文管理能力已成为兵家必争之地。百川智能通过创新的分布式注意力机制，大幅度优化了模型对于海量信息的理解深度与召回精度。\n\n研究表明，当模型上下文窗口 from 128k 扩展至 1M 甚至更高时，其在复杂逻辑推理、多文档摘要及长程对话中的表现呈现出显著的正向增益。这不仅是对算力的考验，更是对底层架构的巅峰重构。');
    setCurrentVersion(task.version || 1);
    setIsEditing(false);
  };

  const handleSave = () => {
    // In a real app, this would hit an API
    setCurrentVersion(v => v + 1);
    setIsEditing(false);
    // update mock list or state
  };

  const handlePass = () => {
    handleSave();
    setSelectedTask(null);
    // Real logic would update the status to passed
  };

  const handleReject = () => {
    setSelectedTask(null);
    // Real logic would update the status to rejected
  };

  const highlightSensitiveWords = (text: string, words: string[]) => {
    if (!words || words.length === 0) return text;
    let highlighted = text;
    words.forEach(word => {
      const regex = new RegExp(`(${word})`, 'gi');
      highlighted = highlighted.replace(regex, '<span class="text-[#FF4D4F] font-bold bg-[#FFF2F0] px-0.5 rounded">$1</span>');
    });
    return <div dangerouslySetInnerHTML={{ __html: highlighted.replace(/\n/g, '<br/>') }} />;
  };

  const filteredTasks = mockAuditTasks.filter(task => {
    // Basic View Filtering
    if (activeTab === 'pending' && task.status !== 'pending') return false;
    if (activeTab === 'history' && task.status === 'pending') return false;
    
    // Status Filter (only for history or if customized)
    if (activeTab === 'history' && statusFilter !== 'all' && task.status !== statusFilter) return false;
    
    // Pool Filter
    if (activePool !== '全部内容池' && task.pool !== activePool) return false;

    // Content Type Filter
    if (contentType !== 'all') {
      if (contentType === 'image_text' && task.type !== '图文') return false;
      if (contentType === 'video' && task.type !== '视频') return false;
      if (contentType === 'both' && task.type !== '图文 + 视频') return false;
    }
    
    // Search Filters
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (fullTextQuery && !task.title.toLowerCase().includes(fullTextQuery.toLowerCase())) return false;
    
    // Dropdown/Advanced Filters
    if (accountFilter && task.source !== accountFilter) return false;
    if (platformFilter && task.platform !== platformFilter) return false;
    if (selectedCategories.length > 0 && !selectedCategories.some(c => task.category.includes(c))) return false;
    if (qualityFilter && task.quality !== qualityFilter) return false;
    if (tagsFilter && !task.tags.join(',').includes(tagsFilter)) return false;

    return true;
  });

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [
    activeTab, 
    contentType, 
    activePool, 
    statusFilter, 
    searchQuery, 
    fullTextQuery, 
    accountFilter, 
    platformFilter, 
    selectedCategories, 
    qualityFilter, 
    tagsFilter, 
    dateRange
  ]);

  const totalItems = filteredTasks.length;
  const paginatedTasks = filteredTasks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 relative overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9] leading-tight">审核管理</h1>
          <p className="text-[14px] text-[#00000073] mt-1">处理归墟加工流转后的待分发内容，针对配置池及 Agent 执行人工复核</p>
        </div>
        <div className="flex bg-white p-1 rounded-[8px] border border-[#F0F0F0]">
           <button 
             onClick={() => {
               setActiveTab('pending');
               setStatusFilter('pending');
             }}
             className={cn("px-4 py-2 rounded-[6px] text-[14px] font-bold transition-all", activeTab === 'pending' ? "bg-slate-900 text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]" : "text-[#00000073] hover:bg-[#FAFAFA]")}
           >
             待审核 {mockAuditTasks.filter(t => t.status === 'pending').length}
           </button>
           <button 
             onClick={() => {
               setActiveTab('history');
               setStatusFilter('all');
             }}
             className={cn("px-4 py-2 rounded-[6px] text-[14px] font-bold transition-all", activeTab === 'history' ? "bg-slate-900 text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]" : "text-[#00000073] hover:bg-[#FAFAFA]")}
           >
             审核历史
           </button>
        </div>
      </div>

      {/* Detail Drawer (Workbench) */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative w-full max-w-[880px] h-full bg-[#FAFAFA] shadow-2xl flex flex-col"
            >
              <div className="px-8 py-4 border-b border-[#F0F0F0] bg-white flex justify-between items-center sticky top-0 z-20">
                <div className="flex items-center gap-4">
                   <button onClick={() => setSelectedTask(null)} className="p-2 hover:bg-[#F5F5F5] rounded-full transition-all text-[#00000040]">
                      <ChevronRight size={20} />
                   </button>
                   <div>
                     <h2 className="text-xl font-black text-[#000000D9]">审核工作台</h2>
                     <p className="text-[10px] text-[#00000040] font-bold uppercase tracking-widest">Workbench / 稿件处理与审核</p>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <button 
                     onClick={() => setIsEditing(!isEditing)}
                     className={cn(
                       "flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-[12px] font-black transition-all uppercase tracking-widest",
                       isEditing ? "bg-slate-900 text-white" : "bg-white border-2 border-[#F0F0F0] text-[#00000073] hover:border-[#F0F0F0]"
                     )}
                   >
                      <Edit3 size={14} />
                      {isEditing ? '取消' : '修改'}
                   </button>
                   <button 
                     onClick={handleSave}
                     className="px-6 py-2.5 bg-[#1677FF] text-white rounded-[8px] text-[12px] font-black uppercase tracking-widest hover:bg-[#1677FF] transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]"
                   >
                      保存修改
                   </button>
                   <div className="w-px h-8 bg-[#F5F5F5] mx-1" />
                   <button 
                     onClick={handleReject}
                     className="px-5 py-2.5 bg-white border-2 border-[#FFCCC7] text-[#FF4D4F] rounded-[8px] text-[12px] font-black uppercase tracking-widest hover:bg-[#FFF2F0] transition-all font-bold"
                   >
                      审核拒绝
                   </button>
                   <button 
                     onClick={handlePass}
                     className="px-8 py-2.5 bg-[#52C41A] text-white rounded-[8px] text-[12px] font-black uppercase tracking-widest hover:bg-[#52C41A] transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-emerald-200"
                   >
                      审核通过
                   </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
                  <div className="lg:col-span-3 space-y-5">
                    <div className="card-base p-8 bg-white min-h-[800px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border-[#F0F0F0]">
                         {isEditing ? (
                           <div className="space-y-6 text-[#000000D9]">
                              <div className="space-y-2">
                                 <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">稿件标题</label>
                                 <input 
                                   type="text"
                                   value={editingTitle}
                                   onChange={(e) => setEditingTitle(e.target.value)}
                                   className="w-full text-2xl font-black text-[#000000D9] leading-tight p-4 bg-[#FAFAFA]/50 border-2 border-[#F0F0F0] focus:border-[#1677FF]/20 focus:bg-white rounded-[12px] outline-none transition-all"
                                 />
                              </div>
                              <div className="space-y-2">
                                 <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">稿件摘要</label>
                                 <textarea 
                                   value={editingSummary}
                                   onChange={(e) => setEditingSummary(e.target.value)}
                                   className="w-full min-h-[100px] text-[14px] text-[#00000073] leading-relaxed p-4 bg-[#FAFAFA]/50 border-2 border-[#F0F0F0] focus:border-[#1677FF]/20 focus:bg-white rounded-[12px] outline-none transition-all resize-none font-medium"
                                 />
                              </div>
                              <div className="space-y-2">
                                 <div className="flex items-center justify-between">
                                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">稿件正文</label>
                                    <div className="flex items-center gap-1.5 bg-[#FAFAFA] px-2 py-1 rounded-[6px] border border-[#F0F0F0]">
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><span className="font-bold text-[12px]">B</span></button>
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><span className="italic text-[12px]">I</span></button>
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9] underline"><span className="text-[12px]">U</span></button>
                                       <div className="w-px h-3 bg-[#E8E8E8] mx-1" />
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><span className="text-[12px]">H1</span></button>
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><span className="text-[12px]">H2</span></button>
                                       <div className="w-px h-3 bg-[#E8E8E8] mx-1" />
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><ExternalLink size={12} /></button>
                                       <button className="p-1 hover:bg-white rounded transition-all text-[#00000040] hover:text-[#000000D9]"><Globe size={12} /></button>
                                    </div>
                                 </div>
                                 <textarea 
                                   value={editingBody}
                                   onChange={(e) => setEditingBody(e.target.value)}
                                   className="w-full min-h-[600px] text-[14px] text-[#00000073] leading-relaxed p-6 bg-[#FAFAFA]/50 border-2 border-[#F0F0F0] focus:border-[#1677FF]/20 focus:bg-white rounded-[12px] outline-none transition-all resize-none font-medium"
                                 />
                              </div>
                           </div>
                         ) : (
                           <div className="space-y-8">
                              <h2 className="text-3xl font-black text-[#000000D9] leading-tight">{editingTitle}</h2>
                              <div className="p-5 bg-[#FAFAFA]/50 border-l-4 border-[#1677FF] rounded-r-2xl">
                                 <p className="text-[10px] font-black text-[#1677FF] uppercase tracking-widest mb-2">AI 智能摘要</p>
                                 <p className="text-[14px] text-[#00000073] font-medium leading-relaxed italic">{editingSummary}</p>
                              </div>
                              <div className="prose prose-slate max-w-none prose-sm text-[#00000073] leading-relaxed font-medium">
                                 {highlightSensitiveWords(editingBody, selectedTask.sensitiveWords || ['大模型', '兵家必争之地', '巅峰重构'])}
                              </div>
                           </div>
                         )}
                    </div>
                  </div>

                  {/* Right Column: Metadata & Controls */}
                  <div className="lg:col-span-1 space-y-5">
                    {/* Card 1: Manuscript Flow */}
                    <div className="card-base p-6 space-y-6 bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border-[#F0F0F0]">
                       <h4 className="text-[11px] font-black text-[#000000D9] uppercase tracking-tighter flex items-center gap-2">
                          <Layers size={14} className="text-indigo-500" />
                          稿件处理流
                       </h4>
                       
                       <div className="space-y-5">
                          <WorkbenchInfoItem label="所属内容池" value={selectedTask.pool} highlight />
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                               <p className="text-[9px] font-black text-[#00000040] uppercase tracking-widest leading-none">过审内容池</p>
                               <button 
                                 onClick={() => setShowPoolInput(!showPoolInput)}
                                 className="text-[9px] font-black text-[#1677FF] hover:underline uppercase"
                               >+ 新增</button>
                            </div>
                            <div className="flex flex-wrap gap-1.5 min-h-[24px] relative">
                               {passedPools.map(pool => (
                                 <span key={pool} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold border border-indigo-100 transition-all">
                                    {pool}
                                    <button onClick={() => setPassedPools(passedPools.filter(p => p !== pool))} className="hover:text-indigo-900">
                                       <X size={10} />
                                    </button>
                                 </span>
                               ))}
                               {showPoolInput && (
                                 <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-white border border-[#F0F0F0] rounded-[8px] shadow-xl p-2 space-y-2">
                                    <input 
                                      autoFocus
                                      placeholder="搜索内容池..."
                                      className="w-full text-[10px] font-bold p-1 px-2 bg-[#FAFAFA] border-b border-[#F0F0F0] outline-none rounded"
                                      value={newPoolSearch}
                                      onChange={(e) => setNewPoolSearch(e.target.value)}
                                    />
                                    <div className="max-h-32 overflow-y-auto space-y-0.5">
                                       {POOLS.filter(p => p !== '全部内容池' && !passedPools.includes(p) && p.includes(newPoolSearch)).map(pool => (
                                         <button
                                           key={pool}
                                           onClick={() => {
                                             setPassedPools([...passedPools, pool]);
                                             setNewPoolSearch('');
                                             setShowPoolInput(false);
                                           }}
                                           className="w-full text-left px-2 py-1.5 hover:bg-[#FAFAFA] rounded text-[10px] font-bold text-[#00000073] truncate"
                                         >
                                            {pool}
                                         </button>
                                       ))}
                                    </div>
                                 </div>
                               )}
                            </div>
                          </div>

                          <div className="space-y-2">
                             <p className="text-[9px] font-black text-[#00000040] uppercase tracking-widest leading-none">输出 RSS 渠道</p>
                             <div className="flex flex-wrap gap-1.5">
                                <span className="px-2 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded text-[10px] font-bold border border-[#F0F0F0]">全网科技动态 RSS</span>
                                <span className="px-2 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded text-[10px] font-bold border border-[#F0F0F0]">大模型观察订阅</span>
                             </div>
                          </div>

                          <div className="space-y-2">
                             <p className="text-[9px] font-black text-[#00000040] uppercase tracking-widest leading-none">输出账号列表</p>
                             <div className="flex flex-wrap gap-1.5">
                                <div className="flex items-center gap-1 px-2 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded text-[10px] font-bold border border-[#F0F0F0]">
                                   今日头条_专栏矩阵
                                </div>
                                <div className="flex items-center gap-1 px-2 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded text-[10px] font-bold border border-[#F0F0F0]">
                                   抖音_科技认证号
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Card 2: Basic Info */}
                    <div className="card-base p-6 space-y-6 bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border-[#F0F0F0]">
                       <h4 className="text-[11px] font-black text-[#000000D9] uppercase tracking-tighter flex items-center gap-2">
                          <Info size={14} className="text-[#1677FF]" />
                          稿件基本信息
                       </h4>
                       
                       <div className="space-y-5">
                          <WorkbenchInfoItem label="内容 ID" value={selectedTask.id} mono />
                          <WorkbenchInfoItem label="当前版本" value={`v${currentVersion}.0`} isVersion />
                          <WorkbenchInfoItem label="发布平台" value={selectedTask.platform} />
                          <WorkbenchInfoItem label="账号名称" value={selectedTask.source} />
                          <WorkbenchInfoItem label="信源名称" value={selectedTask.source} />
                          <WorkbenchInfoItem label="原文发布时间" value={selectedTask.time} />
                          
                          <WorkbenchInfoItem label="质量分析评分" value={selectedTask.score} mono />
                          <WorkbenchInfoItem label="质量等级" value={`${selectedTask.quality}级`} />

                          <div className="h-px bg-[#FAFAFA] mx-[-24px]" />

                          <div className="space-y-2">
                             <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest leading-none">涉及敏感词</p>
                             <div className="flex flex-wrap gap-2">
                                {(selectedTask.sensitiveWords || ['大模型', '算力', '重构']).map((word: string) => (
                                  <span key={word} className="px-2 py-1 bg-[#FFF2F0] text-[#FF4D4F] rounded text-[10px] font-black border border-[#FFCCC7]">{word}</span>
                                ))}
                             </div>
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
      <div className="flex flex-wrap items-center gap-3">
        {/* Scalable Pool Selector */}
        <div className="relative">
          <button
            onClick={() => setIsPoolDropdownOpen(!isPoolDropdownOpen)}
            className={cn(
              "flex items-center gap-3 px-5 py-2.5 rounded-[12px] text-[14px] font-bold transition-all border-2",
              activePool === '全部内容池' 
                ? "bg-white border-[#F0F0F0] text-[#00000073] hover:border-[#F0F0F0]" 
                : "bg-[#1677FF] border-[#1677FF] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]"
            )}
          >
            <Layers size={16} />
            <span>{activePool}</span>
            <ChevronDown size={14} className={cn("transition-transform", isPoolDropdownOpen ? "rotate-180" : "")} />
          </button>
          
          <AnimatePresence>
            {isPoolDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsPoolDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 5, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute left-0 top-full mt-2 w-64 bg-white border border-[#F0F0F0] rounded-3xl shadow-2xl z-50 overflow-hidden"
                >
                  <div className="p-3 space-y-1">
                    <div className="relative mb-2">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={14} />
                       <input 
                         autoFocus
                         type="text"
                         placeholder="搜索匹配内容池..."
                         value={poolSearchQuery}
                         onChange={(e) => setPoolSearchQuery(e.target.value)}
                         className="w-full pl-9 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[12px] text-[12px] font-bold outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                       />
                    </div>
                    <div className="max-h-60 overflow-y-auto pr-1 -mr-1 space-y-1 scrollbar-hide">
                      {POOLS.filter(p => p.toLowerCase().includes(poolSearchQuery.toLowerCase())).map((pool) => (
                        <button
                          key={pool}
                          onClick={() => {
                            setActivePool(pool);
                            setIsPoolDropdownOpen(false);
                            setPoolSearchQuery('');
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-2.5 rounded-[12px] text-[14px] font-bold transition-all",
                            activePool === pool ? "bg-[#E6F4FF] text-[#1677FF]" : "text-[#00000073] hover:bg-[#FAFAFA]"
                          )}
                        >
                          {pool}
                          {activePool === pool && <Check size={14} />}
                        </button>
                      ))}
                      {POOLS.filter(p => p.toLowerCase().includes(poolSearchQuery.toLowerCase())).length === 0 && (
                        <p className="text-center py-4 text-[12px] text-[#00000040] font-bold">无匹配中心池</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="h-8 w-px bg-[#E8E8E8] mx-1" />

        {/* Content Type Filter */}
        <div className="flex bg-white p-1 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
          {CONTENT_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setContentType(type.id)}
              className={cn(
                "px-4 py-2 rounded-[8px] text-[12px] font-bold transition-all",
                contentType === type.id ? "bg-slate-900 text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]" : "text-[#00000073] hover:bg-[#FAFAFA]"
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card-base p-0 overflow-visible">
        {/* Advanced Filters */}
        <div className="p-6 border-b border-slate-50 space-y-6">
           <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
              <div className="relative flex-1">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="按标题搜索内容..." 
                   className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none focus:ring-2 focus:ring-[#1677FF]/20 transition-all" 
                 />
              </div>
              <div className="relative flex-1">
                 <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                 <input 
                   type="text" 
                   value={fullTextQuery}
                   onChange={(e) => setFullTextQuery(e.target.value)}
                   placeholder="全文关键词搜索..." 
                   className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none focus:ring-2 focus:ring-[#1677FF]/20 transition-all" 
                 />
              </div>
              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                   className={cn(
                     "px-4 py-2.5 rounded-[8px] border text-[14px] font-bold flex items-center gap-2 transition-all",
                     showAdvancedFilters ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-[#F0F0F0] text-[#00000073] hover:bg-[#FAFAFA]"
                   )}
                 >
                   <Filter size={16} />
                   <span>高级筛选</span>
                   <ChevronRight className={cn("transition-transform", showAdvancedFilters ? "rotate-90" : "")} size={14} />
                 </button>
                 <button className="px-6 py-2.5 bg-[#1677FF] text-white rounded-[8px] font-bold text-[14px] hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
                   查询
                 </button>
              </div>
           </div>

           {showAdvancedFilters && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-50"
             >
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">账号名称</label>
                   <select 
                     value={accountFilter}
                     onChange={(e) => setAccountFilter(e.target.value)}
                     className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none"
                   >
                      <option value="">全部账号</option>
                      <option value="科技每日推送">科技每日推送</option>
                      <option value="财经网">财经网</option>
                      <option value="财联社">财联社</option>
                   </select>
                </div>
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">发布平台</label>
                   <select 
                     value={platformFilter}
                     onChange={(e) => setPlatformFilter(e.target.value)}
                     className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none"
                   >
                      <option value="">全部平台</option>
                      <option value="今日头条">今日头条</option>
                      <option value="微信公众号">微信公众号</option>
                      <option value="抖音">抖音</option>
                   </select>
                </div>
                <div className="space-y-1.5 relative group">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">内容分类</label>
                   <div className="relative">
                      <input 
                        type="text" 
                        placeholder="选择或搜索分类..."
                        value={categorySearchQuery}
                        onChange={(e) => setCategorySearchQuery(e.target.value)}
                        className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none pr-10"
                      />
                      <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                   </div>
                   
                   {categorySearchQuery && (
                     <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#F0F0F0] rounded-[12px] shadow-2xl p-2 z-[60] max-h-60 overflow-y-auto">
                        {TENCENT_NLP_CATEGORIES.filter(c => c.toLowerCase().includes(categorySearchQuery.toLowerCase())).map(cat => (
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

                   {selectedCategories.length > 0 && (
                     <div className="flex flex-wrap gap-1.5 mt-2">
                        {selectedCategories.map(cat => (
                          <div key={cat} className="flex items-center gap-1.5 px-2 py-1 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[10px] font-black border border-blue-100">
                             <span className="truncate max-w-[120px]">{cat.split(' > ').pop()}</span>
                             <button onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== cat))}>
                                <X size={10} />
                             </button>
                          </div>
                        ))}
                        <button 
                          onClick={() => setSelectedCategories([])}
                          className="text-[10px] font-bold text-[#00000040] hover:text-[#FF4D4F] underline decoration-slate-200 underline-offset-2"
                        >
                          清除全部
                        </button>
                     </div>
                   )}
                </div>
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">质量分额/等级</label>
                   <select 
                     value={qualityFilter}
                     onChange={(e) => setQualityFilter(e.target.value)}
                     className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none"
                   >
                      <option value="">全部等级</option>
                      <option value="A">A级 (优秀)</option>
                      <option value="B">B级 (良好)</option>
                      <option value="C">C级 (及格)</option>
                      <option value="D">D级 (待改进)</option>
                   </select>
                </div>
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">内容标签</label>
                   <input 
                     type="text" 
                     placeholder="输入标签搜索..."
                     value={tagsFilter}
                     onChange={(e) => setTagsFilter(e.target.value)}
                     className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none"
                   />
                </div>
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">敏感词匹配</label>
                   <input 
                     type="text" 
                     placeholder="关键词匹配..."
                     value={sensitiveWordsFilter}
                     onChange={(e) => setSensitiveWordsFilter(e.target.value)}
                     className="w-full p-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] outline-none"
                   />
                </div>
                <div className="lg:col-span-2 space-y-1.5">
                   <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest pl-1">日期范围</label>
                   <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 py-2 text-[12px] font-bold text-[#00000073] h-[42px]">
                      <Calendar size={14} className="text-[#00000040]" />
                      <input type="date" value={dateRange.start} onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })} className="bg-transparent outline-none flex-1" />
                      <span className="opacity-20">-</span>
                      <input type="date" value={dateRange.end} onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })} className="bg-transparent outline-none flex-1" />
                   </div>
                </div>
             </motion.div>
           )}
        </div>

        {/* Audit Result Filters (For History) */}
        {activeTab === 'history' && (
          <div className="px-6 py-4 bg-[#FAFAFA]/50 flex items-center gap-4 border-b border-slate-50 overflow-x-auto scrollbar-hide">
            <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">筛选:</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setStatusFilter('all')}
                className={cn("px-4 py-1.5 rounded-full text-[12px] font-bold border transition-all", statusFilter === 'all' ? "bg-white border-blue-200 text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "bg-transparent border-transparent text-[#00000073] hover:text-[#000000D9]")}
              >全部</button>
              {AUDIT_STATUSES.map(status => (
                <button 
                  key={status.id}
                  onClick={() => setStatusFilter(status.id)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-[12px] font-bold border transition-all", 
                    statusFilter === status.id ? "bg-white border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] " + status.color : "bg-transparent border-transparent text-[#00000073] hover:text-[#000000D9]"
                  )}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="bg-[#FAFAFA]/30 border-b border-slate-50">
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">稿件详情</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">发布账号</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">分类标签</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-center">分值</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">聚合池/Agent</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">时间</th>
                {activeTab === 'history' && <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">审核人</th>}
                <th className="px-8 py-5 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {paginatedTasks.map((task) => (
                <tr key={task.id} className="hover:bg-[#FAFAFA] transition-colors group">
                   <td className="px-8 py-5">
                      <div className="max-w-[300px]">
                         <span className="text-[10px] font-mono text-[#00000040] font-black px-1.5 py-0.5 bg-[#F5F5F5] rounded mb-1 inline-block">{task.id}</span>
                         <h4 className="text-[14px] font-bold text-[#000000D9] group-hover:text-[#1677FF] transition-colors leading-tight line-clamp-2">{task.title}</h4>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap">
                      <div className="space-y-1">
                         <p className="text-[12px] font-bold text-[#000000D9]">{task.platform}</p>
                         <p className="text-[11px] text-[#00000073]">{task.source}</p>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap">
                      <div className="space-y-1.5">
                         <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-black rounded uppercase">{task.category.split(' > ').pop()}</span>
                         <div className="flex gap-1">
                            {task.tags.map(tag => (
                              <span key={tag} className="text-[9px] font-bold text-[#00000040]">#{tag}</span>
                            ))}
                         </div>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap text-center">
                      <div className="flex flex-col items-center">
                         <span className={cn(
                           "text-xl font-black font-mono leading-none",
                           task.score >= 90 ? "text-[#52C41A]" : task.score >= 80 ? "text-[#1677FF]" : "text-[#FA8C16]"
                         )}>{task.score}</span>
                         <span className="text-[9px] font-black text-[#00000040] uppercase tracking-widest mt-1">{task.quality}级</span>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap">
                      <div className="space-y-1">
                         <p className="text-[12px] font-bold text-[#000000D9]">{task.pool}</p>
                         <p className="text-[10px] text-[#00000040]">{task.agent.split(' ').pop()}</p>
                      </div>
                   </td>
                   <td className="px-8 py-5 whitespace-nowrap text-[12px] text-[#00000073] font-mono italic">
                      {task.time}
                   </td>
                   {activeTab === 'history' && (
                     <td className="px-8 py-5 whitespace-nowrap">
                        <span className="text-[12px] font-bold text-[#00000073]">{task.reviewer}</span>
                     </td>
                   )}
                   <td className="px-8 py-5 text-right whitespace-nowrap">
                      {activeTab === 'pending' ? (
                        <div className="flex justify-end gap-2">
                           <button onClick={() => openWorkbench(task)} className="px-6 py-2.5 rounded-[8px] bg-slate-900 text-white text-[12px] font-black shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-900/10 hover:bg-black transition-all flex items-center gap-2">
                              <Eye size={14} /> 审核稿件
                           </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-end gap-1.5">
                           <div className="flex items-center gap-1.5">
                              {task.status === 'passed' ? <CheckCircle2 className="text-[#52C41A]" size={14} /> : <XCircle className="text-[#FF4D4F]" size={14} />}
                              <span className={cn("text-[12px] font-black uppercase tracking-tight", task.status === 'passed' ? "text-[#52C41A]" : "text-[#FF4D4F]")}>
                                {task.status === 'passed' ? '审核通过' : '审核拒绝'}
                              </span>
                           </div>
                           <button onClick={() => openWorkbench(task)} className="text-[10px] font-black text-[#00000040] hover:text-[#1677FF] transition-colors uppercase tracking-widest">查看详情</button>
                        </div>
                      )}
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination 
          total={totalItems}
          pageSize={itemsPerPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onPageSizeChange={() => {}}
        />
      </div>
    </div>
  );
}

const AuditHistoryItem = ({ label, time, status }: any) => (
  <div className="flex items-start gap-4 relative z-10 group">
    <div className={cn(
      "w-3.5 h-3.5 rounded-full border-2 mt-0.5 transition-all group-hover:scale-125",
      status === 'done' ? "bg-slate-900 border-slate-900" : "bg-white border-[#1677FF] animate-pulse"
    )} />
    <div className="flex-1 -mt-0.5">
       <p className={cn("text-[12px] font-bold", status === 'done' ? "text-[#000000D9]" : "text-[#1677FF]")}>{label}</p>
       <p className="text-[10px] text-[#00000040] font-mono mt-0.5">{time}</p>
    </div>
  </div>
);
