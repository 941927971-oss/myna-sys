import React, { useState } from 'react';
import { Key, ShieldCheck, Plus, Trash2, ListTree, ChevronRight, Lock, Check, Globe, Share2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const roles = [
  { id: 'R1', name: '超级管理员', desc: '系统全能管理员，拥有最高级审计与配置权', users: 2, permissions: '全量权限' },
  { id: 'R2', name: '稿件编辑', desc: '内容创作岗，仅能操作本人稿件及素材', users: 45, permissions: '内容编辑, 内容保存' },
  { id: 'R3', name: '一审人员', desc: '一审审核员，负责内容合规性初筛', users: 12, permissions: '初审通过, 内容查看' },
  { id: 'R4', name: '终审人员', desc: '终审审核员，拥有发布决策权', users: 3, permissions: '终审签发, 发布执行' },
  { id: 'R5', name: '分发运营', desc: '分发运营人员，操作多平台任务下发', users: 8, permissions: '分发推送' },
  { id: 'R6', name: '产研人员', desc: '产品研发岗，负责系统运维与功能迭代', users: 5, permissions: '系统监控, 日志查看' },
  { id: 'R7', name: '游客', desc: '临时访问角色，仅拥有公开数据的查阅权限', users: 0, permissions: '公共数据查看' },
];

export default function RoleManagement() {
  const [selectedRole, setSelectedRole] = useState(roles[1]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const permissionTree = [
    { 
      platform: 'haina', 
      label: '海纳内容获取', 
      icon: Globe,
      modules: [
        { 
          name: '线索中心', 
          actions: [
            { label: '查看线索', code: 'haina:clue:view' },
            { label: '抓取任务启动', code: 'haina:task:start' },
            { label: '配置爬虫', code: 'haina:spider:config' }
          ]
        },
        { 
          name: '作者管理', 
          actions: [
            { label: '作者拉黑', code: 'haina:author:block' },
            { label: '批量删除', code: 'haina:author:delete' }
          ]
        }
      ]
    },
    { 
      platform: 'jianyuan', 
      label: '鉴渊内容审校', 
      icon: ListTree,
      modules: [
        { 
          name: '审校工作台', 
          actions: [
            { label: '一审通过', code: 'audit:step1:pass' },
            { label: '二审通过', code: 'audit:step2:pass' },
            { label: '终审签发', code: 'audit:final:approve' },
            { label: '稿件驳回', code: 'audit:reject' },
            { label: '转交任务', code: 'audit:transfer' }
          ]
        },
        { 
          name: 'AI 辅助', 
          actions: [
            { label: '执行安全检查', code: 'ai:scan:exec' },
            { label: '查看风险报告', code: 'ai:report:view' }
          ]
        }
      ]
    },
    { 
      platform: 'qianchuan', 
      label: '千川内容分发', 
      icon: Share2,
      modules: [
        { 
          name: '分发控制台', 
          actions: [
            { label: '立即发布', code: 'dist:publish:now' },
            { label: '定时发布', code: 'dist:publish:schedule' },
            { label: '强制下架', code: 'dist:withdraw' }
          ]
        },
        { 
          name: '账号/Agent', 
          actions: [
            { label: '账号授权绑定', code: 'account:bind' },
            { label: 'Agent 状态变更', code: 'agent:status' }
          ]
        }
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">角色与权限配置</h1>
          <p className="text-[14px] text-[#00000073] font-medium">通过角色定义功能边界，实现 RBAC 标准权限控制</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#1677FF] text-white text-[14px] font-bold hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]"
        >
          <Plus size={18} /> 创建新角色
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 space-y-4">
          <div className="card-base bg-white p-2">
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-[8px] transition-all text-left",
                  selectedRole.id === role.id ? "bg-[#1677FF] text-white shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]" : "hover:bg-[#FAFAFA] text-[#00000073]"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-[6px]", selectedRole.id === role.id ? "bg-[#1677FF]" : "bg-[#F5F5F5]")}>
                    <Key size={16} />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold">{role.name}</p>
                    <p className={cn("text-[10px] truncate max-w-[160px]", selectedRole.id === role.id ? "text-blue-100" : "text-[#00000040]")}>{role.desc}</p>
                  </div>
                </div>
                <ChevronRight size={14} className={selectedRole.id === role.id ? "opacity-100" : "opacity-30"} />
              </button>
            ))}
          </div>
        </div>

        <div className="xl:col-span-8 space-y-6">
          <div className="card-base bg-white overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
            <div className="border-b border-[#F0F0F0] p-6 flex justify-between items-center bg-[#FAFAFA]/50">
              <div>
                <h3 className="text-[18px] font-bold text-[#000000D9]">权限清单：{selectedRole.name}</h3>
                <p className="text-[12px] text-[#00000073] mt-1">请勾选该角色在各个板块下具备的按钮级操作权限 (Action Code)</p>
              </div>
              <button className="px-6 py-2.5 bg-slate-900 text-white text-[12px] font-black rounded-[8px] hover:bg-slate-800 tracking-widest uppercase shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-slate-200">
                保存权限变更
              </button>
            </div>

            <div className="p-0">
               <div className="divide-y divide-slate-50">
                  {permissionTree.map((plat) => (
                    <div key={plat.platform} className="p-8 group hover:bg-[#FAFAFA]/30 transition-all">
                       <div className="flex items-center gap-4 mb-8">
                          <div className="w-10 h-10 rounded-[12px] bg-white border border-[#F0F0F0] flex items-center justify-center text-[#00000040] group-hover:border-[#1677FF] group-hover:text-[#1677FF] transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                             <plat.icon size={20} />
                          </div>
                          <div className="flex-1">
                             <h4 className="text-[16px] font-black text-[#000000D9] tracking-tight">{plat.label}</h4>
                             <p className="text-[10px] text-[#00000040] font-mono tracking-widest uppercase">{plat.platform}_permissions</p>
                          </div>
                          <button className="text-[10px] font-black text-[#1677FF] uppercase tracking-widest hover:underline">平台全选</button>
                       </div>

                       <div className="space-y-8 pl-14">
                          {plat.modules.map((mod, mi) => (
                            <div key={mi} className="space-y-4">
                               <div className="flex items-center gap-2">
                                  <Lock size={12} className="text-slate-300" />
                                  <span className="text-[12px] font-bold text-[#00000073] uppercase tracking-widest">{mod.name}</span>
                               </div>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {mod.actions.map((action, ai) => (
                                    <label key={ai} className="flex items-center justify-between p-4 rounded-[12px] border border-[#F0F0F0] bg-white hover:border-blue-200 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] hover:shadow-blue-50/50 cursor-pointer transition-all group/item">
                                       <div className="flex flex-col gap-0.5">
                                          <span className="text-[14px] font-bold text-[#000000D9] group-hover/item:text-[#1677FF] transition-colors">{action.label}</span>
                                          <span className="text-[10px] font-mono text-[#00000040]">{action.code}</span>
                                       </div>
                                       <div className={cn(
                                         "w-5 h-5 rounded-[6px] border-2 flex items-center justify-center transition-all",
                                         Math.random() > 0.5 ? "border-[#1677FF] bg-[#1677FF] text-white" : "border-[#F0F0F0] bg-white"
                                       )}>
                                          <Check size={12} strokeWidth={4} />
                                       </div>
                                    </label>
                                  ))}
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Role Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-8 border-b border-slate-50">
                 <div className="flex justify-between items-center mb-1">
                    <h2 className="text-2xl font-bold text-[#000000D9]">创建新业务角色</h2>
                    <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-[#FAFAFA] rounded-[8px] transition-all">
                       <Trash2 size={20} className="text-[#00000040]" />
                    </button>
                 </div>
                 <p className="text-[14px] text-[#00000073]">通过定义角色，您可以批量管理具备相同业务职能的一组用户权限。</p>
              </div>
              <div className="p-8 space-y-6">
                 <div>
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">角色名称</label>
                    <input type="text" placeholder="例如：资深政治审校员..." className="w-full px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">职责描述</label>
                    <textarea placeholder="描述该角色的业务职能与主要操作边界..." className="w-full h-24 px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 resize-none" />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-[#00000040] uppercase tracking-widest mb-2 block">继承自 (Parent Role)</label>
                    <select className="w-full px-4 py-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none text-[#00000073]">
                       <option>无继承</option>
                       <option>稿件编辑 (基础权限)</option>
                       <option>一审人员 (审校基础)</option>
                    </select>
                 </div>
              </div>
              <div className="p-8 bg-[#FAFAFA] flex gap-3">
                 <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-[#F0F0F0] rounded-[8px] text-[14px] font-bold text-[#00000073] hover:bg-white transition-all">取消操作</button>
                 <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 bg-[#1677FF] text-white text-[14px] font-bold rounded-[8px] hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">立即创建并配置权限</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
