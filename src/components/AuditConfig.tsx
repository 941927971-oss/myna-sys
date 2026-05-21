import React from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  MoreVertical, 
  Edit, 
  Trash2,
  Upload,
  Info,
  FileText,
  Tag,
  ChevronRight,
  Check,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import RuleModal from './RuleModal';
import TailFormModal from './TailFormModal';
import SensitiveCategoryModal from './SensitiveCategoryModal';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import SourceRiskFormModal from './SourceRiskFormModal';
import KeywordFormModal from './KeywordFormModal';

const rulesData = [
  // 标题校验
  { 
    id: 1, 
    category: '标题校验', 
    name: '标题含特殊符号', 
    logic: '含乱码/不可识别字符/OCR错误字符/异常标点/隐藏字符等', 
    risk: 'medium', 
    action: 'reject', 
    code: 'title_special_chars', 
    status: 'enabled',
    type: 'title',
    field: 'title',
    method: 'contains_pattern',
    threshold: '[^\\u4e00-\\u9fa5a-zA-Z0-9\\s，。！？、]'
  },
  { 
    id: 2, 
    category: '标题校验', 
    name: '标题过长', 
    logic: '超过250字节', 
    risk: 'low', 
    action: 'reject', 
    code: 'title_too_long', 
    status: 'enabled',
    type: 'title',
    field: 'title',
    method: 'length_gt',
    threshold: '250',
    unit: 'byte'
  },
  { 
    id: 3, 
    category: '标题校验', 
    name: '过短标题', 
    logic: '少于5个字符', 
    risk: 'medium', 
    action: 'reject', 
    code: 'title_too_short', 
    status: 'enabled',
    type: 'title',
    field: 'title',
    method: 'length_lt',
    threshold: '5',
    unit: 'char'
  },
  // 内容校验
  { 
    id: 4, 
    category: '内容校验', 
    name: '正文乱码', 
    logic: '检测乱码字符', 
    risk: 'medium', 
    action: 'reject', 
    code: 'content_garbled', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'contains_pattern',
    threshold: '\\?{4,}'
  },
  { 
    id: 5, 
    category: '内容校验', 
    name: '文本长度过大', 
    logic: '纯文本超20000字符', 
    risk: 'low', 
    action: 'reject', 
    code: 'content_too_long', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'length_gt',
    threshold: '20000',
    unit: 'char'
  },
  { 
    id: 6, 
    category: '内容校验', 
    name: '内容过短', 
    logic: '少于50字符', 
    risk: 'medium', 
    action: 'reject', 
    code: 'content_too_short', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'length_lt',
    threshold: '50',
    unit: 'char'
  },
  { 
    id: 7, 
    category: '内容校验', 
    name: '字数过少且无媒体', 
    logic: '少于100字且无图片/视频', 
    risk: 'medium', 
    action: 'reject', 
    code: 'content_short_no_media', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'length_lt',
    threshold: '100',
    unit: 'char'
  },
  { 
    id: 9, 
    category: '内容校验', 
    name: '内容损失', 
    logic: '解析时内容不完整', 
    risk: 'high', 
    action: 'reject', 
    code: 'content_loss', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'contains',
    threshold: '[内容丢失]'
  },
  { 
    id: 10, 
    category: '内容校验', 
    name: '内容异常', 
    logic: '解析失败或格式错误', 
    risk: 'high', 
    action: 'reject', 
    code: 'content_error', 
    status: 'enabled',
    type: 'content',
    field: 'content',
    method: 'is_empty',
    threshold: ''
  },
  // 视频校验
  { 
    id: 11, 
    category: '视频校验', 
    name: '视频时长不符合', 
    logic: '小于10秒或大于30分钟', 
    risk: 'medium', 
    action: 'reject', 
    code: 'video_duration_invalid', 
    status: 'enabled',
    type: 'video',
    field: 'duration',
    method: 'not_between',
    threshold: '10,1800'
  },
  // 时效性校验
  { 
    id: 13, 
    category: '时效性校验', 
    name: '时效已过', 
    logic: '内容时效期已过', 
    risk: 'medium', 
    action: 'reject', 
    code: 'time_expired', 
    status: 'enabled',
    type: 'time',
    field: 'publish_time',
    method: 'lt_days_ago',
    threshold: '7'
  },
  { 
    id: 14, 
    category: '时效性校验', 
    name: '发布时间过期', 
    logic: '发布时间早于阈值（如30天前）', 
    risk: 'low', 
    action: 'reject', 
    code: 'publish_time_expired', 
    status: 'enabled',
    type: 'time',
    field: 'publish_time',
    method: 'lt_days_ago',
    threshold: '30'
  },
  // 分类/标签校验
  { 
    id: 15, 
    category: '分类/标签校验', 
    name: '标签不支持', 
    logic: '含系统不支持的标签', 
    risk: 'low', 
    action: 'reject', 
    code: 'tag_unsupported', 
    status: 'enabled',
    type: 'tag',
    field: 'tags',
    method: 'not_in',
    threshold: '体育,娱乐,科技'
  },
  // 快讯校验
  { 
    id: 16, 
    category: '快讯校验', 
    name: '快讯内容过长', 
    logic: '快讯类型内容超长', 
    risk: 'low', 
    action: 'reject', 
    code: 'express_too_long', 
    status: 'enabled',
    type: 'express',
    field: 'type',
    method: 'length_gt',
    threshold: '500',
    unit: 'char'
  },
];

const keywordsData = [
  { id: 1, word: '极限词-全网第一', category: 'ads', time: '2024-11-10 10:00' },
  { id: 2, word: '国家级', category: 'ads', time: '2024-11-10 11:30' },
  { id: 3, word: '免费领取', category: 'induction', time: '2024-11-11 09:15' },
  { id: 4, word: '中奖信息', category: 'induction', time: '2024-11-12 14:20' },
  { id: 5, word: '涉政关键词A', category: 'politics', time: '2024-11-13 16:45' },
];

const sensitiveKeywordsData = [
  { id: 1, word: '竞品公司A', category: 'business', time: '2024-11-14 09:00' },
  { id: 2, word: '竞品公司B', category: 'business', time: '2024-11-14 09:30' },
  { id: 3, word: '内部系统代号', category: 'others', time: '2024-11-15 10:00' },
  { id: 4, word: '政治敏感事件A', category: 'politics', time: '2024-11-15 11:00' },
];

const sourceRiskData = [
  { id: 1, name: '不可访问', risk: 'high', status: 'enabled' },
  { id: 2, name: '响应过长', risk: 'medium', status: 'enabled' },
  { id: 3, name: '网站改版', risk: 'high', status: 'enabled' },
  { id: 4, name: '结构改变', risk: 'high', status: 'enabled' },
  { id: 5, name: '更新过少', risk: 'medium', status: 'enabled' },
  { id: 6, name: '无关内容', risk: 'medium', status: 'enabled' },
  { id: 7, name: '反爬拦截', risk: 'high', status: 'enabled' },
];

const tailData = [
  { id: 1, type: 'general', text: '本文章未经授权严禁转载', position: '文首', accountId: '', accountName: '', createdAt: '2024-11-10 10:00', updatedAt: '2024-11-11 09:00' },
  { id: 2, type: 'account', text: '点赞关注不迷路', position: '文末', accountId: 'A001', accountName: '科技先锋', createdAt: '2024-11-11 11:30', updatedAt: '2024-11-12 14:20' },
  { id: 3, type: 'general', text: '扫码添加助理', position: '文中', accountId: '', accountName: '', createdAt: '2024-11-13 16:45', updatedAt: '2024-11-13 16:45' },
];

const RiskBadge = ({ level }: { level: string }) => {
  const configs: any = {
    low: { label: '低风险', class: 'bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]' },
    medium: { label: '中风险', class: 'bg-[#FFFBE6] text-[#FA8C16] border-[#FFE58F]' },
    high: { label: '高风险', class: 'bg-[#FFF2F0] text-[#FF4D4F] border-[#FFCCC7]' },
  };
  const config = configs[level] || configs.low;
  return <span className={cn("status-badge border", config.class)}>{config.label}</span>;
};

const CategoryBadge = ({ category }: { category: string }) => {
  const configs: any = {
    politics: { label: '政治敏感', class: 'bg-red-50 text-[#FF4D4F]' },
    porn: { label: '涉黄/低俗', class: 'bg-purple-50 text-purple-600' },
    ads: { label: '广告法/极限词', class: 'bg-[#E6F4FF] text-[#1677FF]' },
    induction: { label: '诱导/虚假', class: 'bg-orange-50 text-orange-600' },
    business: { label: '商业竞争', class: 'bg-indigo-50 text-indigo-600' },
    others: { label: '通用违规', class: 'bg-[#FAFAFA] text-[#00000073]' },
  };
  const config = configs[category] || configs.others;
  return <span className={cn("px-2 py-0.5 rounded text-[12px] font-medium", config.class)}>{config.label}</span>;
};

const getRuleLogicText = (rule: any) => {
  if (!rule) return '';
  
  const unitText = rule.unit === 'byte' ? '字节' : '字符';
  switch (rule.method) {
    case 'gt':
    case 'length_gt':
      return `超过${rule.threshold || '0'}${unitText}`;
    case 'lt':
    case 'length_lt':
      return `少于${rule.threshold || '0'}${unitText}`;
    case 'eq':
      return `等于${rule.threshold || ''}`;
    case 'neq':
      return `不等于${rule.threshold || ''}`;
    case 'between':
      return `介于 ${rule.threshold || ''} 之间`;
    case 'not_between':
      if (rule.threshold === '10,1800') return '小于10秒或大于30分钟';
      return `不在 ${rule.threshold || ''} 之间`;
    case 'contains':
      return `包含 "${rule.threshold || ''}"`;
    case 'not_contains':
      return `不包含 "${rule.threshold || ''}"`;
    case 'contains_pattern':
      if (rule.threshold === '[^\\u4e00-\\u9fa5a-zA-Z0-9\\s，。！？、]') {
        return '含乱码/不可识别字符/OCR错误字符/异常标点/隐藏字符等';
      }
      if (rule.threshold === '\\?{4,}') {
        return '检测乱码字符';
      }
      return `正则匹配: ${rule.threshold || ''}`;
    case 'in':
      return `属于 [${rule.threshold || ''}]`;
    case 'not_in':
      if (rule.threshold === '体育,娱乐,科技') return '含系统不支持的标签';
      return `不属于 [${rule.threshold || ''}]`;
    case 'lt_days_ago':
      if (rule.threshold === '7') return '内容时效期已过';
      if (rule.threshold === '30') return '发布时间早于阈值（如30天前）';
      return `早于${rule.threshold || '0'}天前`;
    case 'is_empty':
      return `为空（解析失败或格式错误）`;
    case 'is_not_empty':
      return `不为空`;
    default:
      return rule.logic || '自定义条件';
  }
};

export default function AuditConfig() {
  const [activeTab, setActiveTab] = React.useState('rules');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [rules, setRules] = React.useState(rulesData);
  const [keywords, setKeywords] = React.useState(keywordsData);
  const [sensitiveKeywords, setSensitiveKeywords] = React.useState(sensitiveKeywordsData);
  const [sourceRisks, setSourceRisks] = React.useState(sourceRiskData);
  const [tails, setTails] = React.useState(tailData);
  const [tailType, setTailType] = React.useState('general');
  const [editingSensitiveId, setEditingSensitiveId] = React.useState<number | null>(null);
  const [editingSensitiveWord, setEditingSensitiveWord] = React.useState('');
  const [editingSensitiveCategory, setEditingSensitiveCategory] = React.useState('');

  // New state
  const [isAddSensitiveCategoryModalOpen, setIsAddSensitiveCategoryModalOpen] = React.useState(false);
  const [isAddKeywordCategoryModalOpen, setIsAddKeywordCategoryModalOpen] = React.useState(false);
  const [isAddTailModalOpen, setIsAddTailModalOpen] = React.useState(false);
  const [isEditTailModalOpen, setIsEditTailModalOpen] = React.useState(false);
  const [isDeleteTailModalOpen, setIsDeleteTailModalOpen] = React.useState(false);
  const [currentEditingTail, setCurrentEditingTail] = React.useState<any>(null);
  const [isAddSourceRiskModalOpen, setIsAddSourceRiskModalOpen] = React.useState(false);
  const [isEditSourceRiskModalOpen, setIsEditSourceRiskModalOpen] = React.useState(false);
  const [isDeleteSourceRiskModalOpen, setIsDeleteSourceRiskModalOpen] = React.useState(false);
  const [currentEditingSourceRisk, setCurrentEditingSourceRisk] = React.useState<any>(null);

  // Added states for edit/delete table actions
  const [isEditRuleModalOpen, setIsEditRuleModalOpen] = React.useState(false);
  const [isDeleteRuleModalOpen, setIsDeleteRuleModalOpen] = React.useState(false);
  const [currentEditingRule, setCurrentEditingRule] = React.useState<any>(null);

  const [isEditKeywordModalOpen, setIsEditKeywordModalOpen] = React.useState(false);
  const [isDeleteKeywordModalOpen, setIsDeleteKeywordModalOpen] = React.useState(false);
  const [currentEditingKeyword, setCurrentEditingKeyword] = React.useState<any>(null);

  const handleAddRule = () => {
    if (activeTab === 'rules') {
      setIsModalOpen(true);
    } else if (activeTab === 'sensitive') {
      setIsAddSensitiveCategoryModalOpen(true);
    } else if (activeTab === 'keywords') {
      setIsAddKeywordCategoryModalOpen(true);
    } else if (activeTab === 'tail') {
      setIsAddTailModalOpen(true);
    }
  };

  const onSaveRule = (data: any) => {
    const rawRule = {
      category: data.type === 'title' ? '标题校验' : 
                data.type === 'content' ? '内容校验' : 
                data.type === 'video' ? '视频校验' : 
                data.type === 'time' ? '时效性校验' : 
                data.type === 'tag' ? '分类/标签校验' : '快讯校验',
      name: data.name,
      field: data.field,
      method: data.method,
      threshold: data.threshold,
      type: data.type,
      risk: data.risk,
      action: data.action,
      code: data.code,
      status: data.enabled ? 'enabled' : 'disabled'
    };

    const newRule = {
      ...rawRule,
      id: rules.length + 1,
      logic: getRuleLogicText(rawRule)
    };
    setRules([newRule, ...rules]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">机审配置</h1>
          <p className="text-[14px] text-[#00000073] mt-1">配置自动化审核规则、违禁词/敏感词库及风险阈值</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button 
            onClick={handleAddRule}
            className="w-full sm:w-auto bg-[#1677FF] hover:bg-blue-700 text-white px-4 py-2 rounded-[6px] flex items-center justify-center gap-2 font-medium transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
          >
            <Plus size={18} />
            <span>
              {activeTab === 'rules' ? '新建规则' : 
               activeTab === 'keywords' ? '添加违禁词类型' :
               activeTab === 'sensitive' ? '添加敏感词类型' : '添加小尾巴'}
            </span>
          </button>
        </div>
      </div>

      <RuleModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={onSaveRule} 
      />
      <RuleModal
        isOpen={isEditRuleModalOpen}
        onClose={() => setIsEditRuleModalOpen(false)}
        onSave={(updatedData) => {
          setRules(rules.map(r => {
            if (r.id === currentEditingRule.id) {
              const rMerged = { ...r, ...updatedData };
              return {
                ...rMerged,
                logic: getRuleLogicText(rMerged),
                status: updatedData.enabled ? 'enabled' : 'disabled'
              };
            }
            return r;
          }));
          setIsEditRuleModalOpen(false);
        }}
        data={currentEditingRule}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteRuleModalOpen}
        onClose={() => setIsDeleteRuleModalOpen(false)}
        onConfirm={() => {
          setRules(rules.filter(r => r.id !== currentEditingRule.id));
          setIsDeleteRuleModalOpen(false);
        }}
        title="确认删除"
        message="确定要删除该规则吗？此操作不可撤销。"
      />
      <TailFormModal
        isOpen={isAddTailModalOpen}
        onClose={() => setIsAddTailModalOpen(false)}
        onSave={(data) => {
          setTails([...tails, { ...data, id: tails.length + 1, createdAt: '2024-05-18 10:00', updatedAt: '2024-05-18 10:00' }]);
          setIsAddTailModalOpen(false);
        }}
        defaultType={tailType}
      />
      <TailFormModal
        isOpen={isEditTailModalOpen}
        onClose={() => setIsEditTailModalOpen(false)}
        onSave={(data) => {
          setTails(tails.map(t => t.id === currentEditingTail.id ? { ...t, ...data, updatedAt: '2024-05-18 10:00' } : t));
          setIsEditTailModalOpen(false);
        }}
        data={currentEditingTail}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteTailModalOpen}
        onClose={() => setIsDeleteTailModalOpen(false)}
        onConfirm={() => {
          setTails(tails.filter(t => t.id !== currentEditingTail.id));
          setIsDeleteTailModalOpen(false);
        }}
        title="确认删除"
        message="确定要删除该小尾巴设置吗？此操作不可撤销。"
      />
      <KeywordFormModal
        isOpen={isEditKeywordModalOpen}
        onClose={() => setIsEditKeywordModalOpen(false)}
        onSave={(updatedData) => {
          setKeywords(keywords.map(k => k.id === currentEditingKeyword.id ? { ...k, ...updatedData } : k));
          setIsEditKeywordModalOpen(false);
        }}
        data={currentEditingKeyword}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteKeywordModalOpen}
        onClose={() => setIsDeleteKeywordModalOpen(false)}
        onConfirm={() => {
          setKeywords(keywords.filter(k => k.id !== currentEditingKeyword.id));
          setIsDeleteKeywordModalOpen(false);
        }}
        title="确认删除"
        message="确定要删除该违禁词吗？此操作不可撤销。"
      />
      <SensitiveCategoryModal
        isOpen={isAddKeywordCategoryModalOpen}
        onClose={() => setIsAddKeywordCategoryModalOpen(false)}
        onSave={(category) => {
          console.log('New keyword category:', category);
          setIsAddKeywordCategoryModalOpen(false);
        }}
      />
      <SourceRiskFormModal
        isOpen={isAddSourceRiskModalOpen}
        onClose={() => setIsAddSourceRiskModalOpen(false)}
        onSave={(data) => {
          setSourceRisks([...sourceRisks, { ...data, id: sourceRisks.length + 1 }]);
          setIsAddSourceRiskModalOpen(false);
        }}
      />
      <SourceRiskFormModal
        isOpen={isEditSourceRiskModalOpen}
        onClose={() => setIsEditSourceRiskModalOpen(false)}
        onSave={(data) => {
          setSourceRisks(sourceRisks.map(r => r.id === currentEditingSourceRisk.id ? { ...r, ...data } : r));
          setIsEditSourceRiskModalOpen(false);
        }}
        data={currentEditingSourceRisk}
      />
       <DeleteConfirmationModal
        isOpen={isDeleteSourceRiskModalOpen}
        onClose={() => setIsDeleteSourceRiskModalOpen(false)}
        onConfirm={() => {
          setSourceRisks(sourceRisks.filter(r => r.id !== currentEditingSourceRisk.id));
          setIsDeleteSourceRiskModalOpen(false);
        }}
        title="确认删除"
        message="确定要删除该信源风险项吗？此操作不可撤销。"
      />

      {/* Tabs */}
      <div className="flex border-b border-[#F0F0F0] overflow-x-auto scrollbar-hide">
        <button 
          onClick={() => setActiveTab('rules')}
          className={cn(
            "px-6 py-3 text-[14px] font-medium transition-all border-b-2 whitespace-nowrap",
            activeTab === 'rules' ? "border-[#1677FF] text-[#1677FF]" : "border-transparent text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          机审规则管理
        </button>
        <button 
          onClick={() => setActiveTab('keywords')}
          className={cn(
            "px-6 py-3 text-[14px] font-medium transition-all border-b-2 whitespace-nowrap",
            activeTab === 'keywords' ? "border-[#1677FF] text-[#1677FF]" : "border-transparent text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          违禁词管理
        </button>
        <button 
          onClick={() => setActiveTab('sensitive')}
          className={cn(
            "px-6 py-3 text-[14px] font-medium transition-all border-b-2 whitespace-nowrap",
            activeTab === 'sensitive' ? "border-[#1677FF] text-[#1677FF]" : "border-transparent text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          敏感词管理
        </button>
        <button 
          onClick={() => setActiveTab('tail')}
          className={cn(
            "px-6 py-3 text-[14px] font-medium transition-all border-b-2 whitespace-nowrap",
            activeTab === 'tail' ? "border-[#1677FF] text-[#1677FF]" : "border-transparent text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          小尾巴管理
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-4 space-y-6">
          {activeTab === 'rules' ? (
            <div className="space-y-8">
              {/* ... existing rules logic ... */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-4 rounded-[8px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                  <input 
                    type="text" 
                    placeholder="搜索规则名称、编码..." 
                    className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 transition-all"
                  />
                </div>
                <div className="flex items-center gap-2 text-[12px] text-[#00000073] self-end sm:self-auto">
                  <Filter size={14} />
                  <span>共 {rules.length} 条规则</span>
                </div>
              </div>

              <div className="space-y-10 pb-10">
                {Object.entries(
                  rules.reduce((acc: any, rule: any) => {
                    if (!acc[rule.category]) acc[rule.category] = [];
                    acc[rule.category].push(rule);
                    return acc;
                  }, {})
                ).map(([category, categoryRules]: [string, any]) => (
                  <div key={category} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-5 w-1 bg-[#1677FF] rounded-full"></div>
                      <h3 className="font-bold text-[#000000D9] flex items-center gap-2">
                        {category}
                        <span className="text-[12px] font-normal text-[#00000040] bg-[#F5F5F5] px-2 py-0.5 rounded-full">
                          {categoryRules.length}
                        </span>
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                      {categoryRules.map((rule: any) => (
                        <div key={rule.id} className="group bg-white border border-[#F0F0F0] rounded-[8px] p-5 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] hover:border-blue-200 transition-all relative overflow-hidden">
                          {/* Status Indicator */}
                          <div className={cn(
                            "absolute top-0 left-0 w-1 h-full",
                            rule.status === 'enabled' ? "bg-[#52C41A]" : "bg-[#00000040]"
                          )}></div>

                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-bold text-[#000000D9] group-hover:text-[#1677FF] transition-colors">{rule.name}</h4>
                              <code className="text-[10px] font-mono text-[#00000040] mt-1 block">{rule.code}</code>
                            </div>
                            <div className="flex gap-1 items-center">
                              <button
                                onClick={() => {
                                  setCurrentEditingRule(rule);
                                  setIsEditRuleModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors">
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => {
                                  setCurrentEditingRule(rule);
                                  setIsDeleteRuleModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[6px] transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="bg-[#FAFAFA] rounded-[6px] p-3">
                              <p className="text-[11px] font-bold text-[#00000040] uppercase tracking-wider mb-1">校验逻辑</p>
                              <p className="text-[14px] text-[#00000073] leading-relaxed line-clamp-2" title={rule.logic}>
                                {rule.logic}
                              </p>
                            </div>

                            <div className="flex items-center justify-end pt-2">
                              <div className="flex items-center gap-1.5">
                                <span className={cn(
                                  "w-1.5 h-1.5 rounded-full",
                                  rule.status === 'enabled' ? "bg-[#52C41A]" : "bg-[#FF4D4F]"
                                )}></span>
                                <span className={cn(
                                  "text-[12px] font-medium",
                                  rule.status === 'enabled' ? "text-[#52C41A]" : "text-[#FF4D4F]"
                                )}>
                                  {rule.status === 'enabled' ? '已启用' : '已禁用'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : activeTab === 'keywords' ? (
            <div className="space-y-6">
              <div className="card-base p-6">
                <h3 className="font-bold text-[#000000D9] mb-4">快速添加违禁词</h3>
                <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                    <input 
                      type="text" 
                      placeholder="输入违禁词..." 
                      className="w-full pl-10 pr-4 h-[38px] bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    />
                  </div>
                  <div className="flex gap-2 flex-col sm:flex-row sm:items-center">
                    <select className="flex-1 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-4 h-[38px] text-[14px] text-[#00000073] sm:w-40">
                      <option value="politics">政治敏感</option>
                      <option value="porn">涉黄/低俗</option>
                      <option value="ads">广告法/极限词</option>
                      <option value="induction">诱导/虚假宣传</option>
                      <option value="others">其他违规</option>
                    </select>
                    <button className="flex-1 bg-[#1677FF] text-white px-6 h-[38px] rounded-[6px] text-[14px] font-medium hover:bg-blue-700 transition-all whitespace-nowrap">添加</button>
                    <button className="flex-1 flex items-center justify-center gap-2 text-[#00000073] border border-[#F0F0F0] px-4 h-[38px] rounded-[6px] text-[14px] font-medium hover:bg-[#FAFAFA] transition-all whitespace-nowrap">
                      <Upload size={16} />
                      批量导入
                    </button>
                  </div>
                </div>
              </div>

              <div className="card-base">
                <div className="p-4 border-b border-[#F0F0F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                      <input 
                        type="text" 
                        placeholder="搜索违禁词..." 
                        className="w-full sm:w-64 pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      />
                    </div>
                    <select className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-3 py-2 text-[14px] text-[#00000073]">
                      <option>全部分类</option>
                      <option value="politics">政治敏感</option>
                      <option value="porn">涉黄/低俗</option>
                      <option value="ads">广告法/极限词</option>
                      <option value="induction">诱导/虚假宣传</option>
                      <option value="others">其他违规</option>
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAFAFA]/50">
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">违禁词</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">分类</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">添加时间</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F0F0]">
                      {keywords.map((kw) => (
                        <tr key={kw.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                          <td className="px-6 py-4 font-medium text-[#000000D9]">{kw.word}</td>
                          <td className="px-6 py-4">
                            <CategoryBadge category={kw.category} />
                          </td>
                          <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono">{kw.time}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => {
                                  setCurrentEditingKeyword(kw);
                                  setIsEditKeywordModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => {
                                  setCurrentEditingKeyword(kw);
                                  setIsDeleteKeywordModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[6px] transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === 'sensitive' ? (
            <div className="space-y-6">
              <div className="card-base p-6">
                <h3 className="font-bold text-[#000000D9] mb-4">快速添加敏感词</h3>
                <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                    <input 
                      type="text" 
                      placeholder="输入敏感词..." 
                      className="w-full pl-10 pr-4 h-[38px] bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    />
                  </div>
                  <div className="flex gap-2 flex-col sm:flex-row sm:items-center">
                    <select className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] px-4 h-[38px] text-[14px] text-[#00000073] sm:w-40 flex-1">
                      <option value="others">通用敏感词</option>
                      <option value="politics">政治相关</option>
                      <option value="business">商业竞争</option>
                    </select>
                    <button className="bg-[#1677FF] flex-1 text-white px-6 h-[38px] rounded-[6px] text-[14px] font-medium hover:bg-blue-700 transition-all whitespace-nowrap">添加</button>
                    <button className="flex-1 flex items-center justify-center gap-2 text-[#00000073] border border-[#F0F0F0] px-4 h-[38px] rounded-[6px] text-[14px] font-medium hover:bg-[#FAFAFA] transition-all whitespace-nowrap">
                      <Upload size={16} />
                      批量导入
                    </button>
                  </div>
                </div>
              </div>

              <div className="card-base">
                <div className="p-4 border-b border-[#F0F0F0] flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                      <input 
                        type="text" 
                        placeholder="搜索敏感词..." 
                        className="pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] w-64 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      />
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAFAFA]/50">
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">敏感词</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">分类</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">添加时间</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F0F0]">
                      {sensitiveKeywords.map((kw) => (
                        <tr key={kw.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                          {editingSensitiveId === kw.id ? (
                            <>
                              <td className="px-6 py-4">
                                <input
                                  type="text"
                                  value={editingSensitiveWord}
                                  onChange={(e) => setEditingSensitiveWord(e.target.value)}
                                  className="w-full px-2 py-1 bg-white border border-[#F0F0F0] rounded text-[14px] focus:outline-none focus:border-[#1677FF]"
                                />
                              </td>
                              <td className="px-6 py-4">
                                <select
                                  value={editingSensitiveCategory}
                                  onChange={(e) => setEditingSensitiveCategory(e.target.value)}
                                  className="w-full px-2 py-1 bg-white border border-[#F0F0F0] rounded text-[14px] focus:outline-none focus:border-[#1677FF]"
                                >
                                  <option value="others">通用敏感词</option>
                                  <option value="politics">政治相关</option>
                                  <option value="business">商业竞争</option>
                                </select>
                              </td>
                              <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono">{kw.time}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-1">
                                  <button 
                                    onClick={() => {
                                      setSensitiveKeywords(sensitiveKeywords.map(k => k.id === kw.id ? { ...k, word: editingSensitiveWord, category: editingSensitiveCategory } : k));
                                      setEditingSensitiveId(null);
                                    }}
                                    className="p-1.5 text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors"
                                  >
                                    <Check size={16} />
                                  </button>
                                  <button 
                                    onClick={() => setEditingSensitiveId(null)}
                                    className="p-1.5 text-[#00000040] hover:text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px] transition-colors"
                                  >
                                    <X size={16} />
                                  </button>
                                </div>
                              </td>
                            </>
                          ) : (
                            <>
                              <td className="px-6 py-4 font-medium text-[#000000D9]">{kw.word}</td>
                              <td className="px-6 py-4">
                                <CategoryBadge category={kw.category} />
                              </td>
                              <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono">{kw.time}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button 
                                    onClick={() => {
                                      setEditingSensitiveId(kw.id);
                                      setEditingSensitiveWord(kw.word);
                                      setEditingSensitiveCategory(kw.category);
                                    }}
                                    className="p-1.5 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors"
                                  >
                                    <Edit size={16} />
                                  </button>
                                  <button className="p-1.5 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[6px] transition-colors">
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === 'tail' ? (
            <div className="space-y-6">
              <div className="card-base p-6">
                <div className="flex gap-4 mb-4">
                  <div className="flex bg-[#F5F5F5] p-1 rounded-[6px]">
                    <button 
                      onClick={() => setTailType('general')}
                      className={cn(
                        "px-4 py-2 text-[14px] font-medium rounded-[6px] transition-all",
                        tailType === 'general' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
                      )}
                    >
                      通用小尾巴
                    </button>
                    <button 
                      onClick={() => setTailType('account')}
                      className={cn(
                        "px-4 py-2 text-[14px] font-medium rounded-[6px] transition-all",
                        tailType === 'account' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
                      )}
                    >
                      账号小尾巴
                    </button>
                  </div>
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
                    <input 
                      type="text" 
                      placeholder="搜索小尾巴..." 
                      className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAFAFA]/50">
                        {tailType === 'account' && (
                          <>
                            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">账号ID</th>
                            <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">账号名称</th>
                          </>
                        )}
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">小尾巴文字</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">位置</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">创建时间</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider">更新时间</th>
                        <th className="px-6 py-4 text-[12px] font-bold text-[#00000073] uppercase tracking-wider text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F0F0]">
                      {tails.filter(t => t.type === tailType).map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAFAFA]/80 transition-colors group">
                          {tailType === 'account' && (
                            <>
                              <td className="px-6 py-4 text-[14px] font-mono text-[#00000073]">{item.accountId}</td>
                              <td className="px-6 py-4 font-medium text-[#000000D9]">{item.accountName}</td>
                            </>
                          )}
                          <td className="px-6 py-4 font-medium text-[#000000D9] max-w-xs">{item.text}</td>
                          <td className="px-6 py-4">
                            <span className="bg-[#F5F5F5] text-[#00000073] px-2 py-1 rounded text-[12px] font-medium">{item.position}</span>
                          </td>
                          <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono">{item.createdAt}</td>
                          <td className="px-6 py-4 text-[14px] text-[#00000073] font-mono">{item.updatedAt}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => {
                                  setCurrentEditingTail(item);
                                  setIsEditTailModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] rounded-[6px] transition-colors"
                              >
                                <Edit size={16} />
                              </button>
                              <button 
                                onClick={() => {
                                  setCurrentEditingTail(item);
                                  setIsDeleteTailModalOpen(true);
                                }}
                                className="p-1.5 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[6px] transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}
        </div>


      </div>
    </div>
  );
}
