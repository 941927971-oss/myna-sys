import React from 'react';
import { X, Check } from 'lucide-react';

interface SensitiveCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: string) => void;
}

export default function SensitiveCategoryModal({ isOpen, onClose, onSave }: SensitiveCategoryModalProps) {
  if (!isOpen) return null;

  const [category, setCategory] = React.useState('');

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[8px] shadow-xl w-full max-w-sm p-6 space-y-4">
        <h3 className="text-[18px] font-bold text-[#000000D9]">新增敏感词分类</h3>
        
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">分类名称</label>
          <input 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
            placeholder="请输入分类名称"
          />
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button onClick={onClose} className="px-4 py-2 text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px]">取消</button>
          <button 
            onClick={() => {
              onSave(category);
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
