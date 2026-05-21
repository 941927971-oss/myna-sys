import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface PaginationProps {
  total: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  className?: string;
}

export default function Pagination({
  total,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  className
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  const [jumpValue, setJumpValue] = React.useState('');

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const page = parseInt(jumpValue);
    if (!isNaN(page) && page >= 1 && page <= totalPages) {
      onPageChange(page);
      setJumpValue('');
    }
  };

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white border-t border-[#F0F0F0]", className)}>
      <div className="flex items-center gap-6 text-[14px] text-[#00000073]">
        <span>共 <span className="font-bold text-[#000000D9]">{total}</span> 条数据</span>
        
        <div className="flex items-center gap-2">
          <span>每页展示</span>
          <select 
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="bg-[#FAFAFA] border border-[#F0F0F0] rounded px-2 py-1 text-[12px] font-bold text-[#000000D9] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          >
            {[10, 20, 50, 100].map(size => (
              <option key={size} value={size}>{size} 条</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <button 
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
            className="p-1.5 rounded hover:bg-[#F5F5F5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="首页"
          >
            <ChevronsLeft size={16} />
          </button>
          <button 
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-1.5 rounded hover:bg-[#F5F5F5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="上一页"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex items-center px-3 text-[14px] font-bold">
            <span className="text-[#1677FF]">{currentPage}</span>
            <span className="mx-1 text-slate-300">/</span>
            <span className="text-[#00000073]">{totalPages || 1}</span>
          </div>

          <button 
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-1.5 rounded hover:bg-[#F5F5F5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="下一页"
          >
            <ChevronRight size={16} />
          </button>
          <button 
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-1.5 rounded hover:bg-[#F5F5F5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="末页"
          >
            <ChevronsRight size={16} />
          </button>
        </div>

        <form onSubmit={handleJump} className="flex items-center gap-2 text-[14px] text-[#00000073] border-l border-[#F0F0F0] pl-4">
          <span>跳转至</span>
          <input 
            type="text" 
            value={jumpValue}
            onChange={(e) => setJumpValue(e.target.value.replace(/\D/g, ''))}
            className="w-12 px-2 py-1 bg-[#FAFAFA] border border-[#F0F0F0] rounded text-center text-[12px] font-bold text-[#000000D9] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          />
          <span>页</span>
          <button type="submit" className="hidden" />
        </form>
      </div>
    </div>
  );
}
