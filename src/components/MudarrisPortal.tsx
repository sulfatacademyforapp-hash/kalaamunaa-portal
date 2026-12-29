import { useEffect, useState } from 'react';
import {
  BookOpen,
  Database,
  LogOut,
  MessageSquare,
  PlaySquare,
  RefreshCw,
  Users,
} from 'lucide-react';
import { AppDatabase } from '../types';
import { Translations } from '../i18n/translations';
import { KALAAMUNAA_LOGO } from '../data/seed';
import { verifyMudarrisCredentials } from '../utils/auth';
import { pushToGoogleSheets } from '../services/sheetsApi';
import { CoursesTab } from './mudarris/CoursesTab';
import { SamplesTab } from './mudarris/SamplesTab';
import { StudentsTab } from './mudarris/StudentsTab';
import { ContentTab } from './mudarris/ContentTab';
import { DatabaseTab } from './mudarris/DatabaseTab';

type MudarrisTab = 'courses' | 'samples' | 'students' | 'content' | 'database';

interface MudarrisPortalProps {
  db: AppDatabase;
  onUpdateDb: (updater: (prev: AppDatabase) => AppDatabase) => void;
  onReplaceDb: (newDb: AppDatabase) => void;
  onNotify: (msg: string) => void;
  onBackHome: () => void;
  initialAuthenticated?: boolean;
  onLogout?: () => void;
  t: Translations;
}

export function MudarrisPortal({
  db,
  onUpdateDb,
  onReplaceDb,
  onNotify,
  onBackHome,
  initialAuthenticated = false,
  onLogout,
  t,
}: MudarrisPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [checking, setChecking] = useState(false);
  const [activeTab, setActiveTab] = useState<MudarrisTab>('courses');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (initialAuthenticated) {
      setIsAuthenticated(true);
    }
  }, [initialAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setLoginError('');
    const ok = await verifyMudarrisCredentials(username, password);
    setChecking(false);
    if (!ok) {
      setLoginError(t.mudarris.loginError);
      return;
    }
    setPassword('');
    setIsAuthenticated(true);
  };

  const handleManualSync = async () => {
    if (!db.settings.appsScriptUrl) {
      setActiveTab('database');
      return;
    }
    setSyncing(true);
    try {
      const savedAt = await pushToGoogleSheets(db.settings.appsScriptUrl, db);
      onReplaceDb({ ...db, lastSyncedAt: savedAt });
      onNotify(t.mudarris.databaseTab.testOk);
    } catch {
      onNotify(t.mudarris.databaseTab.testFail);
    } finally {
      setSyncing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="min-h-[calc(100vh-4rem)] bg-[#F7F8FC] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-[#E2E4F0] rounded-2xl p-7 sm:p-9">
          <div className="flex items-center gap-3.5 mb-7">
            <img
              src={KALAAMUNAA_LOGO}
              alt="Kalaamunaa"
              className="w-12 h-12 rounded-xl object-cover bg-[#0F025F] shrink-0"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B6862D]">
                Kalaamunaa
              </p>
              <h1 className="text-xl font-bold text-[#0F025F] leading-tight">
                {t.mudarris.loginTitle}
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="mudarris-username"
                className="block text-xs font-semibold text-[#111026] mb-1.5"
              >
                {t.mudarris.usernameLabel}
              </label>
              <input
                id="mudarris-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]"
              />
            </div>

            <div>
              <label
                htmlFor="mudarris-password"
                className="block text-xs font-semibold text-[#111026] mb-1.5"
              >
                {t.mudarris.passwordLabel}
              </label>
              <input
                id="mudarris-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]"
              />
            </div>

            {loginError && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={checking}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {t.mudarris.loginBtn}
            </button>
          </form>

          <button
            type="button"
            onClick={onBackHome}
            className="mt-5 text-xs font-semibold text-[#525370] hover:text-[#0F025F] cursor-pointer"
          >
            ← {t.mudarris.backHome}
          </button>
        </div>
      </section>
    );
  }

  const tabs: { id: MudarrisTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'courses', label: t.mudarris.tabs.courses, icon: BookOpen },
    { id: 'samples', label: t.mudarris.tabs.samples, icon: PlaySquare },
    {
      id: 'students',
      label: `${t.mudarris.tabs.students} (${db.students.length})`,
      icon: Users,
    },
    { id: 'content', label: t.mudarris.tabs.content, icon: MessageSquare },
    { id: 'database', label: t.mudarris.tabs.database, icon: Database },
  ];

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full overflow-x-clip bg-[#F7F8FC]">
      {/* Simple Mudarris Header (no purchase notifications) */}
      <div className="bg-[#0F025F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={KALAAMUNAA_LOGO}
              alt="Kalaamunaa"
              className="w-11 h-11 rounded-lg object-cover bg-[#0F025F] shrink-0"
            />
            <div>
              <h1 className="text-xl font-bold leading-tight">{t.mudarris.headerTitle}</h1>
              <p className="text-xs text-[#C8CBE6] mt-0.5 tabular-nums">
                {db.settings.appsScriptUrl
                  ? t.mudarris.syncStatusConnected
                  : t.mudarris.syncStatusLocal}
                <span aria-hidden="true"> · </span>
                <span className="text-[#DFBD77] font-semibold">
                  {t.mudarris.studentsTab.totalStudentsLabel}: {db.students.length}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={syncing}
              onClick={handleManualSync}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{t.mudarris.syncNowBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsAuthenticated(false);
                if (onLogout) onLogout();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F025F] bg-white rounded-lg hover:bg-[#ECEEF9] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.mudarris.logout}</span>
            </button>
          </div>
        </div>

        {/* Clean Horizontal Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white border-[#DFBD77]'
                    : 'text-[#C8CBE6] border-transparent hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'courses' && (
          <CoursesTab db={db} onUpdateDb={onUpdateDb} onNotify={onNotify} t={t} />
        )}
        {activeTab === 'samples' && (
          <SamplesTab db={db} onUpdateDb={onUpdateDb} onNotify={onNotify} t={t} />
        )}
        {activeTab === 'students' && (
          <StudentsTab db={db} onUpdateDb={onUpdateDb} onNotify={onNotify} t={t} />
        )}
        {activeTab === 'content' && (
          <ContentTab db={db} onUpdateDb={onUpdateDb} onNotify={onNotify} t={t} />
        )}
        {activeTab === 'database' && (
          <DatabaseTab db={db} onReplaceDb={onReplaceDb} onNotify={onNotify} t={t} />
        )}
      </div>
    </section>
  );
}
