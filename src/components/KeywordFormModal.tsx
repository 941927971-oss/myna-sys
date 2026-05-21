import React from 'react';

interface KeywordFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data?: any;
}

export default function KeywordFormModal({ isOpen, onClose, onSave, data }: KeywordFormModalProps) {
  if (!isOpen) return null;

  const [word, setWord] = React.useState(data?.word || '');
  const [category, setCategory] = React.useState(data?.category || 'others');

  React.useEffect(() => {
    setWord(data?.word || '');
    setCategory(data?.category || 'others');
  }, [data, isOpen]);

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[8px] shadow-xl w-full max-w-lg p-6 space-y-4">
        <h3 className="text-[18px] font-bold text-[#000000D9]">{data ? '编辑违禁词' : '添加违禁词'}</h3>
        
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">违禁词</label>
          <input 
            value={word}
            onChange={(e) => setWord(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
            placeholder="请输入违禁词"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[14px] font-medium text-[#000000D9]">分类</label>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-[#D9D9D9] rounded-[6px] focus:ring-2 focus:ring-[#1677FF] outline-none"
          >
            <option value="politics">政治敏感</option>
            <option value="porn">涉黄/低俗</option>
            <option value="ads">广告法/极限词</option>
            <option value="induction">诱导/虚假宣传</option>
            <option value="others">其他违规</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button onClick={onClose} className="px-4 py-2 text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px]">取消</button>
          <button 
            onClick={() => {
              onSave({ word, category });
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
