import React from 'react';
import { Fingerprint, Search, Filter, Download, Clock, User, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const auditLogs = [
  { id: 'LOG-001', user: '张主编', action: '角色权限更新', target: '李编辑', desc: '提升角色至 内容审核员', status: '成功', time: '2026-04-29 10:15:22' },
  { id: 'LOG-002', user: '系统', action: '访问被拒绝', target: '王记者', desc: '由于数据范围“本人”限制，拒绝访问部门稿件', status: '拒绝访问', time: '2026-04-29 09:45:10' },
  { id: 'LOG-003', user: 'Admin', action: '内容范围配置', target: '组织架构', desc: '修改中央新闻部默认权限为 本部门', status: '成功', time: '2026-04-29 09:12:05' },
  { id: 'LOG-004', user: '孙运营', action: '账号映射绑定', target: '千川账号', desc: '批量绑定体育组 12 个分发账号', status: '成功', time: '2026-04-29 08:30:15' },
  { id: 'LOG-005', user: '赵审计', action: '审计报表导出', target: '全量日志', desc: '导出 2026-03 审计报表', status: '成功', time: '2026-04-28 17:40:00' },
];

export default function AuditCenter() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[12px] bg-slate-900 flex items-center justify-center text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-200">
            <Fingerprint size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#000000D9]">安全合规审计中心</h1>
            <p className="text-[14px] text-[#00000073] font-medium mt-1">追溯系统级权限变更、敏感操作及访问拦截快照</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] hover:bg-[#FAFAFA] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
          <Download size={18} /> 导出审计包
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '今日拦截次数', value: '142', color: 'text-[#FF4D4F]', icon: AlertCircle },
          { label: '权限变更记录', value: '28', color: 'text-[#1677FF]', icon: Clock },
          { label: '合规评估得分', value: '98', color: 'text-[#52C41A]', icon: CheckCircle2 },
          { label: '高危操作警告', value: '0', color: 'text-[#00000040]', icon: ShieldCheck },
        ].map((stat, i) => (
          <div key={i} className="card-base p-6 bg-white">
            <p className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className={cn("text-2xl font-black", stat.color)}>{stat.value}</h3>
              <stat.icon size={20} className="text-slate-100" />
            </div>
          </div>
        ))}
      </div>

      <div className="card-base bg-white overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="p-6 border-b border-slate-50 flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-[240px]">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={14} />
               <input type="text" placeholder="搜索操作代码、对象、说明..." className="w-full pl-9 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] focus:outline-none" />
            </div>
            <div className="flex gap-2">
               <button className="px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] flex items-center gap-2">
                 <Filter size={14} /> 全部状态
               </button>
               <button className="px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[12px] font-bold text-[#00000073] flex items-center gap-2">
                 <Clock size={14} /> 本周
               </button>
            </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFAFA]/50 border-b border-[#F0F0F0]">
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">时间 / ID</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">操作人</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">事件代码</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">动作说明</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-right">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#FAFAFA]/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-[12px] font-mono font-bold text-[#000000D9]">{log.time}</span>
                      <span className="text-[10px] text-[#00000040] italic">#{log.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                       <User size={14} className="text-slate-300" />
                       <span className="text-[14px] font-bold text-[#000000D9]">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider",
                      log.status === '拒绝访问' ? "bg-[#FFF2F0] text-[#FF4D4F]" : "bg-[#E6F4FF] text-[#1677FF]"
                    )}>{log.action}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-0.5">
                       <p className="text-[12px] font-bold text-[#000000D9]">{log.desc}</p>
                       <p className="text-[10px] text-[#00000040]">对象：{log.target}</p>
                    </div>
                  </td>
                   <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                       {log.status === '成功' ? (
                         <CheckCircle2 size={16} className="text-[#52C41A]" />
                       ) : (
                         <XCircle size={16} className="text-[#FF4D4F]" />
                       )}
                       <span className={cn(
                         "text-[10px] font-black uppercase",
                         log.status === '成功' ? "text-[#52C41A]" : "text-[#FF4D4F]"
                       )}>{log.status === '成功' ? '已成功' : '被拦截'}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ShieldCheck({ className, size }: { className?: string; size?: number }) {
  return <AlertCircle className={className} size={size} />;
}
