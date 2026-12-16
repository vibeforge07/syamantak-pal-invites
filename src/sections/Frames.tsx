import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react';
import { useLenis } from 'lenis/react';
import { invite } from '../content/invite';
import { Img, useIsDesktop } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { TuniLights } from '../components/TuniLights';
import { glide } from '../lib/glide';
import { toBnDigits } from '../lib/bn';
import { useLang } from '../lib/lang';
import { hasArt } from '../lib/phoneArt';
import './Frames.css';

/** Part of the scroll that walks along the wall; the rest lets the first and last frame sit. */
const WALK: [number, number] = [0.08, 0.95];

/** 0..1 to a frame position 0..n-1 that rests on each frame, then walks to the next. */
function rest(s: number, n: number): number {
  const v = Math.min(1, Math.max(0, s)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(v));
  const f = Math.min(1, Math.max(0, (v - i - 0.2) / 0.6));
  return i + f * f * (3 - 2 * f);
}

type Item = { image: string; title: string; line: string };

/** A gilt frame on the wall. Straight ahead it faces you; to the side it turns away. */
function Frame({
  item,
  i,
  pos,
  step,
  onPick,
  mark,
}: {
  item: Item;
  i: number;
  pos: MotionValue<number>;
  step: MotionValue<number>;
  onPick: (i: number) => void;
  mark: string;
}) {
  // distance from the middle, in screens
  const d = useTransform([pos, step], ([p, s]: number[]) => (i - p) * s);
  const rotateY = useTransform(d, (v) => Math.min(40, Math.max(-40, -v * 46)));
  const z = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 1.9) * 80 - 50);
  const light = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 1.6));
  return (
    <motion.li className="fr-item" style={{ rotateY, z, transformPerspective: 1300 }} onClick={() => onPick(i)}>
      <motion.span className="fr-light" style={{ opacity: light }} aria-hidden="true">
        <i />
      </motion.span>
      <figure className="fr-frame">
        <div className="fr-mat">
          <div className="fr-photo">
            <Img
              srcs={[item.image]}
              alt={item.title}
              className="fr-img"
              fallback={
                <span className="fr-empty" aria-hidden="true">
                  <b>{mark}</b>
                </span>
              }
            />
          </div>
        </div>
      </figure>
      <div className="fr-plaque">
        <h3>{item.title}</h3>
        <p>{item.line}</p>
      </div>
    </motion.li>
  );
}

/**
 * আমাদের গল্প: a wall of gilt frames in the wedding house. Scroll, or swipe
 * sideways, and you walk along it, stopping in front of each picture.
 */
export function Frames() {
  const { lang } = useLang();
  const t = invite[lang].frames;
  // a picture that is not made yet is left off the wall rather than shown as an empty frame
  const made = t.items.filter((item) => hasArt(item.image));
  const items = made.length > 1 ? made : t.items;
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const desktop = useIsDesktop();
  const lenis = useLenis();
  const p = useSceneProgress(ref);
  const walk = useWindow(p, WALK[0], WALK[1]);
  const pos = useTransform(walk, (v) => rest(v, n));
  const pitch = useMotionValue(0); // px between two frames
  const step = useMotionValue(1); // the same, in screens
  const x = useTransform([pos, pitch], ([a, b]: number[]) => -a * b);
  const wallX = useTransform(x, (v) => v * 0.35); // the wall paper drifts slower than the frames
  const [active, setActive] = useState(0);

  const title = useWindow(p, 0, 0.05);
  const flourish = useWindow(p, 0.02, 0.07);
  const subO = useTransform(p, [0.03, 0.07], [0, 1]);

  useMotionValueEvent(pos, 'change', (v) => setActive(Math.round(v)));

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const [a, b] = Array.from(el.children) as HTMLElement[];
      if (!a || !b) return;
      pitch.set(b.offsetLeft - a.offsetLeft);
      step.set((b.offsetLeft - a.offsetLeft) / window.innerWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pitch, step]);

  /** Page scroll that brings frame i to the middle. */
  const scrollFor = (i: number) => {
    const sec = ref.current;
    if (!sec) return 0;
    const at = WALK[0] + (WALK[1] - WALK[0]) * (i / (n - 1));
    return sec.offsetTop + (sec.offsetHeight - window.innerHeight) * at;
  };
  const goTo = (i: number) => {
    if (i !== active) glide(lenis, scrollFor(i), 0.9);
  };

  // a sideways swipe walks along the wall too
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current;
    touch.current = null;
    if (!s) return;
    const dx = e.changedTouches[0].clientX - s.x;
    const dy = e.changedTouches[0].clientY - s.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    goTo(Math.min(n - 1, Math.max(0, active + (dx < 0 ? 1 : -1))));
  };

  const num = (v: number) => (lang === 'bn' ? toBnDigits(v) : String(v));

  return (
    <PinnedScene id="frames" className="fr" length={1.6 + n * 0.62} sceneRef={ref}>
      <motion.div className="fr-wall" style={{ x: wallX }} aria-hidden="true" />
      <span className="fr-rail" aria-hidden="true" />
      <TuniLights className="fr-lights" rows={1} swags={desktop ? 5 : 2} count={9} sag={26} />
      <div className="fr-strands" aria-hidden="true">
        {[1, 2, 3].map((k) => (
          <Img key={`l${k}`} srcs={[`phool-strand-${k}`]} className={`fr-strand fr-strand-l fr-s${k}`} />
        ))}
        {[1, 2, 3].map((k) => (
          <Img key={`r${k}`} srcs={[`phool-strand-${k}`]} className={`fr-strand fr-strand-r fr-s${k}`} />
        ))}
      </div>

      <div
        className="fr-world"
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={onTouchEnd}
      >
        <div className="fr-head">
          <InkTitle progress={title} className="fr-title">
            {t.title}
          </InkTitle>
          <Flourish progress={flourish} className="fr-flourish" />
          <motion.p className="fr-sub" style={{ opacity: subO }}>
            {t.line}
          </motion.p>
        </div>

        <motion.ol className="fr-track" ref={track} style={{ x }}>
          {items.map((item, i) => (
            <Frame key={item.image} item={item} i={i} pos={pos} step={step} onPick={goTo} mark={num(i + 1)} />
          ))}
        </motion.ol>

        <p className="fr-count">
          <span>{num(active + 1)}</span> / {num(n)}
        </p>
      </div>
    </PinnedScene>
  );
}

export default Frames;
