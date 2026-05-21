import React from 'react';
import { X, Plus, Trash2, Info, AlertCircle, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

interface RuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data?: any;
}

export default function RuleModal({ isOpen, onClose, onSave, data }: RuleModalProps) {
  const defaultFields = {
    name: '',
    code: '',
    scene: '全部',
    type: 'title',
    priority: 100,
    field: 'title',
    method: 'contains',
    threshold: '',
    unit: 'char',
    isCombined: false,
    logic: 'and',
    conditions: [],
    risk: 'medium',
    action: 'reject',
    reason: '',
    remark: '',
    enabled: true
  };

  const [formData, setFormData] = React.useState(
    data 
      ? { ...defaultFields, ...data, enabled: data.status === undefined ? (data.enabled !== undefined ? data.enabled : true) : data.status === 'enabled' } 
      : defaultFields
  );

  React.useEffect(() => {
    if (data) {
      setFormData({ ...defaultFields, ...data, enabled: data.status === undefined ? (data.enabled !== undefined ? data.enabled : true) : data.status === 'enabled' });
    } else {
      setFormData(defaultFields);
    }
  }, [data, isOpen]);

  if (!isOpen) return null;

  const scenes = ['全部', '新闻资讯', '娱乐', '财经', '科技', '教育'];
  const ruleTypes = [
    { value: 'title', label: 'title-标题' },
    { value: 'content', label: 'content-内容' },
    { value: 'video', label: 'video-视频' },
    { value: 'time', label: 'time-时效' },
    { value: 'tag', label: 'tag-标签' },
    { value: 'express', label: 'express-快讯' }
  ];

  const fieldsByType: Record<string, { value: string, label: string }[]> = {
    title: [{ value: 'title', label: 'title-标题' }],
    content: [{ value: 'content', label: 'content-正文' }],
    video: [{ value: 'duration', label: 'duration-视频时长' }],
    time: [{ value: 'publish_time', label: 'publish_time-发布时间' }],
    tag: [{ value: 'tags', label: 'tags-标签' }],
    express: [{ value: 'type', label: 'type-内容类型' }]
  };

  const methods = [
    { 
      group: '数值比较', 
      options: [
        { value: 'eq', label: '等于' },
        { value: 'neq', label: '不等于' },
        { value: 'gt', label: '大于' },
        { value: 'gte', label: '大于等于' },
        { value: 'lt', label: '小于' },
        { value: 'lte', label: '小于等于' },
        { value: 'between', label: '介于' },
        { value: 'not_between', label: '不在...之间' }
      ] 
    },
    { 
      group: '字符串匹配', 
      options: [
        { value: 'contains', label: '包含' },
        { value: 'not_contains', label: '不包含' },
        { value: 'contains_pattern', label: '正则匹配' },
        { value: 'in', label: '属于' },
        { value: 'not_in', label: '不属于' }
      ] 
    },
    { 
      group: '长度校验', 
      options: [
        { value: 'length_gt', label: '长度大于' },
        { value: 'length_lt', label: '长度小于' }
      ] 
    },
    { 
      group: '时间校验', 
      options: [
        { value: 'lt_days_ago', label: '早于(天)' }
      ] 
    },
    { 
      group: '存在校验', 
      options: [
        { value: 'is_empty', label: '为空' },
        { value: 'is_not_empty', label: '不为空' }
      ] 
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Find the label for the selected method to pass it back if needed, 
    // but usually we pass the value and let the parent handle display
    onSave(formData);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[12px] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0F0F0] flex items-center justify-between bg-[#FAFAFA]/50">
          <div>
            <h2 className="text-[18px] font-bold text-[#000000D9]">{data ? '编辑机审规则' : '新建机审规则'}</h2>
            <p className="text-[12px] text-[#00000073] mt-0.5">配置自动化审核逻辑与风险拦截策略</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-[#E8E8E8] rounded-[8px] text-[#00000073] transition-all group"
            title="关闭"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Basic Info */}
          <section className="space-y-4">
            <h3 className="text-[14px] font-bold text-[#000000D9] flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1677FF] rounded-full"></span>
              基础信息
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">规则名称 <span className="text-[#FF4D4F]">*</span></label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="如：政治敏感词过滤"
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] transition-all outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">规则编码 <span className="text-[#FF4D4F]">*</span></label>
                <input 
                  required
                  type="text" 
                  value={formData.code}
                  onChange={e => setFormData({...formData, code: e.target.value})}
                  placeholder="如：POLITICS_SENSITIVE_FILTER"
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] font-mono focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] transition-all outline-none"
                />
              </div>
            </div>
          </section>

          {/* Logic Config */}
          <section className="space-y-4">
            <h3 className="text-[14px] font-bold text-[#000000D9] flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1677FF] rounded-full"></span>
              检测逻辑
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">规则类型 <span className="text-[#FF4D4F]">*</span></label>
                <select 
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value, field: fieldsByType[e.target.value][0].value})}
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
                >
                  {ruleTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">检测字段 <span className="text-[#FF4D4F]">*</span></label>
                <select 
                  value={formData.field}
                  onChange={e => setFormData({...formData, field: e.target.value})}
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
                >
                  {fieldsByType[formData.type]?.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">校验方式 <span className="text-[#FF4D4F]">*</span></label>
                <select 
                  value={formData.method}
                  onChange={e => setFormData({...formData, method: e.target.value})}
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
                >
                  {methods.map(group => (
                    <optgroup key={group.group} label={group.group}>
                      {group.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">阈值 / 正则 <span className="text-[#FF4D4F]">*</span></label>
                <div className="flex gap-2">
                  <input 
                    required={!['is_empty', 'is_not_empty'].includes(formData.method)}
                    disabled={['is_empty', 'is_not_empty'].includes(formData.method)}
                    type={['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'between', 'not_between', 'length_gt', 'length_lt', 'lt_days_ago'].includes(formData.method) ? 'number' : 'text'}
                    value={formData.threshold}
                    onChange={e => setFormData({...formData, threshold: e.target.value})}
                    placeholder={formData.method === 'contains_pattern' ? '如：[\\u4E00-\\u9FA5]' : '输入校验值...'}
                    className="flex-1 px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF] disabled:bg-[#FAFAFA] disabled:text-[#00000040]"
                  />
                  {['length_gt', 'length_lt'].includes(formData.method) && (
                    <select 
                      value={formData.unit}
                      onChange={e => setFormData({...formData, unit: e.target.value})}
                      className="w-24 px-2 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[6px] text-[12px] outline-none"
                    >
                      <option value="char">字符</option>
                      <option value="byte">字节</option>
                    </select>
                  )}
                </div>
              </div>
            </div>

            {/* Combined Conditions */}
            <div className="pt-4 space-y-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={formData.isCombined}
                  onChange={e => setFormData({...formData, isCombined: e.target.checked})}
                  className="w-4 h-4 rounded border-[#D9D9D9] text-[#1677FF] focus:ring-[#1677FF]"
                />
                <span className="text-[14px] font-medium text-[#000000D9] group-hover:text-[#000000D9] transition-colors">启用多条件组合</span>
              </label>

              {formData.isCombined && (
                <div className="p-4 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0] space-y-4 animate-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center gap-6">
                    <span className="text-[12px] font-bold text-[#00000073] uppercase tracking-wider">逻辑关系:</span>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="logic" 
                          checked={formData.logic === 'and'}
                          onChange={() => setFormData({...formData, logic: 'and'})}
                          className="text-[#1677FF] focus:ring-[#1677FF]"
                        />
                        <span className="text-[14px] text-[#000000D9]">AND (并且)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="logic" 
                          checked={formData.logic === 'or'}
                          onChange={() => setFormData({...formData, logic: 'or'})}
                          className="text-[#1677FF] focus:ring-[#1677FF]"
                        />
                        <span className="text-[14px] text-[#000000D9]">OR (或者)</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-bold text-[#00000073] uppercase tracking-wider">条件列表:</span>
                      <button type="button" className="text-[12px] text-[#1677FF] font-bold flex items-center gap-1 hover:underline">
                        <Plus size={14} /> 添加条件
                      </button>
                    </div>
                    <div className="bg-white border border-[#F0F0F0] rounded-[6px] p-4 text-center text-[12px] text-[#00000040] italic">
                      暂无附加条件，点击上方按钮添加
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Action Config */}
          <section className="space-y-4">
            <h3 className="text-[14px] font-bold text-[#000000D9] flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1677FF] rounded-full"></span>
              规则备注
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-[12px] font-bold text-[#000000D9]">备注</label>
                <textarea 
                  rows={3}
                  value={formData.remark}
                  onChange={e => setFormData({...formData, remark: e.target.value})}
                  placeholder="输入规则说明、适用范围等..."
                  className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF] resize-none"
                />
              </div>
            </div>
          </section>

          {/* Status */}
          <div className="pt-4 border-t border-[#F0F0F0]">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.enabled}
                  onChange={e => setFormData({...formData, enabled: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#E8E8E8] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1677FF]"></div>
              </div>
              <span className="text-[14px] font-bold text-[#000000D9] group-hover:text-[#000000D9] transition-colors">立即启用此规则</span>
            </label>
          </div>
        </form>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA]/50 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[#FA8C16]">
            <AlertCircle size={16} />
            <span className="text-[12px] font-medium">请确保规则编码在系统中唯一</span>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="px-6 py-2 rounded-[6px] text-[14px] font-bold text-[#00000073] hover:bg-[#E8E8E8] transition-all"
            >
              取消
            </button>
            <button 
              onClick={handleSubmit}
              className="px-8 py-2 bg-[#1677FF] hover:bg-blue-700 text-white rounded-[6px] text-[14px] font-bold shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20 transition-all"
            >
              提交保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
