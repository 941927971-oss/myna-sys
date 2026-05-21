import React from 'react';
import { X, Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface TailFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data?: any;
  defaultType?: string;
}

export default function TailFormModal({ isOpen, onClose, onSave, data, defaultType }: TailFormModalProps) {
  if (!isOpen) return null;

  const [type, setType] = React.useState(data?.type || defaultType || 'general');
  const [text, setText] = React.useState(data?.text || '');
  const [position, setPosition] = React.useState(data?.position || '文首');
  const [accountId, setAccountId] = React.useState(data?.accountId || '');
  const [accountName, setAccountName] = React.useState(data?.accountName || '');

  React.useEffect(() => {
    setType(data?.type || defaultType || 'general');
    setText(data?.text || '');
    setPosition(data?.position || '文首');
    setAccountId(data?.accountId || '');
    setAccountName(data?.accountName || '');
  }, [data, defaultType, isOpen]);

  const isSaveDisabled = !text.trim() || (type === 'account' && (!accountId.trim() || !accountName.trim()));

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4"
    >
      <div className="bg-white rounded-[8px] shadow-xl w-full max-w-lg p-6 space-y-4">
        <h3 className="text-[18px] font-bold text-[#000000D9]">{data ? '编辑小尾巴' : '添加小尾巴'}</h3>
        
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">小尾巴类型</label>
          <div className="flex bg-[#F5F5F5] p-1 rounded-[6px] w-full">
            <button 
              type="button"
              onClick={() => setType('general')}
              className={cn(
                "flex-1 py-1.5 text-[14px] font-medium rounded-[6px] transition-all",
                type === 'general' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
              )}
            >
              通用小尾巴
            </button>
            <button 
              type="button"
              onClick={() => setType('account')}
              className={cn(
                "flex-1 py-1.5 text-[14px] font-medium rounded-[6px] transition-all",
                type === 'account' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
              )}
            >
              账号小尾巴
            </button>
          </div>
        </div>

        {type === 'account' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[14px] font-medium text-[#000000D9]">账号 ID</label>
              <input 
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
                placeholder="请输入账号 ID，如 A001"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[14px] font-medium text-[#000000D9]">账号名称</label>
              <input 
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
                placeholder="请输入账号名称"
              />
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">小尾巴文字</label>
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none resize-none"
            placeholder="请输入小尾巴内容"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">位置</label>
          <select 
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
          >
            <option>文首</option>
            <option>文末</option>
            <option>文中</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button onClick={onClose} className="px-4 py-2 text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px]">取消</button>
          <button 
            disabled={isSaveDisabled}
            onClick={() => {
              onSave({ 
                type, 
                text, 
                position, 
                accountId: type === 'account' ? accountId : '', 
                accountName: type === 'account' ? accountName : '' 
              });
              onClose();
            }}
            className={cn(
              "px-4 py-2 text-white rounded-[6px] transition-colors",
              isSaveDisabled 
                ? "bg-[#F5F5F5] text-[#00000040] border border-[#D9D9D9] cursor-not-allowed" 
                : "bg-[#1677FF] hover:bg-blue-700"
            )}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}
