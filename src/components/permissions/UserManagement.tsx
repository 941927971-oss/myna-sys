import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, UserCheck, Shield, Building2, User } from 'lucide-react';
import { cn } from '../../lib/utils';

const users = [
  { id: 'U1001', name: '张主编', org: '新闻中心', dept: '采编中心', roles: ['终审审核员', '分发运营'], lastLogin: '2026-04-29 10:00' },
  { id: 'U1002', name: '李编辑', org: '新闻中心', dept: '文娱组', roles: ['内容编辑'], lastLogin: '2026-04-29 09:12' },
  { id: 'U1003', name: '王审核', org: '新闻中心', dept: '政务中心', roles: ['一审审核员', '二审审核员'], lastLogin: '2026-04-28 17:40' },
  { id: 'U1004', name: '赵审计', org: '管理中心', dept: '安全合规部', roles: ['合规审计员'], lastLogin: '2026-04-29 11:20' },
  { id: 'U1005', name: '孙运营', org: '新闻中心', dept: '分发组', roles: ['分发运营'], lastLogin: '2026-04-29 10:45' },
];

export default function UserManagement() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#000000D9]">用户管理</h1>
          <p className="text-[14px] text-[#00000073] font-medium mt-1">管理系统全量用户信息、组织归属及角色绑定</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#1677FF] text-white text-[14px] font-bold hover:bg-blue-700 transition-all shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] shadow-[0_2px_0_rgba(22,119,255,0.1)]">
          <Plus size={18} /> 新增用户
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-[12px] border border-[#F0F0F0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00000040]" size={16} />
          <input 
            type="text" 
            placeholder="搜索用户名、工号、邮箱..." 
            className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          />
        </div>
        <div className="flex gap-2">
           <select className="px-3 py-2 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[8px] text-[14px] outline-none text-[#00000073]">
              <option>全部部门</option>
              <option>采编中心</option>
              <option>政务中心</option>
           </select>
           <button className="p-2 border border-[#F0F0F0] rounded-[8px] text-[#00000040] hover:bg-[#FAFAFA]">
             <Filter size={18} />
           </button>
        </div>
      </div>

      <div className="card-base bg-white overflow-hidden shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFAFA]/50 border-b border-[#F0F0F0]">
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">用户 / 工号</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">组织 / 部门</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">功能角色</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider">最后登录</th>
                <th className="px-6 py-4 text-[12px] font-bold text-[#00000040] uppercase tracking-wider text-right sticky right-0 bg-white">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#FAFAFA]/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] flex items-center justify-center text-[#00000040] group-hover:bg-blue-100 group-hover:text-[#1677FF] transition-all">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-[14px] font-bold text-[#000000D9]">{user.name}</p>
                        <p className="text-[10px] text-[#00000040] font-mono italic">#{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-1.5 text-[12px] font-bold text-[#00000073]">
                        <Building2 size={12} className="text-slate-300" /> {user.org}
                      </span>
                      <span className="text-[11px] text-[#00000040] font-medium pl-4.5">{user.dept}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {user.roles.map((role, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-[6px] bg-[#E6F4FF] text-[#1677FF] text-[10px] font-black tracking-tight uppercase">
                          {role}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[12px] text-[#00000040] font-mono">{user.lastLogin}</td>
                  <td className="px-6 py-5 text-right sticky right-0 bg-white/95 backdrop-blur-sm group-hover:bg-[#FAFAFA]/95">
                    <div className="flex justify-end gap-2">
                       <button className="px-3 py-1.5 text-[10px] font-black text-[#1677FF] bg-[#E6F4FF] rounded-[6px] hover:bg-blue-100 tracking-widest uppercase">配置权限</button>
                       <button className="p-2 text-slate-300 hover:text-[#00000073]">
                          <MoreHorizontal size={16} />
                       </button>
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
