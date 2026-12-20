"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { FAQ, INCLUS, Footer, MobileBar } from "@/components/landing-app";

/* Accueil refondu (19/12/2026) — maquette validée par Killian.
 *
 * Les visuels sont les vraies boutiques de l'application montrées en iframe
 * (non cliquables, non défilables : une miniature). Le carrousel mélange les
 * trois familles et se fait défiler à la main. Le bloc vivant montre les trois
 * familles tour à tour dans une carte « demande » (ce que le client remplit,
 * puis le message qui part sur WhatsApp) et le trajet côté commerçant en texte
 * générique — il parle à tous les métiers.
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

/* Le parcours en trois onglets : ce que le client a rempli, puis le message
   déjà rédigé qui part sur votre WhatsApp. Un exemple par famille, repris
   des boutiques d'exemple (La Kaz à Nana, Salon Kawé, Kaz Lagon). */
const DEMANDES: {
  cle: string;
  onglet: string;
  titre: string;
  lignes: [string, string][];
  piedLabel: string;
  pied: string;
  bouton: string;
  message: string;
  heure: string;
}[] = [
  {
    cle: "commande",
    onglet: "Commande",
    titre: "Votre panier",
    lignes: [
      ["Poulet boucané ×1", "18,00 €"],
      ["Fricassée de chatrou ×1", "22,00 €"],
    ],
    piedLabel: "Total",
    pied: "40,00 €",
    bouton: "Commander via WhatsApp",
    message:
      "Bonjou ! Commande : Poulet boucané ×1, Fricassée de chatrou ×1 — retrait 12 h 30. Total 40,00 €.",
    heure: "12:31",
  },
  {
    cle: "rendez-vous",
    onglet: "Rendez-vous",
    titre: "Votre rendez-vous",
    lignes: [
      ["Tresses longues", "90 min · 45,00 €"],
      ["Créneau", "mar. 22 · 8 h 30"],
    ],
    piedLabel: "À régler",
    pied: "45,00 €",
    bouton: "Réserver sur WhatsApp",
    message:
      "Bonjou ! Rendez-vous : Tresses longues, mardi 22 à 8 h 30. À régler sur place : 45,00 €.",
    heure: "08:12",
  },
  {
    cle: "reservation",
    onglet: "Réservation",
    titre: "Votre réservation",
    lignes: [
      ["Case créole · 2 pers.", "95,00 € / nuit"],
      ["Du 12 au 14 juin", "2 nuits"],
    ],
    piedLabel: "Total",
    pied: "190,00 €",
    bouton: "Réserver sur WhatsApp",
    message:
      "Bonjou ! Réservation : Case créole, du 12 au 14 juin (2 nuits). Total 190,00 €.",
    heure: "17:48",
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

export default function LandingRefonte() {
  const vivantRef = useRef<HTMLDivElement>(null);
  const [vivant, setVivant] = useState(false);

  /* Le parcours : les trois familles défilent toutes les 4,5 s tant que la
     section est à l'écran. Un clic sur un onglet fige le choix. */
  const [onglet, setOnglet] = useState(0);
  const [choisi, setChoisi] = useState(false);
  const [reduit, setReduit] = useState(false);

  useEffect(() => {
    const el = vivantRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVivant(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setReduit(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  useEffect(() => {
    if (!vivant || choisi || reduit) return;
    const t = window.setInterval(
      () => setOnglet((o) => (o + 1) % DEMANDES.length),
      4500,
    );
    return () => window.clearInterval(t);
  }, [vivant, choisi, reduit]);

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
                <div className="max-w-[94%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-4 py-3 shadow-[0_10px_24px_-18px_rgba(19,35,29,.55)]">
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

      {/* ============ PARCOURS (bloc vivant) ============ */}
      <section className="border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow>Du choix du client à votre WhatsApp</Eyebrow>
          <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
            Ce que votre client fait.{" "}
            <span className="rf-serif">Ce que vous recevez.</span>
          </h2>

          <div
            ref={vivantRef}
            className={`mt-6 grid gap-8 lg:mt-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-12 ${vivant ? "est-en-vue" : ""}`}
          >
            {/* Côté client : ce qu'il remplit, puis le message qui part. */}
            <div>
              <p className="mb-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679]">
                Côté client
              </p>

              <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_34px_64px_-46px_rgba(11,59,46,.5)]">
                <div
                  role="tablist"
                  aria-label="Les trois familles"
                  className="flex border-b border-black/5"
                >
                  {DEMANDES.map((d, i) => {
                    const actif = i === onglet;
                    return (
                      <button
                        key={d.cle}
                        type="button"
                        role="tab"
                        aria-selected={actif}
                        onClick={() => {
                          setOnglet(i);
                          setChoisi(true);
                        }}
                        className={`relative flex-1 px-2 pb-3 pt-3.5 text-center text-[12.5px] font-bold transition-colors sm:text-[13px] ${
                          actif
                            ? "text-[#0b3b2e]"
                            : "text-[#6c6a61] hover:text-[#13231d]"
                        }`}
                      >
                        {d.onglet}
                        {actif && (
                          <span
                            key={choisi || reduit ? "fixe" : `prog-${onglet}`}
                            aria-hidden="true"
                            className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#007956] ${
                              choisi || reduit ? "" : "rf-prog"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="grid">
                  {DEMANDES.map((d, i) => (
                    <div
                      key={d.cle}
                      role="tabpanel"
                      aria-hidden={i !== onglet}
                      className={`col-start-1 row-start-1 px-5 pb-5 pt-4 transition-opacity duration-500 ${
                        i === onglet ? "opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <div className="rounded-2xl border border-black/10 px-4 pb-4 pt-3.5">
                        <p className="text-[14.5px] font-bold">{d.titre}</p>
                        <div className="mt-2.5 space-y-1.5 text-[13px]">
                          {d.lignes.map(([nom, valeur]) => (
                            <div
                              key={nom}
                              className="flex justify-between gap-3 rounded-xl border border-black/10 px-3 py-2"
                            >
                              <span className="font-semibold">{nom}</span>
                              <span className="shrink-0 text-[#4a4842]">{valeur}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[13.5px]">
                          <span className="text-[#6c6a61]">{d.piedLabel}</span>
                          <b className="text-[16px]">{d.pied}</b>
                        </div>
                        <div className="mt-3 flex items-center justify-center rounded-xl bg-[#25d366] py-2.5 text-[13.5px] font-bold text-white">
                          {d.bouton}
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8c8679]">
                        <span aria-hidden="true" className="h-px flex-1 bg-black/10" />
                        Le message part sur WhatsApp
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      </div>

                      <div className="mt-3 flex justify-end">
                        <div className="max-w-[94%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-4 py-3 shadow-[0_10px_24px_-18px_rgba(19,35,29,.55)]">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#007956]">
                            Sur votre WhatsApp
                          </p>
                          <p className="mt-1 text-[12.5px] leading-snug text-[#0b2a1f]">
                            {d.message}
                          </p>
                          <p className="mt-1 text-right text-[10px] text-[#007956]/70">
                            {d.heure} ✓✓
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <ol className="mt-4 flex flex-col gap-1.5 text-[12.5px] text-[#6c6a61] lg:text-[13px]">
                <li>
                  <b className="text-[#13231d]">1</b> Il choisit ce qu&apos;il veut
                </li>
                <li>
                  <b className="text-[#13231d]">2</b> Il valide son créneau ou ses dates
                </li>
                <li>
                  <b className="text-[#13231d]">3</b> Le message part sur WhatsApp, déjà rédigé
                </li>
              </ol>
            </div>

            {/* Côté commerçant */}
            <div>
              <p className="mb-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679]">
                Côté commerçant{" "}
                <span className="font-semibold normal-case tracking-normal text-[#8c8679]">
                  — votre espace, votre e-mail, votre WhatsApp
                </span>
              </p>

              <div className="flex flex-col gap-4">
                <div className="rf-v rf-v4 rounded-2xl border border-black/10 bg-white px-5 py-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#8c8679]">
                      Dans votre espace
                    </p>
                    <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[11px] font-semibold text-[#007956]">
                      Nouvelle
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.5] text-zinc-700">
                    Dès que le client envoie, la demande est là : ce qu&apos;il a choisi, son
                    créneau ou ses dates, le prix.
                  </p>
                </div>

                <div className="rf-v rf-v5 rounded-2xl border border-black/10 bg-white px-5 py-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#8c8679]">
                      Par e-mail
                    </p>
                    <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[11px] font-semibold text-[#007956]">
                      Envoyé
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.5] text-zinc-700">
                    Le client reçoit sa confirmation par e-mail. Pour un rendez-vous, un rappel
                    part avant l&apos;heure. Une demande d&apos;avis Google suit avec le dernier
                    message.
                  </p>
                </div>

                <div className="rf-v rf-v6 rounded-2xl border border-black/10 bg-white px-5 py-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#8c8679]">
                      Sur votre WhatsApp
                    </p>
                    <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[11px] font-semibold text-[#007956]">
                      Reçu
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.5] text-zinc-700">
                    Le message arrive déjà rédigé : ce que le client a choisi, le créneau ou les
                    dates, la référence. Vous n&apos;avez rien à recopier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
