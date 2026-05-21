import React from 'react';
import { TENCENT_NLP_CATEGORIES } from '../../constants';
import { 
  Plus, 
  Trash2, 
  Search,
  Filter,
  Download,
  ChevronDown, 
  ChevronUp, 
  ChevronRight,
  Play, 
  Save, 
  Send, 
  Layers, 
  Eye, 
  CheckCircle2, 
  MoreHorizontal,
  Info,
  Beaker,
  AlertCircle,
  HelpCircle,
  Hash,
  Type,
  FileText,
  Tag as TagIcon,
  Edit3,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  Calendar,
  RotateCw,
  Globe,
  X,
  Copy,
  ClipboardCheck,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

// --- Types ---
// ... (rest of types)

interface Condition {
  id: string;
  field: string;
  operator: string;
  value: any;
}

interface Rule {
  id: string;
  name: string;
  enabled: boolean;
  conditions: Condition[];
}

interface ContentPool {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
  auditMethod: '人审' | '直出'; // Added pool level audit method
  rules: Rule[];
  isExpanded: boolean;
  createdAt: string;
  lastSavedAt: string;
  stats: {
    hits24h: number;
  };
  distributionChannels: { id: string; name: string; platform: string }[];
}

// --- Constants ---

const AVAILABLE_CHANNELS = [
  { id: 'CH-001', name: '今日头条官方 API', platform: '今日头条' },
  { id: 'CH-002', name: '微信公众号开放平台', platform: '微信公众号' },
  { id: 'CH-003', name: '抖音企业号分发中心', platform: '抖音' },
  { id: 'CH-004', name: '微博官方推送接口', platform: '微博' },
];

const FIELDS = [
  // 内容属性
  { id: 'contentType', label: '内容类型', type: 'multi-select', options: ['图文', '视频'], group: '内容属性' },
  { id: 'titleKeywords', label: '标题关键词', type: 'keywords', group: '内容属性' },
  { id: 'titleBodyKeywords', label: '标题正文关键词', type: 'keywords', group: '内容属性' },
  { id: 'category', label: '内容分类', type: 'search-select', options: TENCENT_NLP_CATEGORIES, group: '内容属性' },
  { id: 'qualityGrade', label: '质量评分', type: 'multi-select', options: ['A级 (优质)', 'B级 (良好)', 'C级 (普通)', 'D级 (低质)', 'E级 (违规)'], group: '内容属性' },
  { id: 'riskLevel', label: '风险等级', type: 'multi-select', options: ['高风险', '中风险', '低风险', '无风险'], group: '内容属性' },
  { id: 'tags', label: '内容标签', type: 'tags', group: '内容属性' },
  // 信源属性
  { id: 'platform', label: '平台', type: 'multi-select', options: ['今日头条', '抖音', '微信公众号', '小红书', '百家号', '微博'], group: '信源属性' },
  { id: 'accountName', label: '账号名称', type: 'search-select', options: ['科技每日推送', '澎湃新闻', '新华网', '今日头条官方', '抖音自媒体', '微博热点', '腾讯新闻', '网易新闻'], group: '信源属性' },
  { id: 'mediaLevel', label: '媒体等级', type: 'multi-select', options: ['央级媒体', '省级媒体', '市级媒体', '区县级媒体', '认证媒体', '自媒体/其他媒体'], group: '信源属性' },
  { id: 'sourceName', label: '信源名称', type: 'search-select', options: ['新华社', '人民网', '央视新闻', '九派新闻', '澎湃新闻', '第一财经', '财新网', '虎嗅网', '36氪'], group: '信源属性' },
  { id: 'sourceTags', label: '信源标签', type: 'tags', group: '信源属性' },
  // 审核属性
  { id: 'auditResult', label: '鉴渊审校结果', type: 'select', options: ['审校通过', '审校不通过', '待审校'], group: '审核属性' },
];

const OPERATORS: { [key: string]: { label: string; value: string }[] } = {
  'multi-select': [{ label: '包含任一', value: 'in' }, { label: '不包含任一', value: 'not_in' }],
  'search-select': [{ label: '包含任一', value: 'in' }, { label: '不包含任一', value: 'not_in' }],
  'select': [{ label: '等于', value: 'eq' }, { label: '不等于', value: 'neq' }],
  'text': [{ label: '包含', value: 'contains' }, { label: '不包含', value: 'not_contains' }],
  'tags': [{ label: '包含任一', value: 'in' }, { label: '包含全部', value: 'all' }],
  'keywords': [{ label: '包含', value: 'contains' }, { label: '不包含', value: 'not_contains' }],
};

const MOCK_POOLS: ContentPool[] = [
  {
    id: 'pool-audited',
    name: '九派原创池',
    desc: '系统自动聚合所有经【鉴渊内容审校】三审通过的九派原创高质量稿件，实现一站式安全分发',
    enabled: true,
    auditMethod: '直出',
    isExpanded: false,
    createdAt: '2024-10-01 10:00:00',
    lastSavedAt: '2024-11-13 12:45:01',
    stats: { hits24h: 350 },
    distributionChannels: [],
    rules: [
      {
        id: 'rule-audited-1',
        name: '审校通过自动入池',
        enabled: true,
        conditions: [
          { id: 'cond-audited-1', field: 'auditResult', operator: 'eq', value: '审校通过' },
        ]
      }
    ]
  },
  {
    id: 'pool-1',
    name: '科技资讯池',
    desc: '自动聚合科技、AI、人工智能相关的深度资讯内容',
    enabled: true,
    auditMethod: '直出',
    isExpanded: false,
    createdAt: '2024-10-05 14:20:00',
    lastSavedAt: '2024-11-13 15:30:45',
    stats: { hits24h: 1230 },
    distributionChannels: [
      { id: 'CH-001', name: '今日头条官方 API', platform: '今日头条' },
      { id: 'CH-003', name: '抖音企业号分发中心', platform: '抖音' },
    ],
    rules: [
      {
        id: 'rule-1',
        name: 'AI核心资讯',
        enabled: true,
        conditions: [
          { id: 'cond-1', field: 'contentType', operator: 'in', value: ['图文'] },
          { id: 'cond-2', field: 'titleBodyKeywords', operator: 'contains', value: 'AI,人工智能' },
          { id: 'cond-3', field: 'category', operator: 'in', value: ['科技 > 人工智能 > 大模型'] },
        ]
      },
      {
        id: 'rule-2',
        name: '头部信源同步',
        enabled: false,
        conditions: [
          { id: 'cond-4', field: 'accountName', operator: 'in', value: ['科技每日推送'] },
        ]
      }
    ]
  },
  {
    id: 'pool-2',
    name: '财经日报汇总',
    desc: '每日财经重点报导与深度分析内容',
    enabled: true,
    auditMethod: '人审',
    isExpanded: false,
    createdAt: '2024-10-10 09:15:00',
    lastSavedAt: '2024-11-13 16:10:22',
    stats: { hits24h: 845 },
    distributionChannels: [
      { id: 'CH-002', name: '微信公众号开放平台', platform: '微信公众号' },
    ],
    rules: [
      {
        id: 'rule-3',
        name: '宏观财经',
        enabled: true,
        conditions: [
          { id: 'cond-6', field: 'category', operator: 'in', value: ['财经 > 宏观经济 > 财政政策'] },
          { id: 'cond-7', field: 'titleBodyKeywords', operator: 'contains', value: '汇率,政策,发布会' },
        ]
      }
    ]
  }
];

// --- Rule to Human Language Util ---
const ruleToHuman = (rule: Rule) => {
  if (rule.conditions.length === 0) return '尚未配置条件';
  
  const textParts = rule.conditions.map(c => {
    const field = FIELDS.find(f => f.id === c.field);
    const op = OPERATORS[field?.type || 'text']?.find(o => o.value === c.operator);
    const valueDisp = Array.isArray(c.value) ? `【${c.value.join(', ')}】` : `【${c.value}】`;
    return `${field?.label}${op?.label}${valueDisp}`;
  });

  return textParts.join(' 且 ');
};

export default function RuleConfiguration() {
  const [pools, setPools] = React.useState<ContentPool[]>(MOCK_POOLS);
  const [testInput, setTestInput] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  
  // Navigation State
  const [view, setView] = React.useState<{ type: 'list' } | { type: 'detail', poolId: string, ruleId: string } | { type: 'stats', poolId: string } | { type: 'hits_list', poolId: string } | { type: 'content_detail', contentId: string, poolId: string } | { type: 'source_report', sourceId: string, poolId: string }>({ type: 'list' });
  const [selectedContentId, setSelectedContentId] = React.useState<string | null>(null);
  const [hitsFilters, setHitsFilters] = React.useState({
    accountOrSource: '',
    keyword: '',
    startDate: '',
    endDate: '',
  });
  const [hitsSubView, setHitsSubView] = React.useState<'content' | 'source'>('content');
  const [dirtyPools, setDirtyPools] = React.useState<Set<string>>(new Set());
  const [savingPoolId, setSavingPoolId] = React.useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(null);
  const [confirmDeleteRule, setConfirmDeleteRule] = React.useState<{ poolId: string, ruleId: string } | null>(null);
  const [confirmCancelId, setConfirmCancelId] = React.useState<string | null>(null);
  const [selectedPoolId, setSelectedPoolId] = React.useState<string | null>(MOCK_POOLS[0]?.id || null);
  const [isSimulating, setIsSimulating] = React.useState(false);
  const [simulationResult, setSimulationResult] = React.useState<{ hit: boolean, pool: string } | null>(null);
  
  // Clipboard & Toast State
  const [clipboard, setClipboard] = React.useState<{ type: 'pool' | 'rule', data: any } | null>(null);
  const [toast, setToast] = React.useState<{ message: string, type: 'success' | 'info' | 'error' } | null>(null);
  const [auditChangeRequest, setAuditChangeRequest] = React.useState<{ poolId: string, method: '人审' | '直出' } | null>(null);
  
  // Snapshots for reverting changes
  const [poolSnapshots, setPoolSnapshots] = React.useState<Record<string, ContentPool>>(() => {
    const initial: Record<string, ContentPool> = {};
    MOCK_POOLS.forEach(p => {
      initial[p.id] = JSON.parse(JSON.stringify(p));
    });
    return initial;
  });

  const markDirty = (poolId: string) => {
    setDirtyPools(prev => new Set(prev).add(poolId));
  };

  const clearDirty = (poolId: string) => {
    setDirtyPools(prev => {
      const next = new Set(prev);
      next.delete(poolId);
      return next;
    });
  };

  const handleSavePool = async (poolId: string) => {
    setSavingPoolId(poolId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update snapshot on save
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    
    setPools(currentPools => {
      const nextPools = currentPools.map(p => p.id === poolId ? { ...p, lastSavedAt: formattedDate, enabled: true } : p);
      const updated = nextPools.find(p => p.id === poolId);
      if (updated) {
        setPoolSnapshots(prev => ({
          ...prev,
          [poolId]: JSON.parse(JSON.stringify(updated))
        }));
      }
      return nextPools;
    });
    
    clearDirty(poolId);
    setSavingPoolId(null);
    showToast('内容池配置已保存且已启用', 'success');
  };

  const handleCancelChanges = (poolId: string) => {
    const snapshot = poolSnapshots[poolId];
    if (snapshot) {
      setPools(pools.map(p => p.id === poolId ? JSON.parse(JSON.stringify(snapshot)) : p));
      clearDirty(poolId);
      setConfirmCancelId(null);
    }
  };

  const handleSimulate = async () => {
    if (!testInput.trim()) return;
    setIsSimulating(true);
    setSimulationResult(null);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsSimulating(false);
    
    const selectedPool = pools.find(p => p.id === selectedPoolId);
    setSimulationResult({
      hit: true,
      pool: selectedPool?.name || '未知内容池'
    });
  };

  const addPool = () => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    
    const newPool: ContentPool = {
      id: `pool-${Date.now()}`,
      name: '新内容池',
      desc: '',
      enabled: false,
      auditMethod: '直出',
      isExpanded: true,
      createdAt: formattedDate,
      lastSavedAt: formattedDate,
      stats: { hits24h: 0 },
      distributionChannels: [],
      rules: [{
        id: `rule-${Date.now()}`,
        name: '规则1',
        enabled: true,
        conditions: []
      }]
    };
    setPools([newPool, ...pools]);
    markDirty(newPool.id);
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const copyPoolToClipboard = (poolId: string) => {
    const pool = pools.find(p => p.id === poolId);
    if (pool) {
      setClipboard({ type: 'pool', data: JSON.parse(JSON.stringify(pool)) });
      showToast('内容池已复制', 'success');
    }
  };

  const pastePool = () => {
    if (clipboard?.type === 'pool') {
      const now = new Date();
      const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      
      const sourcePool = clipboard.data;
      const newPool: ContentPool = JSON.parse(JSON.stringify(sourcePool));
      newPool.id = `pool-${Date.now()}`;
      newPool.name = `${sourcePool.name} (粘贴)`;
      newPool.createdAt = formattedDate;
      newPool.lastSavedAt = formattedDate;
      newPool.rules = newPool.rules.map(r => ({
        ...r,
        id: `rule-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
      }));
      setPools([newPool, ...pools]);
      showToast('内容池粘贴成功', 'success');
    }
  };

  const copyRuleToClipboard = (poolId: string, ruleId: string) => {
    const pool = pools.find(p => p.id === poolId);
    const rule = pool?.rules.find(r => r.id === ruleId);
    if (rule) {
      setClipboard({ type: 'rule', data: JSON.parse(JSON.stringify(rule)) });
      showToast('规则已复制', 'success');
    }
  };

  const pasteRule = (poolId: string) => {
    if (clipboard?.type === 'rule') {
      markDirty(poolId);
      const sourceRule = clipboard.data;
      const newRule: Rule = JSON.parse(JSON.stringify(sourceRule));
      newRule.id = `rule-${Date.now()}`;
      newRule.name = `${sourceRule.name} (粘贴)`;
      
      setPools(pools.map(p => {
        if (p.id !== poolId) return p;
        return {
          ...p,
          rules: [...p.rules, newRule]
        };
      }));
      showToast('规则粘贴成功', 'success');
    }
  };

  const copyPool = (poolId: string) => {
    const sourcePool = pools.find(p => p.id === poolId);
    if (!sourcePool) return;
    
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    
    const newPool: ContentPool = JSON.parse(JSON.stringify(sourcePool));
    newPool.id = `pool-${Date.now()}`;
    newPool.name = `${sourcePool.name} (副本)`;
    newPool.createdAt = formattedDate;
    newPool.lastSavedAt = formattedDate;
    newPool.rules = newPool.rules.map(r => ({
      ...r,
      id: `rule-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
    }));
    
    setPools([newPool, ...pools]);
  };

  const copyRule = (poolId: string, ruleId: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      const sourceRule = p.rules.find(r => r.id === ruleId);
      if (!sourceRule) return p;
      
      const newRule: Rule = JSON.parse(JSON.stringify(sourceRule));
      newRule.id = `rule-${Date.now()}`;
      newRule.name = `${sourceRule.name} (副本)`;
      
      return {
        ...p,
        rules: [...p.rules, newRule]
      };
    }));
  };

  const addChannelToPool = (poolId: string, channel: { id: string; name: string; platform: string }) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      if (p.distributionChannels.find(c => c.id === channel.id)) return p;
      return {
        ...p,
        distributionChannels: [...p.distributionChannels, channel]
      };
    }));
  };

  const removeChannelFromPool = (poolId: string, channelId: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        distributionChannels: p.distributionChannels.filter(c => c.id !== channelId)
      };
    }));
  };

  const deletePool = (id: string) => {
    setPools(pools.filter(p => p.id !== id));
    setConfirmDeleteId(null);
    setPoolSnapshots(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const togglePool = (id: string) => {
    setPools(pools.map(p => p.id === id ? { ...p, isExpanded: !p.isExpanded } : p));
  };

  const addCondition = (poolId: string, ruleId: string) => {
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.map(r => {
          if (r.id !== ruleId) return r;
          return {
            ...r,
            conditions: [...r.conditions, { id: `cond-${Date.now()}`, field: 'contentType', operator: 'in', value: [] }]
          };
        })
      };
    }));
  };

  const updateCondition = (poolId: string, ruleId: string, condId: string, updates: Partial<Condition>) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.map(r => {
          if (r.id !== ruleId) return r;
          return {
            ...r,
            conditions: r.conditions.map(c => {
              if (c.id !== condId) return c;
              const updated = { ...c, ...updates };
              // Reset operator and value if field changes
              if (updates.field) {
                const fieldType = FIELDS.find(f => f.id === updates.field)?.type || 'text';
                updated.operator = OPERATORS[fieldType][0].value;
                updated.value = fieldType === 'text' || fieldType === 'keywords' ? '' : [];
              }
              return updated;
            })
          };
        })
      };
    }));
  };

  const deleteCondition = (poolId: string, ruleId: string, condId: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.map(r => {
          if (r.id !== ruleId) return r;
          return {
            ...r,
            conditions: r.conditions.filter(c => c.id !== condId)
          };
        })
      };
    }));
  };

  const updateConditionValue = (poolId: string, ruleId: string, condId: string, val: any) => {
    updateCondition(poolId, ruleId, condId, { value: val });
  };

  const addRule = (poolId: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      const newRuleId = `rule-${Date.now()}`;
      return {
        ...p,
        rules: [...p.rules, {
          id: newRuleId,
          name: `新规则 ${p.rules.length + 1}`,
          enabled: true,
          conditions: []
        }]
      };
    }));
  };

  const toggleRuleStatus = (poolId: string, ruleId: string) => {
    markDirty(poolId);
    let newState = false;
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.map(r => {
          if (r.id === ruleId) {
            newState = !r.enabled;
            return { ...r, enabled: newState };
          }
          return r;
        })
      };
    }));
    showToast(newState ? '规则已开启' : '规则已禁用', 'info');
  };

  const deleteRule = (poolId: string, ruleId: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.filter(r => r.id !== ruleId)
      };
    }));
    setConfirmDeleteRule(null);
    showToast('规则已删除', 'info');
  };

  const updateRuleName = (poolId: string, ruleId: string, name: string) => {
    markDirty(poolId);
    setPools(pools.map(p => {
      if (p.id !== poolId) return p;
      return {
        ...p,
        rules: p.rules.map(r => r.id === ruleId ? { ...r, name } : r)
      };
    }));
  };

  const updatePoolName = (poolId: string, name: string) => {
    markDirty(poolId);
    setPools(pools.map(p => p.id === poolId ? { ...p, name } : p));
  };

  const updatePoolDesc = (poolId: string, desc: string) => {
    markDirty(poolId);
    setPools(pools.map(p => p.id === poolId ? { ...p, desc } : p));
  };

  const updatePoolAuditMethod = (poolId: string, method: '人审' | '直出') => {
    const pool = pools.find(p => p.id === poolId);
    if (pool?.auditMethod === method) return;
    setAuditChangeRequest({ poolId, method });
  };

  const confirmAuditMethodChange = () => {
    if (!auditChangeRequest) return;
    const { poolId, method } = auditChangeRequest;
    markDirty(poolId);
    setPools(pools.map(p => p.id === poolId ? { ...p, auditMethod: method } : p));
    setAuditChangeRequest(null);
    showToast(`审核方式已切换为: ${method}`, 'success');
  };

  // Detail View Component
  if (view.type === 'detail') {
    const { poolId, ruleId } = view;
    const pool = pools.find(p => p.id === poolId);
    const rule = pool?.rules.find(r => r.id === ruleId);

    if (!pool || !rule) {
      setView({ type: 'list' });
      return null;
    }

    return (
      <div className="flex flex-col h-full bg-[#F5F7F9]">
        <div className="bg-white border-b border-[#F0F0F0] px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] z-50 sticky top-0">
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setView({ type: 'list' })}
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000073]"
            >
              <ChevronDown className="rotate-90" size={20} />
            </button>
            <div className="hidden sm:block w-px h-6 bg-[#F5F5F5] mx-2" />
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[12px] font-bold text-[#00000040] truncate max-w-[100px] sm:max-w-none">{pool.name}</span>
                <ChevronRight className="text-slate-300 shrink-0" size={14} />
                <h2 className="text-[14px] sm:text-[18px] font-black text-[#000000D9] truncate">编辑规则详情</h2>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <button 
               onClick={async () => {
                 await handleSavePool(poolId);
                 setView({ type: 'list' });
               }}
               disabled={!dirtyPools.has(poolId) || savingPoolId === poolId}
               className={cn(
                 "flex-1 sm:flex-none px-6 py-2 font-bold text-[14px] rounded-[8px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] transition-all flex items-center justify-center gap-2",
                 dirtyPools.has(poolId) && savingPoolId !== poolId
                   ? "bg-slate-900 text-white shadow-slate-900/10 hover:bg-black" 
                   : "bg-[#F5F5F5] text-[#00000040] cursor-not-allowed shadow-none"
               )}
             >
               {savingPoolId === poolId ? "保存中..." : "保存并返回"}
             </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Rule Basic Info */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#1677FF] rounded-full" />
                <h3 className="text-[18px] font-black text-[#000000D9]">基础配置</h3>
              </div>
              <div className="card-base p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">规则名称</label>
                  <input 
                    type="text" 
                    value={rule.name}
                    onChange={(e) => updateRuleName(pool.id, rule.id, e.target.value)}
                    className="w-full h-12 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 font-bold text-[#000000D9] focus:border-[#1677FF] outline-none transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                    placeholder="请输入规则名称，例如：核心科技资讯"
                  />
                </div>
              </div>
            </section>

            {/* Condition Editor */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-[#1677FF] rounded-full" />
                  <h3 className="text-[18px] font-black text-[#000000D9]">触发条件组 (AND)</h3>
                </div>
                <button 
                  onClick={() => addCondition(poolId, ruleId)}
                  className="px-4 py-1.5 bg-[#E6F4FF] text-[#1677FF] rounded-[6px] text-[12px] font-bold border border-blue-100 hover:bg-blue-100 transition-all flex items-center gap-2"
                >
                  <Plus size={14} /> 新增条件
                </button>
              </div>

              <div className="space-y-4">
                {rule.conditions.length === 0 ? (
                  <div className="py-20 border-2 border-dashed border-[#F0F0F0] rounded-3xl flex flex-col items-center justify-center bg-white/50">
                    <div className="w-12 h-12 rounded-full bg-[#F5F5F5] flex items-center justify-center text-slate-300 mb-4">
                      <Plus size={24} />
                    </div>
                    <p className="text-[14px] font-bold text-[#00000040]">尚未配置任何触发条件</p>
                    <button 
                      onClick={() => addCondition(poolId, ruleId)}
                      className="mt-4 text-[12px] font-black text-[#1677FF] hover:underline tracking-widest uppercase"
                    >
                      点击立即添加
                    </button>
                  </div>
                ) : (
                  rule.conditions.map((cond, cIdx) => (
                    <div key={cond.id} className="relative animate-in fade-in slide-in-from-top-4 duration-300">
                      {cIdx > 0 && (
                        <div className="absolute -top-3.5 left-12 flex items-center gap-2 z-10">
                          <div className="px-2 py-0.5 bg-slate-800 text-white text-[10px] font-black uppercase tracking-widest rounded-[6px] border border-slate-700">
                            且 (AND)
                          </div>
                        </div>
                      )}
                      <div className="bg-white border border-[#F0F0F0] rounded-3xl p-8 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:border-blue-400 transition-all group/cond relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4">
                          <button 
                            onClick={() => deleteCondition(poolId, ruleId, cond.id)}
                            className="p-2 text-slate-300 hover:text-[#FF4D4F] hover:bg-[#FFF2F0] rounded-[8px] transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="space-y-8">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
                                <label className="text-[12px] font-black text-[#000000D9] uppercase tracking-widest">匹配字段</label>
                              </div>
                              <select 
                                value={cond.field}
                                onChange={(e) => updateCondition(poolId, ruleId, cond.id, { field: e.target.value })}
                                className="w-full h-12 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 text-[14px] font-bold text-[#000000D9] focus:border-[#1677FF] focus:bg-white outline-none transition-all cursor-pointer shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                              >
                                {['内容属性', '信源属性', '审核属性'].map(groupName => (
                                  <optgroup key={groupName} label={groupName}>
                                    {FIELDS.filter(f => f.group === groupName).map(f => (
                                      <option key={f.id} value={f.id}>{f.label}</option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                              <p className="text-[10px] text-[#00000040] font-medium">选择需要进行逻辑匹配的高级数据维度</p>
                            </div>

                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                <label className="text-[12px] font-black text-[#000000D9] uppercase tracking-widest">判断逻辑运算符</label>
                              </div>
                              <select 
                                value={cond.operator}
                                onChange={(e) => updateCondition(poolId, ruleId, cond.id, { operator: e.target.value })}
                                className="w-full h-12 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 text-[14px] font-bold text-[#1677FF] focus:border-[#1677FF] focus:bg-white outline-none transition-all cursor-pointer shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                              >
                                {OPERATORS[FIELDS.find(f => f.id === cond.field)?.type || 'text'].map(o => (
                                  <option key={o.value} value={o.value}>{o.label}</option>
                                ))}
                              </select>
                              <p className="text-[10px] text-[#00000040] font-medium">定义筛选条件的包含或相等关系逻辑</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                              <label className="text-[12px] font-black text-[#000000D9] uppercase tracking-widest">预期匹配值设定</label>
                            </div>
                            <div className="w-full relative">
                              {(() => {
                                const field = FIELDS.find(f => f.id === cond.field);
                                const fieldType = field?.type || 'text';

                                if (fieldType === 'text' || fieldType === 'keywords') {
                                  return (
                                    <input 
                                      type="text" 
                                      value={Array.isArray(cond.value) ? cond.value.join(',') : cond.value}
                                      onChange={(e) => updateConditionValue(poolId, ruleId, cond.id, e.target.value)}
                                      placeholder="请输入关键文本或以英文逗号分隔的多关键词..."
                                      className="w-full h-12 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] px-4 text-[14px] font-medium focus:border-[#1677FF] focus:bg-white outline-none transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                                    />
                                  );
                                }

                                return (
                                  <div className="space-y-2">
                                    <div className="flex flex-wrap gap-2 p-2 min-h-[56px] bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] focus-within:bg-white focus-within:border-[#1677FF] transition-all">
                                      {(Array.isArray(cond.value) ? cond.value : []).map((v: string) => (
                                        <span key={v} className="bg-white border border-[#F0F0F0] text-[#000000D9] px-3 py-1.5 rounded-[8px] text-[12px] font-black flex items-center gap-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] animate-in zoom-in-95">
                                          {v} 
                                          <Trash2 
                                            size={12} 
                                            className="cursor-pointer text-slate-300 hover:text-[#FF4D4F]" 
                                            onClick={() => {
                                              const newVal = (cond.value as string[]).filter(x => x !== v);
                                              updateConditionValue(poolId, ruleId, cond.id, newVal);
                                            }}
                                          />
                                        </span>
                                      ))}
                                      {fieldType !== 'select' && (
                                        <input 
                                          placeholder={fieldType === 'search-select' ? "搜索并选择选项..." : "输入内容并按回车添加..."} 
                                          className="flex-1 bg-transparent outline-none text-[14px] px-3 min-w-[200px]"
                                          onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                              const val = (e.target as HTMLInputElement).value.trim();
                                              if (val && fieldType !== 'search-select' && fieldType !== 'multi-select') {
                                                const newVal = [...(Array.isArray(cond.value) ? cond.value : []), val];
                                                updateConditionValue(poolId, ruleId, cond.id, newVal);
                                                (e.target as HTMLInputElement).value = '';
                                              }
                                            }
                                          }}
                                        />
                                      )}
                                    </div>
                                    
                                    {(fieldType === 'search-select' || fieldType === 'multi-select' || fieldType === 'select') && field?.options && (
                                      <div className="flex flex-wrap gap-1 mt-2 p-2 bg-white border border-[#F0F0F0] rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] max-h-40 overflow-y-auto">
                                        {field.options
                                          .filter(opt => !(Array.isArray(cond.value) ? cond.value : []).includes(opt))
                                          .map(opt => (
                                            <button
                                              key={opt}
                                              type="button"
                                              onClick={() => {
                                                const newVal = fieldType === 'select' 
                                                  ? [opt] 
                                                  : [...(Array.isArray(cond.value) ? cond.value : []), opt];
                                                updateConditionValue(poolId, ruleId, cond.id, newVal);
                                              }}
                                              className="px-3 py-1 bg-[#FAFAFA] hover:bg-[#E6F4FF] hover:text-[#1677FF] rounded-[6px] text-[12px] font-bold transition-all border border-[#F0F0F0]"
                                            >
                                              + {opt}
                                            </button>
                                          ))
                                        }
                                      </div>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>
                            <p className="text-[10px] text-[#00000040] font-medium">
                              {(() => {
                                const field = FIELDS.find(f => f.id === cond.field);
                                return (field?.type === 'search-select' || field?.type === 'multi-select' || field?.type === 'select')
                                  ? "点击下方预设选项进行快速添加" 
                                  : "输入后按下回车键（Enter）即可完成单个标签的录入";
                              })()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Preview Sentence */}
            <section className="bg-[#1677FF] rounded-3xl p-10 text-white shadow-2xl shadow-blue-600/20">
              <div className="flex items-center gap-2 mb-4 opacity-70">
                <Beaker size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">自动语义概览</span>
              </div>
              <h3 className="text-2xl font-black leading-tight italic">
                 “{ruleToHuman(rule)}”
              </h3>
              <p className="mt-4 text-blue-100 text-[14px] font-medium">
                当完全符合以上聚合逻辑时，内容将自动标记并分发至 <span className="font-black text-white decoration-white/30 decoration-2 underline underline-offset-4">{pool.name}</span>。
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // --- Statistics View ---
  if (view.type === 'stats') {
    const { poolId } = view;
    const pool = pools.find(p => p.id === poolId);

    if (!pool) {
      setView({ type: 'list' });
      return null;
    }

    const mockChartData = [
      { time: '00:00', hits: 45 },
      { time: '04:00', hits: 32 },
      { time: '08:00', hits: 145 },
      { time: '12:00', hits: 289 },
      { time: '16:00', hits: 342 },
      { time: '20:00', hits: 180 },
      { time: '23:59', hits: 92 },
    ];

    const mockDistributionData = [
      { name: '今日头条', count: 450 },
      { name: '抖音', count: 320 },
      { name: '小红书', count: 210 },
      { name: '微信公众号', count: 180 },
      { name: '百家号', count: 70 },
    ];

    return (
      <div className="flex flex-col h-full bg-[#F5F7F9]">
        {/* Stats Header */}
        <div className="bg-white border-b border-[#F0F0F0] px-8 py-4 flex items-center justify-between shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView({ type: 'list' })}
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000073]"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-px h-6 bg-[#F5F5F5] mx-2" />
            <div>
              <div className="flex items-center gap-2">
                <Layers className="text-[#1677FF]" size={18} />
                <h2 className="text-[18px] font-black text-[#000000D9]">{pool.name} - 汇总统计详情</h2>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="px-3 py-1.5 bg-[#F5F5F5] rounded-[6px] flex items-center gap-2 text-[12px] font-bold text-[#00000073]">
               <Calendar size={14} />
               <span>近 24 小时</span>
             </div>
          </div>
        </div>

        {/* Stats Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: '累计命中总量', value: '12,845', change: '+12%', icon: Layers, color: 'text-[#1677FF]', bg: 'bg-[#E6F4FF]' },
              { label: '分发成功率', value: '98.5%', change: '+0.2%', icon: CheckCircle2, color: 'text-[#52C41A]', bg: 'bg-[#F6FFED]' },
              { label: '人审介入量', value: '450', change: '-5%', icon: Eye, color: 'text-[#FA8C16]', bg: 'bg-[#FFFBE6]' },
              { label: '规则命中数', value: pool.rules.length, change: '0', icon: Beaker, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-2 rounded-[8px]", card.bg, card.color)}>
                    <card.icon size={20} />
                  </div>
                  <span className={cn("text-[10px] font-black px-1.5 py-0.5 rounded", 
                    card.change.startsWith('+') ? "bg-[#F6FFED] text-[#52C41A]" : 
                    card.change.startsWith('-') ? "bg-[#FFF2F0] text-[#FF4D4F]" : "bg-[#F5F5F5] text-[#00000073]")}>
                    {card.change}
                  </span>
                </div>
                <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">{card.label}</p>
                <h4 className="text-2xl font-black text-[#000000D9]">{card.value}</h4>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-3xl border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <h4 className="text-[14px] font-black text-[#000000D9] flex items-center gap-2">
                  <BarChart3 className="text-[#1677FF]" size={18} />
                  命中趋势分析 (24h)
                </h4>
              </div>
              <div className="p-6 flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockChartData}>
                    <defs>
                      <linearGradient id="colorHits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="time" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} 
                    />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="hits" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorHits)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-50">
                <h4 className="text-[14px] font-black text-[#000000D9] flex items-center gap-2">
                  <Plus className="text-indigo-500" size={18} />
                  渠道来源分布
                </h4>
              </div>
              <div className="p-6 flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockDistributionData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                      width={80}
                    />
                    <RechartsTooltip 
                       cursor={{ fill: '#f8fafc' }}
                       contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>


        </div>
      </div>
    );
  }

  // --- Hits List View ---
  if (view.type === 'hits_list') {
    const { poolId } = view;
    const pool = pools.find(p => p.id === poolId);

    if (!pool) {
      setView({ type: 'list' });
      return null;
    }

    const mockHits = [
      { id: '1821962556248612880', title: '2024年全球半导体市场展望：国产替代进程加速', account: '行业资讯站-头条号', source: '行业资讯站', origin: '头条官方API', time: '2024-11-13 15:00:22', status: '直出成功', channel: '今日头条' },
      { id: '1821962556248612881', title: '大模型在医疗领域的落地挑战与机遇', account: 'AI医疗周刊-公众号', source: 'AI医疗周刊', origin: '微信采集器', time: '2024-11-13 14:45:10', status: '待人审', channel: '-' },
      { id: '1821962556248612882', title: 'SpaceX 星舰第六次试飞：关键技术突破汇总', account: '航天爱好者-微博', source: '航天爱好者', origin: '微博爬虫集群', time: '2024-11-13 14:20:05', status: '直出成功', channel: '微信公众号' },
      { id: '1821962556248612883', title: '双11消费洞察：理性消费成为主流趋势', account: '电商内参-抖音', source: '电商内参', origin: '抖音官方API', time: '2024-11-13 13:55:40', status: '直出成功', channel: '微博' },
      { id: '1821962556248612884', title: '自动驾驶 L3 级别准入新规发布，产业估值重映射', account: '智能汽车观察-头条', source: '智能汽车观察', origin: '百度新闻爬虫', time: '2024-11-13 13:30:15', status: '被驳回', channel: '-' },
      { id: '1821962556248612885', title: '苹果 M4 芯片深度评测：性能怪兽还是挤牙膏？', account: '数码极客-微博', source: '数码极客', origin: '新浪API', time: '2024-11-13 12:45:00', status: '直出成功', channel: '今日头条' },
      { id: '1821962556248612886', title: '2024 全球气候峰会闭幕：达成多项减排共识', account: '绿色地球-公众号', source: '绿色地球', origin: '路透社推送', time: '2024-11-13 11:20:30', status: '直出成功', channel: '微信公众号' },
    ];

    const mockSources = [
      { id: '1', name: '今日头条官方', accountName: '头条官方号', platform: '今日头条', hits: 156, lastHit: '2024-11-13 15:00:22', status: '运行中' },
      { id: '2', name: '行业资讯站', accountName: '深度观察者', platform: '各大平台', hits: 89, lastHit: '2024-11-13 14:45:10', status: '运行中' },
      { id: '3', name: 'AI医疗周刊', accountName: '医疗AI速递', platform: '微信', hits: 45, lastHit: '2024-11-13 14:20:05', status: '运行中' },
      { id: '4', name: '航天爱好者', accountName: '星际探索家', platform: '社交媒体', hits: 32, lastHit: '2024-11-13 13:55:40', status: '异常' },
      { id: '5', name: '电商内参', accountName: '大卖内镜', platform: '多渠道', hits: 12, lastHit: '2024-11-13 13:30:15', status: '已暂停' },
    ];

    const filteredHits = mockHits.filter(hit => {
      if (hitsFilters.accountOrSource && !hit.account.includes(hitsFilters.accountOrSource) && !hit.source.includes(hitsFilters.accountOrSource) && !hit.origin.includes(hitsFilters.accountOrSource)) return false;
      if (hitsFilters.keyword && !hit.title.includes(hitsFilters.keyword)) return false;
      if (hitsFilters.startDate && hit.time < hitsFilters.startDate) return false;
      if (hitsFilters.endDate && hit.time > hitsFilters.endDate) return false;
      return true;
    });

    const filteredSources = mockSources.filter(source => {
      if (hitsFilters.accountOrSource && !source.name.includes(hitsFilters.accountOrSource) && !source.platform.includes(hitsFilters.accountOrSource)) return false;
      if (hitsFilters.startDate && source.lastHit < hitsFilters.startDate) return false;
      if (hitsFilters.endDate && source.lastHit > hitsFilters.endDate) return false;
      return true;
    });

    return (
      <div className="flex flex-col h-full bg-[#F5F7F9]">
        {/* Header */}
        <div className="bg-white border-b border-[#F0F0F0] px-8 py-4 flex items-center justify-between shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView({ type: 'list' })}
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000073]"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-px h-6 bg-[#F5F5F5] mx-2" />
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <Layers className="text-[#1677FF]" size={18} />
                <h2 className="text-[18px] font-black text-[#000000D9]">{pool.name}</h2>
              </div>
              <div className="flex items-center gap-4 mt-2">
                <button 
                  onClick={() => setHitsSubView('content')}
                  className={cn(
                    "text-[12px] font-black uppercase tracking-widest pb-1 transition-all border-b-2",
                    hitsSubView === 'content' ? "text-[#1677FF] border-[#1677FF]" : "text-[#00000040] border-transparent hover:text-[#00000073]"
                  )}
                >
                  命中内容列表
                </button>
                <button 
                  onClick={() => setHitsSubView('source')}
                  className={cn(
                    "text-[12px] font-black uppercase tracking-widest pb-1 transition-all border-b-2",
                    hitsSubView === 'source' ? "text-[#1677FF] border-[#1677FF]" : "text-[#00000040] border-transparent hover:text-[#00000073]"
                  )}
                >
                  命中信源列表
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-white border border-[#F0F0F0] text-[#00000073] rounded-[8px] text-[12px] font-bold hover:bg-[#FAFAFA] transition-all flex items-center gap-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                <Download size={14} /> 导出列表
             </button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-8 bg-white border-b border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] animate-in fade-in slide-in-from-top-4">
          <div className="max-w-6xl mx-auto flex flex-wrap items-end gap-4">
            {hitsSubView === 'content' && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest block">关键词内容</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={14} />
                  <input 
                    type="text" 
                    placeholder="搜索标题关键字..." 
                    value={hitsFilters.keyword}
                    onChange={(e) => setHitsFilters({...hitsFilters, keyword: e.target.value})}
                     className="pl-9 pr-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-medium focus:bg-white focus:border-[#1677FF] transition-all outline-none w-60"
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest block">{hitsSubView === 'content' ? '账号 / 信源' : '信源名称 / 平台'}</label>
              <input 
                type="text" 
                placeholder={hitsSubView === 'content' ? "搜账号、信源..." : "搜信源、平台..."}
                value={hitsFilters.accountOrSource}
                onChange={(e) => setHitsFilters({...hitsFilters, accountOrSource: e.target.value})}
                className="px-4 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-medium focus:bg-white focus:border-[#1677FF] transition-all outline-none w-48"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest block">时间范围</label>
              <div className="flex items-center gap-2">
                <input 
                  type="date" 
                  value={hitsFilters.startDate}
                  onChange={(e) => setHitsFilters({...hitsFilters, startDate: e.target.value})}
                  className="px-3 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-medium focus:bg-white transition-all outline-none"
                />
                <span className="text-[#00000040] font-bold text-[12px]">至</span>
                <input 
                  type="date" 
                  value={hitsFilters.endDate}
                  onChange={(e) => setHitsFilters({...hitsFilters, endDate: e.target.value})}
                  className="px-3 py-2.5 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-medium focus:bg-white transition-all outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                className="px-6 py-2.5 bg-[#1677FF] text-white rounded-[8px] text-[12px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center gap-2 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)] h-[42px]"
              >
                <Search size={14} /> 搜索
              </button>
              <button 
                onClick={() => setHitsFilters({
                  accountOrSource: '',
                  keyword: '',
                  startDate: '',
                  endDate: '',
                })}
                className="px-6 py-2.5 bg-white border border-[#F0F0F0] text-[#00000040] hover:text-[#FF4D4F] hover:border-rose-200 text-[12px] font-black uppercase tracking-widest transition-all rounded-[8px] h-[42px]"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        {/* List Tables */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto card-base overflow-hidden">
            {hitsSubView === 'content' ? (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">稿件标题 / 唯一识别码</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">账号 / 信源</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">命中时间</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">处理状态</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest whitespace-nowrap">分发目标</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredHits.map((hit) => (
                    <tr key={hit.id} className="hover:bg-[#FAFAFA]/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="space-y-1">
                          <p className="text-[14px] font-bold text-[#000000D9] line-clamp-1 group-hover:text-[#1677FF] transition-colors">{hit.title}</p>
                          <p className="text-[10px] font-mono text-[#00000040] uppercase tracking-widest">ID: {hit.id}</p>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="space-y-1">
                          <p className="text-[12px] font-black text-[#000000D9]">{hit.account}</p>
                          <p className="text-[10px] text-[#00000040] font-medium">{hit.source}</p>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <p className="text-[10px] font-black text-[#00000073] font-mono">{hit.time}</p>
                      </td>
                      <td className="px-4 py-5">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]",
                          hit.status === '直出成功' ? "bg-emerald-100 text-[#52C41A]" :
                          hit.status === '待人审' ? "bg-amber-100 text-[#FA8C16]" : "bg-rose-100 text-[#FF4D4F]"
                        )}>
                          {hit.status}
                        </span>
                      </td>
                      <td className="px-4 py-5">
                        <p className="text-[12px] font-bold text-[#00000073]">{hit.channel}</p>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button 
                          onClick={() => setView({ type: 'content_detail', contentId: hit.id, poolId })}
                          className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-white rounded-[8px] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredHits.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3 text-slate-300">
                          <Search size={48} strokeWidth={1} />
                          <p className="text-[14px] font-bold">未找到匹配的命中记录</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">信源名称</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">账号名称</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">所属平台</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-center">累计命中次数</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">最后命中时间</th>
                    <th className="px-4 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest">状态</th>
                    <th className="px-6 py-4 text-[10px] font-black text-[#00000040] uppercase tracking-widest text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredSources.map((source) => (
                    <tr key={source.id} className="hover:bg-[#FAFAFA]/50 transition-colors group">
                      <td className="px-6 py-5">
                        <p className="text-[14px] font-bold text-[#000000D9] line-clamp-1 group-hover:text-[#1677FF] transition-colors">{source.name}</p>
                      </td>
                      <td className="px-4 py-5">
                        <p className="text-[12px] font-black text-[#00000073]">{source.accountName}</p>
                      </td>
                      <td className="px-4 py-5">
                        <p className="text-[12px] font-black text-[#00000073]">{source.platform}</p>
                      </td>
                      <td className="px-4 py-5 text-center">
                        <p className="text-[14px] font-black text-[#000000D9]">{source.hits.toLocaleString()}</p>
                      </td>
                      <td className="px-4 py-5">
                        <p className="text-[10px] font-black text-[#00000073] font-mono">{source.lastHit}</p>
                      </td>
                      <td className="px-4 py-5">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]",
                          source.status === '运行中' ? "bg-emerald-100 text-[#52C41A]" : 
                          source.status === '已暂停' ? "bg-[#F5F5F5] text-[#00000073]" : "bg-rose-100 text-[#FF4D4F]"
                        )}>
                          {source.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button 
                          onClick={() => setView({ type: 'source_report', sourceId: source.id, poolId })}
                          className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-white rounded-[8px] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                        >
                          <BarChart3 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredSources.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3 text-slate-300">
                          <Search size={48} strokeWidth={1} />
                          <p className="text-[14px] font-bold">未找到匹配的信源记录</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
          
          <div className="max-w-6xl mx-auto mt-6 flex justify-between items-center text-[10px] font-black text-[#00000040] uppercase tracking-widest">
            <div>共 {hitsSubView === 'content' ? filteredHits.length : filteredSources.length} 条记录</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-white border border-[#F0F0F0] rounded-[6px] hover:bg-[#FAFAFA] transition-all disabled:opacity-30" disabled>上一页</button>
              <button className="px-3 py-1 bg-white border border-[#F0F0F0] rounded-[6px] hover:bg-[#FAFAFA] transition-all disabled:opacity-30" disabled>下一页</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Content Detail View ---
  if (view.type === 'content_detail') {
    const { contentId, poolId } = view;
    const pool = pools.find(p => p.id === poolId);
    
    // Mock detailed data
    const contentData = {
      id: contentId,
      title: '2024年全球半导体市场展望：国产替代进程加速',
      abstract: '随着全球半导体产业链的深度调整，2024年中国半导体市场正迎来前所未有的国产替代新高潮。从制程技术到材料装备，国内企业在压力中求突破...',
      account: '行业资讯站',
      source: '自媒体抓取',
      publishTime: '2024-11-13 14:30:00',
      hitTime: '2024-11-13 15:00:22',
      status: '直出成功',
      channel: '今日头条',
      platform: '头条开放平台',
      author: '张三',
      category: '科技/半导体',
      tags: ['半导体', '国产替代', '2024展望', '芯片'],
      originalUrl: 'https://example.com/article/12345',
      body: `
        <p>2024年被视为全球半导体行业复苏的关键年。中国作为全球最大的集成电路消费市场，在外部技术封锁与内部产业升级的双重驱动下，国产化替代已从被动选择转向主动突破。</p>
        <p><strong>一、制程工艺的持续演进</strong></p>
        <p>国内顶尖代工厂在成熟制程领域的良率显著提升，28nm及以上工艺已实现大规模量产，并广泛应用于工业控制、汽车电子等核心领域。</p>
        <p><strong>二、设备与材料的国产化突围</strong></p>
        <p>在核心光刻设备及高纯电子特气方面，国内企业研发进度超出市场预期，部分环节已开始进入国际大厂供应链。</p>
        <p><strong>三、未来挑战与机遇</strong></p>
        <p>虽然成绩显著，但在先进制程与EDA软工具领域，我们仍面临较大鸿沟。加强基础科学研究与产学研深度融合，将是下半场的重中之重。</p>
      `
    };

    return (
      <div className="flex flex-col h-full bg-[#F5F7F9]">
        {/* Header */}
        <div className="bg-white border-b border-[#F0F0F0] px-8 py-4 flex items-center justify-between shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView({ type: 'hits_list', poolId })}
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000073]"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-px h-6 bg-[#F5F5F5] mx-2" />
            <div>
              <div className="flex items-center gap-2">
                <FileText className="text-[#1677FF]" size={18} />
                <h2 className="text-[18px] font-black text-[#000000D9]">内容详情</h2>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-white border border-[#F0F0F0] text-[#00000073] rounded-[8px] text-[12px] font-bold hover:bg-[#FAFAFA] transition-all flex items-center gap-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                查看原文
             </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8">
            {/* Left Column: Content */}
            <div className="col-span-2 space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="card-base bg-white p-10 space-y-8">
                <h1 className="text-3xl font-black text-[#000000D9] leading-tight">
                  {contentData.title}
                </h1>
                
                <div className="flex flex-wrap gap-2">
                  {contentData.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-[#F5F5F5] text-[#00000073] rounded-[6px] text-[10px] font-black uppercase tracking-widest hover:bg-[#E6F4FF] hover:text-[#1677FF] transition-all cursor-default">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="w-full h-px bg-[#FAFAFA]" />

                <div className="prose prose-slate max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: contentData.body }} className="text-[#00000073] leading-relaxed text-[14px]" />
                </div>
              </div>
            </div>

            {/* Right Column: Meta Info */}
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="card-base bg-white overflow-hidden">
                <div className="bg-[#FAFAFA]/80 px-6 py-4 border-b border-[#F0F0F0]">
                  <h3 className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">稿件基本信息</h3>
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">唯一识别码</p>
                      <p className="text-[12px] font-mono font-bold text-[#000000D9] tracking-tighter">{contentData.id}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">作者</p>
                        <p className="text-[12px] font-bold text-[#000000D9]">{contentData.author}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">分类</p>
                        <p className="text-[12px] font-bold text-[#000000D9]">{contentData.category}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">账号 / 信源 / 来源</p>
                      <div className="flex items-center gap-2">
                        <p className="text-[12px] font-black text-[#000000D9]">{contentData.account}</p>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#E6F4FF] text-[#1677FF] rounded font-black uppercase tracking-tighter">信源: 行业资讯站</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#F5F5F5] text-[#00000073] rounded font-black uppercase tracking-tighter">来源: 头条官方API</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">发布时间</p>
                      <p className="text-[12px] font-mono font-bold text-[#00000073]">{contentData.publishTime}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-base bg-white overflow-hidden border-blue-100 ring-4 ring-blue-50/50">
                <div className="bg-[#E6F4FF]/50 px-6 py-4 border-b border-blue-100">
                  <h3 className="text-[10px] font-black text-[#1677FF] uppercase tracking-widest">命中聚合详情</h3>
                </div>
                <div className="p-6 space-y-6">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">命中内容池</p>
                      <div className="flex items-center gap-2">
                        <Layers size={14} className="text-[#1677FF]" />
                        <p className="text-[12px] font-black text-[#000000D9]">{pool?.name}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">聚合处理逻辑</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-blue-100 text-[#1677FF] rounded text-[10px] font-black uppercase tracking-tighter">{contentData.status}</span>
                        <ArrowRight size={12} className="text-slate-300" />
                        <span className="text-[12px] font-bold text-[#00000073]">{contentData.channel}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">命中流水时间</p>
                      <p className="text-[12px] font-mono font-bold text-[#00000073]">{contentData.hitTime}</p>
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

  // --- Source Report View ---
  if (view.type === 'source_report') {
    const { sourceId, poolId } = view;
    const pool = pools.find(p => p.id === poolId);
    
    // Mock source info (matching the mock data in hits_list)
    const mockSources = [
      { id: '1', name: '今日头条官方', accountName: '头条官方号', platform: '今日头条', hits: 156, lastHit: '2024-11-13 15:00:22', status: '运行中' },
      { id: '2', name: '行业资讯站', accountName: '深度观察者', platform: '各大平台', hits: 89, lastHit: '2024-11-13 14:45:10', status: '运行中' },
      { id: '3', name: 'AI医疗周刊', accountName: '医疗AI速递', platform: '微信', hits: 45, lastHit: '2024-11-13 14:20:05', status: '运行中' },
      { id: '4', name: '航天爱好者', accountName: '星际探索家', platform: '社交媒体', hits: 32, lastHit: '2024-11-13 13:55:40', status: '异常' },
      { id: '5', name: '电商内参', accountName: '大卖内镜', platform: '多渠道', hits: 12, lastHit: '2024-11-13 13:30:15', status: '已暂停' },
    ];
    
    const source = mockSources.find(s => s.id === sourceId) || mockSources[0];

    const trendData = [
      { date: '11-07', hits: 12 },
      { date: '11-08', hits: 18 },
      { date: '11-09', hits: 15 },
      { date: '11-10', hits: 25 },
      { date: '11-11', hits: 42 },
      { date: '11-12', hits: 38 },
      { date: '11-13', hits: source.hits },
    ];

    const categoryData = [
      { name: '科技', value: 45 },
      { name: '财经', value: 25 },
      { name: '社会', value: 15 },
      { name: '娱乐', value: 10 },
      { name: '其他', value: 5 },
    ];

    return (
      <div className="flex flex-col h-full bg-[#F5F7F9]">
        {/* Header */}
        <div className="bg-white border-b border-[#F0F0F0] px-8 py-4 flex items-center justify-between shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView({ type: 'hits_list', poolId })}
              className="p-2 hover:bg-[#F5F5F5] rounded-[8px] transition-all text-[#00000073]"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-px h-6 bg-[#F5F5F5] mx-2" />
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="text-[#1677FF]" size={18} />
                <h2 className="text-[18px] font-black text-[#000000D9]">命中趋势分析报告</h2>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-[#1677FF] text-white rounded-[8px] text-[12px] font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
                <Download size={14} /> 导出分析报告
             </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
            {/* Top Cards */}
            <div className="grid grid-cols-4 gap-6">
              <div className="card-base bg-white p-6">
                <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">信源名称</p>
                <p className="text-[18px] font-black text-[#000000D9]">{source.name}</p>
                <div className="mt-2 flex items-center gap-2">
                   <span className="text-[10px] font-black text-[#00000040] uppercase px-1.5 py-0.5 bg-[#F5F5F5] rounded">{source.accountName}</span>
                   <span className="text-[10px] font-black text-[#00000040] uppercase px-1.5 py-0.5 bg-[#F5F5F5] rounded">{source.platform}</span>
                </div>
              </div>
              <div className="card-base bg-white p-6">
                <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">累计命中</p>
                <p className="text-3xl font-black text-[#1677FF]">{source.hits.toLocaleString()}</p>
                <p className="text-[10px] text-[#52C41A] font-bold mt-1">较昨日 +12% ↑</p>
              </div>
              <div className="card-base bg-white p-6">
                <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">最后命中时间</p>
                <p className="text-[14px] font-mono font-bold text-[#000000D9] mt-2">{source.lastHit}</p>
                <p className="text-[10px] text-[#00000040] font-medium mt-1">即时响应正常</p>
              </div>
              <div className="card-base bg-white p-6">
                <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">信源状态</p>
                <div className="mt-2 text-[18px] font-black">
                  <span className={cn(
                    "px-3 py-1 rounded-[6px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border",
                    source.status === '运行中' ? "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]" : 
                    source.status === '已暂停' ? "bg-[#FAFAFA] text-[#00000073] border-[#F0F0F0]" : "bg-[#FFF2F0] text-[#FF4D4F] border-[#FFCCC7]"
                  )}>
                    {source.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Trend Chart */}
            <div className="card-base bg-white p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-[14px] font-black text-[#000000D9] uppercase tracking-tight">近 7 日命中趋势</h3>
                  <p className="text-[12px] text-[#00000040] mt-1 font-medium">数据采集频率：每15分钟/次</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-[#F5F5F5] text-[#00000073] rounded-[6px] text-[12px] font-bold">按天</button>
                  <button className="px-3 py-1 bg-white border border-[#F0F0F0] text-[#00000040] rounded-[6px] text-[12px] font-bold hover:bg-[#FAFAFA] transition-all">按时</button>
                </div>
              </div>
              
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorHits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                    />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="hits" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorHits)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bottom Analysis */}
            <div className="grid grid-cols-2 gap-8">
              <div className="card-base bg-white p-8">
                <h3 className="text-[14px] font-black text-[#000000D9] uppercase tracking-tight mb-6">内容分类占比</h3>
                <div className="space-y-4">
                  {categoryData.map((cat, idx) => (
                    <div key={cat.name} className="space-y-2">
                       <div className="flex justify-between items-center text-[12px] font-bold">
                         <span className="text-[#00000073]">{cat.name}</span>
                         <span className="text-[#000000D9]">{cat.value}%</span>
                       </div>
                       <div className="w-full h-2 bg-[#FAFAFA] rounded-full overflow-hidden">
                         <div 
                           className={cn("h-full rounded-full transition-all duration-1000", idx === 0 ? "bg-[#1677FF]" : "bg-[#E8E8E8]")} 
                           style={{ width: `${cat.value}%` }} 
                         />
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-base bg-white p-8">
                <h3 className="text-[14px] font-black text-[#000000D9] uppercase tracking-tight mb-6">活跃时段热力</h3>
                <div className="grid grid-cols-12 gap-2">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="space-y-1 text-center">
                      <div className={cn(
                        "aspect-square rounded shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]",
                        i >= 9 && i <= 18 ? "bg-[#1677FF]/80" : 
                        i >= 19 && i <= 22 ? "bg-blue-400/40" : "bg-[#F5F5F5]"
                      )} />
                      <span className="text-[8px] font-black text-slate-300">{i}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
                  <div className="flex gap-2">
                     <Info size={14} className="text-[#1677FF] shrink-0" />
                     <p className="text-[10px] text-[#00000073] font-medium leading-relaxed">
                       信源活跃高峰集中在 <span className="text-[#1677FF] font-bold">09:00 - 18:00</span>。命中质量评分较高，建议维持高频采集策略。
                     </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-[#F5F7F9]">
      {/* Main Content Area */}
      <div className="flex-1 p-8 space-y-8 overflow-y-auto pb-24">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#000000D9] tracking-tight flex items-center gap-3">
              内容聚合配置
            </h1>
            <p className="text-[14px] text-[#00000040] mt-2 font-medium">
              通过规则将采集处理后的内容自动归入不同内容池，实现自动化精细化分发。
            </p>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00000040]" size={18} />
              <input 
                type="text"
                placeholder="搜索内容池名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-12 pr-4 bg-white border border-[#F0F0F0] rounded-[8px] text-[14px] font-medium focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] outline-none transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-300 hover:text-[#00000073] transition-all"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <div className="flex gap-3 shrink-0">
              {clipboard?.type === 'pool' && (
                <button 
                  onClick={pastePool}
                  className="px-5 py-2.5 rounded-[8px] border border-blue-200 bg-[#E6F4FF] text-[#1677FF] font-bold text-[14px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:bg-blue-100 transition-all flex items-center justify-center gap-2 animate-in slide-in-from-right-4"
                >
                  <ClipboardCheck size={18} /> 粘贴内容池
                </button>
              )}
              <button 
                onClick={addPool}
                className="px-5 py-2.5 rounded-[8px] border border-[#F0F0F0] bg-white text-[#00000073] font-bold text-[14px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:bg-[#FAFAFA] transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} /> 新建内容池
              </button>
            </div>
          </div>
        </div>

        {/* Content Pools List */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {pools.filter(pool => pool.name.toLowerCase().includes(searchQuery.toLowerCase())).map((pool) => (
              <motion.div 
                key={pool.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedPoolId(pool.id)}
                className={cn(
                  "bg-white border rounded-[32px] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] cursor-pointer relative overflow-hidden",
                  selectedPoolId === pool.id ? "ring-2 ring-[#1677FF] border-blue-100" : "border-[#F0F0F0]",
                  !pool.enabled && "bg-[#FAFAFA]/50 border-[#F0F0F0]"
                )}
              >
                {/* Active Indicator */}
                {selectedPoolId === pool.id && (
                  <div className="absolute top-0 right-0 p-1">
                    <div className="w-2 h-2 rounded-full bg-[#1677FF] shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  </div>
                )}
                {/* Pool Header */}
                <div className="p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50">
                  <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => togglePool(pool.id)}>
                    <div className={cn(
                      "w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] flex items-center justify-center shadow-inner shrink-0",
                      pool.enabled ? "bg-blue-100 text-[#1677FF]" : "bg-[#E8E8E8] text-[#00000040]"
                    )}>
                      <Layers size={24} />
                    </div>
                    <div className="space-y-1 flex-1 overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <input 
                          type="text"
                          value={pool.name}
                          onChange={(e) => updatePoolName(pool.id, e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          placeholder="内容池名称"
                          className="font-bold text-[#000000D9] bg-transparent border-b border-transparent hover:border-[#D9D9D9] focus:border-[#1677FF] focus:bg-white px-1 outline-none transition-all placeholder:text-slate-300 w-full sm:w-auto sm:min-w-[150px]"
                        />
                        <div className="flex items-center gap-2">
                          <div 
                            className="flex items-center bg-[#F5F5F5] p-0.5 rounded-[6px]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button 
                              onClick={() => updatePoolAuditMethod(pool.id, '人审')}
                              className={cn(
                                "px-2 py-0.5 text-[9px] font-black rounded-[6px] transition-all",
                                pool.auditMethod === '人审' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000040] hover:text-[#00000073]"
                              )}
                            >
                              人审
                            </button>
                            <button 
                              onClick={() => updatePoolAuditMethod(pool.id, '直出')}
                              className={cn(
                                "px-2 py-0.5 text-[9px] font-black rounded-[6px] transition-all",
                                pool.auditMethod === '直出' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000040] hover:text-[#00000073]"
                              )}
                            >
                              直出
                            </button>
                          </div>
                        </div>
                      </div>
                      <input 
                        type="text"
                        value={pool.desc}
                        onChange={(e) => updatePoolDesc(pool.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        placeholder="尚未添加描述"
                        className="text-[12px] text-[#00000040] font-medium bg-transparent border-b border-transparent hover:border-[#D9D9D9] focus:border-[#1677FF] focus:bg-white px-1 w-full outline-none transition-all placeholder:text-slate-200 truncate"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-6 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 border-[#F0F0F0]">
                    <div className="flex items-center gap-4 shrink-0">
                      <div 
                        className="cursor-pointer group/hits"
                        onClick={(e) => {
                          e.stopPropagation();
                          setView({ type: 'hits_list', poolId: pool.id });
                        }}
                      >
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5 group-hover/hits:text-[#1677FF] transition-colors">近24H命中</p>
                        <p className="text-[18px] font-black text-[#000000D9] leading-none group-hover/hits:text-[#1677FF] transition-colors">
                          {pool.stats.hits24h.toLocaleString()} <span className="text-[10px] text-[#00000040] font-bold uppercase tracking-tight">条</span>
                        </p>
                      </div>
                      <div className="relative group/tooltip">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setView({ type: 'stats', poolId: pool.id });
                          }}
                          className="p-2 text-[#00000040] hover:text-[#1677FF] bg-[#FAFAFA] rounded-[8px] transition-all"
                        >
                          <Eye size={20} className="hover:scale-110 transition-transform" />
                        </button>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all whitespace-nowrap z-50">
                          查看汇总统计
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <div className="relative group/tooltip">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            // 点击此按钮后，只复制当前内容池的规则，其他内容不复制
                            copyPoolToClipboard(pool.id);
                          }}
                          className="p-2 text-[#00000040] hover:text-indigo-600 hover:bg-indigo-50 transition-all rounded-[8px]"
                        >
                          <Copy size={16} />
                        </button>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all whitespace-nowrap z-50">
                          复制到剪贴板
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
                        </div>
                      </div>

                      <div className="relative group/tooltip">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(pool.id);
                          }}
                          className="p-2 text-[#00000040] hover:text-[#FF4D4F] hover:bg-[#FFF2F0] transition-all rounded-[8px]"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all whitespace-nowrap z-50">
                          删除该池
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
                        </div>
                      </div>

                      <div className="w-px h-4 bg-[#F5F5F5] mx-0.5" />

                      <div className="relative group/tooltip">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePool(pool.id);
                          }}
                          className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-[#E6F4FF] transition-all rounded-[8px]"
                        >
                          {pool.isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all whitespace-nowrap z-50">
                          {pool.isExpanded ? '收起详情' : '展开详情'}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pool Expanded Body */}
                <AnimatePresence>
                  {pool.isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-[#F8FAFC]/50"
                    >
                      <div className="p-8 space-y-8">
                        {/* Summary Logic Banner */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div className="flex items-center gap-4 bg-white/80 border border-[#F0F0F0] p-4 rounded-[12px] h-full">
                            <div className="w-10 h-10 rounded-full bg-[#E6F4FF] flex items-center justify-center text-[#1677FF] shrink-0">
                              <Info size={20} />
                            </div>
                            <div className="text-[14px] font-medium text-[#00000073]">
                               当内容满足 <span className="font-black text-[#1677FF]">【规则1】</span>
                               {pool.rules.length > 1 && <> 或者 <span className="font-black text-[#1677FF]">【规则2】</span></>} 时，将进入该内容池进行分发。
                            </div>
                          </div>

                          <div className="bg-white/80 border border-[#F0F0F0] p-4 rounded-[12px]">
                             <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                  <Globe className="text-[#52C41A]" size={16} />
                                  <span className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">分发目标渠道</span>
                                </div>
                                <div className="relative group/add">
                                   <button className="text-[9px] font-black text-[#52C41A] hover:underline uppercase tracking-widest leading-none">添加渠道</button>
                                   <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#F0F0F0] rounded-[8px] shadow-2xl p-2 opacity-0 invisible group-hover/add:opacity-100 group-hover/add:visible transition-all z-50">
                                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-2 px-2">可用渠道</p>
                                      <div className="space-y-1">
                                         {AVAILABLE_CHANNELS.filter(ac => !pool.distributionChannels.find(pc => pc.id === ac.id)).map(ac => (
                                           <button 
                                             key={ac.id}
                                             onClick={() => addChannelToPool(pool.id, ac)}
                                             className="w-full text-left px-2 py-1.5 hover:bg-[#FAFAFA] rounded-[6px] text-[12px] font-bold text-[#00000073] flex items-center justify-between"
                                           >
                                             {ac.name}
                                             <Plus size={10} />
                                           </button>
                                         ))}
                                         {AVAILABLE_CHANNELS.filter(ac => !pool.distributionChannels.find(pc => pc.id === ac.id)).length === 0 && (
                                           <p className="text-[10px] text-[#00000040] italic px-2">已添加所有可用渠道</p>
                                         )}
                                      </div>
                                   </div>
                                </div>
                             </div>
                             <div className="flex flex-wrap gap-2">
                                {pool.distributionChannels.map(channel => (
                                  <div key={channel.id} className="flex items-center gap-2 pl-3 pr-2 py-1.5 bg-[#F6FFED] border border-[#B7EB8F] rounded-[8px] group/chip animate-in zoom-in-95">
                                     <span className="text-[12px] font-black text-[#52C41A]">{channel.name}</span>
                                     <button 
                                       onClick={() => removeChannelFromPool(pool.id, channel.id)}
                                       className="p-1 hover:bg-emerald-100 rounded-[6px] text-emerald-400 hover:text-[#52C41A] transition-colors"
                                     >
                                        <X size={12} />
                                     </button>
                                  </div>
                                ))}
                                {pool.distributionChannels.length === 0 && (
                                   <div className="text-[12px] font-medium text-[#00000040] italic py-1">未添加分发渠道</div>
                                )}
                             </div>
                          </div>
                        </div>

                        {/* Rules List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                          {pool.rules.map((rule, idx) => (
                            <div key={rule.id} className="relative">
                              <div 
                                onClick={() => setView({ type: 'detail', poolId: pool.id, ruleId: rule.id })}
                                className={cn(
                                  "h-full bg-white border border-[#F0F0F0] rounded-3xl p-6 relative shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden cursor-pointer",
                                  !rule.enabled && "opacity-60 grayscale-[0.5]"
                                )}
                              >
                                {/* Visual Accent */}
                                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600" />
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#E6F4FF]/50 rounded-full blur-2xl group-hover:bg-blue-100/50 transition-colors" />
                                
                                <div className="flex justify-between items-start mb-6 relative z-10">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <div className="w-6 h-6 rounded-[6px] bg-slate-900 flex items-center justify-center text-[10px] font-black text-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                                        {idx + 1}
                                      </div>
                                      <h4 className="text-[16px] font-black text-[#000000D9]">{rule.name}</h4>
                                      <span className="text-[9px] font-black bg-[#E6F4FF] text-[#1677FF] px-1.5 py-0.5 rounded uppercase tracking-tighter">聚合规则</span>
                                    </div>
                                    <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest">包含 {rule.conditions.length} 个过滤逻辑条件</p>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        copyRuleToClipboard(pool.id, rule.id);
                                      }}
                                      className="p-1.5 text-slate-300 hover:text-indigo-500 transition-all rounded-[6px] relative z-20"
                                    >
                                      <Copy size={16} />
                                    </button>
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleRuleStatus(pool.id, rule.id);
                                      }}
                                      className={cn(
                                        "w-9 h-5 rounded-full transition-all relative z-20 flex items-center px-0.5",
                                        rule.enabled ? "bg-[#1677FF]" : "bg-[#00000040]"
                                      )}
                                    >
                                      <motion.div 
                                        animate={{ x: rule.enabled ? 16 : 0 }}
                                        className="w-4 h-4 bg-white rounded-full shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]"
                                      />
                                    </button>
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setConfirmDeleteRule({ poolId: pool.id, ruleId: rule.id });
                                      }}
                                      className="p-1.5 text-slate-300 hover:text-[#FF4D4F] transition-all rounded-[6px] relative z-20"
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </div>

                                <div className="bg-[#FAFAFA]/80 rounded-[12px] p-4 border border-[#F0F0F0] mb-6 min-h-[80px]">
                                  <p className="text-[12px] font-bold text-[#00000073] leading-relaxed italic line-clamp-3">
                                    “{ruleToHuman(rule)}”
                                  </p>
                                </div>

                                <div className="flex items-center justify-end">
                                  <div className="flex items-center gap-2 text-[#1677FF] font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span>详情配置</span>
                                    <ChevronRight size={14} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                          
                           {/* Inline Add Rule Placeholder */}
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 col-span-full">
                            <button 
                              onClick={() => addRule(pool.id)}
                              className="h-24 border-2 border-dashed border-[#F0F0F0] rounded-3xl flex items-center justify-center gap-3 text-[#00000040] hover:border-[#1677FF] hover:text-[#1677FF] hover:bg-[#E6F4FF]/30 transition-all group"
                            >
                              <div className="w-8 h-8 rounded-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-[#F0F0F0] flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Plus size={18} />
                              </div>
                              <span className="text-[14px] font-bold">新增聚合规则 (OR)</span>
                            </button>
                            
                            {clipboard?.type === 'rule' && (
                              <button 
                                onClick={() => pasteRule(pool.id)}
                                className="h-24 border-2 border-dashed border-indigo-200 bg-indigo-50/20 rounded-3xl flex items-center justify-center gap-3 text-indigo-400 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all group animate-in zoom-in-95"
                              >
                                <div className="w-8 h-8 rounded-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] border border-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform text-indigo-500">
                                  <ClipboardList size={18} />
                                </div>
                                <span className="text-[14px] font-bold">粘贴已复制规则</span>
                              </button>
                            )}
                           </div>
                         </div>

                        {/* Add Rule Button Area */}
                        <div className="flex justify-center pt-4 border-t border-[#F0F0F0]">
                          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                            当前内容池共有 {pool.rules.length} 条生效规则
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Constant Footer Actions */}
                <div className="px-8 py-5 bg-[#FAFAFA]/50 border-t border-[#F0F0F0] flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-[#00000040]">
                      <Calendar size={14} />
                      <span>创建时间: {pool.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#00000073]">
                      <Save size={14} className="text-[#1677FF]" />
                      <span>最后保存: {pool.lastSavedAt}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {dirtyPools.has(pool.id) && (
                      <button 
                        onClick={() => setConfirmCancelId(pool.id)}
                        disabled={savingPoolId === pool.id}
                        className="px-6 py-2 rounded-[8px] bg-white border border-[#F0F0F0] text-[#00000073] font-bold text-[12px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:bg-[#F5F5F5] transition-all animate-in fade-in zoom-in-95 disabled:opacity-50"
                      >
                        取消
                      </button>
                    )}
                    <button 
                      onClick={() => handleSavePool(pool.id)}
                      disabled={savingPoolId === pool.id || !dirtyPools.has(pool.id)}
                      className={cn(
                        "px-6 py-2 rounded-[8px] font-bold text-[12px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] transition-all flex items-center gap-2",
                        !dirtyPools.has(pool.id) 
                          ? "bg-[#F5F5F5] text-[#00000040] cursor-not-allowed shadow-none" 
                          : "bg-slate-900 text-white shadow-slate-900/10 hover:bg-black"
                      )}
                    >
                       {savingPoolId === pool.id ? (
                         <>
                           <RotateCw className="animate-spin" size={14} />
                           保存中...
                         </>
                       ) : !dirtyPools.has(pool.id) ? (
                         <>
                           <CheckCircle2 size={14} />
                           已是最新
                         </>
                       ) : (
                         <>
                           <Save size={14} />
                           保存池配置
                         </>
                       )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {pools.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-[#F0F0F0] rounded-3xl">
              <div className="w-20 h-20 bg-[#FAFAFA] rounded-full flex items-center justify-center text-slate-300 mb-6">
                <Layers size={40} />
              </div>
              <h3 className="text-xl font-bold text-[#000000D9]">暂无内容池配置</h3>
              <p className="text-[#00000040] mt-2 max-w-sm text-center font-medium">您可以尝试新建一个内容池，并通过添加规则，把符合条件的内容自动归入对应区域。</p>
              <button 
                onClick={addPool}
                className="mt-8 px-8 py-3 rounded-[12px] bg-[#1677FF] text-white font-bold text-[14px] shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                <Plus size={18} /> 开始配置第一个内容池
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Preview & Test */}
      <div className="w-[380px] border-l border-[#F0F0F0] bg-white p-8 space-y-8 flex flex-col h-full overflow-y-auto">
        {/* Statistics Area */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest border-l-4 border-[#1677FF] pl-3">
            命中预估 ({pools.find(p => p.id === selectedPoolId)?.name || '全量内容池'})
          </h4>
          <div className="p-6 bg-[#FAFAFA] rounded-3xl space-y-1">
            <p className="text-3xl font-black text-[#000000D9] tracking-tighter">
              {(() => {
                const pool = pools.find(p => p.id === selectedPoolId);
                if (pool) return pool.stats.hits24h.toLocaleString();
                const total = pools.reduce((sum, p) => sum + p.stats.hits24h, 0);
                return total > 0 ? total.toLocaleString() : '2,075';
              })()} 
              <span className="text-[12px] text-[#00000040] font-bold uppercase tracking-tight ml-1">条/24h</span>
            </p>
            <p className="text-[11px] text-[#00000040] font-medium leading-relaxed">
              根据当前{selectedPoolId ? '该内容池' : '全平台'}已发布的规则，全平台约有 <span className="text-[#1677FF] font-bold">{selectedPoolId ? '12.4%' : '18.5%'}</span> 的内容符合分发链路。
            </p>
          </div>
        </div>

        {/* Real-time Test Area */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest border-l-4 border-emerald-500 pl-3">命中快速测试</h4>
          <div className="space-y-3">
             <div className="relative">
                <Beaker size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" />
                <input 
                  type="text" 
                  value={testInput}
                  onChange={(e) => {
                    setTestInput(e.target.value);
                    setSimulationResult(null);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSimulate()}
                  placeholder="输入内容标题、ID 或正文片段..." 
                  className="w-full h-11 pl-10 pr-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] text-[14px] focus:border-emerald-500 outline-none transition-all placeholder:text-slate-300"
                />
             </div>
             <button 
               onClick={handleSimulate}
               disabled={isSimulating || !testInput.trim()}
               className="w-full py-3 bg-[#F6FFED] text-[#52C41A] font-bold text-[14px] rounded-[8px] border border-[#B7EB8F] hover:bg-emerald-100 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
             >
                {isSimulating ? (
                  <RotateCw className="animate-spin" size={16} />
                ) : (
                  <Play size={16} />
                )}
                {isSimulating ? '模拟运行中...' : '运行命中模拟'}
             </button>
          </div>
          {simulationResult && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="p-4 bg-[#F6FFED]/50 rounded-[12px] border border-dashed border-[#B7EB8F] flex items-start gap-3"
             >
                <CheckCircle2 size={18} className="text-[#52C41A] shrink-0 mt-0.5" />
                <div>
                   <p className="text-[12px] font-bold text-emerald-800">成功命中：{simulationResult.pool}</p>
                   <p className="text-[10px] text-[#52C41A] mt-1">命中规则：{pools.find(p => p.id === selectedPoolId)?.rules[0].name || '基础聚合规则'}</p>
                </div>
             </motion.div>
          )}
        </div>

        {/* Sample Content List */}
        <div className="space-y-4 flex-1">
          <div className="flex justify-between items-center">
            <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest border-l-4 border-indigo-500 pl-3">
              {selectedPoolId ? `【${pools.find(p => p.id === selectedPoolId)?.name}】` : ''}命中示例 (Top 5)
            </h4>
            <button 
              onClick={() => selectedPoolId && setView({ type: 'stats', poolId: selectedPoolId })}
              className="text-[9px] font-black text-indigo-500 hover:underline uppercase tracking-widest leading-none"
            >
              管理全部
            </button>
          </div>
          <div className="space-y-3">
            {(selectedPoolId === 'pool-2' ? [
              { id: 1, title: '货币政策新转向：降准预期升温', source: '财新网', type: '快讯' },
              { id: 2, title: '2024 一季度财政收支数据深度拆解', source: '第一财经', type: '文章' },
              { id: 3, title: '全球外汇市场波动：人民币韧性显现', source: '华尔街见闻', type: '分析' },
              { id: 4, title: '国新办发布会：高水平对外开放政策', source: '新华社', type: '直播' },
              { id: 5, title: '股市周评：政策面利好频出 信心修复', source: '证监会发布', type: '公告' },
            ] : [
              { id: 1, title: '2024 AI 趋势报告：大模型与产业深耕', source: '36氪', type: '文章' },
              { id: 2, title: '百川智能创始人王小川：AI 的尽头是智慧', source: '钛媒体', type: '文章' },
              { id: 3, title: '宏观经济发布会重点：数字化转型升级', source: '凤凰财经', type: '文章' },
              { id: 4, title: 'AI 绘画与设计的未来：生产力变革', source: '数码实验室', type: '图文' },
              { id: 5, title: '国产芯片算力攻坚战：关键指标解析', source: '科技观察实录', type: '文章' },
            ]).map((item) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item.id * 0.05 }}
                className="p-4 bg-white border border-slate-50 rounded-[12px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all group cursor-pointer"
              >
                 <div className="flex justify-between items-start mb-2">
                    <span className="px-1.5 py-0.5 bg-[#F5F5F5] text-[#00000073] text-[9px] font-black uppercase tracking-tighter rounded">{item.type}</span>
                    <span className="text-[10px] text-[#00000040] font-bold">{item.source}</span>
                 </div>
                 <h5 className="text-[12px] font-bold text-[#000000D9] line-clamp-2 leading-relaxed group-hover:text-[#1677FF] transition-colors">
                   {item.title}
                 </h5>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tips Footer */}
        <div className="p-4 bg-[#E6F4FF]/50 rounded-[12px] border border-blue-100 space-y-2">
           <div className="flex items-center gap-2 text-[#1677FF] font-bold text-[10px]">
              <HelpCircle size={14} /> 推荐规则建议
           </div>
           <p className="text-[10px] text-[#1677FF]/70 leading-relaxed font-medium">
             系统检测到当前有 230 条内容未命中任何池子，建议根据“信源标签”增加【行业深度】池。
           </p>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {confirmDeleteId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDeleteId(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-[#FFF2F0] rounded-full flex items-center justify-center text-[#FF4D4F] mx-auto">
                  <AlertCircle size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#000000D9]">确认删除内容池？</h3>
                  <p className="text-[14px] text-[#00000073] font-medium leading-relaxed">
                    此操作将永久移除 <span className="text-[#000000D9] font-bold">{pools.find(p => p.id === confirmDeleteId)?.name}</span> 及其关联的所有聚合规则，不可恢复。
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => deletePool(confirmDeleteId)}
                    className="w-full py-4 bg-[#FF4D4F] text-white font-black text-[14px] rounded-[12px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-rose-200 hover:bg-[#FF4D4F] transition-all"
                  >
                    确认永久删除
                  </button>
                  <button 
                    onClick={() => setConfirmDeleteId(null)}
                    className="w-full py-4 bg-[#F5F5F5] text-[#00000073] font-black text-[14px] rounded-[12px] hover:bg-[#E8E8E8] transition-all"
                  >
                    取消
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Audit Method Change Confirmation Modal */}
      <AnimatePresence>
        {auditChangeRequest && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuditChangeRequest(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-[#E6F4FF] rounded-full flex items-center justify-center text-[#1677FF] mx-auto">
                  <RotateCw size={40} className="animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#000000D9]">切换审核方式</h3>
                  <p className="text-[14px] text-[#00000073] font-medium leading-relaxed">
                    确认将内容池 <span className="text-[#000000D9] font-bold">{pools.find(p => p.id === auditChangeRequest.poolId)?.name}</span> 的审核方式切换为 <span className="text-[#1677FF] font-bold">【{auditChangeRequest.method}】</span>？
                  </p>
                  {auditChangeRequest.method === '直出' && (
                    <p className="text-[10px] text-[#FA8C16] bg-[#FFFBE6] p-2 rounded-[6px] font-bold">注意：切换为直出后，符合规则的稿件将跳过人工审核直接分发。</p>
                  )}
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={confirmAuditMethodChange}
                    className="w-full py-4 bg-[#1677FF] text-white font-black text-[14px] rounded-[12px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)] hover:bg-blue-700 transition-all"
                  >
                    确认切换
                  </button>
                  <button 
                    onClick={() => setAuditChangeRequest(null)}
                    className="w-full py-4 bg-[#F5F5F5] text-[#00000073] font-black text-[14px] rounded-[12px] hover:bg-[#E8E8E8] transition-all"
                  >
                    取消
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Rule Deletion Confirmation Modal */}
      <AnimatePresence>
        {confirmDeleteRule && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDeleteRule(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-[#FFF2F0] rounded-full flex items-center justify-center text-[#FF4D4F] mx-auto">
                  <Trash2 size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#000000D9]">确认删除规则</h3>
                  <p className="text-[14px] text-[#00000073] font-medium leading-relaxed">
                    确认要删除聚合规则 <span className="text-[#000000D9] font-bold">【{pools.find(p => p.id === confirmDeleteRule.poolId)?.rules.find(r => r.id === confirmDeleteRule.ruleId)?.name}】</span> 吗？此操作不可撤销。
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => deleteRule(confirmDeleteRule.poolId, confirmDeleteRule.ruleId)}
                    className="w-full py-4 bg-[#FF4D4F] text-white font-black text-[14px] rounded-[12px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-rose-200 hover:bg-rose-700 transition-all"
                  >
                    确认删除
                  </button>
                  <button 
                    onClick={() => setConfirmDeleteRule(null)}
                    className="w-full py-4 bg-[#F5F5F5] text-[#00000073] font-black text-[14px] rounded-[12px] hover:bg-[#E8E8E8] transition-all"
                  >
                    取消
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cancel Confirmation Modal */}
      <AnimatePresence>
        {confirmCancelId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmCancelId(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-[#FFFBE6] rounded-full flex items-center justify-center text-[#FA8C16] mx-auto">
                  <AlertCircle size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#000000D9]">确认取消修改？</h3>
                  <p className="text-[14px] text-[#00000073] font-medium leading-relaxed">
                    当前内容池 <span className="text-[#000000D9] font-bold">【{pools.find(p => p.id === confirmCancelId)?.name}】</span> 有未保存的修改，取消后所有更改将丢失。
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => handleCancelChanges(confirmCancelId)}
                    className="w-full py-4 bg-[#FA8C16] text-white font-black text-[14px] rounded-[12px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-amber-200 hover:bg-[#FA8C16] transition-all"
                  >
                    确认放弃修改
                  </button>
                  <button 
                    onClick={() => setConfirmCancelId(null)}
                    className="w-full py-4 bg-[#F5F5F5] text-[#00000073] font-black text-[14px] rounded-[12px] hover:bg-[#E8E8E8] transition-all"
                  >
                    继续编辑
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 100, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] max-w-sm w-full bg-slate-900 text-white p-4 rounded-[12px] shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              toast.type === 'success' ? "bg-[#52C41A] text-white" : "bg-[#1677FF] text-white"
            )}>
              {toast.type === 'success' ? <CheckCircle2 size={16} /> : <Info size={16} />}
            </div>
            <p className="text-[14px] font-bold truncate">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
