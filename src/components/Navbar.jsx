// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const links = [
//   { href: '#home', label: 'Bosh sahifa', num: '00' },
//   { href: '#about', label: 'Men haqimda', num: '01' },
//   { href: '#skills', label: 'Texnologiyalar', num: '02' },
//   { href: '#projects', label: 'Loyihalar', num: '03' },
//   { href: '#contact', label: 'Aloqa', num: '04' },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const handler = () => setScrolled(window.scrollY > 40);
//     window.addEventListener('scroll', handler);
//     return () => window.removeEventListener('scroll', handler);
//   }, []);

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//         style={{
//           position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
//           padding: '20px 40px',
//           display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//           background: scrolled ? 'rgba(7,7,15,0.85)' : 'transparent',
//           backdropFilter: scrolled ? 'blur(20px)' : 'none',
//           borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
//           transition: 'all 0.4s ease',
//         }}
//       >
//         {/* Logo */}
//         <motion.a href="#home" style={{
//           fontFamily: 'var(--font-display)', fontWeight: 800,
//           fontSize: '18px', textDecoration: 'none', color: 'var(--text)',
//           display: 'flex', alignItems: 'center', gap: '10px',
//         }}>
//           <span style={{
//             width: 32, height: 32, borderRadius: '8px',
//             background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center',
//             fontSize: '14px', fontWeight: 800, color: '#fff',
//           }}>OA</span>
//           <span>Ozodbek<span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.</span></span>
//         </motion.a>

//         {/* Desktop links */}
//         <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desktop-nav">
//           {links.map((l, i) => (
//             <motion.a
//               key={l.href}
//               href={l.href}
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.1 * i + 0.3 }}
//               style={{
//                 textDecoration: 'none', color: 'var(--muted)',
//                 fontFamily: 'var(--font-body)', fontSize: '14px',
//                 fontWeight: 500, transition: 'color 0.3s',
//                 display: 'flex', gap: '6px', alignItems: 'baseline',
//               }}
//               onMouseEnter={e => e.target.style.color = 'var(--text)'}
//               onMouseLeave={e => e.target.style.color = 'var(--muted)'}
//             >
//               <span style={{ fontSize: '10px', color: 'var(--accent1)' }}>{l.num}</span>
//               {l.label}
//             </motion.a>
//           ))}
//           <motion.a
//             href="#contact"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             style={{
//               padding: '10px 22px', borderRadius: '100px',
//               background: 'var(--grad)', color: '#fff',
//               textDecoration: 'none', fontSize: '13px', fontWeight: 600,
//               fontFamily: 'var(--font-display)',
//             }}
//           >
//             Bog'lanish
//           </motion.a>
//         </div>

//         {/* Hamburger */}
//         <button onClick={() => setOpen(!open)} style={{
//           background: 'none', border: '1.5px solid var(--border)',
//           borderRadius: '8px', padding: '8px 12px', color: 'var(--text)',
//           display: 'none', flexDirection: 'column', gap: '5px',
//         }} className="hamburger">
//           {[0,1,2].map(i => (
//             <span key={i} style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2 }} />
//           ))}
//         </button>
//       </motion.nav>

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             style={{
//               position: 'fixed', inset: 0, zIndex: 999,
//               background: 'rgba(7,7,15,0.97)', backdropFilter: 'blur(20px)',
//               display: 'flex', flexDirection: 'column', alignItems: 'center',
//               justifyContent: 'center', gap: '32px',
//             }}
//           >
//             {links.map((l) => (
//               <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
//                 fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800,
//                 textDecoration: 'none', color: 'var(--text)',
//               }}>{l.label}</a>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style>{`
//         @media (max-width: 768px) {
//           .desktop-nav { display: none !important; }
//           .hamburger { display: flex !important; }
//         }
//       `}</style>
//     </>
//   );
// }
// ////////////////////////////////////

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '#home', label: 'Bosh sahifa', num: '00' },
  { href: '#about', label: 'Men haqimda', num: '01' },
  { href: '#skills', label: 'Texnologiyalar', num: '02' },
  { href: '#projects', label: 'Loyihalar', num: '03' },
  { href: '#contact', label: 'Aloqa', num: '04' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="nav-bar"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: '20px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(7,7,15,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <motion.a href="#home" style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: '18px', textDecoration: 'none', color: 'var(--text)',
          display: 'flex', alignItems: 'center', gap: '10px',
          zIndex: 1001, // Mobil menyu ochilganda ham logo ko'rinib turishi uchun
        }}>
          <span style={{
            width: 32, height: 32, borderRadius: '8px',
            background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', fontWeight: 800, color: '#fff',
          }}>OA</span>
          <span>Ozodbek<span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.</span></span>
        </motion.a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desktop-nav">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              style={{
                textDecoration: 'none', color: 'var(--muted)',
                fontFamily: 'var(--font-body)', fontSize: '14px',
                fontWeight: 500, transition: 'color 0.3s',
                display: 'flex', gap: '6px', alignItems: 'baseline',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
              <span style={{ fontSize: '10px', color: 'var(--accent1)', pointerEvents: 'none' }}>{l.num}</span>
              {l.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{
              padding: '10px 22px', borderRadius: '100px',
              background: 'var(--grad)', color: '#fff',
              textDecoration: 'none', fontSize: '13px', fontWeight: 600,
              fontFamily: 'var(--font-display)',
            }}
          >
            Bog'lanish
          </motion.a>
        </div>

        {/* Hamburger - Interaktiv "X" transformatsiyasi qo'shildi */}
        <button 
          onClick={() => setOpen(!open)} 
          style={{
            background: 'none', border: '1.5px solid var(--border)',
            borderRadius: '8px', padding: '8px 12px', color: 'var(--text)',
            display: 'none', flexDirection: 'column', gap: '5px',
            cursor: 'pointer', zIndex: 1001,
          }} 
          className={`hamburger ${open ? 'is-active' : ''}`}
        >
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'transform 0.3s' }} className="line-1" />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'opacity 0.3s' }} className="line-2" />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'transform 0.3s' }} className="line-3" />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 999,
              background: 'rgba(7,7,15,0.97)', backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: '32px',
            }}
          >
            {links.map((l, i) => (
              <motion.a 
                key={l.href} 
                href={l.href} 
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                style={{
                  fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800,
                  textDecoration: 'none', color: 'var(--text)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
                }}
              >
                <span style={{ fontSize: '12px', color: 'var(--accent1)', fontWeight: 500 }}>{l.num}</span>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .nav-bar { padding: 16px 20px !important; } /* Telefonlarda chetki bo'shliq moslashtirildi */
        }

        /* Hamburger "X" holatiga o'tish effektlari */
        .hamburger.is-active .line-1 {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger.is-active .line-2 {
          opacity: 0;
        }
        .hamburger.is-active .line-3 {
          transform: translateY(-7px) rotate(-45deg);
        }
      `}</style>
    </>
  );
}