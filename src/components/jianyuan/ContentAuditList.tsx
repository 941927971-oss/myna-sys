import React, { useState } from 'react';
import { Search, Filter, ChevronRight, Eye, MoreHorizontal, User, Calendar, Clock, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';

type AuditStatus = 'draft' | 'pending' | 'audit1' | 'audit2' | 'audit3' | 'passed' | 'rejected' | 'distributed';

const statusMap: Record<AuditStatus, { label: string, color: string }> = {
  draft: { label: '草稿', color: 'bg-[#F5F5F5] text-[#00000073]' },
  pending: { label: '待审核', color: 'bg-[#E6F4FF] text-[#1677FF]' },
  audit1: { label: '一审中', color: 'bg-indigo-50 text-indigo-600' },
  audit2: { label: '二审中', color: 'bg-violet-50 text-violet-600' },
  audit3: { label: '三审中', color: 'bg-purple-50 text-purple-600' },
  passed: { label: '已通过', color: 'bg-[#F6FFED] text-[#52C41A]' },
  rejected: { label: '已驳回', color: 'bg-[#FFF2F0] text-[#FF4D4F]' },
  distributed: { label: '已分发', color: 'bg-[#52C41A] text-white' },
};

const mockData = [
  { id: 'C-001', title: '2026年全球科技峰会在深开幕，聚焦AI大模型与人形机器人', author: '张三', role: '资深编辑', time: '2026-04-29 08:30', status: 'audit1' as AuditStatus, risk: '低', riskColor: 'text-[#52C41A]' },
  { id: 'C-002', title: '某地区突发强对流天气，气象部门发布蓝色预警', author: '李四', role: '时政记者', time: '2026-04-29 09:12', status: 'audit2' as AuditStatus, risk: '中', riskColor: 'text-[#FA8C16]' },
  { id: 'C-003', title: '深度调研：新能源汽车充电桩布局的“最后一公里”痛点', author: '王五', role: '行业分析师', time: '2026-04-29 10:05', status: 'pending' as AuditStatus, risk: '低', riskColor: 'text-[#52C41A]' },
  { id: 'C-004', title: '关于城市更新计划的若干建议与市民反馈综述', author: '赵六', role: '社区运营', time: '2026-04-29 11:20', status: 'audit3' as AuditStatus, risk: '高', riskColor: 'text-[#FF4D4F]' },
  { id: 'C-005', title: '春季花卉展览吸引万名游客，花海景观刷爆朋友圈', author: '钱七', role: '生活编辑', time: '2026-04-29 12:45', status: 'passed' as AuditStatus, risk: '低', riskColor: 'text-[#52C41A]' },
  { id: 'C-006', title: '某短视频平台热门挑战赛背后的算法逻辑解析', author: '孙八', role: '技术专栏', time: '2026-04-29 14:10', status: 'rejected' as AuditStatus, risk: '中', riskColor: 'text-[#FA8C16]' },
];

export default function ContentAuditList({ onSelect }: { onSelect: (id: string) => void }) {
  const [activeTab, setActiveTab] = useState<AuditStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = mockData.filter(item => {
    const matchesTab = activeTab === 'all' || item.status === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  const tabs: { id: AuditStatus | 'all', label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'pending', label: '待审核' },
    { id: 'audit1', label: '一审' },
    { id: 'audit2', label: '二审' },
    { id: 'audit3', label: '三审' },
    { id: 'passed', label: '已通过' },
    { id: 'rejected', label: '已驳回' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="flex flex-wrap gap-1 p-1 bg-[#FAFAFA] rounded-[8px] border border-[#F0F0F0]">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 text-[12px] font-bold rounded-[6px] transition-all",
                activeTab === tab.id 
                  ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" 
                  : "text-[#00000073] hover:text-[#000000D9] hover:bg-white/50"
              )}
            >
              {tab.label}
              {tab.id !== 'all' && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-[6px] bg-[#F5F5F5] text-[#00000040] font-mono">
                  {mockData.filter(i => i.status === tab.id).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
            <input
              type="text"
              placeholder="搜索标题、ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
            />
          </div>
          <button className="p-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[#00000073] hover:bg-[#F5F5F5] transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="card-base bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFAFA]/50 border-b border-[#F0F0F0]">
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">稿件 ID / 标题</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-center">状态</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">提交人</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">风险评分</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-right">时间</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-right sticky right-0 bg-white">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((item) => (
                <tr 
                  key={item.id} 
                  className="hover:bg-[#FAFAFA]/80 transition-colors group cursor-pointer"
                  onClick={() => onSelect(item.id)}
                >
                  <td className="px-6 py-4 min-w-[300px]">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono p-1 rounded bg-[#F5F5F5] text-[#00000073] leading-none">{item.id}</span>
                        <h4 className="text-[14px] font-bold text-[#000000D9] line-clamp-1">{item.title}</h4>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={cn("px-2.5 py-1 rounded-[6px] text-[11px] font-black tracking-tight", statusMap[item.status].color)}>
                      {statusMap[item.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#F5F5F5] flex items-center justify-center">
                        <User size={12} className="text-[#00000040]" />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-[#000000D9]">{item.author}</p>
                        <p className="text-[10px] text-[#00000040]">{item.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", item.riskColor)}></div>
                      <span className="text-[12px] font-medium text-[#00000073]">{item.risk}风险</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex flex-col items-end gap-1 text-[11px] text-[#00000040] font-medium">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {item.time.split(' ')[0]}</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {item.time.split(' ')[1]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right sticky right-0 bg-white/95 backdrop-blur-sm group-hover:bg-[#FAFAFA]/95 transition-colors border-l border-[#F0F0F0]">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(item.id);
                      }}
                      className="px-4 py-2 bg-[#1677FF] text-white text-[12px] font-black rounded-[8px] hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)] active:scale-95"
                    >
                      审校处理
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredData.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-[#00000040]">
            <p className="text-[14px]">暂无数据</p>
          </div>
        )}
      </div>
    </div>
  );
}
