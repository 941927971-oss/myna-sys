import React, { useState } from 'react';
import { Settings, Users, Share2, Plus, Trash2, Search, Save, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function JianyuanConfig() {
  const [activeSubTab, setActiveSubTab] = useState<'workflow' | 'mapping'>('workflow');

  const mappings = [
    { id: 1, role: '娱乐编辑', group: '娱乐组', accounts: ['抖音娱乐号', '小红书娱乐号', '今日头条'] },
    { id: 2, role: '时政编辑', group: '时政组', accounts: ['官方公众号', '新闻客户端', '微博官方'] },
    { id: 3, role: '地方编辑', group: '地方组', accounts: ['地方号矩阵', '当地新闻网'] },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-[#000000D9]">审校系统配置</h1>
        <p className="text-[14px] text-[#00000073] font-medium">配置审核流程、权限映射及默认分发规则</p>
      </div>

      <div className="flex gap-2 p-1 bg-[#FAFAFA] w-fit rounded-[8px] border border-[#F0F0F0]">
        <button
          onClick={() => setActiveSubTab('workflow')}
          className={cn(
            "px-6 py-2 text-[14px] font-bold rounded-[6px] transition-all",
            activeSubTab === 'workflow' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          流程节点配置
        </button>
        <button
          onClick={() => setActiveSubTab('mapping')}
          className={cn(
            "px-6 py-2 text-[14px] font-bold rounded-[6px] transition-all",
            activeSubTab === 'mapping' ? "bg-white text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]" : "text-[#00000073] hover:text-[#000000D9]"
          )}
        >
          默认账号映射
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeSubTab === 'mapping' ? (
            <div className="card-base bg-white overflow-hidden">
               <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                  <h3 className="font-bold text-[#000000D9]">角色 - 账号映射规则</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white text-[12px] font-bold rounded-[8px] shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
                    <Plus size={16} /> 新增规则
                  </button>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAFAFA]/50 text-[10px] font-black text-[#00000040] uppercase tracking-widest">
                        <th className="px-6 py-4">编辑角色 / 分组</th>
                        <th className="px-6 py-4">默认分发账号</th>
                        <th className="px-6 py-4 text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F0F0]">
                      {mappings.map((m) => (
                        <tr key={m.id} className="hover:bg-[#FAFAFA]/50 transition-colors">
                          <td className="px-6 py-6">
                             <div>
                                <p className="text-[14px] font-bold text-[#000000D9]">{m.role}</p>
                                <p className="text-[12px] text-[#00000040] mt-0.5">{m.group}</p>
                             </div>
                          </td>
                          <td className="px-6 py-6">
                             <div className="flex flex-wrap gap-1.5">
                                {m.accounts.map((acc, i) => (
                                  <span key={i} className="px-2 py-1 bg-[#E6F4FF] text-[#1677FF] text-[10px] font-bold rounded">
                                    {acc}
                                  </span>
                                ))}
                             </div>
                          </td>
                          <td className="px-6 py-6 text-right">
                             <div className="flex justify-end gap-2">
                                <button className="p-2 text-[#00000040] hover:text-[#1677FF] hover:bg-white rounded-[6px] transition-all">
                                   <Settings size={14} />
                                </button>
                                <button className="p-2 text-[#00000040] hover:text-[#FF4D4F] hover:bg-white rounded-[6px] transition-all">
                                   <Trash2 size={14} />
                                </button>
                             </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
               </div>
            </div>
          ) : (
            <div className="card-base bg-white p-8">
               <h3 className="font-bold text-[#000000D9] mb-8 flex items-center gap-2">
                 <Share2 size={20} className="text-[#1677FF]" /> 标准三审流程配置
               </h3>
               <div className="space-y-10 relative before:absolute before:left-5 before:top-4 before:bottom-4 before:w-[2px] before:bg-[#FAFAFA] before:z-0">
                  {[
                    { id: 'audit1', label: '一审节点 (初审)', desc: '内容合规性及基本事实查验', roles: ['组长', '特邀审稿人'] },
                    { id: 'audit2', label: '二审节点 (复审)', desc: '深度审查及舆情风险评估', roles: ['主编', '频道负责人'] },
                    { id: 'audit3', label: '三审节点 (终审)', desc: '内容最终定稿及准发布确认', roles: ['总编辑', '运营总监'] },
                  ].map((node, i) => (
                    <div key={node.id} className="relative z-10 flex gap-8 group">
                       <div className="w-10 h-10 rounded-full bg-white border-2 border-[#1677FF] flex items-center justify-center font-black text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] group-hover:bg-[#1677FF] group-hover:text-white transition-all">
                          {i + 1}
                       </div>
                       <div className="flex-1 p-6 rounded-[12px] border border-[#F0F0F0] bg-white group-hover:border-blue-200 transition-all">
                          <div className="flex justify-between items-start mb-4">
                             <div>
                                <h4 className="text-[16px] font-bold text-[#000000D9]">{node.label}</h4>
                                <p className="text-[14px] text-[#00000040] mt-1">{node.desc}</p>
                             </div>
                             <div className="flex gap-2">
                                <span className={cn(
                                  "px-2 py-0.5 rounded text-[10px] font-black uppercase",
                                  i === 2 ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-[#1677FF]"
                                )}>
                                  {i === 2 ? '终审权' : '审核权'}
                                </span>
                             </div>
                          </div>
                          <div className="flex items-center gap-4">
                             <p className="text-[12px] text-[#00000040] font-bold uppercase tracking-widest">具备权限角色:</p>
                             <div className="flex -space-x-2">
                                {node.roles.map((r, ri) => (
                                  <div key={ri} className="w-7 h-7 rounded-full bg-[#F5F5F5] border-2 border-white flex items-center justify-center text-[9px] font-black text-[#00000073] uppercase cursor-help" title={r}>
                                    {r.substring(0, 1)}
                                  </div>
                                ))}
                                <button className="w-7 h-7 rounded-full bg-[#E6F4FF] border-2 border-white flex items-center justify-center text-[#1677FF] hover:bg-blue-100 transition-all">
                                  <Plus size={12} />
                                </button>
                             </div>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
           <div className="card-base bg-white p-6">
              <h3 className="font-bold text-[#000000D9] mb-6 px-1">全局策略</h3>
              <div className="space-y-4">
                 {[
                   { label: '强制驳回意见', value: true, desc: '驳回时必须选择或填写原因' },
                   { label: '启用 AI 自动拦截', value: false, desc: 'AI 识别极高风险时直接阻断提交' },
                   { label: '审核人转交开关', value: true, desc: '允许审核人将任务转交给其他同级' },
                   { label: '允许逾期审核', value: true, desc: '任务超过 24h 未审是否保留在队列' },
                 ].map((policy, i) => (
                   <div key={i} className="flex items-start gap-4 p-4 rounded-[8px] hover:bg-[#FAFAFA] transition-colors">
                      <div className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-[#E8E8E8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-0.5">
                         <div className={cn(
                           "pointer-events-none block h-4 w-4 rounded-full bg-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] ring-0 transition-transform",
                           policy.value ? "translate-x-4" : "translate-x-1"
                         )} />
                      </div>
                      <div>
                         <p className="text-[14px] font-bold text-[#000000D9]">{policy.label}</p>
                         <p className="text-[10px] text-[#00000040] leading-normal mt-1">{policy.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-8 py-3 bg-slate-900 text-white text-[14px] font-black rounded-[8px] hover:bg-slate-800 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]">
                保存全局配置
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
