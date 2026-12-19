"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { FAQ, INCLUS, Footer, MobileBar } from "@/components/landing-app";

/* Accueil refondu (19/12/2026) — maquette validée par Killian, retours du jour
 * appliqués : les visuels sont les vraies boutiques de l'application montrées
 * en iframe (non cliquables, non défilables : une miniature), plus de capture
 * d'écran ; le carrousel se fait défiler à la main ; le bloc vivant boucle en
 * 6 secondes ; le panier du parcours est redessiné en HTML.
 */

const APP_URL = "https://app.ti-boutik.fr";
const LIEN_CREER = `${APP_URL}/inscription`;
const exemple = (peau: string) => `${APP_URL}/exemples/${peau}`;

/* Les onze modèles, tels que /modeles les nomme. Le clic ouvre la boutique. */
const HABILLAGES: { peau: string; nom: string }[] = [
  { peau: "woule", nom: "Woulé" },
  { peau: "zetwal", nom: "Zetwal" },
  { peau: "kannot", nom: "Kannòt" },
  { peau: "bwaflote", nom: "Bwa Floté" },
  { peau: "neon", nom: "Néon" },
  { peau: "retro", nom: "Rétro" },
  { peau: "papier", nom: "Papier" },
  { peau: "magazine", nom: "Magazine" },
  { peau: "nature", nom: "Bistrot nature" },
  { peau: "brutaliste", nom: "Brutaliste" },
  { peau: "demo", nom: "Design simple" },
];

const FAMILLES: {
  titre: string;
  texte: string;
  peau: string;
  nom: string;
}[] = [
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
      "Le client reçoit sa confirmation, puis un rappel par e-mail. Le lien de votre fiche Google part avec le dernier message.",
  },
  {
    titre: "Trouvable sur Google",
    texte:
      "Adresse, horaires, prix et photos sont écrits en données structurées, avec le lien vers votre fiche Google.",
  },
  {
    titre: "Assistant IA en option",
    texte:
      "10 €/mois ou 90 €/an. Il modifie votre boutique à votre place ; il ne répond pas à vos clients.",
  },
];

/* Le message WhatsApp tel que l'application l'écrit (lib/whatsapp.ts). */
const MESSAGE_WHATSAPP = `Bonjour La Kaz à Nana, je commande :
• 1 × Poulet boucané
• 1 × Fricassée de chatrou

Total : 40,00 €
Paiement : carte bancaire, en ligne
À emporter
Retrait : 12 h 30`;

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

/* Une boutique d'exemple en miniature : iframe non cliquable, rognée par son
   cadre. Le rendu est la vraie page de l'application, pas une image. */
function Miniature({
  peau,
  nom,
  className = "",
  hint = "none",
}: {
  peau: string;
  nom: string;
  className?: string;
  hint?: "none" | "scroll";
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
   cartes), avec une avance douce toutes les 3 s qui se met en pause au
   survol, au toucher, à la molette et dès qu'on a fait défiler soi-même. */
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
      <p className="px-4 pt-1 text-[12.5px] text-[#8c8679] lg:px-6">
        Faites défiler la rangée. Chaque carte ouvre la boutique.
      </p>
    </>
  );
}

export default function LandingRefonte() {
  return (
    <div className="min-h-screen bg-cream pb-24 text-[#13231d] sm:pb-0">
      <SiteHeader clair />

      {/* ============ HERO ============ */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-12">
        <div>
          <Eyebrow>Votre boutique en ligne, reliée à votre WhatsApp</Eyebrow>
          <h1 className="mt-3 text-[38px] font-bold leading-[1.04] tracking-[-1.2px] sm:text-[46px] lg:text-[44px] lg:leading-[1.05]">
            Votre boutique en ligne,
            <br />
            <span className="rf-serif text-[1.02em]">reliée à votre WhatsApp.</span>
          </h1>
          <p className="mt-3.5 max-w-[500px] text-[16px] leading-[1.5] text-[#6c6a61] lg:mt-5 lg:text-[18.5px]">
            Vos articles, vos prix, vos horaires. Le client choisit, et la demande
            arrive déjà rédigée sur votre WhatsApp.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            <Fait>En ligne en 10 minutes</Fait>
            <Fait>0 % de commission</Fait>
            <Fait>
              1<sup className="text-[.6em]">er</sup> mois offert, sans carte
            </Fait>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href={LIEN_CREER}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0b3b2e] px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#0d4a3a]"
            >
              Créer ma boutique <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/demo"
              className="text-[15px] font-bold text-[#13231d] underline decoration-black/35 underline-offset-[5px] transition hover:decoration-black"
            >
              Voir la démo
            </Link>
          </div>
          <p className="mt-3.5 text-[13.5px] text-[#6c6a61]">
            Puis 39 €/mois. Trois ventes à 15 € couvrent le mois.
          </p>
        </div>

        {/* La boutique de démonstration (modèle Rétro) dans un téléphone. */}
        <div className="relative flex justify-center py-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] inset-y-6 rounded-[44px] bg-gradient-to-br from-[#e4efe8] to-[#f3f0e2]"
          />
          <div className="relative h-[490px] w-[min(250px,72%)] overflow-hidden rounded-[34px] border-[7px] border-[#10231c] bg-[#fdf9f2] shadow-[0_40px_80px_-40px_rgba(11,59,46,.55)] lg:h-[640px] lg:w-[min(330px,72%)] lg:rounded-[42px] lg:border-[9px]">
            <Miniature peau="retro" nom="Rétro" className="h-[900px]" />
          </div>
          <div className="absolute left-1.5 top-3.5 max-w-[200px] rounded-2xl border border-black/10 bg-white px-3 py-2.5 shadow-[0_18px_40px_-22px_rgba(19,35,29,.45)] lg:left-0 lg:top-24 lg:max-w-[250px] lg:px-3.5 lg:py-3">
            <p className="flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#007956] lg:text-[11px]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#25d366]" />
              Demande reçue
            </p>
            <p className="mt-1 text-[13.5px] font-bold lg:text-[14.5px]">2 articles · 40,00 €</p>
            <p className="mt-0.5 text-[12px] text-[#6c6a61] lg:text-[13px]">
              Retrait 12 h 30 · Réf. TB-1042
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-t border-black/10" />

      {/* ============ TROIS FAMILLES ============ */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
        <Eyebrow>Trois façons de travailler</Eyebrow>
        <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
          Vous vendez, recevez ou louez.{" "}
          <span className="rf-serif">Une seule page.</span>
        </h2>

        <div className="mt-6 grid gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-5">
          {FAMILLES.map((f) => (
            <article
              key={f.titre}
              className="overflow-hidden rounded-3xl border border-black/10 bg-white"
            >
              <div className="h-[300px] overflow-hidden border-b border-black/10 bg-[#fdf9f2] lg:h-[330px]">
                <Miniature peau={f.peau} nom={f.nom} className="h-[900px]" />
              </div>
              <div className="px-5 pb-5 pt-5 lg:px-6 lg:pb-6">
                <h3 className="text-[19px] font-bold tracking-[-0.3px]">
                  {f.titre}{" "}
                  <span className="text-[13px] font-semibold text-[#8c8679]">· {f.nom}</span>
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6c6a61]">{f.texte}</p>
                <a
                  href={exemple(f.peau)}
                  className="mt-3 inline-block text-[13.5px] font-bold text-[#007956] underline decoration-[#007956]/35 underline-offset-4 hover:decoration-[#007956]"
                >
                  Ouvrir la boutique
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
            Onze modèles pour trois familles. Vous changez d&apos;habillage depuis votre
            téléphone : vos articles, vos prix et vos photos restent.
          </p>
        </div>

        <div className="mt-4 lg:mt-5">
          <Rail />
        </div>
      </section>

      {/* ============ PARCOURS (bloc vivant) ============ */}
      <section className="border-t border-black/10 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow>Du panier à votre WhatsApp</Eyebrow>
          <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
            Ce que votre client fait.{" "}
            <span className="rf-serif">Ce que vous recevez.</span>
          </h2>

          <div className="mt-6 grid gap-8 lg:mt-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
            {/* Côté client : le panier, redessiné en HTML (pas une capture). */}
            <div>
              <p className="mb-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679]">
                Côté client
              </p>
              <div className="mx-auto w-[min(270px,86%)] overflow-hidden rounded-[34px] border-8 border-[#10231c] bg-white shadow-[0_30px_60px_-38px_rgba(11,59,46,.55)]">
                <div className="px-4 pb-5 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] font-bold">Votre panier</p>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/5 text-zinc-500">
                      <X className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="mt-3 space-y-2">
                    <div className="rf-v rf-v1 flex items-center justify-between rounded-xl border border-black/10 px-3 py-2.5">
                      <div>
                        <p className="text-[13px] font-semibold">Poulet boucané</p>
                        <p className="text-[12px] text-[#6c6a61]">18,00 €</p>
                      </div>
                      <div className="flex items-center gap-2 text-[12.5px]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5">
                          −
                        </span>
                        <b>1</b>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5">
                          +
                        </span>
                      </div>
                    </div>
                    <div className="rf-v rf-v2 flex items-center justify-between rounded-xl border border-black/10 px-3 py-2.5">
                      <div>
                        <p className="text-[13px] font-semibold">Fricassée de chatrou</p>
                        <p className="text-[12px] text-[#6c6a61]">22,00 €</p>
                      </div>
                      <div className="flex items-center gap-2 text-[12.5px]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5">
                          −
                        </span>
                        <b>1</b>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5">
                          +
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[13.5px]">
                    <span className="text-[#6c6a61]">Total</span>
                    <b className="text-[16px]">40,00 €</b>
                  </div>

                  <div className="rf-v rf-v3 mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] py-2.5 text-[13.5px] font-bold text-white">
                    Commander via WhatsApp
                  </div>
                </div>
              </div>
              <ol className="mt-4 flex flex-col gap-1.5 text-[12.5px] text-[#6c6a61] lg:text-[13px]">
                <li>
                  <b className="text-[#13231d]">1</b> Il compose son panier
                </li>
                <li>
                  <b className="text-[#13231d]">2</b> Il valide son créneau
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
                  <p className="mt-2 text-[14.5px] font-bold">La Kaz à Nana · Commande du jour</p>
                  <p className="mt-0.5 text-[13px] text-[#6c6a61]">
                    Poulet boucané ×1 · Fricassée de chatrou ×1 — 40,00 € · Carte en ligne ·
                    Retrait 12 h 30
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
                  <p className="mt-2 text-[14.5px] font-bold">
                    Objet : Commande reçue chez La Kaz à Nana
                  </p>
                  <table className="mt-2 w-full border-collapse text-[13.5px]">
                    <tbody>
                      <tr className="border-b border-dashed border-black/10">
                        <td className="py-1 text-[#6c6a61]">Poulet boucané</td>
                        <td className="py-1 text-right font-semibold">18,00 €</td>
                      </tr>
                      <tr className="border-b border-dashed border-black/10">
                        <td className="py-1 text-[#6c6a61]">Fricassée de chatrou</td>
                        <td className="py-1 text-right font-semibold">22,00 €</td>
                      </tr>
                      <tr>
                        <td className="py-1 font-bold">Total</td>
                        <td className="py-1 text-right font-extrabold">40,00 €</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="mt-2 text-[13px] text-[#6c6a61]">
                    Le lien de votre fiche Google part avec le dernier e-mail : le client peut
                    laisser son avis sans que vous le demandiez.
                  </p>
                </div>

                <div className="rf-v rf-v6 rounded-2xl border border-black/10 bg-white px-5 py-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#8c8679]">
                    Sur votre WhatsApp
                  </p>
                  <div className="mt-2 whitespace-pre-line rounded-2xl rounded-tr-[4px] bg-[#dcf8c6] px-3.5 py-3 text-[13.5px] leading-[1.42]">
                    {MESSAGE_WHATSAPP}
                    <span className="mt-1 block text-right text-[11px] text-[#5a6f63]">
                      12:07
                    </span>
                  </div>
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
            <span className="rf-serif">Ensuite 39 €/mois.</span>
          </h2>
          <div className="mt-7 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                1<sup>er</sup> mois offert
                <span className="ml-2 text-lg font-bold text-zinc-500">puis 39 €/mois</span>
              </p>
              <p className="text-sm font-semibold text-zinc-500">
                0 € pour créer · sans carte · 390 €/an, deux mois offerts
              </p>
            </div>
            <p className="mt-3 text-[14px] text-zinc-600">
              Trois ventes à 15 € couvrent le mois. Sans engagement, résiliable en un clic.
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
              Onze modèles au choix, à changer quand vous voulez.{" "}
              <Link href="/modeles" className="underline underline-offset-4">
                Voir les modèles
              </Link>
            </p>
            <p className="mt-2 text-center text-[13px] text-zinc-500">
              Option assistant : 10 €/mois ou 90 €/an.{" "}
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
