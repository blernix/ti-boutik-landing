"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { FAQ, INCLUS, Footer, MobileBar } from "@/components/landing-app";

/* Accueil refondu (19/12/2026) — maquette validée par Killian.
 *
 * Les visuels sont les vraies boutiques de l'application montrées en iframe
 * (non cliquables, non défilables : une miniature). Le carrousel mélange les
 * trois familles et se fait défiler à la main. Le bloc vivant montre les trois
 * familles tour à tour dans une section bloquante : la scène reste à l'écran
 * pendant le scroll et l'histoire avance en quatre temps (la boutique, le
 * choix, le message, la réception) — elle parle à tous les métiers.
 */

const APP_URL = "https://app.ti-boutik.fr";
const LIEN_CREER = `${APP_URL}/inscription`;
const exemple = (peau: string) => `${APP_URL}/exemples/${peau}`;

/* Les quinze modèles (7 commande, 4 rendez-vous, 4 location), mélangés. */
const HABILLAGES: { peau: string; nom: string }[] = [
  { peau: "zetwal", nom: "Zetwal" },
  { peau: "retro", nom: "Rétro" },
  { peau: "lagon", nom: "Lagon" },
  { peau: "woule", nom: "Woulé" },
  { peau: "neon", nom: "Néon" },
  { peau: "kay", nom: "Kay" },
  { peau: "kannot", nom: "Kannòt" },
  { peau: "papier", nom: "Papier" },
  { peau: "sable", nom: "Sable" },
  { peau: "bwaflote", nom: "Bwa Floté" },
  { peau: "magazine", nom: "Magazine" },
  { peau: "lagune", nom: "Lagune" },
  { peau: "nature", nom: "Bistrot nature" },
  { peau: "brutaliste", nom: "Brutaliste" },
  { peau: "demo", nom: "Design simple" },
];

const FAMILLES: { titre: string; texte: string; peau: string; nom: string }[] = [
  {
    titre: "Une commande",
    texte:
      "Le client compose son panier et choisit son créneau de retrait. Sa demande part sur WhatsApp avec la référence.",
    peau: "retro",
    nom: "Rétro",
  },
  {
    titre: "Un rendez-vous",
    texte:
      "Vos prestations et vos durées. Les créneaux libres se calculent tout seuls, la demande arrive écrite.",
    peau: "zetwal",
    nom: "Zetwal",
  },
  {
    titre: "Une réservation",
    texte:
      "Le client choisit ses dates. Le prix se calcule, et la demande part sur WhatsApp avec la référence.",
    peau: "lagon",
    nom: "Lagon",
  },
];

const ESSENTIEL = [
  {
    titre: "Acompte et paiement en ligne",
    texte:
      "Encaissement sur place par défaut. Si vous voulez la carte, elle arrive sur votre compte Stripe, et vous pouvez demander un acompte.",
  },
  {
    titre: "Rappel de rendez-vous",
    texte:
      "Le client reçoit sa confirmation, puis un rappel par e-mail. Après la vente ou le rendez-vous, une demande d'avis Google part avec le dernier message.",
  },
  {
    titre: "Trouvable sur Google",
    texte:
      "Adresse, horaires, prix et photos sont écrits en données structurées pour être trouvés sur Google. Vous pouvez coller votre lien d'avis Google : il part au client après une vente.",
  },
  {
    titre: "Assistant IA en option",
    texte:
      "10 €/mois ou 90 €/an (trois mois offerts à l'année), offert deux mois avec l'abonnement annuel. Il modifie votre boutique à votre place ; il ne répond pas à vos clients. Il s'appuie sur une IA externe (DeepSeek) : les consignes que vous écrivez lui sont transmises.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c8679]">
      <span aria-hidden="true" className="inline-block h-[2px] w-3.5 rounded-full bg-[#ffe586]" />
      {children}
    </p>
  );
}

function Fait({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-[14.5px] font-semibold text-[#13231d]">
      <span
        aria-hidden="true"
        className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#007956] text-white"
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      {children}
    </span>
  );
}

/* Une boutique d'exemple en miniature : iframe non cliquable, à la taille de
   son cadre (donc jamais étirée : la hauteur de l'iframe est celle du cadre). */
function Miniature({
  peau,
  nom,
  className = "h-full",
}: {
  peau: string;
  nom: string;
  className?: string;
}) {
  return (
    <iframe
      src={exemple(peau)}
      title={`Boutique d'exemple ${nom}`}
      loading="lazy"
      tabIndex={-1}
      aria-hidden="true"
      className={`pointer-events-none block w-full border-0 ${className}`}
      style={{ overflow: "hidden", scrollbarWidth: "none" }}
    />
  );
}

/* Le carrousel des habits : défilable à la main (scroll natif, aimant des
   cartes), avec une avance douce toutes les 3,2 s qui se met en pause au
   survol, au toucher, à la molette et au focus. */
function Rail() {
  const rail = useRef<HTMLDivElement>(null);
  const pause = useRef(false);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const minuteur = window.setInterval(() => {
      if (pause.current) return;
      const carte = el.querySelector<HTMLElement>("[data-carte]");
      const pas = (carte?.offsetWidth ?? 300) + 16;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: pas, behavior: "smooth" });
      }
    }, 3200);
    return () => window.clearInterval(minuteur);
  }, []);

  const bouger = (sens: number) => {
    const el = rail.current;
    if (!el) return;
    pause.current = true;
    const carte = el.querySelector<HTMLElement>("[data-carte]");
    el.scrollBy({ left: sens * ((carte?.offsetWidth ?? 300) + 16), behavior: "smooth" });
    window.setTimeout(() => (pause.current = false), 1200);
  };

  return (
    <>
      <div
        ref={rail}
        className="rf-rail px-4 pt-2 pb-3 lg:px-6"
        onMouseEnter={() => (pause.current = true)}
        onMouseLeave={() => (pause.current = false)}
        onTouchStart={() => (pause.current = true)}
        onPointerDown={() => (pause.current = true)}
        onWheel={() => (pause.current = true)}
        onFocusCapture={() => (pause.current = true)}
      >
        {HABILLAGES.map((h) => (
          <a
            key={h.peau}
            data-carte
            href={exemple(h.peau)}
            aria-label={`Ouvrir la boutique du modèle ${h.nom}`}
            className="relative h-[176px] w-[280px] shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-[#0f2a22] shadow-[0_24px_50px_-34px_rgba(19,35,29,.5)] lg:h-[213px] lg:w-[340px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/apercus/${h.peau}.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-[rgba(10,24,20,.78)] px-2.5 py-1.5 text-[12px] font-bold text-white">
              {h.nom}
            </span>
          </a>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pt-1 lg:px-6">
        <p className="text-[12.5px] text-[#8c8679]">
          Quinze modèles. Chaque carte ouvre une boutique d&apos;exemple.
        </p>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => bouger(-1)}
            aria-label="Modèles précédents"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#13231d] transition hover:border-black/30"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => bouger(1)}
            aria-label="Modèles suivants"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#13231d] transition hover:border-black/30"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}

/* Les dimensions de la mosaïque (bureau) : cinq cartes doublées, dix simples
   = 20 cases, cinq rangées de quatre sans trou. */
const SPANS = [
  "row-span-2",
  "",
  "col-span-2",
  "",
  "",
  "",
  "",
  "col-span-2",
  "row-span-2",
  "",
  "",
  "col-span-2",
  "",
  "",
  "",
];

/* Le parcours en section bloquante : la section fait trois écrans de haut, la
   scène reste collée à l'écran pendant le scroll et l'histoire avance en
   quatre temps — la boutique, le choix, le message, la réception. Aucune 3D :
   des états simples qui se remplacent au fil du scroll. En
   prefers-reduced-motion, plus de collage : les quatre étapes sont posées à
   plat, lisibles d'un coup, la boutique dans son état final. */

const ETAPES = [
  {
    n: "01",
    titre: "La boutique est à vous.",
    texte:
      "Votre nom, vos articles, vos prix, vos photos, vos horaires : une adresse publique, en ligne en dix minutes. Vous changez de modèle quand vous voulez, depuis votre téléphone.",
  },
  {
    n: "02",
    titre: "Le client choisit.",
    texte:
      "Sur son téléphone, sans compte à créer. Une commande, un rendez-vous ou une réservation : ce que votre métier demande. Le prix se calcule tout seul.",
  },
  {
    n: "03",
    titre: "La demande part, déjà rédigée.",
    texte:
      "Il valide : le message arrive sur votre WhatsApp avec ce qu'il a choisi, son créneau ou ses dates, le prix. Rien à recopier.",
  },
  {
    n: "04",
    titre: "Vous recevez tout, et vous pilotez.",
    texte:
      "La demande est dans votre espace. Le client reçoit sa confirmation, son rappel et une demande d'avis Google. Vous êtes prévenu sur WhatsApp, et par e-mail à chaque rendez-vous, réservation ou commande payée.",
  },
];

const CANAUX = ["Dans l'espace", "E-mail", "WhatsApp"];

function Parcours() {
  const sceneRef = useRef<HTMLElement>(null);
  const [etape, setEtape] = useState(0);
  const reduit = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const due = v < 0.27 ? 0 : v < 0.51 ? 1 : v < 0.75 ? 2 : 3;
    setEtape((avant) => (avant === due ? avant : due));
  });

  const e = reduit ? 3 : etape;
  const etapeEnCours = ETAPES[e];

  return (
    <section
      ref={sceneRef}
      id="parcours"
      className={`border-t border-black/10 ${
        reduit ? "py-14 lg:py-20" : "h-[300vh] lg:h-[360vh]"
      }`}
    >
      <div
        className={
          reduit
            ? "mx-auto max-w-6xl px-4"
            : "sticky top-0 flex h-[100svh] items-center overflow-hidden pb-[88px] sm:pb-0"
        }
      >
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="hidden lg:block">
            <Eyebrow>Du choix du client à votre WhatsApp</Eyebrow>
          </div>
          <h2 className="max-w-[760px] text-[20px] font-bold leading-[1.06] tracking-[-0.5px] lg:mt-3 lg:text-[36px] lg:tracking-[-1.1px]">
            Ce que votre client fait.{" "}
            <span className="rf-serif">Ce que vous recevez.</span>
          </h2>

          <div className="mt-3 grid gap-3 lg:mt-7 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-12">
            {/* Côté client : une boutique, ce qu'il choisit, le message qui part. */}
            <div className="order-2 lg:order-none">
              <p className="mb-2 hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679] lg:block">
                Côté client
              </p>

              <div className="rounded-3xl border border-black/10 bg-white p-3 shadow-[0_34px_64px_-46px_rgba(11,59,46,.5)] lg:p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[13px] font-bold text-[#13231d]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#007956] text-[10px] font-extrabold text-white">
                      ti
                    </span>
                    La Kaz à Nana
                  </span>
                  <span className="rounded-full bg-black/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6c6a61]">
                    Boutique d&apos;exemple
                  </span>
                </div>
                <p className="mt-1.5 hidden text-[12px] text-[#6c6a61] lg:block">
                  Cuisine créole à emporter · Le Gosier
                </p>

                <div className="mt-2.5 space-y-1.5 text-[12.5px] lg:mt-3 lg:text-[13px]">
                  {[
                    ["Poulet boucané", "18,00 €"],
                    ["Fricassée de chatrou", "22,00 €"],
                  ].map(([nom, prix]) => (
                    <div
                      key={nom}
                      className="flex items-center justify-between gap-3 rounded-xl border border-black/10 px-3 py-1 lg:py-2"
                    >
                      <span className="flex items-center gap-2 font-semibold">
                        <span
                          aria-hidden="true"
                          className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold transition-all duration-500 ${
                            e >= 1
                              ? "bg-[#e8f3ec] text-[#007956] opacity-100"
                              : "bg-[#e8f3ec] opacity-0"
                          }`}
                        >
                          ×1
                        </span>
                        {nom}
                      </span>
                      <span className="shrink-0 text-[#4a4842]">{prix}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between text-[13px] lg:mt-3 lg:text-[13.5px]">
                  <span className="text-[#6c6a61]">Total</span>
                  <span className="relative block h-[22px] w-[72px] text-right">
                    <span
                      className={`absolute right-0 top-[2px] text-[13px] font-semibold text-[#8c8679] transition-all duration-500 ${
                        e >= 1 ? "translate-y-1 opacity-0" : "opacity-100"
                      }`}
                    >
                      0,00 €
                    </span>
                    <b
                      className={`absolute right-0 top-0 text-[16px] transition-all duration-500 ${
                        e >= 1 ? "opacity-100" : "translate-y-1 opacity-0"
                      }`}
                    >
                      40,00 €
                    </b>
                  </span>
                </div>

                <div
                  className={`mt-2.5 flex items-center justify-center rounded-xl bg-[#007956] py-2 text-[12.5px] font-bold text-white transition-colors duration-500 lg:mt-3 lg:py-2.5 lg:text-[13.5px] ${
                    e >= 2 ? "bg-[#0b3b2e]" : ""
                  }`}
                >
                  {e >= 2 ? "Envoyé sur WhatsApp" : "Commander via WhatsApp"}
                </div>
              </div>

              {/* La bulle reste dans le flux (opacité 0 avant l'étape 3) : la
                  scène ne saute pas de hauteur quand elle apparaît. */}
              <div
                aria-hidden={e < 2}
                className={`mt-2 flex justify-end transition-all duration-500 lg:mt-2.5 ${
                  e >= 2 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
              >
                <div className="max-w-[94%] rounded-2xl rounded-br-md bg-[#e8f3ec] px-3.5 py-2.5 shadow-[0_10px_24px_-18px_rgba(19,35,29,.55)] lg:px-4 lg:py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#007956] lg:text-[10.5px]">
                    Sur votre WhatsApp
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#0b2a1f] lg:mt-1 lg:text-[12.5px]">
                    Bonjou ! Commande : Poulet boucané ×1, Fricassée de chatrou ×1 —
                    retrait 12 h 30. Total 40,00 €.
                  </p>
                  <p className="mt-1 text-right text-[10px] text-[#007956]/70">
                    12:31 ✓✓
                  </p>
                </div>
              </div>
            </div>

            {/* Côté commerçant : l'étape en cours, puis là où ça arrive. */}
            <div className="order-1 lg:order-none">
              <p className="mb-2 hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679] lg:block">
                Côté commerçant{" "}
                <span className="font-semibold normal-case tracking-normal">
                  — votre espace, votre e-mail, votre WhatsApp
                </span>
              </p>

              {reduit ? (
                <ol className="mt-3 flex flex-col gap-4">
                  {ETAPES.map((x) => (
                    <li key={x.n}>
                      <p className="text-[11px] font-bold tabular-nums tracking-[0.08em] text-[#007956]">
                        {x.n} / 04
                      </p>
                      <h3 className="mt-0.5 text-[17px] font-bold leading-[1.15]">
                        {x.titre}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.5] text-[#4a4842]">
                        {x.texte}
                      </p>
                    </li>
                  ))}
                </ol>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-extrabold tabular-nums tracking-[0.08em] text-[#007956]">
                      {etapeEnCours.n} / 04
                    </span>
                    <span aria-hidden="true" className="flex flex-1 gap-1">
                      {ETAPES.map((x, i) => (
                        <span
                          key={x.n}
                          className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                            i <= e ? "bg-[#007956]" : "bg-black/10"
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                  {/* Les quatre textes restent dans le DOM (SEO, lecteurs
                      d'écran) ; seule l'étape en cours est visible. */}
                  <div className="grid">
                    {ETAPES.map((x, i) => (
                      <div
                        key={x.n}
                        aria-hidden={i !== e}
                        className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                          i === e ? "rf-etape opacity-100" : "invisible opacity-0"
                        }`}
                      >
                        <h3 className="mt-1.5 text-[17.5px] font-bold leading-[1.1] tracking-[-0.3px] lg:mt-2 lg:text-[26px] lg:tracking-[-0.4px]">
                          {x.titre}
                        </h3>
                        <p className="mt-1 max-w-[54ch] text-[12.5px] leading-[1.45] text-[#4a4842] lg:mt-2.5 lg:text-[15.5px] lg:leading-[1.5]">
                          {x.texte}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* En bureau : les trois cartes s'allument à la dernière étape. */}
              <div className="mt-4 hidden flex-col gap-3 lg:flex">
                {[
                  {
                    titre: "Dans votre espace",
                    badge: "Nouvelle",
                    texte:
                      "Dès que le client envoie, la demande est là : ce qu'il a choisi, son créneau ou ses dates, le prix.",
                  },
                  {
                    titre: "Par e-mail",
                    badge: "Envoyé",
                    texte:
                      "Le client reçoit sa confirmation par e-mail, puis son rappel avant l'heure et une demande d'avis Google. Vous, vous êtes notifié à cette adresse à chaque rendez-vous, réservation ou commande payée.",
                  },
                  {
                    titre: "Sur votre WhatsApp",
                    badge: "Reçu",
                    texte:
                      "Le message arrive déjà rédigé : ce que le client a choisi, le créneau ou les dates, la référence. Vous n'avez rien à recopier.",
                  },
                ].map((c, i) => (
                  <div
                    key={c.titre}
                    style={{ transitionDelay: e >= 3 ? `${i * 140}ms` : "0ms" }}
                    className={`rounded-2xl border bg-white px-5 py-3.5 transition-all duration-500 ${
                      e >= 3
                        ? "border-black/10 opacity-100 shadow-[0_0_0_2px_rgba(0,121,86,.45),0_18px_36px_-26px_rgba(0,121,86,.4)]"
                        : "border-black/5 opacity-35"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#8c8679]">
                        {c.titre}
                      </p>
                      <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[11px] font-semibold text-[#007956]">
                        {c.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.5] text-zinc-700">
                      {c.texte}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sur mobile : trois pastilles sous la carte, à la place des
                trois cartes de bureau. */}
            <div
              aria-hidden="true"
              className={`order-3 flex flex-wrap gap-1.5 transition-opacity duration-500 lg:hidden ${
                e >= 3 ? "opacity-100" : "opacity-40"
              }`}
            >
              {CANAUX.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#13231d]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                      e >= 3 ? "bg-[#007956]" : "bg-black/20"
                    }`}
                  />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingRefonte() {
  return (
    <div className="min-h-screen bg-cream pb-24 text-[#13231d] sm:pb-0">
      <SiteHeader clair />

      {/* ============ HERO ============ */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-4 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-12">
        <div>
          <Eyebrow>Commandes, rendez-vous, locations</Eyebrow>
          <h1 className="mt-2.5 text-[33px] font-bold leading-[1.04] tracking-[-1.1px] sm:text-[46px] lg:text-[44px] lg:leading-[1.05]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              Votre boutique en ligne,
            </motion.span>
            <motion.span
              className="rf-serif block text-[1.02em]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              reliée à votre WhatsApp.
            </motion.span>
          </h1>
          <p className="mt-3.5 max-w-[500px] text-[16px] leading-[1.5] text-[#6c6a61] lg:mt-5 lg:text-[18.5px]">
            Vos articles, vos prix, vos horaires. Le client choisit, et la demande
            arrive déjà rédigée sur votre WhatsApp.
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
            <Fait>En ligne en 10 minutes</Fait>
            <Fait>0 % de commission</Fait>
            <Fait>
              1<sup className="text-[.6em]">er</sup> mois offert, sans carte
            </Fait>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={LIEN_CREER}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0b3b2e] px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#0d4a3a]"
            >
              Créer ma boutique <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/demo"
              className="inline-flex min-h-[44px] items-center px-1 text-[15px] font-bold text-[#13231d] underline decoration-black/35 underline-offset-[5px] transition hover:decoration-black"
            >
              Voir la démo
            </Link>
          </div>
          <p className="mt-3 text-[14.5px] font-medium text-[#3f3d37]">
            Puis 39 €/mois. Trois commandes de 15 € dépassent le prix du mois.
          </p>
        </div>

        {/* L'espace commerçant, vu du téléphone (carte sobre, plus de cadre noir). */}
        <div className="mx-auto w-full max-w-[380px]">
          <div className="overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_40px_80px_-48px_rgba(11,59,46,.45)]">
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-3.5">
              <span className="flex items-center gap-2 text-[13px] font-bold text-[#13231d]">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#007956] text-[10px] font-extrabold text-white">
                  ti
                </span>
                La Kaz à Nana
              </span>
              <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#007956]">
                Espace commerçant
              </span>
            </div>

            <div className="px-5 pb-6 pt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8c8679]">
                Commandes
              </p>
              <p className="mt-1 text-[19px] font-bold tracking-[-0.3px]">Aujourd&apos;hui</p>

              <div className="mt-3 rounded-2xl border border-black/10 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold">Nouvelle · retrait 12 h 30</p>
                  <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[10.5px] font-semibold text-[#007956]">
                    Payé par carte
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-[#6c6a61]">
                  Poulet boucané ×1 · Fricassée de chatrou ×1
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[12.5px] text-[#6c6a61]">Total</span>
                  <b className="text-[16px]">40,00 €</b>
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="flex-1 rounded-full bg-[#007956] py-2 text-center text-[12.5px] font-bold text-white">
                    Confirmer
                  </span>
                  <span className="rounded-full border border-black/10 px-4 py-2 text-center text-[12.5px] font-semibold text-zinc-600">
                    Refuser
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-black/10 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold">Nouvelle · retrait 18 h 00</p>
                  <span className="rounded-full bg-black/5 px-2.5 py-1 text-[10.5px] font-semibold text-zinc-600">
                    Sur place
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-[#6c6a61]">
                  Lambi grillé ×1 · Jus local ×2 — 30,00 €
                </p>
              </div>

              <motion.div
                className="mt-4 flex justify-end"
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="max-w-[94%] rounded-2xl rounded-br-md bg-[#e8f3ec] px-4 py-3 shadow-[0_10px_24px_-18px_rgba(19,35,29,.55)]">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#007956]">
                    Reçu sur votre WhatsApp
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#0b2a1f]">
                    Bonjou ! Commande : Poulet boucané ×1, Fricassée de chatrou ×1 — retrait
                    12 h 30. Total 40,00 €.
                  </p>
                  <p className="mt-1 text-right text-[10px] text-[#007956]/70">12:31 ✓✓</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-t border-black/10" />

      {/* Bande de réassurance : défile en boucle, contenu doublé. */}
      <div className="overflow-hidden border-b border-black/10 bg-[#0b3b2e] py-3 text-white">
        <div className="rf-bande gap-8 pr-8 text-[14px] font-bold uppercase tracking-[0.12em] whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 gap-8 pr-8" aria-hidden={k === 1}>
              {["0 % de commission", "1er mois offert, sans carte", "Puis 39 €/mois", "Boutique en ligne en 10 minutes", "Demande déjà rédigée sur WhatsApp"].map(
                (t) => (
                  <span key={t} className="flex items-center gap-8">
                    {t}
                    <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffe586]" />
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ============ TROIS FAMILLES ============ */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
        <Eyebrow>Trois façons de travailler</Eyebrow>
        <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
          Vous vendez, recevez ou louez.{" "}
          <span className="rf-serif">Une adresse publique.</span>
        </h2>

        <div className="mt-6 grid gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-5">
          {FAMILLES.map((f) => (
            <article
              key={f.titre}
              className="rf-spot overflow-hidden rounded-3xl border border-black/10 bg-white"
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <div className="h-[300px] overflow-hidden border-b border-black/10 bg-[#fdf9f2] lg:h-[330px]">
                <Miniature peau={f.peau} nom={f.nom} />
              </div>
              <div className="px-5 pb-5 pt-5 lg:px-6 lg:pb-6">
                <h3 className="text-[19px] font-bold tracking-[-0.3px]">
                  {f.titre}{" "}
                  <span className="text-[13px] font-semibold text-[#8c8679]">· {f.nom}</span>
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6c6a61]">{f.texte}</p>
                <a
                  href={exemple(f.peau)}
                  className="mt-2 inline-flex min-h-[44px] items-center text-[13.5px] font-bold text-[#007956] underline decoration-[#007956]/35 underline-offset-4 hover:decoration-[#007956]"
                >
                  Ouvrir la boutique d&apos;exemple
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CARROUSEL DES HABILLAGES ============ */}
      <section className="border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow>Les habillages</Eyebrow>
          <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
            Chaque boutique a <span className="rf-serif">son allure.</span>
          </h2>
          <p className="mt-3.5 max-w-[600px] text-[14.5px] leading-[1.5] text-[#6c6a61] lg:text-[16px]">
            Quinze modèles pour trois familles. Vous changez d&apos;habillage depuis votre
            téléphone : vos articles, vos prix et vos photos restent.
          </p>
        </div>

        <div className="mt-4 lg:hidden">
          <Rail />
        </div>

        {/* Bureau : la mosaïque, quinze aperçus réels — pas de défilement. */}
        <div className="mx-auto hidden max-w-6xl px-4 lg:block">
          <p className="mt-5 text-[12.5px] text-[#8c8679]">
            Quinze modèles. Chaque carte ouvre une boutique d&apos;exemple.
          </p>
          <div className="rf-bento mt-3 grid auto-rows-[150px] grid-cols-4 gap-4 [grid-auto-flow:dense]">
            {HABILLAGES.map((h, i) => (
              <a
                key={h.peau}
                href={exemple(h.peau)}
                aria-label={`Ouvrir la boutique du modèle ${h.nom}`}
                className={`relative overflow-hidden rounded-2xl border border-black/10 bg-[#0f2a22] shadow-[0_24px_50px_-34px_rgba(19,35,29,.5)] ${SPANS[i]}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/apercus/${h.peau}.jpg`}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[rgba(10,24,20,.78)] px-2.5 py-1.5 text-[12px] font-bold text-white">
                  {h.nom}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Parcours />

      {/* ============ CE QUI TOURNE SANS VOUS ============ */}
      <section className="border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow>Paiement, rappels, Google</Eyebrow>
          <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
            Ce qui tourne <span className="rf-serif">sans vous.</span>
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-9 lg:gap-5">
            {ESSENTIEL.map((e) => (
              <div key={e.titre} className="rounded-2xl border border-black/10 bg-white p-5">
                <h3 className="text-[17px] font-bold tracking-[-0.2px]">{e.titre}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-[#6c6a61]">{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TARIF ============ */}
      <section id="tarif" className="scroll-mt-20 border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <Eyebrow>Le prix</Eyebrow>
          <h2 className="mt-3 text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[36px] lg:tracking-[-1px]">
            Le 1<sup className="text-[.6em]">er</sup> mois est offert.{" "}
            <span className="rf-serif">Ensuite, vous choisissez.</span>
          </h2>
          <p className="mt-3 max-w-[620px] text-[14.5px] leading-[1.5] text-[#6c6a61]">
            Vous publiez sans carte bancaire et vous ne payez rien le premier mois. Au bout
            d&apos;un mois, deux formules : par mois ou par an.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8c8679]">
                Par mois
              </p>
              <p className="mt-1.5 text-3xl font-extrabold tracking-tight">
                39 €<span className="text-base font-bold text-zinc-500"> / mois</span>
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-[#6c6a61]">
                Sans engagement, résiliable en un clic. Trois commandes de 15 € dépassent le prix du
                mois.
              </p>
            </div>
            <div className="rounded-2xl border border-[#007956]/30 bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007956]">
                Par an
              </p>
              <p className="mt-1.5 text-3xl font-extrabold tracking-tight">
                390 €<span className="text-base font-bold text-zinc-500"> / an</span>
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-[#6c6a61]">
                Le 1<sup className="text-[.7em]">er</sup> mois offert s&apos;ajoute : 13 mois pour
                390 €, soit 30 € par mois.
              </p>
            </div>
          </div>

          <p className="mt-3 text-[12.5px] leading-[1.5] text-[#8c8679]">
            L&apos;abonnement n&apos;est pas remboursable au prorata : résilier arrête le
            renouvellement, la période en cours reste due.
          </p>

          <div className="mt-5 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-8">
            <p className="text-[13px] font-semibold text-zinc-500">
              0 € pour créer · sans carte · le premier mois offert dans les deux cas
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {INCLUS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[14px] text-zinc-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={LIEN_CREER}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0b3b2e] px-6 py-3.5 text-base font-bold text-white transition hover:bg-[#0d4a3a]"
            >
              Créer ma boutique
              <ArrowRight className="h-5 w-5" />
            </a>
            <p className="mt-3 text-center text-[13px] text-zinc-500">
              Quinze modèles au choix, à changer quand vous voulez.{" "}
              <Link href="/modeles" className="underline underline-offset-4">
                Voir les modèles
              </Link>
            </p>
            <p className="mt-2 text-center text-[13px] text-zinc-500">
              Option assistant : 10 €/mois ou 90 €/an (trois mois offerts à l&apos;année).{" "}
              <Link href="/fonctions" className="underline underline-offset-4">
                Le détail des fonctions
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="scroll-mt-20 border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[36px]">
            Questions fréquentes
          </h2>
          <div className="mt-6 space-y-2">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 open:shadow-lg"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="text-zinc-400 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPEL FINAL ============ */}
      <section className="bg-[#0b3b2e] px-4 py-16 text-white lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="max-w-[640px] text-[27px] font-bold leading-[1.08] tracking-[-0.6px] lg:text-[36px]">
              Préparez votre boutique ce soir,{" "}
              <span className="rf-serif text-[#ffe586]">publiez-la quand elle est prête.</span>
            </h2>
            <p className="mt-3 text-[14px] text-white/75">
              1er mois offert · sans carte bancaire · 0 % de commission
            </p>
          </div>
          <a
            href={LIEN_CREER}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#ffe586] px-6 py-3.5 text-[15px] font-bold text-[#0b3b2e] transition hover:bg-[#ffec9e]"
          >
            Créer ma boutique <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <Footer />
      <MobileBar />
    </div>
  );
}
