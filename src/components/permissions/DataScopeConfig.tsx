import React, { useState } from 'react';
import { ShieldAlert, User, Building2, Layout, Database, Check, Info, Microscope, Target } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function DataScopeConfig() {
  const [activeScope, setActiveScope] = useState<'SELF' | 'DEPT' | 'ORG' | 'ALL' | 'CUSTOM'>('DEPT');

  const scopes = [
    { id: 'SELF', label: '本人', desc: '只能查看本人创建或负责的内容', icon: User },
    { id: 'DEPT', label: '本部门', desc: '查看所属三级部门下的全量内容', icon: Layout },
    { id: 'ORG', label: '本机构', desc: '跨部门查看二级单位/分公司内容', icon: Building2 },
    { id: 'ALL', label: '全平台', desc: '上帝视角，跨机构查看全局内容', icon: Globe },
    { id: 'CUSTOM', label: '自定义范围', desc: '基于指定部门、小组或特定账号的白名单', icon: Target },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">数据权限中心</h1>
          <p className="text-[14px] text-[#00000073] font-medium">定义操作人能看到的数据边界，支持物理隔离与逻辑隔离</p>
        </div>
        <div className="px-4 py-2 bg-[#F6FFED] text-[#52C41A] rounded-[8px] text-[12px] font-bold flex items-center gap-2">
          <Check size={16} /> 已应用全局生效
        </div>
      </div>

      <div className="card-base bg-white overflow-hidden">
        <div className="p-10 border-b border-slate-50">
           <h3 className="text-[18px] font-bold text-[#000000D9] mb-8 text-center">选择数据可视等级 (数据可见性)</h3>
           <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {scopes.map(scope => (
                <button
                  key={scope.id}
                  onClick={() => setActiveScope(scope.id as any)}
                  className={cn(
                    "relative p-6 rounded-3xl border-2 transition-all flex flex-col items-center text-center group",
                    activeScope === scope.id 
                      ? "border-[#1677FF] bg-[#E6F4FF]/50 shadow-xl shadow-[0_2px_0_rgba(22,119,255,0.1)]/50" 
                      : "border-slate-50 hover:border-[#F0F0F0] hover:bg-[#FAFAFA]/50"
                  )}
                >
                   <div className={cn(
                     "w-14 h-14 rounded-[12px] flex items-center justify-center mb-4 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)]",
                     activeScope === scope.id ? "bg-[#1677FF] text-white rotate-6" : "bg-white text-slate-300"
                   )}>
                      <scope.icon size={28} />
                   </div>
                   <h4 className={cn("font-black tracking-tight mb-2", activeScope === scope.id ? "text-[#1677FF]" : "text-[#000000D9]")}>{scope.label}</h4>
                   <p className="text-[10px] text-[#00000040] leading-relaxed font-medium">{scope.desc}</p>
                   {activeScope === scope.id && (
                     <div className="absolute -top-2 -right-2 bg-[#1677FF] text-white rounded-full p-1 border-4 border-white">
                        <Check size={12} />
                     </div>
                   )}
                </button>
              ))}
           </div>
        </div>

        <div className="p-10 bg-[#FAFAFA]/50">
           {activeScope === 'CUSTOM' ? (
             <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <h4 className="text-[12px] font-black text-[#00000040] uppercase tracking-widest flex items-center gap-2">
                        <Building2 size={14} /> 允许查看的部门列表
                      </h4>
                      <div className="p-6 bg-white rounded-[12px] border border-[#F0F0F0] space-y-3">
                         {['体育新闻部', '深度采访中心', '上海分中心'].map((d, i) => (
                           <div key={i} className="flex justify-between items-center p-3 rounded-[8px] bg-[#FAFAFA] border border-slate-50">
                              <span className="text-[14px] font-bold text-[#000000D9]">{d}</span>
                              <button className="text-[#1677FF] text-[12px] font-black">修改</button>
                           </div>
                         ))}
                         <button className="w-full py-3 rounded-[8px] border-2 border-dashed border-[#F0F0F0] text-[12px] font-bold text-[#00000040] hover:border-blue-200 hover:text-[#1677FF] transition-all">
                           + 选择更多部门
                         </button>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[12px] font-black text-[#00000040] uppercase tracking-widest flex items-center gap-2">
                        <Microscope size={14} /> 关联千川账号组
                      </h4>
                      <div className="p-6 bg-white rounded-[12px] border border-[#F0F0F0] space-y-3">
                         {['科技频道矩阵', '抖音流量账号池'].map((d, i) => (
                           <div key={i} className="flex justify-between items-center p-3 rounded-[8px] bg-[#FAFAFA] border border-slate-50">
                              <span className="text-[14px] font-bold text-[#000000D9]">{d}</span>
                              <button className="text-[#1677FF] text-[12px] font-black">详情</button>
                           </div>
                         ))}
                         <button className="w-full py-3 rounded-[8px] border-2 border-dashed border-[#F0F0F0] text-[12px] font-bold text-[#00000040] hover:border-blue-200 hover:text-[#1677FF] transition-all">
                           + 绑定新账号组
                         </button>
                      </div>
                   </div>
                </div>
                <div className="p-6 rounded-[12px] bg-[#FFFBE6] border border-[#FFE58F] flex gap-4">
                   <ShieldAlert className="text-[#FA8C16] shrink-0" size={20} />
                   <div>
                      <h4 className="text-[14px] font-bold text-amber-900">权限冲突警报</h4>
                      <p className="text-[12px] text-[#FA8C16] mt-1">当前自定义规则与“体育新闻部”的数据隐私策略存在冲突，系统将以更严苛的规则生效（即“本人”模式）。</p>
                   </div>
                </div>
             </div>
           ) : (
             <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-white border border-[#F0F0F0] flex items-center justify-center text-[#1677FF] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                   <Info size={32} />
                </div>
                <div>
                   <h3 className="text-[18px] font-bold text-[#000000D9]">当前选择模式：{activeScope}</h3>
                   <p className="text-[14px] text-[#00000040] max-w-sm mx-auto">此模式下，权限由组织架构树自动演进，无需手动配置复杂的 SQL 条件，系统会自动注入 `where org_id = ?` 过滤语句。</p>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

function Globe({ className, size }: { className?: string; size?: number }) {
  return <Building2 className={className} size={size} />;
}
