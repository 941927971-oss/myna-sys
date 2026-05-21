import React from 'react';
import { LayoutDashboard, FileCheck, AlertTriangle, Clock, TrendingUp, History } from 'lucide-react';
import { cn } from '../../lib/utils';

const stats = [
  { title: '待一审稿件', value: '124', trend: 12, icon: Clock, color: 'bg-[#1677FF]' },
  { title: 'AI 高风险提示', value: '18', trend: -5, icon: AlertTriangle, color: 'bg-[#FF4D4F]' },
  { title: '今日已通过', value: '856', trend: 8.2, icon: FileCheck, color: 'bg-[#52C41A]' },
  { title: '平均审核耗时', value: '18.5m', trend: -2.4, icon: TrendingUp, color: 'bg-[#FA8C16]' },
];

export default function JianyuanWorkbench() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="card-base p-6 bg-white hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[14px] text-[#00000073] font-medium">{item.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-[#000000D9]">{item.value}</h3>
                <div className={cn(
                  "flex items-center gap-1 text-[12px] mt-2 font-medium",
                  item.trend > 0 ? "text-[#52C41A]" : "text-[#FF4D4F]"
                )}>
                  <span>{item.trend > 0 ? '↑' : '↓'} {Math.abs(item.trend)}% 较昨日</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-[8px] text-white", item.color)}>
                <item.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-base p-6 bg-white">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#000000D9]">实时审校队列</h3>
            <button 
              onClick={() => (window as any).setActiveTab?.('audit-list')}
              className="text-[14px] text-[#1677FF] font-medium hover:underline"
            >
              查看全部
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-50 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">
                  <th className="px-4 py-3">内容标题</th>
                  <th className="px-4 py-3">提交人</th>
                  <th className="px-4 py-3">当前节点</th>
                  <th className="px-4 py-3">AI 风险</th>
                  <th className="px-4 py-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { id: 1, title: '2026年全球科技峰会在深开幕，聚焦AI大模型', author: '张三', stage: '一审中', risk: '低', riskColor: 'bg-[#52C41A]' },
                  { id: 2, title: '某地区突发降雨，提醒市民出行注意安全', author: '李四', stage: '二审中', risk: '中', riskColor: 'bg-[#FA8C16]' },
                  { id: 3, title: '深度分析：全球半导体产业布局新趋势', author: '王五', stage: '一审中', risk: '低', riskColor: 'bg-[#52C41A]' },
                  { id: 4, title: '关于某项公共政策的专家解读与建议', author: '赵六', stage: '三审中', risk: '高', riskColor: 'bg-[#FF4D4F]' },
                ].map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-4 py-4 min-w-[200px]">
                      <span className="text-[14px] font-medium text-[#000000D9] line-clamp-1">{row.title}</span>
                    </td>
                    <td className="px-4 py-4 text-[14px] text-[#00000073]">{row.author}</td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-0.5 rounded-full bg-[#E6F4FF] text-[#1677FF] text-[10px] font-bold">{row.stage}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <div className={cn("w-2 h-2 rounded-full", row.riskColor)}></div>
                        <span className="text-[12px] font-medium text-[#00000073]">{row.risk}风险</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button className="text-[#1677FF] hover:text-[#1677FF] text-[14px] font-bold">审核</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-base p-6 bg-white">
          <h3 className="font-bold text-[#000000D9] mb-6">审校动态日志</h3>
          <div className="space-y-6">
            {[
              { user: '管理员', action: '终审通过', target: '《全球经济展望》', time: '2分钟前', icon: FileCheck, color: 'text-[#52C41A]' },
              { user: '李四', action: '提交一审', target: '《春季养生指南》', time: '15分钟前', icon: History, color: 'text-[#1677FF]' },
              { user: '王五', action: '驳回稿件', target: '《AI 伦理探讨》', time: '45分钟前', icon: History, color: 'text-[#FF4D4F]' },
              { user: '张三', action: '分发成功', target: '《足球锦标赛战报》', time: '1小时前', icon: TrendingUp, color: 'text-[#52C41A]' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className={cn("p-2 rounded-[6px] bg-[#FAFAFA] mt-1", item.color)}>
                  <item.icon size={16} />
                </div>
                <div>
                  <p className="text-[12px] text-[#000000D9] font-bold">{item.user} <span className="text-[#00000073] font-medium">{item.action}</span></p>
                  <p className="text-[10px] text-[#00000040] mt-0.5 truncate max-w-[140px]">{item.target}</p>
                  <p className="text-[9px] text-slate-300 mt-1 uppercase font-bold tracking-wider">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => (window as any).setActiveTab?.('audit-logs')}
            className="w-full mt-8 py-2.5 rounded-[8px] border border-[#F0F0F0] text-[12px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-colors"
          >
            查看完整审计链路
          </button>
        </div>
      </div>
    </div>
  );
}
