import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Lock, X } from 'lucide-react';
import { CheckoutClassType, Course, Lang } from '../types';
import { Translations } from '../i18n/translations';
import {
  buildWhatsAppCheckoutMessage,
  buildWhatsAppCheckoutUrl,
  formatPrice,
} from '../utils/url';
import { SafeImage } from './SafeImage';
import { CheckoutClassPicker } from './CheckoutClassPicker';

interface CheckoutModalProps {
  course: Course | null;
  courses: Course[];
  lang: Lang;
  whatsappNumber: string;
  onClose: () => void;
  t: Translations;
}

export function CheckoutModal({
  course,
  courses,
  lang,
  whatsappNumber,
  onClose,
  t,
}: CheckoutModalProps) {
  const [selectedClass, setSelectedClass] = useState<CheckoutClassType | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedClass(null);
    setCopied(false);
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [course, onClose]);

  if (!course) return null;

  const items = [{ courseId: course.id, quantity: 1 }];
  const displayTitle =
    selectedClass === 'international'
      ? course.titleEn || course.titleId
      : selectedClass === 'id'
      ? course.titleId || course.titleEn
      : lang === 'en'
      ? course.titleEn
      : course.titleId;
  const courseCurrency = course.currency === 'USD' ? 'USD' : 'IDR';
  const formattedPrice = formatPrice(course.price, courseCurrency);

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.buyNowTitle}
    >
      <div
        className="fixed inset-0 bg-[#0A0140]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-[#E2E4F0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E4F0] flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-[#0F025F]">{t.cart.buyNowTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#525370] hover:text-[#0F025F] rounded-lg hover:bg-[#F4F5FB] cursor-pointer"
            aria-label={t.cart.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {/* Course Summary */}
          <div className="flex gap-3.5 items-center pb-4 border-b border-[#E2E4F0]">
            <SafeImage
              src={course.coverImage}
              alt={displayTitle}
              fallbackLabel={course.arabicTitle}
              className="w-20 h-14 rounded-lg object-cover bg-[#0F025F] shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#111026] leading-snug line-clamp-2">
                {displayTitle}
              </p>
              <p className="text-base font-bold text-[#0F025F] tabular-nums mt-0.5">
                {formattedPrice}
              </p>
            </div>
          </div>

          {/* Required Class Picker */}
          <CheckoutClassPicker
            value={selectedClass}
            onChange={(val) => {
              setSelectedClass(val);
              setCopied(false);
            }}
            t={t}
          />

          {/* Message Preview */}
          <div className="pt-1">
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

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E2E4F0] bg-[#F7F8FC] space-y-2.5">
          {selectedClass ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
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
      </div>
    </div>
  );
}
