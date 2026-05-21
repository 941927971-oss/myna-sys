import React from 'react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export default function DeleteConfirmationModal({ isOpen, onClose, onConfirm, title, message }: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[8px] shadow-xl w-full max-w-sm p-6 space-y-4">
        <h3 className="text-[18px] font-bold text-[#000000D9]">{title}</h3>
        <p className="text-[14px] text-[#00000073]">{message}</p>
        
        <div className="flex justify-end gap-2 pt-4">
          <button onClick={onClose} className="px-4 py-2 text-[#00000073] hover:bg-[#F5F5F5] rounded-[6px]">取消</button>
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 bg-[#FF4D4F] text-white rounded-[6px] hover:bg-rose-700"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}
