/* ============================================================
   Stats.tsx  —  STATS ROW (horizontal + count-up)
   ------------------------------------------------------------
   Three numbers side by side, even on phones.

   FIX LOG:
     - Layout is now ALWAYS horizontal (grid-cols-3) instead of
       stacking on phones.
     - Each number COUNTS UP from 0 to its target when it scrolls
       into view, using framer-motion's animate() function.
     - Numbers shrink on phone (text-4xl) so all 3 fit comfortably.
     - Everything centered.
   ============================================================ */

"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

/* ------------------------------------------------------------
   STATS DATA
   ------------------------------------------------------------
   Value is now a plain NUMBER (not a string) so we can
   count up to it. The "+" and "%" moved to a `suffix` field.
   ------------------------------------------------------------ */
const stats = [
  { value: 2,  suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Projects built" },
  { value: 90, suffix: "%", label: "Customer satisfaction" },
];

/* ------------------------------------------------------------
   COUNTER  —  reusable count-up number
   ------------------------------------------------------------
   Renders <span>0+</span> initially, then animates the number
   up to `to` when the span enters the viewport.
   ------------------------------------------------------------ */
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  /* useInView tells us the moment the element becomes visible.
     once: true -> only fires the animation the first time. */
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;

    /* animate(0, to, {...}) drives a value from 0 up to `to`.
       onUpdate fires on every frame so we can write the current
       rounded number straight into the DOM. Fast + no re-renders. */
    const controls = animate(0, to, {
      duration: 1.6,               // total time of the count-up
      ease: "easeOut",             // fast at first, slows at the end
      onUpdate(latest) {
        node.textContent = Math.round(latest) + suffix;
      },
    });

    /* Stop the animation if the component unmounts mid-flight */
    return () => controls.stop();
  }, [inView, to, suffix]);

  /* Initial render shows "0+", "0%", etc. before counting starts */
  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="px-4 md:px-6 py-16 md:py-20 border-y border-black/5">
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-3 md:gap-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="text-center"
          >
            {/* Number — smaller on phone so 3 fit horizontally */}
            <div className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              <Counter to={s.value} suffix={s.suffix} />
            </div>

            {/* Label — tiny on phone, larger on desktop */}
            <div className="mt-2 text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-[#6b6b6b] leading-tight">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
