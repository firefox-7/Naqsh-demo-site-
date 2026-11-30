import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { hospitalData } from './data.js';
import type { Language } from './utils/appointmentUtils';
import { Header } from './components/Header';
import { Footer, MobileBottomBar } from './components/FooterAndFloating';
import { HomePage } from './pages/HomePage';

// Lazy-loaded routes with React.lazy (Phase 6)
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const DepartmentsPage = lazy(() =>
  import('./pages/DepartmentsPage').then((m) => ({
    default: m.DepartmentsPage,
  }))
);
const DepartmentDetailPage = lazy(() =>
  import('./pages/DepartmentsPage').then((m) => ({
    default: m.DepartmentDetailPage,
  }))
);
const DoctorsPage = lazy(() =>
  import('./pages/DoctorsPage').then((m) => ({ default: m.DoctorsPage }))
);
const BookAppointmentPage = lazy(() =>
  import('./pages/BookAppointmentPage').then((m) => ({
    default: m.BookAppointmentPage,
  }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryAndContactPages').then((m) => ({
    default: m.GalleryPage,
  }))
);
const ContactPage = lazy(() =>
  import('./pages/GalleryAndContactPages').then((m) => ({
    default: m.ContactPage,
  }))
);

const LANG_STORAGE_KEY = 'naqsh_hospital_lang_v1';

const PAGE_SEO: Record<
  string,
  { title: { en: string; hi: string }; description: { en: string; hi: string } }
> = {
  '/': {
    title: {
      en: 'Naqsh Multi-Speciality Hospital | Anisabad, Patna',
      hi: 'नक़्श मल्टी-स्पेशलिटी हॉस्पिटल | अनीसाबाद, पटना',
    },
    description: {
      en: 'Experienced specialists across 11 departments with 24×7 emergency care in Ali Nagar Colony, Anisabad, Patna, Bihar 800002.',
      hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना में 11 विभागों के अनुभवी विशेषज्ञ और 24×7 आपातकालीन स्वास्थ्य सेवा।',
    },
  },
  '/about': {
    title: {
      en: 'About Us | Naqsh Multi-Speciality Hospital, Patna',
      hi: 'हमारे बारे में | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'Learn about our story, mission, vision, and 24×7 ICU, modular OT, and diagnostic facilities in Anisabad, Patna.',
      hi: 'अनीसाबाद, पटना में नक़्श मल्टी-स्पेशलिटी हॉस्पिटल की कहानी, मिशन, विज़न और आधुनिक सुविधाओं के बारे में जानें।',
    },
  },
  '/departments': {
    title: {
      en: '11 Medical Departments | Naqsh Multi-Speciality Hospital, Patna',
      hi: '11 चिकित्सा विभाग | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'Explore 11 specialized medical and surgical departments including General Surgery, Obs & Gynae, Cardiology, Orthopedics, and Nephrology.',
      hi: 'जनरल सर्जरी, प्रसूति एवं स्त्री रोग, कार्डियोलॉजी, हड्डी रोग और नेफ्रोलॉजी सहित सभी 11 विभागों की जानकारी।',
    },
  },
  '/doctors': {
    title: {
      en: 'Our Doctors | Naqsh Multi-Speciality Hospital, Patna',
      hi: 'हमारे डॉक्टर्स | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'Meet our specialist doctors across 11 departments and check OPD consultation timings at Naqsh Hospital, Anisabad, Patna.',
      hi: 'नक़्श हॉस्पिटल, अनीसाबाद, पटना के विशेषज्ञ डॉक्टरों और उनके ओपीडी समय की जानकारी प्राप्त करें।',
    },
  },
  '/book': {
    title: {
      en: 'Book OPD Appointment | Naqsh Multi-Speciality Hospital, Patna',
      hi: 'ओपीडी अपॉइंटमेंट बुक करें | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'Book your OPD consultation in 4 simple steps at Naqsh Multi-Speciality Hospital, Anisabad, Patna.',
      hi: '4 आसान चरणों में नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, अनीसाबाद, पटना में अपना ओपीडी अपॉइंटमेंट बुक करें।',
    },
  },
  '/gallery': {
    title: {
      en: 'Hospital Gallery | Naqsh Multi-Speciality Hospital, Patna',
      hi: 'अस्पताल गैलरी | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'View infrastructure, reception, ICU, modular operation theatre, and patient ward placeholders at Naqsh Hospital, Patna.',
      hi: 'नक़्श हॉस्पिटल, पटना के भवन, रिसेप्शन, आईसीयू, मॉड्यूलर ओटी और वार्ड की झलकियाँ।',
    },
  },
  '/contact': {
    title: {
      en: 'Contact & Location | Naqsh Multi-Speciality Hospital, Patna',
      hi: 'संपर्क और पता | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना',
    },
    description: {
      en: 'Find directions, 24×7 emergency phone numbers, and OPD timings for Naqsh Multi-Speciality Hospital, Ali Nagar Colony, Anisabad, Patna.',
      hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना में स्थित नक़्श मल्टी-स्पेशलिटी हॉस्पिटल का पता, फ़ोन नंबर और ओपीडी समय।',
    },
  },
};

const RouteSkeleton: React.FC = () => (
  <div
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 animate-pulse"
    aria-busy="true"
    aria-label="Loading page content"
  >
    <div className="h-4 w-28 bg-slate-200 rounded-lg" />
    <div className="h-9 w-72 sm:w-96 bg-slate-200 rounded-xl" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
      <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200/70" />
      <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200/70" />
      <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200/70" />
    </div>
  </div>
);

const NotFoundPage: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
    <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#06A79B] bg-[#E8F6F5] px-3 py-1 rounded-lg">
      404
    </span>
    <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2A5C]">
      {lang === 'en' ? 'Page Not Found' : 'पेज नहीं मिला'}
    </h1>
    <p className="text-sm sm:text-base text-[#475569]">
      {lang === 'en'
        ? 'The page you are looking for does not exist or may have moved.'
        : 'आप जिस पेज की तलाश कर रहे हैं वह उपलब्ध नहीं है।'}
    </p>
    <div className="pt-2">
      <Link
        to="/"
        className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl bg-[#06A79B] hover:bg-[#058f85] text-white text-sm font-semibold transition-colors btn-press"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
        <span>{lang === 'en' ? 'Back to Home' : 'होम पेज पर वापस जाएं'}</span>
      </Link>
    </div>
  </div>
);

const AppShell: React.FC<{
  lang: Language;
  setLang: (lang: Language) => void;
}> = ({ lang, setLang }) => {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  // Sync <html lang>, <title>, and <meta name="description"> per route
  useEffect(() => {
    document.documentElement.lang = lang;

    const path = location.pathname;
    let seoEntry = PAGE_SEO[path];

    if (!seoEntry && path.startsWith('/departments/')) {
      const deptId = path.replace('/departments/', '');
      const dept = hospitalData.departments.find((d) => d.id === deptId);
      if (dept) {
        seoEntry = {
          title: {
            en: `${dept.name.en} | Naqsh Multi-Speciality Hospital, Patna`,
            hi: `${dept.name.hi} | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल, पटना`,
          },
          description: dept.overview,
        };
      }
    }

    if (!seoEntry) {
      seoEntry = {
        title: {
          en: 'Page Not Found | Naqsh Multi-Speciality Hospital',
          hi: 'पेज नहीं मिला | नक़्श मल्टी-स्पेशलिटी हॉस्पिटल',
        },
        description: PAGE_SEO['/'].description,
      };
    }

    document.title = seoEntry.title[lang];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seoEntry.description[lang]);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seoEntry.title[lang]);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seoEntry.description[lang]);
    }
  }, [location.pathname, lang]);

  // Scroll-reveal observer for .reveal-up elements
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up');
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname, lang]);

  const isBookingRoute =
    location.pathname === '/book' || location.pathname.startsWith('/book/');

  return (
    <div
      className={`min-h-screen flex flex-col bg-white text-[#475569] ${
        !isBookingRoute ? 'pb-20' : ''
      }`}
    >
      {/* 1. Sticky Navbar */}
      <Header lang={lang} setLang={setLang} />

      {/* Main Route Content with 150ms fade transition */}
      <main className="flex-1">
        <Suspense fallback={<RouteSkeleton />}>
          <div key={location.pathname} className="route-fade">
            <Routes>
              <Route path="/" element={<HomePage lang={lang} />} />
              <Route path="/about" element={<AboutPage lang={lang} />} />
              <Route
                path="/departments"
                element={<DepartmentsPage lang={lang} />}
              />
              <Route
                path="/departments/:id"
                element={<DepartmentDetailPage lang={lang} />}
              />
              <Route path="/doctors" element={<DoctorsPage lang={lang} />} />
              <Route
                path="/book"
                element={<BookAppointmentPage lang={lang} />}
              />
              <Route path="/gallery" element={<GalleryPage lang={lang} />} />
              <Route path="/contact" element={<ContactPage lang={lang} />} />
              <Route path="*" element={<NotFoundPage lang={lang} />} />
            </Routes>
          </div>
        </Suspense>
      </main>

      {/* 8. Footer */}
      <Footer lang={lang} />

      {/* Mobile Sticky Bottom Bar: Call | Book | WhatsApp (hidden on /book and desktop) */}
      <MobileBottomBar lang={lang} />
    </div>
  );
};

export function App() {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') {
        return saved;
      }
    } catch {
      // Fallback to English if localStorage is blocked
    }
    return 'en';
  });

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <BrowserRouter>
      <AppShell lang={lang} setLang={setLang} />
    </BrowserRouter>
  );
}

export default App;
