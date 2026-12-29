import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  ActiveView,
  AppDatabase,
  CartItem,
  Course,
  Lang,
  StudentProgressRecord,
} from './types';
import { translations } from './i18n/translations';
import {
  loadLocalDatabase,
  pullFromGoogleSheets,
  pushProgressToGoogleSheets,
  pushToGoogleSheets,
  saveLocalDatabase,
} from './services/sheetsApi';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ECoursePortal } from './components/ECoursePortal';
import { MudarrisPortal } from './components/MudarrisPortal';

const LANG_KEY = 'kalaamunaa_lang_v1';
const CART_KEY = 'kalaamunaa_cart_v1';

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [db, setDb] = useState<AppDatabase>(() => loadLocalDatabase());
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [buyNowCourse, setBuyNowCourse] = useState<Course | null>(null);
  const [mudarrisAuthenticated, setMudarrisAuthenticated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const dbRef = useRef<AppDatabase>(db);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    dbRef.current = db;
  }, [db]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const t = translations[lang];

  const notify = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  // Persist UI preferences & cart
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Background pull from Google Sheets if Apps Script URL is already connected
  useEffect(() => {
    const scriptUrl = db.settings.appsScriptUrl;
    if (!scriptUrl) return;
    let active = true;
    pullFromGoogleSheets(scriptUrl, { preserveIfEmpty: true })
      .then((remote) => {
        if (active) setDb(remote);
      })
      .catch(() => {
        // Silently keep local cached copy when offline
      });
    return () => {
      active = false;
    };
    // Only run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUpdateDb = useCallback(
    (updater: (prev: AppDatabase) => AppDatabase) => {
      const next = updater(dbRef.current);
      dbRef.current = next;
      saveLocalDatabase(next);
      setDb(next);

      if (next.settings.appsScriptUrl) {
        pushToGoogleSheets(next.settings.appsScriptUrl, next)
          .then((savedAt) => {
            const updated: AppDatabase = { ...dbRef.current, lastSyncedAt: savedAt };
            dbRef.current = updated;
            saveLocalDatabase(updated);
            setDb(updated);
          })
          .catch(() => {
            // Keep local save intact if sync fails temporarily
          });
      }
    },
    []
  );

  const handleReplaceDb = useCallback((nextDb: AppDatabase) => {
    dbRef.current = nextDb;
    saveLocalDatabase(nextDb);
    setDb(nextDb);
  }, []);

  const handleUpdateProgress = useCallback((record: StudentProgressRecord) => {
    const prev = dbRef.current;
    const idx = prev.progress.findIndex(
      (p) =>
        p.studentEmail.toLowerCase() === record.studentEmail.toLowerCase() &&
        p.courseId === record.courseId
    );
    const nextProgress =
      idx >= 0
        ? prev.progress.map((p, i) => (i === idx ? record : p))
        : [...prev.progress, record];
    const nextDb: AppDatabase = { ...prev, progress: nextProgress };
    dbRef.current = nextDb;
    saveLocalDatabase(nextDb);
    setDb(nextDb);

    if (prev.settings.appsScriptUrl) {
      pushProgressToGoogleSheets(prev.settings.appsScriptUrl, record);
    }
  }, []);

  const handleNavigate = useCallback((view: ActiveView, sectionId?: string) => {
    if (view !== 'mudarris') {
      setMudarrisAuthenticated(false);
    }
    setActiveView(view);
    if (view === 'home' && sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((course: Course) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.courseId === course.id);
      if (existing) {
        return prev.map((item) =>
          item.courseId === course.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { courseId: course.id, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((courseId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.courseId === courseId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((courseId: string) => {
    setCart((prev) => prev.filter((item) => item.courseId !== courseId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const exists = db.courses.some((c) => c.id === item.courseId);
        return exists ? sum + item.quantity : sum;
      }, 0),
    [cart, db.courses]
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F7F8FC] text-[#111026]">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        lang={lang}
        onLangChange={setLang}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        t={t}
      />

      <main className="flex-1 w-full min-w-0">
        {activeView === 'home' && (
          <HomePage
            db={db}
            lang={lang}
            onAddToCart={handleAddToCart}
            onBuyNow={(course) => setBuyNowCourse(course)}
            onNavigate={handleNavigate}
            t={t}
          />
        )}

        {activeView === 'ecourse' && (
          <ECoursePortal
            db={db}
            lang={lang}
            onUpdateProgress={handleUpdateProgress}
            onMudarrisLogin={() => {
              setMudarrisAuthenticated(true);
              setActiveView('mudarris');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            t={t}
          />
        )}

        {activeView === 'mudarris' && mudarrisAuthenticated && (
          <MudarrisPortal
            db={db}
            onUpdateDb={handleUpdateDb}
            onReplaceDb={handleReplaceDb}
            onNotify={notify}
            onBackHome={() => handleNavigate('home')}
            initialAuthenticated
            onLogout={() => {
              setMudarrisAuthenticated(false);
              setActiveView('ecourse');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            t={t}
          />
        )}
      </main>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        courses={db.courses}
        lang={lang}
        whatsappNumber={db.settings.whatsappNumber}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        t={t}
      />

      <CheckoutModal
        course={buyNowCourse}
        courses={db.courses}
        lang={lang}
        whatsappNumber={db.settings.whatsappNumber}
        onClose={() => setBuyNowCourse(null)}
        t={t}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0F025F] rounded-xl shadow-lg border border-white/15"
        >
          <Check className="w-4 h-4 text-[#DFBD77] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
