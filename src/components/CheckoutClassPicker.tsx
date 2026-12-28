import { CheckCircle2, Circle, Globe } from 'lucide-react';
import { CheckoutClassType } from '../types';
import { Translations } from '../i18n/translations';

interface CheckoutClassPickerProps {
  value: CheckoutClassType | null;
  onChange: (value: CheckoutClassType) => void;
  t: Translations;
}

export function CheckoutClassPicker({
  value,
  onChange,
  t,
}: CheckoutClassPickerProps) {
  const options: {
    id: CheckoutClassType;
    title: string;
    desc: string;
    badge: string;
  }[] = [
    {
      id: 'id',
      title: t.cart.classIdOption,
      desc: t.cart.classIdDesc,
      badge: 'ID',
    },
    {
      id: 'international',
      title: t.cart.classIntlOption,
      desc: t.cart.classIntlDesc,
      badge: 'EN',
    },
  ];

  return (
    <div>
      <p className="text-xs font-semibold text-[#111026] mb-2.5 flex items-center gap-1.5">
        <Globe className="w-3.5 h-3.5 text-[#B6862D] shrink-0" strokeWidth={2} />
        <span>{t.cart.selectClassLabel}</span>
        <span className="text-red-600" aria-hidden="true">
          *
        </span>
      </p>
      <div
        className="space-y-2"
        role="radiogroup"
        aria-label={t.cart.selectClassLabel}
      >
        {options.map((opt) => {
          const selected = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.id)}
              className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                selected
                  ? 'border-[#0F025F] bg-[#F4F5FB]'
                  : 'border-[#E2E4F0] bg-white hover:border-[#BFC4DF] hover:bg-[#F7F8FC]'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {selected ? (
                  <CheckCircle2 className="w-4 h-4 text-[#0F025F]" />
                ) : (
                  <Circle className="w-4 h-4 text-[#A3A6C0]" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-semibold leading-snug ${
                      selected ? 'text-[#0F025F]' : 'text-[#111026]'
                    }`}
                  >
                    {opt.title}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                      selected
                        ? 'bg-[#0F025F] text-white'
                        : 'bg-[#ECEEF9] text-[#525370]'
                    }`}
                  >
                    {opt.badge}
                  </span>
                </div>
                <p className="text-xs text-[#525370] mt-0.5 leading-snug">
                  {opt.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
