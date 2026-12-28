"use client";

import { useEffect, useRef } from "react";

/**
 * Mur des habillages — copié du composant « Work Wall Hero » de Kedhareswer
 * Naidu (21st.dev, licence MIT), puis adapté à la landing ti-boutik :
 *
 *  - le chrome du héros (bandeau de marque, titre, paragraphe, pastille de
 *    prompt) est retiré : la section « Les habillages » a déjà son titre et son
 *    texte, le mur n'est que son visuel ;
 *  - les cartes sont les aperçus des quinze modèles (`/apercus/mini/*.jpg`) et
 *    chacune ouvre la boutique d'exemple correspondante ;
 *  - les couleurs viennent de la charte (sable, encre, soleil) ;
 *  - un clic pendant qu'on fait tourner le mur n'ouvre pas de boutique.
 *
 * Le mécanisme est celui de l'original : les cartes sont posées sur l'intérieur
 * d'un cylindre (rayon R, axe `back` derrière le plan de mise au point), vues
 * de près : le milieu est petit, les bords se rapprochent et grandissent. Au
 * chargement le mur se déplie depuis une bande centrale ; ensuite il dérive
 * lentement ; le glisser (souris ou doigt) le lance avec de l'inertie.
 */

export type Habillement = {
  src: string;
  w: number;
  h: number;
  /** nom du modèle, pour le titre du lien */
  nom: string;
  href: string;
};

/**
 * Pose les cartes sur l'intérieur d'un cylindre (rayon R, axe `back` derrière
 * le plan de mise au point). `offset` est la rotation du mur en radians. Chaque
 * carte reçoit un angle depuis la longueur d'arc cumulée, ramené dans
 * [-PI, PI) pour que la bande boucle.
 */
export function layout(widths: number[], R: number, gap: number, offset: number) {
  const arcs: number[] = [];
  let s = 0;
  for (const w of widths) {
    arcs.push(s + w / 2);
    s += w + gap;
  }
  const total = s;
  return arcs.map((a) => {
    let t = (((a + offset * R) % total) + total) % total;
    t -= total / 2;
    return t / R;
  });
}

const CSS =
  ".wwh-root{position:relative;width:100%;overflow:hidden;container-type:size;background:var(--wwh-bg);color:var(--wwh-ink);isolation:isolate;touch-action:pan-y;user-select:none}" +
  ".wwh-root *{box-sizing:border-box}" +
  ".wwh-root img{max-width:none;display:block}" +
  ".wwh-stage{position:absolute;inset:0;perspective:var(--wwh-per);perspective-origin:50% 50%;z-index:2;cursor:grab}" +
  ".wwh-stage:active{cursor:grabbing}" +
  ".wwh-world{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}" +
  ".wwh-card{position:absolute;left:0;top:0;transform-style:preserve-3d;backface-visibility:hidden}" +
  ".wwh-face{position:absolute;inset:0;border-radius:var(--wwh-r);overflow:hidden;background:#fff;box-shadow:0 18px 40px -26px rgba(11,59,46,.6);transition:transform .45s cubic-bezier(.2,.7,.2,1);display:block}" +
  ".wwh-face img{width:100%;height:100%;object-fit:cover;object-position:top center;pointer-events:none}" +
  ".wwh-face:focus-visible{outline:2px solid var(--wwh-accent);outline-offset:3px}" +
  ".wwh-card:hover .wwh-face{transform:translateZ(60px)}" +
  ".wwh-glisse .wwh-card:hover .wwh-face{transform:none}" +
  "@media (prefers-reduced-motion:reduce){.wwh-face{transition:none}}";

export default function MurHabillages({
  habillages,
  background = "#F4EFE5",
  ink = "#13231D",
  accent = "#FFE586",
  drift = 5.5,
  hauteur = "clamp(260px, min(78vw, 46vh), 480px)",
  className = "",
}: {
  habillages: Habillement[];
  background?: string;
  ink?: string;
  accent?: string;
  /** degrés par seconde : la dérive lente du mur */
  drift?: number;
  hauteur?: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  /* vrai dès que le pointeur a bougé sur le mur : un clic de fin de glissé ne
     doit pas ouvrir une boutique */
  const aGlisse = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    const measure = () => {
      const r = stage.getBoundingClientRect();
      W = r.width;
      H = r.height;
    };
    measure();
    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });
    ro.observe(stage);

    const born = performance.now();
    let spin = 0;
    let vel = 0;
    let drag = false;
    let lastX = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!drag) {
        if (!reduced) spin += ((drift * Math.PI) / 180) * dt;
        spin += vel * dt;
        vel *= Math.pow(0.12, dt);
      }
      const cardH = H;
      const R = Math.max(W * 0.62, 420);
      const gap = cardH * 0.05;
      /* Une carte ne dépasse jamais ~72 % de la largeur de la scène : sur
         téléphone, 0.74 × hauteur donnerait des aperçus plus larges que
         l'écran, rognés au centre du mur. */
      const hOf = (wk: Habillement) => {
        const h = cardH * (wk.h > wk.w ? 0.92 : 0.74);
        const maxW = W * 0.72;
        const w = (h * wk.w) / wk.h;
        return w > maxW ? (maxW * wk.h) / wk.w : h;
      };
      const widths = habillages.map((wk) => (hOf(wk) * wk.w) / wk.h);
      const angles = layout(widths, R, gap, spin);
      const back = R * 0.35;
      const LIM = 2.05;
      const unfold = reduced ? 1 : Math.min(1, Math.max(0, (now - born - 1300) / 1500));
      habillages.forEach((wk, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const a = angles[i];
        const w = widths[i];
        const h = hOf(wk);
        const reach = Math.abs(a) / LIM;
        const fadeEdge = Math.max(0, Math.min(1, (LIM - Math.abs(a)) / 0.22));
        const appear = Math.max(0, Math.min(1, (unfold * 1.1 - reach) / 0.12));
        const o = fadeEdge * appear;
        el.style.width = w + "px";
        el.style.height = h + "px";
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.transform =
          "translate3d(" +
          (-w / 2).toFixed(1) +
          "px," +
          (-h / 2).toFixed(1) +
          "px,0) translateZ(" +
          (-back).toFixed(1) +
          "px) rotateY(" +
          a.toFixed(4) +
          "rad) translateZ(" +
          (-R * (1 + 0.25 * (1 - appear))).toFixed(1) +
          "px)";
      });
      const settling = Math.abs(vel) > 0.0005 || unfold < 1;
      if (visible && (!reduced || settling || drag)) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    /* Pas de setPointerCapture : il ferait des liens des cartes la cible du
       clic (la capture renvoie le pointerup à la scène), et plus aucune carte
       ne s'ouvrirait. Les mouvements sont donc écoutés sur la fenêtre le temps
       du glissé. */
    const down = (e: PointerEvent) => {
      drag = true;
      lastX = e.clientX;
      vel = 0;
      aGlisse.current = false;
      root.classList.add("wwh-glisse");
      kick();
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(dx) > 3) aGlisse.current = true;
      const R = Math.max(W * 0.62, 420);
      spin += dx / R;
      vel = (dx / R) * 100;
    };
    const up = () => {
      drag = false;
      root.classList.remove("wwh-glisse");
      kick();
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) kick();
    });
    io.observe(root);
    const onVis = () => {
      if (!document.hidden) {
        visible = true;
        kick();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    stage.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    kick();
    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      stage.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      cancelAnimationFrame(raf);
    };
  }, [habillages, drift]);

  const vars = {
    height: hauteur,
    "--wwh-bg": background,
    "--wwh-ink": ink,
    "--wwh-accent": accent,
    "--wwh-per": "max(520px, 62cqw)",
    "--wwh-r": "12px",
  } as React.CSSProperties;

  return (
    <section
      ref={rootRef}
      className={"wwh-root " + className}
      style={vars}
      role="region"
      aria-label="Les quinze habillages, sur un mur que vous pouvez faire tourner."
    >
      <style>{CSS}</style>
      <div ref={stageRef} className="wwh-stage">
        <div className="wwh-world">
          {habillages.map((h, i) => (
            <div
              key={h.href + i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="wwh-card"
              style={{ opacity: 0 }}
            >
              <a
                className="wwh-face"
                href={h.href}
                title={`Boutique d’exemple — ${h.nom}`}
                onClick={(e) => {
                  if (aGlisse.current) e.preventDefault();
                }}
              >
                <img
                  src={h.src}
                  alt={`Aperçu du modèle ${h.nom}`}
                  width={h.w}
                  height={h.h}
                  draggable={false}
                  loading="lazy"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
