import React from 'react';

interface SourceRiskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data?: any;
}

export default function SourceRiskFormModal({ isOpen, onClose, onSave, data }: SourceRiskFormModalProps) {
  if (!isOpen) return null;

  const [name, setName] = React.useState(data?.name || '');
  const [risk, setRisk] = React.useState(data?.risk || 'low');
  const [status, setStatus] = React.useState(data?.status || 'enabled');

  React.useEffect(() => {
    setName(data?.name || '');
    setRisk(data?.risk || 'low');
    setStatus(data?.status || 'enabled');
  }, [data, isOpen]);

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[8px] shadow-xl w-full max-w-lg p-6 space-y-4">
        <h3 className="text-[18px] font-bold text-[#000000D9]">{data ? '编辑信源风险' : '新增信源风险'}</h3>
        
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">风险项名称</label>
          <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
            placeholder="请输入风险项名称"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">风险等级</label>
          <select 
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
          >
            <option value="low">低风险</option>
            <option value="medium">中风险</option>
            <option value="high">高风险</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">状态</label>
          <select 
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
          >
            <option value="enabled">已启用</option>
            <option value="disabled">已禁用</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button onClick={onClose} className="px-4 py-2 text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px]">取消</button>
          <button 
            onClick={() => {
              onSave({ name, risk, status });
              onClose();
            }}
            className="px-4 py-2 bg-[#1677FF] text-white rounded-[6px] hover:bg-blue-700"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}
