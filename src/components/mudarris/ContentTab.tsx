import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { AppDatabase, SiteSettings, Testimonial } from '../../types';
import { Translations } from '../../i18n/translations';
import { generateId } from '../../utils/url';

interface ContentTabProps {
  db: AppDatabase;
  onUpdateDb: (updater: (prev: AppDatabase) => AppDatabase) => void;
  onNotify: (msg: string) => void;
  t: Translations;
}

const emptyTestimonial = (): Omit<Testimonial, 'id'> => ({
  name: '',
  roleId: '',
  roleEn: '',
  courseName: '',
  location: '',
  quoteId: '',
  quoteEn: '',
});

export function ContentTab({ db, onUpdateDb, onNotify, t }: ContentTabProps) {
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(db.settings);
  const [showTestForm, setShowTestForm] = useState(false);
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [testForm, setTestForm] = useState(emptyTestimonial());

  useEffect(() => {
    setSettingsForm(db.settings);
  }, [db.settings]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateDb((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...settingsForm,
      },
    }));
    onNotify(t.mudarris.common.saved);
  };

  const openAddTest = () => {
    setEditingTestId(null);
    setTestForm(emptyTestimonial());
    setShowTestForm(true);
  };

  const openEditTest = (item: Testimonial) => {
    setEditingTestId(item.id);
    setTestForm({
      name: item.name,
      roleId: item.roleId,
      roleEn: item.roleEn,
      courseName: item.courseName,
      location: item.location,
      quoteId: item.quoteId,
      quoteEn: item.quoteEn,
    });
    setShowTestForm(true);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...testForm,
      roleEn: testForm.roleEn.trim() || testForm.roleId.trim(),
      quoteEn: testForm.quoteEn.trim() || testForm.quoteId.trim(),
    };
    if (editingTestId) {
      onUpdateDb((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((item) =>
          item.id === editingTestId ? { ...item, ...payload } : item
        ),
      }));
    } else {
      onUpdateDb((prev) => ({
        ...prev,
        testimonials: [
          ...prev.testimonials,
          { ...payload, id: generateId('test') },
        ],
      }));
    }
    setShowTestForm(false);
    setEditingTestId(null);
    onNotify(t.mudarris.common.saved);
  };

  const handleDeleteTest = (id: string) => {
    if (!window.confirm(t.mudarris.common.confirmDelete)) return;
    onUpdateDb((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((item) => item.id !== id),
    }));
    onNotify(t.mudarris.common.deleted);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]';
  const labelClass = 'block text-xs font-semibold text-[#111026] mb-1';

  return (
    <div className="space-y-8">
      {/* Site Info Form */}
      <form
        onSubmit={handleSaveSettings}
        className="bg-white border border-[#E2E4F0] rounded-xl p-6 space-y-5"
      >
        <div>
          <h2 className="text-lg font-bold text-[#0F025F]">{t.mudarris.contentTab.siteInfo}</h2>
          <p className="text-sm text-[#525370] mt-0.5">{t.mudarris.contentTab.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.whatsappNumber}</label>
            <input
              value={settingsForm.whatsappNumber}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
              }
              className={`${inputClass} tabular-nums`}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.contactEmail}</label>
            <input
              type="email"
              value={settingsForm.contactEmail}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.heroTaglineId}</label>
            <input
              value={settingsForm.heroTaglineId}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, heroTaglineId: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.heroTaglineEn}</label>
            <input
              value={settingsForm.heroTaglineEn}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, heroTaglineEn: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.heroDescId}</label>
            <textarea
              rows={3}
              value={settingsForm.heroDescriptionId}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, heroDescriptionId: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.heroDescEn}</label>
            <textarea
              rows={3}
              value={settingsForm.heroDescriptionEn}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, heroDescriptionEn: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.aboutHeadingId}</label>
            <input
              value={settingsForm.aboutHeadingId}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, aboutHeadingId: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.aboutHeadingEn}</label>
            <input
              value={settingsForm.aboutHeadingEn}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, aboutHeadingEn: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.aboutBodyId}</label>
            <textarea
              rows={3}
              value={settingsForm.aboutBodyId}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, aboutBodyId: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.contentTab.aboutBodyEn}</label>
            <textarea
              rows={3}
              value={settingsForm.aboutBodyEn}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, aboutBodyEn: e.target.value })
              }
              className={inputClass}
            />
          </div>
        </div>

        {/* 4-Column Hero Highlight Strip Editor */}
        <div className="pt-6 border-t border-[#E2E4F0] space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#0F025F]">
              {t.mudarris.contentTab.highlightsTitle}
            </h3>
            <p className="text-xs text-[#525370] mt-0.5">
              {t.mudarris.contentTab.highlightsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {([1, 2, 3, 4] as const).map((idx) => {
              const titleIdKey = `highlight${idx}TitleId` as keyof SiteSettings;
              const subIdKey = `highlight${idx}SubId` as keyof SiteSettings;
              const titleEnKey = `highlight${idx}TitleEn` as keyof SiteSettings;
              const subEnKey = `highlight${idx}SubEn` as keyof SiteSettings;
              return (
                <div
                  key={idx}
                  className="bg-[#F7F8FC] border border-[#E2E4F0] rounded-lg p-4 space-y-3"
                >
                  <p className="text-xs font-bold text-[#0F025F] tabular-nums">
                    {t.mudarris.contentTab.highlightColumn} {idx}
                  </p>
                  <div>
                    <label className={labelClass}>
                      {t.mudarris.contentTab.highlightTitleId}
                    </label>
                    <input
                      value={settingsForm[titleIdKey]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [titleIdKey]: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      {t.mudarris.contentTab.highlightSubId}
                    </label>
                    <input
                      value={settingsForm[subIdKey]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [subIdKey]: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      {t.mudarris.contentTab.highlightTitleEn}
                    </label>
                    <input
                      value={settingsForm[titleEnKey]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [titleEnKey]: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      {t.mudarris.contentTab.highlightSubEn}
                    </label>
                    <input
                      value={settingsForm[subEnKey]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [subEnKey]: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer"
        >
          {t.mudarris.common.save}
        </button>
      </form>

      {/* Testimonials Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-[#0F025F]">
            {t.mudarris.contentTab.testimonialsTitle}
          </h3>
          <button
            type="button"
            onClick={openAddTest}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F025F] rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.mudarris.contentTab.addTestimonial}</span>
          </button>
        </div>

        {showTestForm && (
          <form
            onSubmit={handleSaveTest}
            className="bg-white border border-[#0F025F]/25 rounded-xl p-5 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tName}</label>
                <input
                  required
                  value={testForm.name}
                  onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tLocation}</label>
                <input
                  value={testForm.location}
                  onChange={(e) => setTestForm({ ...testForm, location: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tRoleId}</label>
                <input
                  value={testForm.roleId}
                  onChange={(e) => setTestForm({ ...testForm, roleId: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tRoleEn}</label>
                <input
                  value={testForm.roleEn}
                  onChange={(e) => setTestForm({ ...testForm, roleEn: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>{t.mudarris.contentTab.tCourse}</label>
                <input
                  value={testForm.courseName}
                  onChange={(e) => setTestForm({ ...testForm, courseName: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tQuoteId}</label>
                <textarea
                  required
                  rows={3}
                  value={testForm.quoteId}
                  onChange={(e) => setTestForm({ ...testForm, quoteId: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.contentTab.tQuoteEn}</label>
                <textarea
                  rows={3}
                  value={testForm.quoteEn}
                  onChange={(e) => setTestForm({ ...testForm, quoteEn: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F025F] rounded-lg cursor-pointer"
              >
                {t.mudarris.common.save}
              </button>
              <button
                type="button"
                onClick={() => setShowTestForm(false)}
                className="px-4 py-2 text-xs font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg cursor-pointer"
              >
                {t.mudarris.common.cancel}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {db.testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E2E4F0] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-sm text-[#111026] leading-relaxed">“{item.quoteId}”</p>
                <p className="text-xs font-bold text-[#0F025F] mt-3">{item.name}</p>
                <p className="text-xs text-[#525370]">
                  {[item.roleId, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-[#E2E4F0]">
                <button
                  type="button"
                  onClick={() => openEditTest(item)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg hover:text-[#0F025F] cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  {t.mudarris.common.edit}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteTest(item.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  {t.mudarris.common.delete}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
