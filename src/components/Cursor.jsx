// import { useEffect, useRef } from 'react';

// export default function Cursor() {
//   const cursorRef = useRef(null);
//   const followerRef = useRef(null);
//   const pos = useRef({ x: 0, y: 0 });
//   const followerPos = useRef({ x: 0, y: 0 });
//   const raf = useRef(null);

//   useEffect(() => {
//     const cursor = cursorRef.current;
//     const follower = followerRef.current;

//     const onMove = (e) => {
//       pos.current = { x: e.clientX, y: e.clientY };
//       cursor.style.left = e.clientX + 'px';
//       cursor.style.top = e.clientY + 'px';
//     };

//     const animate = () => {
//       followerPos.current.x += (pos.current.x - followerPos.current.x) * 0.1;
//       followerPos.current.y += (pos.current.y - followerPos.current.y) * 0.1;
//       follower.style.left = followerPos.current.x + 'px';
//       follower.style.top = followerPos.current.y + 'px';
//       raf.current = requestAnimationFrame(animate);
//     };

//     const onEnter = () => {
//       cursor.classList.add('hover');
//       follower.classList.add('hover');
//     };
//     const onLeave = () => {
//       cursor.classList.remove('hover');
//       follower.classList.remove('hover');
//     };

//     document.addEventListener('mousemove', onMove);
//     raf.current = requestAnimationFrame(animate);

//     const hoverEls = document.querySelectorAll('a, button, [data-hover]');
//     hoverEls.forEach(el => {
//       el.addEventListener('mouseenter', onEnter);
//       el.addEventListener('mouseleave', onLeave);
//     });

//     return () => {
//       document.removeEventListener('mousemove', onMove);
//       cancelAnimationFrame(raf.current);
//     };
//   }, []);

//   return (
//     <>
//       <div id="cursor" ref={cursorRef} />
//       <div id="cursor-follower" ref={followerRef} />
//     </>
//   );
// }
// ////////////////////////////////////////////////////////////////////

import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    const animate = () => {
      followerPos.current.x += (pos.current.x - followerPos.current.x) * 0.1;
      followerPos.current.y += (pos.current.y - followerPos.current.y) * 0.1;
      follower.style.left = followerPos.current.x + 'px';
      follower.style.top = followerPos.current.y + 'px';
      raf.current = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    };
    const onLeave = () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    };

    document.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(animate);

    const hoverEls = document.querySelectorAll('a, button, [data-hover]');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-follower" ref={followerRef} />

      {/* Telefonlarda va planshetlarda kursorni mutlaqo yo'qotadigan CSS */}
      <style>{`
        /* Ekran o'lchamidan qat'iy nazar, sensorli qurilmalarda kursorni o'chirish */
        @media (pointer: coarse), (hover: none) {
          #cursor, 
          #cursor-follower {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
          }
        }
      `}</style>
    </>
  );
}