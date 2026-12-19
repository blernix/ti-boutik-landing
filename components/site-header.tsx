"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const APP_URL = "https://app.ti-boutik.fr";
const LIEN_CREER = `${APP_URL}/inscription`;
const LIEN_CONNEXION = `${APP_URL}/boutique/connexion`;

/* La barre de navigation du site, partagée par toutes les pages sauf les
   démos. Elle s'efface quand on descend, revient quand on remonte, et tient
   son menu dans une superposition pour ne pas pousser le contenu.

   `clair` : variante de l'accueil refondu (fond crème, encre foncée). Les
   pages historiques gardent la barre vert foncé. */
export default function SiteHeader({ clair = false }: { clair?: boolean }) {
  const [ouvert, setOuvert] = useState(false);
  const [masque, setMasque] = useState(false);
  // L'écouteur de scroll est posé une seule fois : il lit l'état du menu
  // dans une ref plutôt que dans une variable fermée sur l'ancien rendu.
  const ouvertRef = useRef(false);
  ouvertRef.current = ouvert;

  /* La barre s'efface quand on descend et revient dès qu'on remonte.
     Seuil de 6 px : un tremblement du doigt ne la fait pas clignoter.
     requestAnimationFrame : un seul setState par image, pas par pixel. */
  useEffect(() => {
    let dernier = window.scrollY;
    let frame = 0;
    const auScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - dernier;
        if (Math.abs(delta) > 6) {
          if (delta > 0 && ouvertRef.current) {
            // Le menu ne couvre pas l'écran : descendre le referme, et la
            // barre reste en place pour que la fermeture ne se confonde pas
            // avec le masquage.
            setOuvert(false);
            setMasque(false);
          } else {
            setMasque(y > 140 && delta > 0);
          }
          dernier = y;
        }
        frame = 0;
      });
    };
    window.addEventListener("scroll", auScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", auScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Menu ouvert : la barre reste en place, sinon le menu partirait avec elle.
  const cachee = masque && !ouvert;

  // Sur une autre page, #tarif ne mène nulle part : on renvoie vers l'accueil
  // suivi de l'ancre.
  const pathname = usePathname();
  const ancre = (id: string) => (pathname === "/" ? id : `/${id}`);
  const liens = [
    { href: "/fonctions", texte: "Fonctionnalités" },
    { href: "/demo", texte: "La démo" },
    { href: ancre("#tarif"), texte: "Prix" },
    { href: "/modeles", texte: "Modèles" },
    { href: ancre("#faq"), texte: "Questions fréquentes" },
  ];

  const encre = clair ? "text-[#13231d]" : "text-white";
  const lienNav = clair
    ? "text-zinc-700 transition hover:text-[#13231d]"
    : "text-emerald-100/80 transition hover:text-white";
  const traitBurger = clair ? "bg-[#13231d]" : "bg-white";
  const lienMenu = clair
    ? "border-b border-black/10 py-3.5 text-[15px] font-semibold text-zinc-800 transition hover:text-[#13231d]"
    : "border-b border-white/10 py-3.5 text-[15px] font-semibold text-emerald-50/90 transition hover:text-white";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-transform duration-300 ease-out ${
        clair ? "border-black/10 bg-cream/95" : "border-white/5 bg-emerald-900/95"
      } ${cachee ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className={`flex items-center gap-2.5 ${encre}`}
          onClick={() => setOuvert(false)}
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl">
            <Image
              src="/logo-background.png"
              alt="Ti-Boutik"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-base font-bold tracking-tight">Ti-Boutik</span>
        </Link>

        <nav
          className={`hidden items-center gap-6 text-sm font-medium lg:flex ${
            clair ? "text-zinc-700" : "text-emerald-100/80"
          }`}
        >
          {liens.map((l) =>
            l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} className={lienNav}>
                {l.texte}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={lienNav}>
                {l.texte}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LIEN_CONNEXION}
            className={`hidden rounded-xl px-3 py-2 text-sm font-semibold transition lg:block ${lienNav}`}
          >
            Se connecter
          </a>
          <a
            href={LIEN_CREER}
            className={`hidden rounded-xl px-4 py-2 text-sm font-bold transition lg:block ${
              clair
                ? "bg-[#0b3b2e] text-white hover:bg-[#0d4a3a]"
                : "bg-white text-emerald-800 hover:bg-emerald-50"
            }`}
          >
            Créer ma boutique
          </a>

          {/* Menu mobile : deux traits qui pivotent, sans image ni librairie. */}
          <button
            type="button"
            onClick={() => setOuvert((o) => !o)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition lg:hidden ${
              clair
                ? "text-[#13231d] ring-1 ring-black/10 hover:bg-black/5"
                : "text-white ring-1 ring-white/20 hover:bg-white/10"
            }`}
          >
            <span
              className={`absolute h-0.5 w-5 rounded-full transition-all duration-[400ms] ease-out ${traitBurger} ${
                ouvert ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded-full transition-all duration-200 ${traitBurger} ${
                ouvert ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded-full transition-all duration-[400ms] ease-out ${traitBurger} ${
                ouvert ? "-rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        /* En superposition, pas dans le flux : ouvrir ou fermer le menu ne
           pousse pas la page, donc la fermeture au scroll ne fait pas sauter
           le contenu sous le doigt. */
        className={`absolute inset-x-0 top-full z-40 overflow-hidden shadow-xl transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          clair ? "bg-cream" : "bg-emerald-900"
        } ${ouvert ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav
          className={`mx-auto flex max-w-6xl flex-col px-4 pb-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            ouvert ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          {liens.map((l) =>
            l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} onClick={() => setOuvert(false)} className={lienMenu}>
                {l.texte}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOuvert(false)}
                className={lienMenu}
              >
                {l.texte}
              </Link>
            ),
          )}
          <a href={LIEN_CONNEXION} onClick={() => setOuvert(false)} className={lienMenu}>
            Se connecter
          </a>
          <a
            href={LIEN_CREER}
            onClick={() => setOuvert(false)}
            className={`mt-4 flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-bold ${
              clair ? "bg-[#0b3b2e] text-white" : "bg-white text-emerald-800"
            }`}
          >
            Créer ma boutique
            <ArrowRight className="h-5 w-5" />
          </a>
        </nav>
      </div>

      {/* Voile sous le panneau : il détache le menu du contenu, sans capter
          le doigt — le scroll doit continuer de passer pour refermer. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-full z-30 h-[100svh] transition-opacity duration-500 lg:hidden ${
          clair ? "bg-black/30" : "bg-emerald-950/45"
        } ${ouvert ? "opacity-100" : "opacity-0"}`}
      />
    </header>
  );
}
