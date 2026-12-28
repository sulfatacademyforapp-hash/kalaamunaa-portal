import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { AppDatabase, SampleVideo } from '../../types';
import { Translations } from '../../i18n/translations';
import { generateId, getYouTubeThumbnailUrl } from '../../utils/url';
import { SafeImage } from '../SafeImage';

interface SamplesTabProps {
  db: AppDatabase;
  onUpdateDb: (updater: (prev: AppDatabase) => AppDatabase) => void;
  onNotify: (msg: string) => void;
  t: Translations;
}

const emptySample = (order: number): Omit<SampleVideo, 'id'> => ({
  order,
  titleId: '',
  titleEn: '',
  subtitleId: '',
  subtitleEn: '',
  youtubeUrl: '',
  duration: '',
});

export function SamplesTab({ db, onUpdateDb, onNotify, t }: SamplesTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptySample(db.sampleVideos.length + 1));

  const sorted = [...db.sampleVideos].sort((a, b) => a.order - b.order);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptySample(db.sampleVideos.length + 1));
    setShowForm(true);
  };

  const openEdit = (video: SampleVideo) => {
    setEditingId(video.id);
    setForm({
      order: video.order,
      titleId: video.titleId,
      titleEn: video.titleEn,
      subtitleId: video.subtitleId,
      subtitleEn: video.subtitleEn,
      youtubeUrl: video.youtubeUrl,
      duration: video.duration,
    });
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      titleId: form.titleId.trim(),
      titleEn: form.titleEn.trim() || form.titleId.trim(),
      subtitleId: form.subtitleId.trim(),
      subtitleEn: form.subtitleEn.trim() || form.subtitleId.trim(),
      youtubeUrl: form.youtubeUrl.trim(),
      duration: form.duration.trim(),
    };

    if (editingId) {
      onUpdateDb((prev) => ({
        ...prev,
        sampleVideos: prev.sampleVideos.map((v) =>
          v.id === editingId ? { ...v, ...payload } : v
        ),
      }));
    } else {
      onUpdateDb((prev) => ({
        ...prev,
        sampleVideos: [...prev.sampleVideos, { ...payload, id: generateId('sample') }],
      }));
    }
    setShowForm(false);
    setEditingId(null);
    onNotify(t.mudarris.common.saved);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(t.mudarris.common.confirmDelete)) return;
    onUpdateDb((prev) => ({
      ...prev,
      sampleVideos: prev.sampleVideos.filter((v) => v.id !== id),
    }));
    onNotify(t.mudarris.common.deleted);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]';
  const labelClass = 'block text-xs font-semibold text-[#111026] mb-1';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F025F]">{t.mudarris.samplesTab.title}</h2>
          <p className="text-sm text-[#525370] mt-0.5">{t.mudarris.samplesTab.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.mudarris.samplesTab.addSample}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#0F025F]/25 rounded-xl p-6 space-y-4"
        >
          <h3 className="text-base font-bold text-[#0F025F]">
            {editingId
              ? t.mudarris.samplesTab.editSample
              : t.mudarris.samplesTab.addSample}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.titleId}</label>
              <input
                required
                value={form.titleId}
                onChange={(e) => setForm({ ...form, titleId: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.titleEn}</label>
              <input
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.subtitleId}</label>
              <input
                value={form.subtitleId}
                onChange={(e) => setForm({ ...form, subtitleId: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.subtitleEn}</label>
              <input
                value={form.subtitleEn}
                onChange={(e) => setForm({ ...form, subtitleEn: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.youtubeUrl}</label>
              <input
                required
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.samplesTab.duration}</label>
              <input
                placeholder="12:30"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg cursor-pointer"
            >
              {t.mudarris.common.save}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 text-sm font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg cursor-pointer"
            >
              {t.mudarris.common.cancel}
            </button>
          </div>
        </form>
      )}

      {sorted.length === 0 ? (
        <div className="bg-white border border-[#E2E4F0] rounded-xl p-10 text-center text-sm text-[#525370]">
          {t.mudarris.samplesTab.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sorted.map((video) => (
            <div
              key={video.id}
              className="bg-white border border-[#E2E4F0] rounded-xl p-4 flex gap-4 items-center"
            >
              <SafeImage
                src={getYouTubeThumbnailUrl(video.youtubeUrl) || undefined}
                alt={video.titleId}
                className="w-28 aspect-video rounded-lg object-cover bg-[#0F025F] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#111026] line-clamp-1">
                  {video.titleId}
                </p>
                <p className="text-xs text-[#525370] line-clamp-1 mt-0.5">
                  {video.subtitleId}
                  {video.duration ? ` · ${video.duration}` : ''}
                </p>
                <p className="text-xs text-[#8E90AA] truncate mt-1">{video.youtubeUrl}</p>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(video)}
                  className="p-2 text-[#525370] hover:text-[#0F025F] border border-[#E2E4F0] rounded-lg cursor-pointer"
                  aria-label={t.mudarris.common.edit}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(video.id)}
                  className="p-2 text-[#525370] hover:text-red-700 border border-[#E2E4F0] rounded-lg cursor-pointer"
                  aria-label={t.mudarris.common.delete}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
