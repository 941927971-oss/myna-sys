import React from 'react';
import Layout, { PlatformType } from './components/Layout';
import Dashboard from './components/Dashboard';
import Channels from './components/Channels';
import Contents from './components/Contents';
import Authors from './components/Authors';
import AuditConfig from './components/AuditConfig';
import CrawlManagement from './components/CrawlManagement';
import GuixuWorkspace from './components/guixu/GuixuWorkspace';
import GuixuContentLib from './components/guixu/GuixuContentLib';
import QualityRatingCenter from './components/guixu/QualityRatingCenter';
import SimilarityCenter from './components/guixu/SimilarityCenter';
import ProcessingRecords from './components/guixu/ProcessingRecords';
import LineageMonitor from './components/guixu/LineageMonitor';
import QianchuanWorkbench from './components/qianchuan/QianchuanWorkbench';
import AgentManagement from './components/qianchuan/AgentManagement';
import AuditManagement from './components/qianchuan/AuditManagement';
import RSSManagement from './components/qianchuan/ChannelManagement';
import AccountManagement from './components/qianchuan/AccountManagement';
import PushManagement from './components/qianchuan/PushManagement';
import DistributionRecords from './components/qianchuan/DistributionRecords';
import QianchuanStatistics from './components/qianchuan/QianchuanStatistics';
import RuleConfiguration from './components/qianchuan/RuleConfiguration';
import JianyuanWorkbench from './components/jianyuan/JianyuanWorkbench';
import JianyuanAuditManager from './components/jianyuan/JianyuanAuditManager';
import JianyuanEditor from './components/jianyuan/JianyuanEditor';
import AIReportView from './components/jianyuan/AIReportView';
import JianyuanLogs from './components/jianyuan/JianyuanLogs';
import JianyuanConfig from './components/jianyuan/JianyuanConfig';
import UserManagement from './components/permissions/UserManagement';
import RoleManagement from './components/permissions/RoleManagement';
import DataScopeConfig from './components/permissions/DataScopeConfig';
import AuditCenter from './components/permissions/AuditCenter';
import { useAuth } from './lib/auth';
import LoginPage from './components/LoginPage';
import { Construction, Lock } from 'lucide-react';

const PermissionExplanation = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
     <div>
        <h1 className="text-2xl font-bold text-slate-900">内容权限联动矩阵</h1>
        <p className="text-sm text-slate-500 mt-1">展示业务状态、功能角色与数据范围的联动逻辑</p>
     </div>
     
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-base bg-white p-6">
           <h3 className="font-bold text-slate-800 mb-6">可操作性联动模型 (操作矩阵)</h3>
           <div className="space-y-3">
              {[
                { status: '草稿', editor: '读/写/删', auditor: '无', operator: '无' },
                { status: '待审核', editor: '只读', auditor: '审校/审核', operator: '无' },
                { status: '通过', editor: '只读', auditor: '只读', operator: '执行分发' },
              ].map((row, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-50 bg-slate-50/30">
                   <div className="flex justify-between items-center mb-4">
                      <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-black uppercase rounded">{row.status}</span>
                   </div>
                   <div className="grid grid-cols-3 gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <div>编辑: <span className="text-slate-800">{row.editor}</span></div>
                      <div>审核: <span className="text-slate-800">{row.auditor}</span></div>
                      <div>运营: <span className="text-slate-800">{row.operator}</span></div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="card-base bg-white p-6">
           <h3 className="font-bold text-slate-800 mb-6">数据权限冲突原因诊断 (问题定位)</h3>
           <div className="space-y-4">
              {[
                { code: '角色权限拒绝', reason: '功能角色权限不足', desc: '用户角色中未配置 [content:delete] 相关操作权限码。' },
                { code: '数据范围违规', reason: '数据可视范围越界', desc: '用户数据权限为“本人”，尝试访问所在部门 ID 为 #DEPT01 的非本人数据。' },
                { code: '业务状态锁定', reason: '业务状态机拦截', desc: '稿件处于“一审中”状态，编辑侧的写入操作已被系统级事务钩子拦截。' },
              ].map((err, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-rose-50/50 border border-rose-100">
                   <Lock className="text-rose-500 shrink-0" size={20} />
                   <div>
                      <p className="text-xs font-black text-rose-600 uppercase tracking-widest">{err.code}</p>
                      <p className="text-sm font-bold text-slate-800 mt-1">{err.reason}</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{err.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
     </div>
  </div>
);

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
    <Construction size={64} className="mb-4 opacity-20" />
    <h2 className="text-xl font-bold text-slate-600">{title} 模块开发中</h2>
    <p className="mt-2 text-sm">该功能正在接入归墟/千川核心引擎...</p>
  </div>
);

export default function App() {
  const { isAuthenticated, user } = useAuth();
  const [activePlatform, setActivePlatform] = React.useState<PlatformType>('haina');
  const [activeTab, setActiveTab] = React.useState('dashboard');

  // Handle default tab for different roles on login
  React.useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'AUDITOR') {
        setActivePlatform('jianyuan');
        setActiveTab('audit-list');
      } else if (user.role === 'OPERATIONS') {
        setActivePlatform('qianchuan');
        setActiveTab('workbench');
      } else {
        setActivePlatform('haina');
        setActiveTab('dashboard');
      }
    }
  }, [isAuthenticated, user?.id]);

  React.useEffect(() => {
    (window as any).setActiveTab = setActiveTab;
    return () => {
      delete (window as any).setActiveTab;
    };
  }, []);

  const renderHaina = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'channels': return <Channels />;
      case 'authors': return <Authors />;
      case 'contents': return <Contents />;
      case 'crawl-mgmt': return <CrawlManagement />;
      case 'audit': return <AuditConfig />;
      default: return <Dashboard />;
    }
  };

  const renderGuixu = () => {
    switch (activeTab) {
      case 'workspace': return <GuixuWorkspace />;
      case 'content-lib': return <GuixuContentLib />;
      case 'quality-center': return <QualityRatingCenter />;
      case 'similarity-center': return <SimilarityCenter />;
      case 'processing-records': return <ProcessingRecords />;
      case 'monitor': return <LineageMonitor />;
      default: return <GuixuWorkspace />;
    }
  };
  
  const renderJianyuan = () => {
    switch (activeTab) {
      case 'jianyuan-workbench': return <JianyuanWorkbench />;
      case 'audit-list': return <JianyuanAuditManager />;
      case 'editor': return <JianyuanEditor />;
      case 'ai-audit': return <AIReportView />;
      case 'audit-logs': return <JianyuanLogs />;
      case 'config': return <JianyuanConfig />;
      default: return <JianyuanWorkbench />;
    }
  };
  
  const renderQianchuan = () => {
    switch (activeTab) {
      case 'workbench': return <QianchuanWorkbench />;
      case 'agent-mgmt': return <AgentManagement />;
      case 'rule-config': return <RuleConfiguration />;
      case 'audit-mgmt': return <AuditManagement />;
      case 'channel-mgmt': return <RSSManagement />;
      case 'push-mgmt': return <PushManagement />;
      case 'account-mgmt': return <AccountManagement />;
      case 'dist-records': return <DistributionRecords />;
      case 'statistics': return <QianchuanStatistics />;
      default: return <QianchuanWorkbench />;
    }
  };

  const renderSettings = () => {
    switch (activeTab) {
      case 'user-mgmt': return <UserManagement />;
      case 'role-mgmt': return <RoleManagement />;
      case 'datascope-center': return <DataScopeConfig />;
      case 'permission-dict': return <PermissionExplanation />;
      case 'audit-center': return <AuditCenter />;
      default: return <UserManagement />;
    }
  };

  const renderContent = () => {
    if (activePlatform === 'haina') return renderHaina();
    if (activePlatform === 'guixu') return renderGuixu();
    if (activePlatform === 'jianyuan') return renderJianyuan();
    if (activePlatform === 'qianchuan') return renderQianchuan();
    if (activePlatform === 'settings') return renderSettings();
    return <Dashboard />;
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      activePlatform={activePlatform}
      setActivePlatform={setActivePlatform}
    >
      {renderContent()}
    </Layout>
  );
}
