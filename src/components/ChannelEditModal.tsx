import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChannelEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any;
}

export default function ChannelEditModal({ isOpen, onClose, onSave, initialData }: ChannelEditModalProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    type: 'api',
    platform: '',
    freq: '30min',
    status: 'enabled'
  });

  React.useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        type: initialData.type || 'api',
        platform: initialData.platform || '',
        freq: initialData.freq ? (typeof initialData.freq === 'number' ? `${initialData.freq}min` : initialData.freq) : '30min',
        status: initialData.status || 'enabled'
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const types = [
    { value: 'api', label: 'API' },
    { value: 'crawler', label: '爬虫' },
    { value: 'rss', label: 'RSS' },
    { value: 'manual', label: '手动输入' }
  ];

  const frequencies = ['5min', '15min', '30min', '60min', '2h', '24h'];

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-md rounded-[12px] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0F0F0] flex items-center justify-between bg-[#FAFAFA]/50">
          <div>
            <h2 className="text-[18px] font-bold text-[#000000D9]">{initialData ? '修改渠道详情' : '新建渠道'}</h2>
            <p className="text-[12px] text-[#00000073] mt-0.5">{initialData ? '更新来源渠道的同步配置与状态' : '配置新的内容获取渠道'}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-[#E8E8E8] rounded-[8px] text-[#00000073] transition-all group"
          >
            <X size={20} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-[#000000D9]">渠道名称</label>
            <input 
              required
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="请输入渠道名称"
              className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] transition-all outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-[#000000D9]">类型</label>
              <select 
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
                className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
              >
                {types.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-[#000000D9]">平台</label>
              <input 
                required
                type="text" 
                value={formData.platform}
                onChange={e => setFormData({...formData, platform: e.target.value})}
                placeholder="请输入平台名称"
                className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] transition-all outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-[#000000D9]">同步频率</label>
              <select 
                value={formData.freq}
                onChange={e => setFormData({...formData, freq: e.target.value})}
                className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
              >
                {frequencies.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-[#000000D9]">状态</label>
              <select 
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
                className="w-full px-3 py-2 bg-white border border-[#F0F0F0] rounded-[6px] text-[14px] outline-none focus:border-[#1677FF]"
              >
                <option value="enabled">启用中</option>
                <option value="disabled">已禁用</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-[6px] text-[14px] font-bold text-[#00000073] hover:bg-[#F5F5F5] transition-all"
            >
              取消
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2 bg-[#1677FF] hover:bg-blue-700 text-white rounded-[6px] text-[14px] font-bold shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-blue-500/20 transition-all"
            >
              {initialData ? '保存修改' : '立即创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
