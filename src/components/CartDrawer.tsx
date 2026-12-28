import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Lock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, CheckoutClassType, Course, Lang } from '../types';
import { Translations } from '../i18n/translations';
import {
  buildWhatsAppCheckoutMessage,
  buildWhatsAppCheckoutUrl,
  computeCartTotals,
  formatPrice,
  formatTotalsByCurrency,
} from '../utils/url';
import { SafeImage } from './SafeImage';
import { CheckoutClassPicker } from './CheckoutClassPicker';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  courses: Course[];
  lang: Lang;
  whatsappNumber: string;
  onUpdateQty: (courseId: string, delta: number) => void;
  onRemoveItem: (courseId: string) => void;
  onClearCart: () => void;
  t: Translations;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  courses,
  lang,
  whatsappNumber,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  t,
}: CartDrawerProps) {
  const [selectedClass, setSelectedClass] = useState<CheckoutClassType | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSelectedClass(null);
      setCopied(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const course = courses.find((c) => c.id === item.courseId);
      if (!course) return null;
      return { item, course };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totals = computeCartTotals(items, courses);
  const formattedTotal = formatTotalsByCurrency(totals);

  const messageText = selectedClass
    ? buildWhatsAppCheckoutMessage(items, courses, selectedClass)
    : '';
  const whatsappUrl = selectedClass
    ? buildWhatsAppCheckoutUrl(items, courses, whatsappNumber, selectedClass)
    : '';

  const handleCopy = async () => {
    if (!messageText) return;
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t.cart.title}>
      <div
        className="fixed inset-0 bg-[#0A0140]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E2E4F0]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2E4F0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0F025F]" strokeWidth={1.75} />
            <h2 className="text-lg font-bold text-[#0F025F]">{t.cart.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#525370] hover:text-[#0F025F] rounded-lg hover:bg-[#F4F5FB] cursor-pointer"
            aria-label={t.cart.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#C6C9DE] mb-4" strokeWidth={1.5} />
              <p className="text-base font-semibold text-[#111026]">{t.cart.empty}</p>
              <p className="text-sm text-[#525370] mt-1.5 max-w-xs">{t.cart.emptySub}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors cursor-pointer"
              >
                {t.cart.browseCourses}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedClass(null);
                    setCopied(false);
                    onClearCart();
                  }}
                  className="text-xs font-medium text-[#525370] hover:text-red-700 transition-colors cursor-pointer"
                >
                  {t.cart.clearCart}
                </button>
              </div>
              {resolvedItems.map(({ item, course }) => {
                const title = lang === 'en' ? course.titleEn : course.titleId;
                const courseCurrency = course.currency === 'USD' ? 'USD' : 'IDR';
                const instructionLabel =
                  course.instructionLang === 'en'
                    ? t.courses.langEn
                    : course.instructionLang === 'both'
                    ? t.courses.langBoth
                    : t.courses.langId;

                return (
                  <div
                    key={course.id}
                    className="flex gap-4 pb-4 border-b border-[#E2E4F0] last:border-b-0"
                  >
                    <SafeImage
                      src={course.coverImage}
                      alt={title}
                      fallbackLabel={course.arabicTitle}
                      className="w-20 h-16 rounded-lg object-cover shrink-0 bg-[#0F025F]"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[#111026] leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs text-[#525370] mt-0.5">{instructionLabel}</p>
                      <p className="text-sm font-bold text-[#0F025F] tabular-nums mt-1.5">
                        {formatPrice(course.price, courseCurrency)}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E2E4F0] rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(course.id, -1)}
                            className="p-1.5 text-[#525370] hover:text-[#0F025F] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(course.id, 1)}
                            className="p-1.5 text-[#525370] hover:text-[#0F025F] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(course.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#525370] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Required Class Selection: Kelas Berbahasa Indonesia vs International Class */}
              <div className="mt-6 pt-5 border-t border-[#E2E4F0]">
                <CheckoutClassPicker
                  value={selectedClass}
                  onChange={(val) => {
                    setSelectedClass(val);
                    setCopied(false);
                  }}
                  t={t}
                />
              </div>

              {/* Exact WhatsApp Message Preview */}
              <div className="pt-2">
                <p className="text-xs font-medium text-[#525370] mb-2">
                  {t.cart.messagePreview}
                </p>
                {selectedClass ? (
                  <div className="bg-[#F4F5FB] border border-[#E2E4F0] rounded-lg p-3.5 text-xs text-[#111026] leading-relaxed whitespace-pre-wrap">
                    {messageText}
                  </div>
                ) : (
                  <div className="bg-[#F7F8FC] border border-dashed border-[#C9CCE0] rounded-lg p-3.5 text-xs text-[#525370] leading-relaxed">
                    {t.cart.selectClassHint}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {resolvedItems.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2E4F0] bg-[#F7F8FC] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#525370]">{t.cart.total}</span>
              <span className="text-xl font-bold text-[#0F025F] tabular-nums">
                {formattedTotal}
              </span>
            </div>
            {selectedClass ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors"
              >
                <span>{t.cart.checkoutWhatsapp}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#8E90AA] bg-[#ECEDF5] border border-[#E2E4F0] rounded-lg cursor-not-allowed"
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span>{t.cart.checkoutWhatsapp}</span>
              </button>
            )}
            <button
              type="button"
              disabled={!selectedClass}
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0F025F] bg-white border border-[#E2E4F0] rounded-lg hover:bg-[#F4F5FB] transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.cart.copied : t.cart.copyMessage}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
