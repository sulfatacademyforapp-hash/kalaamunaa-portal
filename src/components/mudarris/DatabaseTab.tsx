import { useState } from 'react';
import {
  Check,
  CloudDownload,
  CloudUpload,
  Copy,
  Download,
  RotateCcw,
} from 'lucide-react';
import { AppDatabase } from '../../types';
import { Translations } from '../../i18n/translations';
import { APPS_SCRIPT_CODE } from '../../data/appsScriptTemplate';
import {
  pullFromGoogleSheets,
  pushToGoogleSheets,
  resetLocalDatabase,
  setSavedAppsScriptUrl,
} from '../../services/sheetsApi';

interface DatabaseTabProps {
  db: AppDatabase;
  onReplaceDb: (newDb: AppDatabase) => void;
  onNotify: (msg: string) => void;
  t: Translations;
}

export function DatabaseTab({ db, onReplaceDb, onNotify, t }: DatabaseTabProps) {
  const [urlInput, setUrlInput] = useState(db.settings.appsScriptUrl || '');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const handleSaveAndTest = async () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setSavedAppsScriptUrl('');
      onReplaceDb({
        ...db,
        settings: { ...db.settings, appsScriptUrl: '' },
      });
      setStatusMsg(null);
      onNotify(t.mudarris.common.saved);
      return;
    }

    setBusy(true);
    setStatusMsg(null);
    try {
      const synced = await pullFromGoogleSheets(trimmed);
      // If sheet is completely empty, push our current data right away? Just notify & keep URL connected!
      const isSheetEmpty =
        synced.courses.length === 0 &&
        synced.sampleVideos.length === 0 &&
        synced.students.length === 0;
      if (isSheetEmpty) {
        const mergedWithUrl: AppDatabase = {
          ...db,
          settings: { ...db.settings, appsScriptUrl: trimmed },
          lastSyncedAt: new Date().toISOString(),
        };
        await pushToGoogleSheets(trimmed, mergedWithUrl);
        onReplaceDb(mergedWithUrl);
      } else {
        onReplaceDb(synced);
      }
      setStatusMsg({ type: 'ok', text: t.mudarris.databaseTab.testOk });
    } catch {
      setStatusMsg({ type: 'error', text: t.mudarris.databaseTab.testFail });
    } finally {
      setBusy(false);
    }
  };

  const handlePull = async () => {
    if (!urlInput.trim()) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const remote = await pullFromGoogleSheets(urlInput.trim());
      onReplaceDb(remote);
      setStatusMsg({ type: 'ok', text: t.mudarris.databaseTab.testOk });
    } catch {
      setStatusMsg({ type: 'error', text: t.mudarris.databaseTab.testFail });
    } finally {
      setBusy(false);
    }
  };

  const handlePush = async () => {
    if (!urlInput.trim()) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const savedAt = await pushToGoogleSheets(urlInput.trim(), {
        ...db,
        settings: { ...db.settings, appsScriptUrl: urlInput.trim() },
      });
      onReplaceDb({
        ...db,
        settings: { ...db.settings, appsScriptUrl: urlInput.trim() },
        lastSyncedAt: savedAt,
      });
      setStatusMsg({ type: 'ok', text: t.mudarris.databaseTab.testOk });
    } catch {
      setStatusMsg({ type: 'error', text: t.mudarris.databaseTab.testFail });
    } finally {
      setBusy(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadCode = () => {
    const blob = new Blob([APPS_SCRIPT_CODE], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Code.gs';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetLocal = () => {
    if (!window.confirm(t.mudarris.databaseTab.resetLocalConfirm)) return;
    const fresh = resetLocalDatabase();
    onReplaceDb(fresh);
    onNotify(t.mudarris.common.saved);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0F025F]">{t.mudarris.databaseTab.title}</h2>
        <p className="text-sm text-[#525370] mt-0.5">
          {t.mudarris.databaseTab.subtitle}
        </p>
      </div>

      {/* URL Connection Card */}
      <div className="bg-white border border-[#E2E4F0] rounded-xl p-6 space-y-4">
        <div>
          <label
            htmlFor="apps-script-url"
            className="block text-xs font-semibold text-[#111026] mb-1.5"
          >
            {t.mudarris.databaseTab.scriptUrlLabel}
          </label>
          <input
            id="apps-script-url"
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder={t.mudarris.databaseTab.scriptUrlPlaceholder}
            className="w-full px-3.5 py-2.5 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]"
          />
          <p className="text-xs text-[#525370] mt-2">
            {db.settings.appsScriptUrl && db.lastSyncedAt
              ? `${t.mudarris.databaseTab.lastSynced} ${new Date(
                  db.lastSyncedAt
                ).toLocaleString()}`
              : t.mudarris.databaseTab.notConnected}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleSaveAndTest}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] disabled:opacity-50 cursor-pointer"
          >
            {t.mudarris.databaseTab.saveUrlBtn}
          </button>

          <button
            type="button"
            disabled={busy || !urlInput.trim()}
            onClick={handlePull}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] disabled:opacity-40 cursor-pointer"
          >
            <CloudDownload className="w-4 h-4" />
            <span>{t.mudarris.databaseTab.pullBtn}</span>
          </button>

          <button
            type="button"
            disabled={busy || !urlInput.trim()}
            onClick={handlePush}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] disabled:opacity-40 cursor-pointer"
          >
            <CloudUpload className="w-4 h-4" />
            <span>{t.mudarris.databaseTab.pushBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleResetLocal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg hover:text-[#111026] cursor-pointer ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.mudarris.databaseTab.resetLocalBtn}</span>
          </button>
        </div>

        {statusMsg && (
          <p
            className={`text-xs font-medium px-4 py-2.5 rounded-lg border ${
              statusMsg.type === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            {statusMsg.text}
          </p>
        )}
      </div>

      {/* Step-by-Step Setup Guide */}
      <div className="bg-white border border-[#E2E4F0] rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-[#0F025F]">
          {t.mudarris.databaseTab.guideTitle}
        </h3>
        <ol className="space-y-2.5 text-sm text-[#525370] list-decimal list-inside leading-relaxed">
          {t.mudarris.databaseTab.guideSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Copy / Download Code.gs */}
      <div className="bg-white border border-[#E2E4F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E2E4F0] flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#0F025F]">
            {t.mudarris.databaseTab.codeTitle}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? t.mudarris.databaseTab.copiedCode
                  : t.mudarris.databaseTab.copyCode}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadCode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.mudarris.databaseTab.downloadCode}</span>
            </button>
          </div>
        </div>
        <pre className="p-5 bg-[#0A0140] text-[#E3E5F8] text-xs font-mono overflow-x-auto max-h-80 leading-relaxed">
          {APPS_SCRIPT_CODE}
        </pre>
      </div>
    </div>
  );
}
