"use client";

import Link from "next/link";
import { Archivo_Black } from "next/font/google";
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
/* Une boutique montrée en iframe : `?embed=1` éteint le tracker Umami de l'app
   (chaque visiteur de la landing créait sinon une session « app » par iframe).
   Un lien cliqué ouvre, lui, la page normale — donc suivie. */
const exempleIframe = (peau: string) => `${exemple(peau)}?embed=1`;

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

function Eyebrow({
  children,
  clair = false,
}: {
  children: React.ReactNode;
  clair?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] ${
        clair ? "text-emerald-100/75" : "text-[#8c8679]"
      }`}
    >
      <span aria-hidden="true" className="inline-block h-[2px] w-3.5 rounded-full bg-[#ffe586]" />
      {children}
    </p>
  );
}

function Fait({
  children,
  clair = false,
}: {
  children: React.ReactNode;
  clair?: boolean;
}) {
  return (
    <span
      className={`flex items-center gap-2 text-[14.5px] font-semibold ${
        clair ? "text-emerald-50" : "text-[#13231d]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
          clair ? "bg-[#ffe586] text-[#0b3b2e]" : "bg-[#007956] text-white"
        }`}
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
      src={exempleIframe(peau)}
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

/* Le parcours en section bloquante — le vrai mécanisme de commande, rejoué
   avec le modèle Rétro (« Viyé Tan »).

   La scène reste collée à l'écran pendant que la section défile ; sept crans
   font avancer la boutique d'exemple : la carte, l'article ajouté, les quatre
   étapes du panier (service, créneau, coordonnées, récapitulatif), puis ce
   que le commerçant reçoit — l'e-mail et le message WhatsApp. Les libellés,
   le récap et la référence à huit caractères sont ceux de l'application
   (components/shop/templates/retro.tsx, blocs/panier/etapes.tsx,
   lib/whatsapp.ts `recuCommande`, lib/notifier.ts `notifierCommandeRecue`).

   Aucune 3D : des états qui se remplacent au fil du scroll (useScroll +
   useMotionValueEvent). En prefers-reduced-motion, plus de collage : les sept
   étapes sont posées à plat, lisibles d'un coup. */

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"] });

const PARCOURS_ETAPES = [
  {
    n: "01",
    court: "La carte",
    titre: "La carte, dans le modèle Rétro.",
    texte:
      "La Fricassée de lambi, son prix, son bouton « Ajouter » — sur son téléphone, sans compte.",
  },
  {
    n: "02",
    court: "Le panier",
    titre: "L'article part au panier.",
    texte:
      "Un geste : le panier passe à 1, le total se calcule, la barre s'allume.",
  },
  {
    n: "03",
    court: "Mode de commande",
    titre: "Sur place, ou à emporter ?",
    texte:
      "Sur place ou à emporter : la première question du panier, celle qui règle la suite.",
  },
  {
    n: "04",
    court: "Jour et heure",
    titre: "Puis le créneau de retrait.",
    texte: "Seules les heures ouvertes s'affichent. Ici, 12 h 30.",
  },
  {
    n: "05",
    court: "Coordonnées",
    titre: "Son nom, son téléphone, son e-mail.",
    texte:
      "Son prénom, son téléphone, son e-mail — pour sa confirmation.",
  },
  {
    n: "06",
    court: "Récapitulatif",
    titre: "Il relit, puis il valide.",
    texte:
      "Il relit tout : le plat, le service, le créneau, le total, le règlement.",
  },
  {
    n: "07",
    court: "Envoi",
    titre: "Vous recevez l'e-mail et le WhatsApp.",
    texte:
      "E-mail au compte de la boutique, WhatsApp déjà rédigé. Le client reçoit sa confirmation.",
  },
];

const TITRES_PANIER = [
  "Mode de commande",
  "Jour et heure",
  "Vos coordonnées",
  "Récapitulatif",
];

/* Le récapitulatif tel que `recuCommande` l'écrit (lib/whatsapp.ts). */
const RECAP_WHATSAPP = [
  "Bonjour La Kaz à Nana, je commande :",
  "• 1 × Fricassée de lambi",
  "",
  "Total : 18,50 €",
  "Paiement : espèces au retrait",
  "À emporter",
  "Nom : Nathalie",
  "Téléphone : 0690 12 34 56",
  "Retrait : 12 h 30",
  "",
  "Merci de me confirmer la commande",
].join("\n");

const CADRE_RETRO = "border-2 border-[#1b1512]";
const OMBRE_RETRO = "shadow-[3px_3px_0_#1b1512]";

function Parcours() {
  const sceneRef = useRef<HTMLElement>(null);
  const [etape, setEtape] = useState(0);
  const reduit = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const due = Math.min(
      PARCOURS_ETAPES.length - 1,
      Math.floor(v * PARCOURS_ETAPES.length),
    );
    setEtape((avant) => (avant === due ? avant : due));
  });

  /* En mouvement réduit, la scène montre l'état final et les sept étapes
     sont écrites à plat dans la colonne de droite. */
  const e = reduit ? PARCOURS_ETAPES.length - 1 : etape;
  const enCours = PARCOURS_ETAPES[e];
  const surCarte = e <= 1;
  const dansPanier = e >= 2 && e <= 5;
  const pasPanier = e - 1; /* 1..4 quand e va de 2 à 5 */
  const recu = e === 6;

  return (
    <section
      ref={sceneRef}
      id="parcours"
      className={`border-t border-black/10 ${
        reduit ? "py-14 lg:py-20" : "h-[360vh] lg:h-[420vh]"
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
          <h2 className="max-w-[760px] text-[20px] font-bold leading-[1.06] tracking-[-0.5px] lg:mt-3 lg:text-[34px] lg:tracking-[-1.1px]">
            Ce que votre client fait.{" "}
            <span className="rf-serif">Ce que vous recevez.</span>
          </h2>

          <div className="mt-2.5 grid gap-3 lg:mt-6 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-12">
            {/* Colonne de droite : l'étape en cours (première sur mobile). */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-extrabold tabular-nums tracking-[0.08em] text-[#007956]">
                  {enCours.n} / 07
                </span>
                <span aria-hidden="true" className="flex flex-1 gap-1">
                  {PARCOURS_ETAPES.map((x, i) => (
                    <span
                      key={x.n}
                      className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                        i <= e ? "bg-[#007956]" : "bg-black/10"
                      }`}
                    />
                  ))}
                </span>
              </div>

              {reduit ? (
                <ol className="mt-3 flex flex-col gap-4">
                  {PARCOURS_ETAPES.map((x) => (
                    <li key={x.n}>
                      <p className="text-[11px] font-bold tabular-nums tracking-[0.08em] text-[#007956]">
                        {x.n} / 07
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
                  {/* Les sept textes restent dans le DOM (SEO, lecteurs
                      d'écran) ; seule l'étape en cours est visible. */}
                  <div className="grid">
                    {PARCOURS_ETAPES.map((x, i) => (
                      <div
                        key={x.n}
                        aria-hidden={i !== e}
                        className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                          i === e ? "rf-etape opacity-100" : "invisible opacity-0"
                        }`}
                      >
                        <h3 className="mt-1.5 text-[17px] font-bold leading-[1.12] tracking-[-0.3px] lg:mt-2 lg:text-[24px]">
                          {x.titre}
                        </h3>
                        <p className="mt-1 max-w-[54ch] text-[12.5px] leading-[1.45] text-[#4a4842] lg:mt-2 lg:text-[15px] lg:leading-[1.5]">
                          {x.texte}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* En bureau : le fil des sept étapes, celle en cours en gras. */}
                  <ol className="mt-5 hidden flex-col gap-1.5 lg:flex">
                    {PARCOURS_ETAPES.map((x, i) => (
                      <li key={x.n} className="flex items-center gap-2.5">
                        <span
                          className={`w-4 text-[11.5px] font-bold tabular-nums ${
                            i <= e ? "text-[#007956]" : "text-[#b5aea0]"
                          }`}
                        >
                          {x.n}
                        </span>
                        <span
                          className={`text-[12.5px] ${
                            i === e
                              ? "font-bold text-[#13231d]"
                              : i < e
                                ? "text-[#6c6a61]"
                                : "text-[#a8a193]"
                          }`}
                        >
                          {x.court}
                        </span>
                        {i < e && (
                          <Check
                            aria-hidden="true"
                            className="h-3 w-3 text-[#007956]"
                            strokeWidth={3}
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            {/* Scène : la boutique Rétro, puis ce que le commerçant reçoit. */}
            <div className="order-2 lg:order-1">
              <p className="mb-2 hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679] lg:block">
                {recu ? (
                  <>
                    Côté commerçant{" "}
                    <span className="font-semibold normal-case tracking-normal">
                      — votre e-mail, votre WhatsApp
                    </span>
                  </>
                ) : (
                  <>
                    Côté client{" "}
                    <span className="font-semibold normal-case tracking-normal">
                      — boutique d&apos;exemple · La Kaz à Nana · modèle Rétro
                    </span>
                  </>
                )}
              </p>

              <div
                aria-hidden="true"
                className="relative mx-auto h-[392px] w-full max-w-[360px] lg:mx-0 lg:h-[412px] lg:max-w-[400px]"
              >
                {/* ---- La boutique Rétro (crans 1 à 6) ---- */}
                <div
                  className={`absolute inset-0 flex flex-col overflow-hidden transition-opacity duration-300 ${CADRE_RETRO} ${
                    surCarte || dansPanier
                      ? "opacity-100"
                      : "invisible opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(rgba(27,21,18,.13) 1.4px, transparent 1.5px) 0 0 / 13px 13px, #f7e9c9",
                    color: "#1b1512",
                  }}
                >
                  {/* Barre d'en-tête noire */}
                  <div className="flex items-center justify-between bg-[#1b1512] px-3 py-2">
                    <span
                      className={`flex items-center gap-2 text-[11px] leading-none text-white ${archivo.className}`}
                    >
                      <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#f0c24a]" />
                      LA KAZ À NANA
                    </span>
                    <span className="flex items-center gap-1.5 rounded-[3px] border-2 border-[#f7e9c9]/20 bg-[#b4280e] px-2 py-0.5 text-[9.5px] font-bold leading-none text-white">
                      PANIER
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#fffaf0] text-[9px] font-bold text-[#1b1512]">
                        {surCarte && e === 0 ? 0 : 1}
                      </span>
                    </span>
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    {/* Cran 1-2 : la carte, puis l'article ajouté */}
                    {surCarte && (
                      <div
                        className={`flex h-full items-center px-3 ${
                          e >= 1 ? "pb-[52px]" : ""
                        }`}
                      >
                        <article
                          className={`overflow-hidden bg-[#fffaf0] ${CADRE_RETRO} shadow-[4px_4px_0_#1b1512]`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/refonte/retro-lambi.jpg"
                            alt=""
                            className="h-[124px] w-full border-b-2 border-[#1b1512] object-cover lg:h-[148px]"
                          />
                          <div className="px-3 pb-3 pt-2.5">
                            <p
                              className={`text-[12.5px] uppercase leading-none lg:text-[14px] ${archivo.className}`}
                            >
                              Fricassée de lambi
                            </p>
                            <div className="mt-2.5 flex items-center gap-2.5">
                              <span
                                className={`grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border-2 border-[#1b1512] bg-[#f0c24a] text-[10px] lg:text-[11px] ${archivo.className}`}
                              >
                                18,50 €
                              </span>
                              <span
                                className={`flex flex-1 items-center justify-center border-2 px-2 py-[9px] text-[10.5px] uppercase transition-all duration-500 ${archivo.className} ${
                                  e >= 1
                                    ? "border-[#1c5754] bg-[#1c5754] text-white shadow-[3px_3px_0_#f0c24a]"
                                    : "border-[#1b1512] bg-[#1b1512] text-white shadow-[3px_3px_0_#b4280e]"
                                }`}
                              >
                                {e >= 1 ? "Ajouté ✓" : "Ajouter"}
                              </span>
                            </div>
                          </div>
                        </article>
                      </div>
                    )}

                    {/* Crans 3 à 6 : le panier, ses quatre étapes */}
                    {dansPanier && (
                      <div className="flex h-full flex-col px-3 pb-[44px] pt-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <p
                              className={`text-[14px] leading-none ${archivo.className}`}
                            >
                              Votre panier
                            </p>
                            <p className="mt-1 text-[10.5px] text-[#5f5143] italic">
                              À retirer chez La Kaz à Nana.
                            </p>
                          </div>
                          <span className="text-[13px] leading-none text-[#5f5143]">
                            ✕
                          </span>
                        </div>

                        {/* La ligne du panier */}
                        <div
                          className={`mt-2 flex items-center gap-2 rounded-[4px] bg-[#fffaf0] px-2 py-1.5 ${CADRE_RETRO}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/refonte/retro-lambi.jpg"
                            alt=""
                            className="h-8 w-8 rounded-[3px] border border-[#1b1512] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p
                              className={`truncate text-[10px] uppercase leading-none ${archivo.className}`}
                            >
                              Fricassée de lambi
                            </p>
                            <p className="mt-1 text-[10px] leading-none text-[#5f5143]">
                              18,50 €
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-[#1b1512] text-[12px] font-bold leading-none">
                              −
                            </span>
                            <span className="text-[11px] font-bold">1</span>
                            <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-[#1b1512] text-[11px] font-bold leading-none">
                              +
                            </span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-baseline justify-between border-b-2 border-dashed border-[#1b1512]/25 pb-2">
                          <span
                            className={`text-[10.5px] uppercase ${archivo.className}`}
                          >
                            Total
                          </span>
                          <b className={`text-[14px] ${archivo.className}`}>
                            18,50 €
                          </b>
                        </div>

                        {/* 1/4 2/4 3/4 4/4 */}
                        <div className="mt-2 flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            {[1, 2, 3, 4].map((n) => (
                              <span
                                key={n}
                                className={`h-[5px] w-4 rounded-full transition-colors duration-300 ${
                                  n <= pasPanier ? "bg-[#b4280e]" : "bg-[#1b1512]/25"
                                }`}
                              />
                            ))}
                          </span>
                          <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#5f5143]">
                            {pasPanier}/4 · {TITRES_PANIER[pasPanier - 1]}
                          </span>
                        </div>

                        <div
                          key={pasPanier}
                          className="rf-etape mt-2 flex min-h-0 flex-1 flex-col"
                        >
                          {pasPanier === 1 && (
                            <div className="space-y-1.5">
                              {[
                                ["Sur place", "Vous mangez sur place."],
                                ["À emporter", "Vous retirez au comptoir."],
                              ].map(([titre, detail], i) => {
                                const actif = i === 1;
                                return (
                                  <div
                                    key={titre}
                                    className={`flex items-center gap-2.5 rounded-[4px] border-2 px-2.5 py-1.5 ${
                                      actif
                                        ? "border-[#b4280e] bg-[#f0c24a]/35"
                                        : "border-[#1b1512]/40 bg-[#fffaf0]"
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1">
                                      <p className="text-[11.5px] font-bold leading-none">
                                        {titre}
                                      </p>
                                      <p className="mt-1 text-[10px] leading-none text-[#5f5143]">
                                        {detail}
                                      </p>
                                    </div>
                                    <span
                                      className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border-2 ${
                                        actif
                                          ? "border-[#b4280e] bg-[#b4280e]"
                                          : "border-[#1b1512]/45"
                                      }`}
                                    >
                                      {actif && (
                                        <span className="h-1 w-1 rounded-full bg-white" />
                                      )}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {pasPanier === 2 && (
                            <div>
                              <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#5f5143]">
                                Aujourd&apos;hui
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {["11 h 30", "12 h", "12 h 30", "18 h"].map(
                                  (h) => (
                                    <span
                                      key={h}
                                      className={`border-2 px-2 py-1 text-[10.5px] font-bold ${
                                        h === "12 h 30"
                                          ? "border-[#b4280e] bg-[#b4280e] text-white"
                                          : "border-[#1b1512]/40 bg-[#fffaf0]"
                                      }`}
                                    >
                                      {h}
                                    </span>
                                  ),
                                )}
                              </div>
                              <p className="mt-2 text-[10px] text-[#5f5143] italic">
                                Seules les heures ouvertes s&apos;affichent.
                              </p>
                            </div>
                          )}

                          {pasPanier === 3 && (
                            <div className="space-y-1.5">
                              {[
                                ["Prénom", "Nathalie"],
                                ["Téléphone", "0690 12 34 56"],
                                ["E-mail", "nathalie@exemple.fr"],
                              ].map(([libelle, valeur]) => (
                                <div key={libelle}>
                                  <p className="text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#5f5143]">
                                    {libelle}
                                  </p>
                                  <p className="mt-0.5 border-2 border-[#1b1512]/40 bg-[#fffaf0] px-2 py-1 text-[11px] font-semibold leading-none">
                                    {valeur}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {pasPanier === 4 && (
                            <div className="flex min-h-0 flex-1 flex-col">
                              <div className="space-y-1 text-[10.5px]">
                                <p className="flex justify-between gap-2">
                                  <span className="text-[#5f5143]">Service</span>
                                  <b>À emporter</b>
                                </p>
                                <p className="flex justify-between gap-2">
                                  <span className="text-[#5f5143]">Retrait</span>
                                  <b>Aujourd&apos;hui, 12 h 30</b>
                                </p>
                                <p className="flex justify-between gap-2">
                                  <span className="text-[#5f5143]">
                                    1 × Fricassée de lambi
                                  </span>
                                  <b>18,50 €</b>
                                </p>
                                <p className="flex justify-between gap-2">
                                  <span className="text-[#5f5143]">
                                    Règlement
                                  </span>
                                  <b>Espèces au retrait</b>
                                </p>
                              </div>
                              <div className="mt-auto">
                                <p className="flex items-baseline justify-between border-t-2 border-[#1b1512] pt-1.5">
                                  <span
                                    className={`text-[11px] uppercase ${archivo.className}`}
                                  >
                                    Total
                                  </span>
                                  <b
                                    className={`text-[15px] ${archivo.className}`}
                                  >
                                    18,50 €
                                  </b>
                                </p>
                                <div
                                  className={`mt-2 flex items-center justify-center border-2 border-[#1b1512] bg-[#1b1512] py-2 text-[10.5px] text-white shadow-[3px_3px_0_#b4280e] ${archivo.className}`}
                                >
                                  Envoyer la commande · 18,50 €
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Barre du panier, en bas */}
                    <div
                      className={`absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-[#1b1512] bg-[#f7e9c9] px-3 py-2 transition-all duration-300 ${
                        e >= 1 && !recu
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-3 opacity-0"
                      }`}
                    >
                      <span
                        className={`text-[9.5px] leading-none ${archivo.className}`}
                      >
                        1 ARTICLE{" "}
                        <b className="text-[12px]">18,50 €</b>
                      </span>
                      <span
                        className={`border-2 border-[#1b1512] bg-[#1b1512] px-3 py-1 text-[9.5px] leading-none text-white shadow-[3px_3px_0_#b4280e] ${archivo.className}`}
                      >
                        VOIR LE PANIER
                      </span>
                    </div>
                  </div>
                </div>

                {/* ---- Ce que le commerçant reçoit (cran 7) ---- */}
                <div
                  className={`absolute inset-0 flex flex-col justify-center gap-2.5 rounded-2xl border border-black/10 bg-white p-3.5 transition-opacity duration-300 ${
                    recu ? "opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <div>
                    <p className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8c8679]">
                      Par e-mail — votre compte
                      <span className="rounded-full bg-[#e8f3ec] px-2 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-[#007956]">
                        Reçue
                      </span>
                    </p>
                    <div className="mt-1.5 rounded-xl border border-black/10 p-2.5">
                      <p className="text-[12px] font-bold">
                        Nouvelle commande — 18,50 €{" "}
                        <span className="font-medium text-[#6c6a61]">
                          (réf K7m2QpXa)
                        </span>
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-zinc-700">
                        Nathalie a commandé sur La Kaz à Nana : 1 × Fricassée de
                        lambi. Retrait 12 h 30.
                      </p>
                      <span className="mt-1.5 inline-block rounded-full bg-[#007956] px-2.5 py-1 text-[10px] font-bold text-white">
                        Voir et confirmer
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8c8679]">
                      Sur votre WhatsApp
                      <span className="rounded-full bg-[#e8f3ec] px-2 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-[#007956]">
                        Reçu
                      </span>
                    </p>
                    <div className="mt-1.5 rounded-2xl rounded-br-md bg-[#e8f3ec] px-3 py-2">
                      <p className="whitespace-pre-line text-[10.5px] leading-[1.35] text-[#0b2a1f]">
                        {RECAP_WHATSAPP}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Les deux bulles WhatsApp du hero (mobile) : la preuve visuelle du produit,
   comme dans le hero d'avant la refonte. Retirees le 20/12, il ne restait que
   du texte : 27 % des visites scrollaient a plus de 100 px (38 % avant) et
   aucune ne cliquait le bouton. Elles s'affichent au chargement, l'une apres
   l'autre. */
function BullesHero() {
  return (
    <div className="mt-1 w-full max-w-[330px] lg:hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mr-9 rounded-2xl rounded-bl-md border border-black/5 bg-white px-3.5 py-2 text-left shadow-[0_14px_34px_-22px_rgba(19,35,29,.45)]"
      >
        <p className="text-[14px] leading-snug text-[#13231d]">
          Bonjour, voici ce que j&apos;ai choisi sur votre boutique.
        </p>
        <p className="mt-1 text-right text-[10.5px] font-medium text-[#8c8679]">14:32</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="ml-9 mt-2 rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2 text-left"
      >
        <p className="text-[14px] leading-snug text-[#0b3b2e]">
          Merci, c&apos;est noté. À bientôt !
        </p>
        <p className="mt-1 text-right text-[10.5px] font-medium text-[#007956]/70">14:32 ✓✓</p>
      </motion.div>
    </div>
  );
}

export default function LandingRefonte() {
  return (
    <div className="min-h-screen bg-cream pb-24 text-[#13231d] sm:pb-0">
      <SiteHeader />

      {/* ============ HERO ============ */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-4 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-12">
        {/* Sur mobile, le texte occupe seul la premiere hauteur d'ecran : le header
            (65 px) et la barre basse (77 px) sont retires, et la carte commerçant
            passe entierement sous la ligne de flottaison. */}
        <div className="flex min-h-[calc(100svh-174px)] flex-col justify-center gap-4 lg:block lg:min-h-0">
          <div className="lg:contents">
            <Eyebrow clair>Commandes, rendez-vous, locations</Eyebrow>
          <h1 className="mt-2.5 text-[30px] font-bold leading-[1.04] tracking-[-1.1px] sm:text-[46px] lg:text-[44px] lg:leading-[1.05]">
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
          </div>
          <div className="lg:contents">
          <p className="mt-0 max-w-[500px] text-[16px] leading-[1.5] text-emerald-50/85 lg:mt-5 lg:text-[18.5px]">
            Vos articles, vos prix, vos horaires. Le client choisit, et la demande
            arrive déjà rédigée sur votre WhatsApp.
          </p>

          {/* Sur mobile les trois « Fait » sont retires : la barre basse porte
              deja « 1er mois offert · puis 39 €/mois », et la place va aux bulles. */}
          <div className="mt-4 hidden flex-wrap gap-x-5 gap-y-1.5 sm:flex">
            <Fait clair>En ligne en 10 minutes</Fait>
            <Fait clair>0 % de commission</Fait>
            <Fait clair>
              1<sup className="text-[.6em]">er</sup> mois offert, sans carte
            </Fait>
          </div>
          </div>
          <div className="lg:contents">
          <div className="mt-0 flex flex-wrap items-center gap-4 lg:mt-5">
            <a
              href={LIEN_CREER}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-bold text-[#0b3b2e] transition hover:bg-emerald-50"
            >
              Créer ma boutique <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/demo"
              className="inline-flex min-h-[44px] items-center px-1 text-[15px] font-bold text-white underline decoration-white/40 underline-offset-[5px] transition hover:decoration-white"
            >
              Voir la démo
            </Link>
          </div>
          <p className="mt-2 text-[14.5px] font-medium text-emerald-50/85">
            Puis 39 €/mois. Trois commandes de 15 € dépassent le prix du mois.
          </p>
          <BullesHero />
          </div>
        </div>

        {/* L'espace commerçant, vu du téléphone (carte sobre, plus de cadre noir).
            Sortie du hero sur mobile : le texte occupe seul le premier écran. */}
        <div className="mx-auto hidden w-full max-w-[380px] lg:block">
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
      <section id="familles" className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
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
      <section id="allure" className="border-t border-black/10 py-14 lg:py-20">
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
      <section id="piloter" className="border-t border-black/10 py-14 lg:py-20">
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
      <section id="final" className="bg-[#0b3b2e] px-4 py-16 text-white lg:py-20">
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
