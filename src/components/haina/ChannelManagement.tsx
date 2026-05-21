import React, { useState, useMemo, useEffect } from 'react';
import { 
  CheckCircle, AlertCircle, XCircle, Code, Edit2, 
  ChevronRight, ChevronDown, ChevronUp, Copy, Play, Save, 
  ArrowLeft, FileJson, AlertTriangle, Check, Upload, Hash, FileText, AlignLeft, Calendar, Link as LinkIcon, Image, Clock, Smartphone,
  Monitor, Plus, X, List, History, Download, AlignJustify
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// --- AntD Like Base Components ---
const Button = ({ children, type = 'default', size = 'default', className, onClick, disabled, icon }: any) => {
  const heights: any = {
    small: "h-6 px-2 text-[12px]",
    default: "h-8 px-4 text-[14px]",
    large: "h-10 px-4 text-[16px]"
  };
  const base = "inline-flex items-center justify-center gap-2 rounded-[6px] transition-all whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";
  const types: any = {
    primary: "bg-[#1677FF] text-white hover:bg-[#4096FF] shadow-[0_2px_0_rgba(22,119,255,0.1)]",
    default: "bg-white border border-[#D9D9D9] text-[#000000D9] hover:text-[#1677FF] hover:border-[#1677FF] shadow-[0_2px_0_rgba(0,0,0,0.02)]",
    dashed: "bg-white border text-[#000000D9] border-dashed border-[#D9D9D9] hover:text-[#1677FF] hover:border-[#1677FF] shadow-[0_2px_0_rgba(0,0,0,0.02)]",
    text: "bg-transparent text-[#1677FF] hover:bg-[#0000000A]",
    danger: "bg-[#FF4D4F] text-white hover:bg-[#FF7875] shadow-[0_2px_0_rgba(255,77,79,0.1)]"
  };
  return (
    <button disabled={disabled} onClick={onClick} className={cn(base, heights[size] || heights.default, types[type] || types.default, className)}>
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

const Tag = ({ children, color = 'default', className }: any) => {
  const colors = {
    default: "bg-[#FAFAFA] border-[#D9D9D9] text-[#000000D9]",
    blue: "bg-[#E6F4FF] border-[#91CAFF] text-[#1677FF]",
    green: "bg-[#F6FFED] border-[#B7EB8F] text-[#52C41A]",
    orange: "bg-[#FFF7E6] border-[#FFD591] text-[#FA8C16]",
    red: "bg-[#FFF2F0] border-[#FFCCC7] text-[#FF4D4F]"
  };
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 text-[12px] border rounded-sm", (colors as any)[color] || colors.default, className)}>
      {children}
    </span>
  );
}

const Input = ({ className, suffix, prefix, ...props }: any) => (
  <div className={cn("relative flex items-center w-full", className)}>
    {prefix && <span className="absolute left-3 text-[14px] text-[#00000040]">{prefix}</span>}
    <input 
      className={cn("w-full h-8 px-3 text-[14px] leading-[1.5714285714285714] bg-white border border-[#D9D9D9] rounded-[6px] focus:outline-none focus:border-[#1677FF] focus:shadow-[0_0_0_2px_rgba(22,119,255,0.2)] transition-all placeholder-[#00000040] hover:border-[#1677FF]", 
        prefix && "pl-8", suffix && "pr-8"
      )} 
      {...props} 
    />
    {suffix && <span className="absolute right-3 text-[14px] text-[#00000040]">{suffix}</span>}
  </div>
);

const Select = ({ value, onChange, options, className, placeholder }: any) => (
  <select 
    value={value} 
    onChange={e => onChange(e.target.value)} 
    className={cn("w-full h-8 px-3 text-[14px] leading-[1.5714285714285714] bg-white border border-[#D9D9D9] rounded-[6px] focus:outline-none focus:border-[#1677FF] focus:shadow-[0_0_0_2px_rgba(22,119,255,0.2)] transition-all appearance-none cursor-pointer hover:border-[#1677FF]", className)}
  >
    {placeholder && <option value="" disabled>{placeholder}</option>}
    {options.map((o: any) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

// --- Definitions ---
const TARGET_SCHEMAS = [
  {
    id: 'md_content', name: 'md_content 内容表', desc: '包含标题、正文、发布时间等核心信息',
    fields: [
      { name: 'title', type: 'VARCHAR', desc: '标题', icon: <AlignLeft size={14}/> },
      { name: 'content', type: 'LONGTEXT', desc: '正文', icon: <AlignJustify size={14}/> },
      { name: 'type', type: 'VARCHAR', desc: '类型 (video/article)', icon: <List size={14}/> },
      { name: 'media', type: 'VARCHAR', desc: '媒体/来源名称', icon: <Monitor size={14}/> },
      { name: 'publish_time', type: 'DATETIME', desc: '发布时间', icon: <Calendar size={14}/> },
      { name: 'original_url', type: 'VARCHAR', desc: '原文链接', icon: <LinkIcon size={14}/> },
    ]
  },
  {
    id: 'md_author', name: 'md_author 作者表', desc: '来源渠道作者信息及特征数据',
    fields: [
      { name: 'author_name', type: 'VARCHAR', desc: '名字', icon: <FileText size={14}/> },
      { name: 'avatar_url', type: 'VARCHAR', desc: '头像链接', icon: <Image size={14}/> },
      { name: 'city', type: 'VARCHAR', desc: '所在城市', icon: <List size={14}/> },
      { name: 'description', type: 'VARCHAR', desc: '作者简介', icon: <AlignLeft size={14}/> },
    ]
  },
  {
    id: 'md_category', name: 'md_category 类目表', desc: '行业分类与标准类目映射',
    fields: [
      { name: 'category_id', type: 'VARCHAR', desc: '分类ID', icon: <Hash size={14}/> },
      { name: 'category_name', type: 'VARCHAR', desc: '分类名称', icon: <AlignLeft size={14}/> },
      { name: 'industry_id', type: 'VARCHAR', desc: '所属行业ID', icon: <Hash size={14}/> },
    ]
  },
  {
    id: 'md_tag', name: 'md_tag 标签表', desc: '结构化标签集合（支持数组映射）',
    fields: [
      { name: 'tag_id', type: 'VARCHAR', desc: '标签ID', icon: <Hash size={14}/> },
      { name: 'tag_name', type: 'VARCHAR', desc: '标签名称', icon: <AlignLeft size={14}/> },
      { name: 'tag_type', type: 'VARCHAR', desc: '标签类别', icon: <List size={14}/> },
    ]
  }
];

const WEIBO_SCHEMA = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "Weibo API Source",
  type: "object",
  properties: {
    mid: { type: "string", description: "微博唯一ID" },
    headline: { type: "string", description: "微博标题或摘要" },
    body: { type: "string", description: "长文本正文内容" },
    creator: { 
      type: "object",
      properties: {
        nickname: { type: "string", description: "发布者账号名" },
        avatar: { type: "string", description: "发布者头像URL" },
        location: { type: "string", description: "发布者地理位置" },
        intro: { type: "string", description: "账号简介" }
      }
    },
    pubDate: { type: "string", description: "发布时间戳或日期字符串" },
    tags: { type: "array", items: { type: "string" }, description: "话题标签" },
    image_list: { type: "array", items: { type: "string" }, description: "附图列表" }
  }
};

export default function ChannelManagement({ channelId, channelName: initName = "微博官方 API v2", onBack }: any) {
  const [channelName, setChannelName] = useState(initName);
  const [isEditingName, setIsEditingName] = useState(false);
  const [step, setStep] = useState(1);
  const [bottomPanelOpen, setBottomPanelOpen] = useState(false);
  
  // Step 1
  const [schemaInput, setSchemaInput] = useState('');
  const [schemaType, setSchemaType] = useState<'paste'|'upload'>('paste');
  const [parsedSchema, setParsedSchema] = useState<any>(null);
  const [parseError, setParseError] = useState('');

  // Step 2
  const [selectedTargets, setSelectedTargets] = useState<string[]>([]);
  
  // Step 3 & 4
  const [mappings, setMappings] = useState<any>({});
  const [activeTargetTab, setActiveTargetTab] = useState<string>('');
  
  // Drawer
  const [editingMappingKey, setEditingMappingKey] = useState<string|null>(null);

  // Step 5
  const [testInput, setTestInput] = useState('{\n  "mid": "489128391",\n  "headline": "发现一个超棒的开发工具",\n  "creator": {\n    "nickname": "科技前沿",\n    "avatar": "http://img.weibo.com/1.jpg",\n    "location": "北京"\n  },\n  "pubDate": "2024-05-20T10:00:00Z"\n}');
  const [testOutput, setTestOutput] = useState<any>(null);
  const [testError, setTestError] = useState('');

  // Initialize selected target tab when selectedTargets changes
  useEffect(() => {
    if (selectedTargets.length > 0 && !selectedTargets.includes(activeTargetTab)) {
      setActiveTargetTab(selectedTargets[0]);
    }
  }, [selectedTargets]);

  const handleParseSchema = () => {
    try {
      const parsed = JSON.parse(schemaInput);
      if (typeof parsed !== 'object') throw new Error("JSON 格式不合法");
      setParsedSchema(parsed);
      setParseError('');
      setBottomPanelOpen(true);
    } catch (e: any) {
      setParseError(e.message || "解析失败");
      setParsedSchema(null);
    }
  };

  const handleAutoMapping = () => {
    const newMappings: any = {};
    selectedTargets.forEach(tid => {
      const target = TARGET_SCHEMAS.find(t => t.id === tid);
      if (!target) return;
      target.fields.forEach(f => {
        const key = `${tid}.${f.name}`;
        // Simplistic auto matching logic for demo purposes
        if (f.name === 'title' && schemaInput.includes('headline')) {
          newMappings[key] = { type: 'direct', source: 'headline', status: 'matched' };
        } else if (f.name === 'content' && schemaInput.includes('body')) {
          newMappings[key] = { type: 'direct', source: 'body', status: 'matched' };
        } else if (f.name === 'publish_time' && schemaInput.includes('pubDate')) {
          newMappings[key] = { type: 'expression', source: 'pubDate', expr: 'new Date(source.pubDate).toISOString()', status: 'calc' };
        } else if (f.name === 'author_name' && schemaInput.includes('nickname')) {
          newMappings[key] = { type: 'direct', source: 'creator.nickname', status: 'matched' };
        } else if (f.name === 'avatar_url' && schemaInput.includes('avatar')) {
          newMappings[key] = { type: 'direct', source: 'creator.avatar', status: 'matched' };
        } else if (f.name === 'city' && schemaInput.includes('location')) {
          newMappings[key] = { type: 'direct', source: 'creator.location', status: 'matched' };
        } else if (f.name === 'media') {
          newMappings[key] = { type: 'constant', value: 'weibo', status: 'matched' };
        }
      });
    });
    setMappings(newMappings);
    setStep(4);
  };

  const getSourceFieldList = () => {
    return [
      { label: 'mid (微博唯一ID)', value: 'mid' },
      { label: 'headline (微博标题或摘要)', value: 'headline' },
      { label: 'body (长文本正文内容)', value: 'body' },
      { label: 'creator.nickname (发布者账号名)', value: 'creator.nickname' },
      { label: 'creator.avatar (发布者头像URL)', value: 'creator.avatar' },
      { label: 'creator.location (发布者地理位置)', value: 'creator.location' },
      { label: 'creator.intro (账号简介)', value: 'creator.intro' },
      { label: 'pubDate (发布时间戳)', value: 'pubDate' },
      { label: 'tags (话题标签)', value: 'tags' },
      { label: 'image_list (附图列表)', value: 'image_list' }
    ];
  };

  const handleTest = () => {
    try {
      const s = JSON.parse(testInput);
      const res: any = {};
      selectedTargets.forEach(tid => {
        res[tid] = {};
        const target = TARGET_SCHEMAS.find(t => t.id === tid);
        target?.fields.forEach(f => {
          const m = mappings[`${tid}.${f.name}`];
          if (!m) return;
          if (m.type === 'direct') {
            const parts = m.source.split('.');
            let val = s;
            for(const part of parts) { if(val) val = val[part]; }
            res[tid][f.name] = val;
          } else if(m.type === 'constant') {
            res[tid][f.name] = m.value;
          } else if(m.type === 'expression') {
            // Mock eval for demo
            if(m.expr.includes('toISOString')) {
               res[tid][f.name] = new Date(s.pubDate).toISOString();
            } else {
               res[tid][f.name] = `Evaluated: ${m.expr}`;
            }
          }
        });
      });
      setTestOutput(res);
      setTestError('');
    } catch(e) {
      setTestError("SyntaxError: 无法解析测试数据 JSON");
    }
  };

  const stepsData = [
    { title: '导入 Schema', desc: '选择来源结构' },
    { title: '选择目标', desc: '勾选内部核心表' },
    { title: '自动映射', desc: 'AI匹配推荐规则' },
    { title: '配置确认', desc: '手动修正与编排' },
    { title: '调试测试', desc: '输入样例验证' },
    { title: '保存配置', desc: '生成通道版本' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans flex flex-col text-[14px]">
      {/* Header */}
      <header className="flex-shrink-0 h-[56px] border-b border-[#E8E8E8] bg-white flex items-center justify-between px-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer text-[#00000073] hover:text-[#000000D9]" onClick={onBack}>
            <ArrowLeft size={16} /> <span className="text-[14px]">返回</span>
          </div>
          <div className="w-px h-4 bg-[#E8E8E8]"></div>
          <div className="flex items-center gap-2 text-[14px]">
            <span className="text-[#00000073]">渠道管理</span>
            <span className="text-[#00000073]">/</span>
            <span className="text-[#00000073]">配置</span>
            <span className="text-[#00000073]">/</span>
            {isEditingName ? (
              <Input 
                autoFocus
                value={channelName} 
                onChange={(e:any)=>setChannelName(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                className="w-48 h-7 text-[14px] ml-1"
                onKeyDown={(e:any) => e.key === 'Enter' && setIsEditingName(false)}
              />
            ) : (
              <span className="font-medium text-[#000000D9] ml-1 flex items-center gap-2 cursor-pointer group" onClick={() => setIsEditingName(true)}>
                {channelName} <Edit2 size={12} className="opacity-0 group-hover:opacity-100 text-[#1677FF]"/>
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
           <Button>复制已有配置</Button>
           <Button type="primary">保存并生成版本 v4</Button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Left Steps */}
        <div className="w-[220px] bg-white border-r border-[#F0F0F0] p-6 overflow-y-auto z-10">
          <div className="flex flex-col relative before:absolute before:left-[11px] before:top-2 before:bottom-6 before:w-[2px] before:bg-[#F0F0F0]">
            {stepsData.map((s, idx) => {
              const num = idx + 1;
              const isActive = step === num;
              const isPast = step > num;
              return (
                <div key={idx} className="relative flex gap-4 mb-8 cursor-pointer group" onClick={() => (isPast || isActive) && setStep(num)}>
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-[12px] border-[1px] z-10 bg-white transition-all",
                    isActive ? "border-[#1677FF] bg-[#1677FF] text-white" : isPast ? "border-[#1677FF] text-[#1677FF] bg-white" : "border-[#00000040] text-[#00000040]"
                  )}>
                    {isPast ? <Check size={14} strokeWidth={3}/> : num}
                  </div>
                  <div>
                    <div className={cn("text-[14px] leading-[22px] transition-all group-hover:text-[#1677FF]", isActive ? "text-[#000000D9] font-medium" : isPast ? "text-[#000000D9]" : "text-[#00000073]")}>{s.title}</div>
                    <div className="text-[12px] text-[#00000073] mt-1">{s.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Content */}
        <div className="flex-1 overflow-y-auto px-[8%] py-8 pb-32">
          
          {step === 1 && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white p-6 rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
                <div className="flex border-b border-[#F0F0F0] mb-6 text-[14px]">
                  <div className={cn("pb-3 px-6 cursor-pointer relative transition-all", schemaType === 'paste' ? "text-[#1677FF] font-medium" : "text-[#000000D9] hover:text-[#1677FF]")} onClick={() => setSchemaType('paste')}>
                    粘贴导入
                    {schemaType === 'paste' && <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#1677FF]"></div>}
                  </div>
                  <div className={cn("pb-3 px-6 cursor-pointer relative transition-all", schemaType === 'upload' ? "text-[#1677FF] font-medium" : "text-[#000000D9] hover:text-[#1677FF]")} onClick={() => setSchemaType('upload')}>
                    文件上传
                    {schemaType === 'upload' && <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#1677FF]"></div>}
                  </div>
                </div>
                
                {schemaType === 'paste' && (
                  <div className="space-y-4">
                    <textarea 
                      className="w-full h-80 p-4 font-mono text-[14px] leading-[1.5714285714285714] border border-[#D9D9D9] rounded-[6px] bg-[#FAFAFA] focus:bg-white focus:outline-none focus:border-[#1677FF] focus:shadow-[0_0_0_2px_rgba(22,119,255,0.2)] hover:border-[#1677FF] transition-all"
                      placeholder={'{\n  "title": "schema example",\n  "type": "object",\n  ...\n}'}
                      value={schemaInput}
                      onChange={e => setSchemaInput(e.target.value)}
                    />
                    {parseError && (
                      <div className="flex items-start gap-3 p-3 bg-[#FFF2F0] border border-[#FFCCC7] rounded-[6px] text-[#000000D9] text-[14px]">
                        <AlertCircle size={16} className="text-[#FF4D4F] mt-0.5 shrink-0"/> 
                        <div>
                          <div className="font-medium text-[#FF4D4F]">JSON 语法错误或 Schema 不合法</div>
                          <div className="text-[14px] text-[#000000D9] mt-1">{parseError}</div>
                        </div>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <Button type="primary" onClick={handleParseSchema}>解析 Schema</Button>
                      <Button onClick={() => { setSchemaInput(JSON.stringify(WEIBO_SCHEMA, null, 2)); setParseError(''); }}>填入示例 (Weibo)</Button>
                    </div>
                  </div>
                )}

                {schemaType === 'upload' && (
                  <div className="border border-dashed border-[#D9D9D9] rounded-[8px] flex flex-col items-center justify-center p-16 bg-[#FAFAFA] hover:border-[#1677FF] hover:bg-white transition-all cursor-pointer">
                    <Upload size={32} className="text-[#1677FF] mb-4" />
                    <p className="text-[#000000D9] font-medium mb-1 text-[16px]">点击或拖拽文件到此区域上传</p>
                    <p className="text-[#00000073] text-[14px]">支持 .json 扩展名的标准 Schema 文件</p>
                  </div>
                )}
              </div>
              <div className="flex justify-start">
                 <Button type="primary" disabled={!parsedSchema} onClick={() => setStep(2)}>下一步：选择目标表</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="text-[16px] font-medium text-[#000000D9] flex items-center gap-2 mb-6">
                请选择需要映射的目标数据表 <span className="text-[#00000073] text-[14px] font-normal">（可多选）</span>
              </h2>
              <div className="grid grid-cols-2 gap-6">
                {TARGET_SCHEMAS.map(ts => {
                  const checked = selectedTargets.includes(ts.id);
                  return (
                    <div 
                      key={ts.id} 
                      onClick={() => {
                        if(checked) setSelectedTargets(selectedTargets.filter(id => id !== ts.id));
                        else setSelectedTargets([...selectedTargets, ts.id]);
                      }}
                      className={cn(
                        "relative p-5 bg-white border border-[#F0F0F0] rounded-[8px] cursor-pointer hover:border-[#1677FF] hover:shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)] transition-all",
                        checked ? "border-[#1677FF]" : ""
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium text-[16px] text-[#000000D9]">{ts.name}</div>
                        <div className={cn("w-[16px] h-[16px] border rounded-[4px] flex items-center justify-center transition-all", checked ? "bg-[#1677FF] border-[#1677FF]" : "border-[#D9D9D9]")}>
                          {checked && <Check size={12} className="text-white" strokeWidth={4}/>}
                        </div>
                      </div>
                      <p className="text-[14px] text-[#00000073] mb-4">{ts.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {ts.fields.slice(0,4).map(f => <span key={f.name} className="px-1.5 py-0.5 bg-[#F5F5F5] text-[#00000073] text-[12px] rounded">{f.name}</span>)}
                        {ts.fields.length > 4 && <span className="px-1.5 py-0.5 text-[#00000040] text-[12px]">...</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 mt-8">
                <Button onClick={() => setStep(1)}>上一步</Button>
                <div title={selectedTargets.length === 0 ? "至少选择一张目标表" : ""}>
                   <Button type="primary" disabled={selectedTargets.length === 0} onClick={() => setStep(3)}>下一步：自动映射</Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-5xl mx-auto space-y-6">
               <div className="grid grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-[8px] border border-[#F0F0F0] flex justify-between items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)] relative overflow-hidden before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#52C41A]">
                    <div>
                      <div className="text-[#00000073] text-[14px]">已匹配 (高置信度)</div>
                      <div className="text-[24px] font-semibold mt-2 text-[#000000D9]">6</div>
                    </div>
                    <CheckCircle className="text-[#52C41A]" size={36}/>
                 </div>
                 <div className="bg-white p-6 rounded-[8px] border border-[#F0F0F0] flex justify-between items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)] relative overflow-hidden before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#FA8C16]">
                    <div>
                      <div className="text-[#00000073] text-[14px]">待确认 (需检查/计算)</div>
                      <div className="text-[24px] font-semibold mt-2 text-[#000000D9]">2</div>
                    </div>
                    <AlertTriangle className="text-[#FA8C16]" size={36}/>
                 </div>
                 <div className="bg-white p-6 rounded-[8px] border border-[#F0F0F0] flex justify-between items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)] relative overflow-hidden before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#FF4D4F]">
                    <div>
                      <div className="text-[#00000073] text-[14px]">未匹配 (需手动关联)</div>
                      <div className="text-[24px] font-semibold mt-2 text-[#000000D9]">3</div>
                    </div>
                    <XCircle className="text-[#FF4D4F]" size={36}/>
                 </div>
               </div>

               <div className="bg-white border border-[#F0F0F0] rounded-[8px] overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                 <table className="w-full text-left text-[14px]">
                   <thead className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                     <tr>
                       <th className="py-3 px-6 font-medium text-[#000000D9] w-16">状态</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">来源字段</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">目标表</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">目标字段</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">映射类型</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6 flex items-center gap-2"><CheckCircle className="text-[#52C41A] shrink-0" size={16}/> <span className="text-[#000000D9]">已匹配</span></td><td className="py-4 px-6 font-mono text-[13px]">headline</td><td className="py-4 px-6">md_content</td><td className="py-4 px-6">title</td><td className="py-4 px-6"><Tag>直接映射</Tag></td></tr>
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6 flex items-center gap-2"><CheckCircle className="text-[#52C41A] shrink-0" size={16}/> <span className="text-[#000000D9]">已匹配</span></td><td className="py-4 px-6 font-mono text-[13px]">body</td><td className="py-4 px-6">md_content</td><td className="py-4 px-6">content</td><td className="py-4 px-6"><Tag>直接映射</Tag></td></tr>
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6 flex items-center gap-2"><AlertTriangle className="text-[#FA8C16] shrink-0" size={16}/> <span className="text-[#000000D9]">需要计算</span></td><td className="py-4 px-6 font-mono text-[13px]">pubDate</td><td className="py-4 px-6">md_content</td><td className="py-4 px-6">publish_time</td><td className="py-4 px-6"><Tag color="blue">JS表达式</Tag></td></tr>
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6 flex items-center gap-2"><XCircle className="text-[#FF4D4F] shrink-0" size={16}/> <span className="text-[#000000D9]">未匹配</span></td><td className="py-4 px-6 font-mono text-[13px]">-</td><td className="py-4 px-6">md_author</td><td className="py-4 px-6">description</td><td className="py-4 px-6">-</td></tr>
                   </tbody>
                 </table>
               </div>

               <div className="flex gap-3 mt-8">
                 <Button onClick={() => setStep(2)}>上一步</Button>
                 <Button type="primary" onClick={() => { handleAutoMapping(); setStep(4); }}>进入配置确认</Button>
               </div>
            </div>
          )}

          {step === 4 && (
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex items-center justify-between bg-white px-6 py-4 border border-[#F0F0F0] rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-4">
                  <Select 
                    value={activeTargetTab} 
                    onChange={setActiveTargetTab} 
                    options={selectedTargets.map(id => ({ value: id, label: `目标表: ${id}` }))}
                    className="w-64 font-medium text-[#1677FF] border-none bg-[#E6F4FF] hover:bg-[#BAE0FF] transition-colors"
                  />
                  <span className="text-[#00000040] text-[14px]">来源 Schema → 目标 {activeTargetTab}</span>
                </div>
              </div>

              {/* Display mapping block for active target tab */}
              {(() => {
                const target = TARGET_SCHEMAS.find(t => t.id === activeTargetTab);
                if (!target) return null;

                const matched = target.fields.filter(f => mappings[`${target.id}.${f.name}`]?.status === 'matched');
                const calc = target.fields.filter(f => mappings[`${target.id}.${f.name}`]?.status === 'calc');
                const unmatched = target.fields.filter(f => !mappings[`${target.id}.${f.name}`]);

                const renderRow = (f: any, mapping: any) => (
                  <div key={f.name} className="flex flex-col gap-2 p-4 hover:bg-[#FAFAFA] border-b border-[#F0F0F0] last:border-0 group transition-colors">
                    <div className="flex items-center gap-6">
                      {/* Left: Source */}
                      <div className="w-[30%] shrink-0">
                         {mapping?.type === 'constant' ? (
                            <Input 
                              value={mapping.value} 
                              onChange={(e:any) => setMappings({...mappings, [`${activeTargetTab}.${f.name}`]: { ...mapping, value: e.target.value }})}
                              placeholder="输入常量值"
                            />
                         ) : (
                           <Select 
                              value={mapping?.source || ''} 
                              onChange={(val:string) => {
                                setMappings({...mappings, [`${activeTargetTab}.${f.name}`]: { type: 'direct', source: val, status: 'matched' }});
                              }}
                              options={getSourceFieldList()}
                              placeholder="选择来源字段"
                              className="font-mono text-[13px]"
                           />
                         )}
                      </div>
                      
                      {/* Mid: Arrow */}
                      <div className="flex justify-center text-[#D9D9D9]">=&gt;</div>

                      {/* Right: Target & Type */}
                      <div className="flex-1 flex items-center justify-between bg-white px-4 py-2 border border-[#F0F0F0] rounded-[6px]">
                         <div className="flex items-center gap-3 text-[14px]">
                           <span className="text-[#00000040]">{f.icon}</span>
                           <span className="font-medium text-[#000000D9]">{f.name}</span>
                           <Tag color={f.type === 'VARCHAR' ? 'blue' : 'green'} className="font-mono ml-2 scale-90">{f.type}</Tag>
                         </div>
                         <div className="flex items-center gap-3">
                           {mapping?.type === 'expression' && <Button size="small" type="dashed" className="text-[13px]" onClick={() => setEditingMappingKey(`${activeTargetTab}.${f.name}`)} icon={<Code size={14}/>}>编辑表达式</Button>}
                           <Select 
                              value={mapping?.type || 'direct'}
                              onChange={(type: string) => {
                                setMappings({...mappings, [`${activeTargetTab}.${f.name}`]: { type, source: mapping?.source||'', status: type==='expression'?'calc':'matched', value: type==='constant'?'':undefined, expr: type==='expression'?'source.value':undefined }})
                              }}
                              options={[
                                {label:'直接映射', value:'direct'},
                                {label:'JS表达式', value:'expression'},
                                {label:'常量', value:'constant'}
                              ]}
                              className="w-32 text-[13px] bg-transparent border-transparent hover:border-[#D9D9D9]"
                           />
                         </div>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <div className="bg-white border border-[#F0F0F0] rounded-[8px] shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                     {matched.length > 0 && (
                       <div className="mb-4">
                         <div className="px-6 py-3 bg-[#FAFAFA] border-b border-[#F0F0F0] font-medium text-[14px] flex items-center gap-2 text-[#000000D9]">
                           ✅ 已匹配区块
                         </div>
                         <div>{matched.map(f => renderRow(f, mappings[`${target.id}.${f.name}`]))}</div>
                       </div>
                     )}
                     
                     {calc.length > 0 && (
                       <div className="mb-4 border-t border-[#F0F0F0]">
                         <div className="px-6 py-3 bg-[#FFFBE6] border-b border-[#FFE58F] font-medium text-[14px] flex items-center gap-2 text-[#D46B08]">
                           ⚠️ 需要计算区块
                         </div>
                         <div>{calc.map(f => renderRow(f, mappings[`${target.id}.${f.name}`]))}</div>
                       </div>
                     )}

                     {unmatched.length > 0 && (
                       <div className="border-t border-[#F0F0F0]">
                         <div className="px-6 py-3 bg-[#FFF2F0] border-b border-[#FFCCC7] font-medium text-[14px] flex items-center gap-2 text-[#CF1322]">
                           ❌ 未匹配区块
                         </div>
                         <div>{unmatched.map(f => renderRow(f, null))}</div>
                       </div>
                     )}

                     <div className="p-4 border-t border-[#F0F0F0]">
                       <Button type="dashed" className="w-full text-[#00000073]" icon={<Plus size={16}/>}>添加映射</Button>
                     </div>
                  </div>
                );
              })()}

              <div className="flex gap-3 mt-8">
                 <Button onClick={() => setStep(3)}>上一步</Button>
                 <Button>保存草稿</Button>
                 <Button type="primary" onClick={() => setStep(5)}>下一步：调试测试</Button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="bg-white border border-[#F0F0F0] rounded-[8px] p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                <h3 className="font-medium text-[16px] text-[#000000D9] mb-4">调试区域</h3>
                <div className="flex flex-1">
                  <div className="w-[120px] border-r border-[#F0F0F0] pr-4">
                     {selectedTargets.map(id => (
                       <div key={id} onClick={() => setActiveTargetTab(id)} className={cn("px-4 py-2 cursor-pointer rounded-[6px] text-[14px] mb-1 transition-colors", activeTargetTab === id ? "bg-[#E6F4FF] text-[#1677FF] font-medium" : "text-[#000000D9] hover:bg-[#F5F5F5]")}>
                         {id.replace('md_', '')}
                       </div>
                     ))}
                  </div>
                  <div className="flex-1 pl-6 grid grid-cols-2 gap-6 items-stretch">
                    {/* Left: Input */}
                    <div className="flex flex-col">
                      <div className="pb-2 text-[14px] text-[#000000D9] font-medium font-mono">Input 测试数据</div>
                      <textarea 
                        value={testInput} 
                        onChange={e => setTestInput(e.target.value)}
                        className="w-full flex-1 min-h-[300px] p-4 font-mono text-[13px] focus:outline-none resize-none bg-[#FAFAFA] border border-[#D9D9D9] hover:border-[#1677FF] focus:border-[#1677FF] focus:shadow-[0_0_0_2px_rgba(22,119,255,0.2)] text-[#000000D9] rounded-[6px] leading-relaxed transition-all"
                      />
                    </div>
    
                    {/* Right: Output */}
                    <div className="flex flex-col">
                      <div className="pb-2 text-[14px] text-[#000000D9] font-medium font-mono">Output 映射结果</div>
                      <div className="flex-1 p-4 bg-[#FAFAFA] border border-[#D9D9D9] rounded-[6px] overflow-auto h-[300px]">
                        {testError ? (
                          <div className="bg-[#FFF2F0] border border-[#FFCCC7] p-4 rounded-[6px] text-[14px]">
                             <div className="font-medium text-[#FF4D4F] flex items-center gap-2 mb-2"><XCircle size={16}/> {testError}</div>
                             <ul className="list-disc pl-6 text-[#000000D9]">
                               <li>请检查输入是否符合标准 JSON 格式要求</li>
                               <li>所有属性名称必须使用双引号</li>
                             </ul>
                          </div>
                        ) : testOutput ? (
                          <pre className="font-mono text-[13px] text-[#000000D9] leading-relaxed">{JSON.stringify(testOutput[activeTargetTab], null, 2)}</pre>
                        ) : (
                          <div className="h-full flex items-center justify-center text-[#00000040] text-[14px]">
                            点击下方执行调试查看结果
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {testOutput && selectedTargets.includes('md_content') && activeTargetTab === 'md_content' && (
                <div className="bg-[#FFFBE6] border border-[#FFE58F] px-4 py-2 rounded text-[#FA8C16] text-[14px] flex items-center gap-2">
                  <AlertTriangle size={16} /> 警告: md_content.original_url 未映射
                </div>
              )}

              <div className="flex gap-3 justify-center pt-4">
                 <Button onClick={() => setStep(4)}>返回修改映射</Button>
                 <Button type="primary" onClick={handleTest} icon={<Play size={14}/>}>执行调试</Button>
                 {testOutput && !testError && <Button type="primary" className="ml-auto bg-[#52C41A] hover:bg-[#73D13D] border-none shadow-[0_2px_0_rgba(82,196,26,0.1)]" onClick={() => setStep(6)}>下一步：保存配置</Button>}
              </div>

            </div>
          )}

          {step === 6 && (
            <div className="max-w-4xl mx-auto space-y-6">
               <div className="flex justify-between items-end">
                 <h2 className="text-xl font-medium">配置摘要与生效</h2>
                 <div className="space-x-3">
                   <Button>从模板创建</Button>
                 </div>
               </div>

               <div className="grid grid-cols-4 gap-6">
                 <div className="bg-white p-6 border border-[#F0F0F0] rounded-[8px] text-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                    <div className="text-[#00000073] text-[14px] mb-2">渠道名称</div>
                    <div className="font-medium text-[20px] text-[#000000D9]">{channelName}</div>
                 </div>
                 <div className="bg-white p-6 border border-[#F0F0F0] rounded-[8px] text-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                    <div className="text-[#00000073] text-[14px] mb-2">目标表</div>
                    <div className="font-medium text-[20px] text-[#000000D9]">{selectedTargets.length} 张</div>
                 </div>
                 <div className="bg-white p-6 border border-[#F0F0F0] rounded-[8px] text-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                    <div className="text-[#00000073] text-[14px] mb-2">映射规则</div>
                    <div className="font-medium text-[20px] text-[#1677FF]">{Object.keys(mappings).length} 条</div>
                 </div>
                 <div className="bg-white p-6 border border-[#F0F0F0] rounded-[8px] text-center shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                    <div className="text-[#00000073] text-[14px] mb-2">JS表单数</div>
                    <div className="font-medium text-[20px] text-[#FA8C16]">{Object.values(mappings).filter((m:any) => m.type === 'expression').length} 个</div>
                 </div>
               </div>

               <div className="bg-white p-6 border border-[#F0F0F0] rounded-[8px] space-y-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                 <div className="grid grid-cols-3 gap-6">
                   <div>
                     <label className="text-[14px] leading-[22px] text-[#000000D9] font-medium block mb-2">渠道名称</label>
                     <Input value={channelName} onChange={(e:any)=>setChannelName(e.target.value)} />
                   </div>
                   <div>
                     <label className="text-[14px] leading-[22px] text-[#000000D9] font-medium block mb-2">渠道类型</label>
                     <Select value="api" onChange={()=>{}} options={[{label:'接口对接 (API)', value:'api'}, {label:'分布式爬虫 (Crawler)', value:'crawler'}, {label:'实时订阅 (RSS)', value:'rss'}]} />
                   </div>
                   <div>
                     <label className="text-[14px] leading-[22px] text-[#000000D9] font-medium block mb-2">平台标识</label>
                     <Input value="WEIBO_API" readOnly />
                   </div>
                 </div>
               </div>

               <div className="bg-white border border-[#F0F0F0] rounded-[8px] overflow-hidden mt-8 shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                 <div className="px-6 py-4 border-b border-[#F0F0F0] font-medium text-[16px] text-[#000000D9] bg-[#FAFAFA]">版本历史</div>
                 <table className="w-full text-left text-[14px]">
                   <thead className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                     <tr>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">版本</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">时间</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">操作人</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">说明</th>
                       <th className="py-3 px-6 font-medium text-[#000000D9]">操作</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6"><Tag color="blue">v3 (Current)</Tag></td><td className="py-4 px-6 text-[#00000073]">2024-05-19 14:00</td><td className="py-4 px-6">Admin</td><td className="py-4 px-6">修复发布时间映射</td><td className="py-4 px-6 space-x-3"><a className="text-[#1677FF] cursor-pointer hover:text-[#4096FF]">查看</a><a className="text-[#1677FF] cursor-pointer hover:text-[#4096FF]">对比</a></td></tr>
                     <tr className="hover:bg-[#FAFAFA] transition-colors"><td className="py-4 px-6">v2</td><td className="py-4 px-6 text-[#00000073]">2024-05-18 10:00</td><td className="py-4 px-6">System</td><td className="py-4 px-6">初始自动映射</td><td className="py-4 px-6 space-x-3"><a className="text-[#1677FF] cursor-pointer hover:text-[#4096FF]">查看</a><a className="text-[#1677FF] cursor-pointer hover:text-[#4096FF]">对比</a><a className="text-[#FF4D4F] cursor-pointer hover:text-[#FF7875]">回滚</a></td></tr>
                   </tbody>
                 </table>
               </div>

               <div className="flex justify-center gap-4 mt-8">
                  <Button type="primary" size="large" className="w-48 h-10 text-[16px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]">保存并生成版本 v4</Button>
               </div>
            </div>
          )}

        </div>

        {/* Expression Editor Drawer */}
        <AnimatePresence>
          {editingMappingKey && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/20 z-40"
                onClick={() => setEditingMappingKey(null)}
              />
              <motion.div 
                initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-0 right-0 bottom-0 w-[480px] bg-white shadow-[-6px_0_16px_0_rgba(0,0,0,0.08),-3px_0_6px_-4px_rgba(0,0,0,0.12),-9px_0_28px_8px_rgba(0,0,0,0.05)] z-50 flex flex-col border-l border-[#F0F0F0]"
              >
                <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center bg-white">
                  <div>
                    <div className="font-medium text-[16px] text-[#000000D9]">表达式配置</div>
                    <div className="text-[13px] text-[#00000073] mt-1">目标字段: <span className="font-mono text-[#1677FF]">{editingMappingKey.split('.')[1]}</span>  |  来源: {mappings[editingMappingKey]?.source || '无'}</div>
                  </div>
                  <X size={20} className="text-[#00000073] hover:text-[#000000D9] cursor-pointer transition-colors" onClick={() => setEditingMappingKey(null)} />
                </div>
                <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                  <div className="bg-[#1E1E1E] rounded-[6px] overflow-hidden border border-[#D9D9D9]">
                     <div className="px-3 py-1 bg-[#2D2D2D] text-[#858585] text-[12px] flex justify-between items-center">
                       <span>JavaScript <span className="text-[#007ACC] ml-1">source variable available</span></span>
                       <div className="flex space-x-2">
                         <span className="cursor-pointer hover:text-[#D4D4D4]">格式化</span>
                         <span className="cursor-pointer hover:text-[#D4D4D4]" onClick={()=>setMappings({...mappings, [editingMappingKey]: {...mappings[editingMappingKey], expr: ''}})}>清除</span>
                       </div>
                     </div>
                     <textarea 
                       autoFocus
                       value={mappings[editingMappingKey]?.expr || ''}
                       onChange={(e:any) => setMappings({...mappings, [editingMappingKey]: {...mappings[editingMappingKey], expr: e.target.value}})}
                       className="w-full min-h-[160px] p-4 bg-[#1E1E1E] text-[#D4D4D4] font-mono text-[14px] leading-relaxed resize-none focus:outline-none"
                       placeholder="return source.pubDate ? new Date(source.pubDate).toISOString() : null;"
                     />
                  </div>
                  <div className="text-right text-[12px] text-[#00000040]">字数 {mappings[editingMappingKey]?.expr?.length || 0}/500 {mappings[editingMappingKey]?.expr?.length > 450 && <span className="text-[#FF4D4F]">超长警告</span>}</div>
                  
                  <div className="border border-[#F0F0F0] rounded-[6px] overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03),0_1px_6px_-1px_rgba(0,0,0,0.02),0_2px_4px_0_rgba(0,0,0,0.02)]">
                    <div className="bg-[#FAFAFA] px-4 py-3 text-[13px] font-medium border-b border-[#F0F0F0] flex items-center justify-between text-[#000000D9]">
                       内嵌测试 <Button size="small" type="text" className="h-6 text-[13px] text-[#1677FF] px-2 py-0 hover:bg-[#E6F4FF]"><Play size={14}/> 测试执行</Button>
                    </div>
                    <div className="p-4 grid grid-cols-2 gap-6 bg-[#FAFAFA] items-center">
                       <div>
                         <div className="text-[12px] font-medium text-[#00000073] mb-2 uppercase">Input source.pubDate</div>
                         <Input value="2024-01-01 12:00:00" className="text-[13px] font-mono h-8 bg-white" readOnly />
                       </div>
                       <div>
                         <div className="text-[12px] font-medium text-[#00000073] mb-2 uppercase">Output ISO String</div>
                         <div className="px-3 py-1 bg-[#F6FFED] border border-[#B7EB8F] text-[#52C41A] rounded-[4px] font-mono text-[13px] overflow-hidden text-ellipsis whitespace-nowrap">
                           2024-01-01T04:00:00.000Z
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#F0F0F0] flex justify-end gap-3 bg-white">
                  <Button onClick={() => setEditingMappingKey(null)}>收起配置</Button>
                  <Button type="primary" onClick={() => setEditingMappingKey(null)}>确定</Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Panel (Source Schema Tree) */}
      <motion.div 
        initial={{ height: 0 }}
        animate={{ height: bottomPanelOpen ? 280 : 40 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0F0F0] shadow-[0_-6px_16px_-8px_rgba(0,0,0,0.08),0_-9px_28px_0_rgba(0,0,0,0.05),0_-12px_48px_16px_rgba(0,0,0,0.03)] z-50 flex flex-col"
      >
        <div 
          className="h-10 border-b border-[#F0F0F0] bg-[#FAFAFA] flex items-center justify-between px-6 cursor-pointer hover:bg-[#F5F5F5] transition-colors"
          onClick={() => setBottomPanelOpen(!bottomPanelOpen)}
        >
          <div className="font-medium text-[14px] text-[#000000D9] flex items-center gap-3">
            <FileJson size={16} className="text-[#1677FF]" /> 来源 Schema 结构解析
          </div>
          {bottomPanelOpen ? <ChevronDown size={18} className="text-[#00000073]" /> : <ChevronUp size={18} className="text-[#00000073]" />}
        </div>
        
        {bottomPanelOpen && (
          <div className="flex-1 overflow-y-auto p-4 flex">
            {parsedSchema ? (
              <div className="w-[400px] border-r border-[#F0F0F0] pr-4">
                <div className="text-[12px] text-[#00000073] uppercase mb-2">解析成功字段</div>
                <div className="space-y-1 font-mono text-[14px] leading-relaxed text-[#000000D9]">
                  {getSourceFieldList().map(sf => (
                     <div key={sf.value} className="flex gap-2">
                       <span className="text-[#1677FF]">"{sf.value}"</span><span className="text-[#00000040]">:</span> <span className="text-[#52C41A]">"string"</span> <span className="text-[#00000040]">{'//'} {sf.label.split('(')[1].replace(')','')}</span>
                     </div>
                  ))}
                </div>
              </div>
            ) : (
               <div className="flex items-center justify-center w-full text-[14px] text-[#00000040]">请先在步骤 ① 导入并解析 Schema</div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
