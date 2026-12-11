import { useEffect, useState } from 'react';
import { Language } from './data/profileData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoAbout } from './components/BentoAbout';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { ScrollProgress } from './components/ScrollProgress';
import { CursorGlow } from './components/CursorGlow';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-[#07080d] text-slate-100 relative selection:bg-indigo-500/30 selection:text-indigo-100">
      <ScrollProgress />
      <CursorGlow />

      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="relative z-10">
        <Hero lang={lang} onNotify={showToast} />
        <BentoAbout lang={lang} />
        <TechStack lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} />
        <Contact lang={lang} onNotify={showToast} />
      </main>

      <Footer lang={lang} />
      <Toast message={toastMsg} />

      <CommandPalette
        lang={lang}
        setLang={setLang}
        open={commandOpen}
        setOpen={setCommandOpen}
        onNotify={showToast}
      />
    </div>
  );
}

export default App;
