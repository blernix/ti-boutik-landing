"use client";

import { useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { CalendarDays, ClipboardList, KeyRound } from "lucide-react";
import { archivo, cormorant, instrument } from "@/components/landing-refonte-fonts";

/* Deux sections de la landing refondue, recodées en design pur (aucune
   iframe, aucun clic dans les scènes) :
   - `Transformation` : un cadre unique, trois crans au scroll — Rétro (une
     commande), Zetwal (un rendez-vous), Lagon (une réservation). Même
     squelette, seuls la peau et le contenu changent. Remplace le carrousel
     « Chaque boutique a son allure ».
   - `EspaceCommercant` : trois écrans (Commandes / Rendez-vous / Locations)
     en onglets, placés après le Parcours.

   Les trois boutiques et les trois écrans sont des instantanés des vrais
   composants de l'application (components/shop/templates, templates-carnet,
   fiches, components/boutique) : mêmes libellés, mêmes formules. Ils ne
   suivent pas l'application quand elle change — à recaler si un écran bouge.
   Les montants sont ceux des boutiques d'exemple. */

const CADRE_RETRO = "border-2 border-[#1b1512]";
const OMBRE_RETRO = "shadow-[3px_3px_0_#1b1512]";

const TRANSFO = [
  {
    n: "01",
    peau: "Rétro",
    court: "Une commande",
    titre: "La carte, puis le panier.",
    texte:
      "Le client ajoute son article, choisit son créneau de retrait : la demande part sur WhatsApp avec la référence.",
    cote: "boutique d'exemple · La Kaz à Nana · modèle Rétro",
  },
  {
    n: "02",
    peau: "Zetwal",
    court: "Un rendez-vous",
    titre: "Les soins, puis les créneaux.",
    texte:
      "Les prestations, leurs durées, les places libres : le client réserve son rendez-vous.",
    cote: "boutique d'exemple · Salon Kawé · modèle Zetwal",
  },
  {
    n: "03",
    peau: "Lagon",
    court: "Une réservation",
    titre: "Les dates, puis le prix.",
    texte:
      "Arrivée, départ, nuits : le prix se calcule et la demande arrive écrite.",
    cote: "boutique d'exemple · Kaz Lagon · modèle Lagon",
  },
];

function Surtitre({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c8679]">
      <span aria-hidden="true" className="inline-block h-[2px] w-3.5 rounded-full bg-[#ffe586]" />
      {children}
    </p>
  );
}

/* ---------- Les trois scènes, dans un cadre identique ---------- */

function Scene({ etape }: { etape: number }) {
  const retro = etape === 0;
  const zetwal = etape === 1;
  const lagon = etape === 2;

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[352px] w-full max-w-[340px] overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_30px_60px_-40px_rgba(11,59,46,.5)] lg:h-[420px] lg:max-w-[360px]"
    >
      {/* ===== Rétro — une commande ===== */}
      <div
        className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${
          retro ? "opacity-100" : "invisible opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(rgba(27,21,18,.13) 1.4px, transparent 1.5px) 0 0 / 13px 13px, #f7e9c9",
          color: "#1b1512",
        }}
      >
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
              1
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center px-3">
          <article className={`overflow-hidden bg-[#fffaf0] ${CADRE_RETRO} shadow-[4px_4px_0_#1b1512]`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/refonte/retro-lambi.jpg"
              alt=""
              className="h-[118px] w-full border-b-2 border-[#1b1512] object-cover lg:h-[150px]"
            />
            <div className="px-3 pb-3 pt-2.5">
              <p className={`text-[12.5px] uppercase leading-none lg:text-[14px] ${archivo.className}`}>
                Fricassée de lambi
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <span
                  className={`grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border-2 border-[#1b1512] bg-[#f0c24a] text-[10px] lg:text-[11px] ${archivo.className}`}
                >
                  18,50 €
                </span>
                <span
                  className={`flex flex-1 items-center justify-center border-2 border-[#1b1512] bg-[#1b1512] px-2 py-[9px] text-[10.5px] uppercase text-white shadow-[3px_3px_0_#b4280e] ${archivo.className}`}
                >
                  Ajouter
                </span>
              </div>
            </div>
          </article>
          <p className="mt-2 text-[10px] italic text-[#5f5143]">
            Sur place ou à emporter, l&apos;heure de retrait se choisit au panier.
          </p>
        </div>

        <div className="flex items-center justify-between border-t-2 border-[#1b1512] bg-[#f7e9c9] px-3 py-2">
          <span className={`text-[9.5px] leading-none ${archivo.className}`}>
            1 ARTICLE <b className="text-[12px]">18,50 €</b>
          </span>
          <span
            className={`border-2 border-[#1b1512] bg-[#1b1512] px-3 py-1 text-[9.5px] leading-none text-white shadow-[3px_3px_0_#b4280e] ${archivo.className}`}
          >
            VOIR LE PANIER
          </span>
        </div>
      </div>

      {/* ===== Zetwal — un rendez-vous ===== */}
      <div
        className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${
          zetwal ? "opacity-100" : "invisible opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, #1b1430 0%, #07060f 58%, #03030a 100%)",
          color: "#f2eefc",
        }}
      >
        <div className="flex items-center justify-between px-3.5 pt-3.5">
          <span
            className={`text-[13px] uppercase leading-none tracking-[0.24em] ${cormorant.className}`}
          >
            Salon Kawé <span className="text-[#e9c98f]">✦</span>
          </span>
          <span className="rounded-full border border-[#c6b7ff]/45 px-2.5 py-1 text-[8px] font-medium uppercase leading-none tracking-[0.18em] text-[#e8ecf6]">
            Réserver
          </span>
        </div>

        <div className="px-3.5 pt-5 text-center">
          <p className="text-[7.5px] uppercase tracking-[0.2em] text-[#b3a8d9]">
            Pointe-à-Pitre · sur rendez-vous
          </p>
          <p className={`mt-2 text-[28px] leading-[.95] ${cormorant.className}`}>
            Votre moment,
            <br />
            <em className="text-[#c6b7ff]">Salon Kawé.</em>
          </p>
        </div>

        <ul className="mt-4 flex flex-col gap-1.5 px-3.5">
          {[
            ["01", "Tresses collées", "45 €", "2 h"],
            ["02", "Coupe + brushing", "35 €", "1 h"],
            ["03", "Soin du visage", "40 €", "45 min"],
          ].map(([n, nom, prix, duree]) => (
            <li
              key={n}
              className="flex items-baseline gap-2 border-b border-white/10 pb-1.5"
            >
              <span className="text-[9px] tabular-nums text-[#e9c98f]">{n}</span>
              <span className="flex-1 text-[12.5px] text-[#e8ecf6]">{nom}</span>
              <span className="text-[11.5px] text-[#c6b7ff]">{prix}</span>
              <span className="w-9 text-right text-[9.5px] text-[#9a92b8]">{duree}</span>
            </li>
          ))}
        </ul>

        <div className="mx-3.5 mt-3 flex items-center justify-between gap-3 rounded-2xl bg-[#f2eefc] px-3 py-2.5 text-[#171331]">
          <div>
            <p className="text-[7.5px] uppercase tracking-[0.2em] text-[#6b5f8e]">
              Prochain créneau
            </p>
            <p className={`text-[18px] leading-tight ${cormorant.className}`}>
              Jeudi 18 juin · 9 h 00
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#6b4fd8] px-3 py-1.5 text-[9.5px] font-semibold leading-none text-white">
            La prendre
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 px-3.5 pb-3.5">
          <span className="text-[10px] text-[#9a92b8]">3 soins, pas cinquante.</span>
          <span className="rounded-full bg-[#c6b7ff] px-3 py-1.5 text-[9.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#15102b]">
            Réserver un soin
          </span>
        </div>
      </div>

      {/* ===== Lagon — une réservation ===== */}
      <div
        className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${
          lagon ? "opacity-100" : "invisible opacity-0"
        }`}
        style={{ background: "#04171a", color: "#eaf2ef" }}
      >
        <div className="relative h-[53%] shrink-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/refonte/lagon-photo.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(4,23,26,.25) 0%, rgba(4,23,26,.05) 35%, rgba(4,23,26,.94) 100%)",
            }}
          />
          <div className="absolute inset-x-3.5 bottom-2.5">
            <p className="text-[7.5px] uppercase tracking-[0.22em] text-[#9db3ae]">
              Deshaies · Guadeloupe · Case créole
            </p>
            <p className={`mt-1 text-[31px] leading-[.95] tracking-[-.02em] ${instrument.className}`}>
              Case créole
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[9.5px] text-[#cfded9]">
              {["1 chambre", "2 personnes", "Arrivée 15 h"].map((m) => (
                <span key={m} className="flex items-center gap-1.5">
                  <i aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-[#7fd1c1]" />
                  {m}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-2 px-3.5">
          <div className="rounded-2xl border border-[#eaf2ef]/15 bg-[#0a2427] p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[7.5px] uppercase tracking-[0.2em] text-[#9db3ae]">
                  Réserver
                </p>
                <p className="mt-1 text-[12.5px]">12 → 15 juin · 3 nuits</p>
              </div>
              <div className="text-right">
                <p className={`text-[24px] leading-none ${instrument.className}`}>285 €</p>
                <p className="mt-1 text-[9.5px] text-[#9db3ae]">95 € / nuit</p>
              </div>
            </div>
          </div>
          <div className="rounded-full bg-[#7fd1c1] py-2 text-center text-[10.5px] font-semibold leading-none text-[#04171a]">
            Réserver ces nuits
          </div>
          <p className="text-center text-[9px] text-[#9db3ae]">
            Annulation gratuite jusqu&apos;à 7 jours avant
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Transformation au scroll (3 crans) ---------- */

export function Transformation() {
  const sceneRef = useRef<HTMLElement>(null);
  const [etape, setEtape] = useState(0);
  const reduit = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const due = Math.min(
      TRANSFO.length - 1,
      Math.floor(v * TRANSFO.length),
    );
    setEtape((avant) => (avant === due ? avant : due));
  });

  const e = reduit ? 0 : etape;
  const enCours = TRANSFO[e];

  return (
    <section
      ref={sceneRef}
      id="transformation"
      className={`border-t border-black/10 ${
        reduit ? "py-14 lg:py-20" : "h-[300vh] lg:h-[330vh]"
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
            <Surtitre>Une boutique, trois métiers</Surtitre>
          </div>
          <h2 className="max-w-[760px] text-[20px] font-bold leading-[1.06] tracking-[-0.5px] lg:mt-3 lg:text-[36px] lg:tracking-[-1.1px]">
            Le même cadre.{" "}
            <span className="rf-serif">Trois façons de vendre.</span>
          </h2>

          {reduit ? (
            <div className="mt-6 grid gap-8 lg:grid-cols-3 lg:gap-4">
              {TRANSFO.map((x, i) => (
                <div key={x.n} className="lg:border-t lg:border-black/10 lg:pt-3">
                  <p className="text-[11px] font-bold tabular-nums tracking-[0.08em] text-[#007956]">
                    {x.n} / 03 · {x.peau}
                  </p>
                  <h3 className="mt-1 text-[17px] font-bold leading-[1.15]">{x.titre}</h3>
                  <p className="mt-1 max-w-[46ch] text-[13.5px] leading-[1.5] text-[#4a4842]">
                    {x.texte}
                  </p>
                  <div className="mt-3">
                    <Scene etape={i} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-2.5 grid gap-3 lg:mt-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-12">
              {/* La scène : à gauche au bureau, en premier sur mobile. */}
              <div className="order-1 lg:order-1">
                <p className="mb-2 hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8c8679] lg:block">
                  Côté client{" "}
                  <span className="font-semibold normal-case tracking-normal">
                    — {enCours.cote}
                  </span>
                </p>
                <Scene etape={e} />
              </div>

              {/* L'étape en cours : deuxième sur mobile, à droite au bureau. */}
              <div className="order-2 lg:order-2">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-extrabold tabular-nums tracking-[0.08em] text-[#007956]">
                    {enCours.n} / 03
                  </span>
                  <span aria-hidden="true" className="flex flex-1 gap-1">
                    {TRANSFO.map((x, i) => (
                      <span
                        key={x.n}
                        className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                          i <= e ? "bg-[#007956]" : "bg-black/10"
                        }`}
                      />
                    ))}
                  </span>
                </div>

                <div className="grid">
                  {TRANSFO.map((x, i) => (
                    <div
                      key={x.n}
                      aria-hidden={i !== e}
                      className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                        i === e ? "opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <p className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8c8679]">
                        {x.court}{" "}
                        <span className="normal-case tracking-normal">· modèle {x.peau}</span>
                      </p>
                      <h3 className="mt-1 text-[17px] font-bold leading-[1.12] tracking-[-0.3px] lg:mt-2 lg:text-[26px]">
                        {x.titre}
                      </h3>
                      <p className="mt-1 max-w-[46ch] text-[12.5px] leading-[1.45] text-[#4a4842] lg:mt-2 lg:text-[15px] lg:leading-[1.5]">
                        {x.texte}
                      </p>
                    </div>
                  ))}
                </div>

                <ol className="mt-4 hidden flex-col gap-1.5 lg:flex">
                  {TRANSFO.map((x, i) => (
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
                        {x.peau} — {x.court}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Espace commerçant : Commandes / RDV / Locations ---------- */

const ESPACE = [
  {
    cle: "commandes",
    onglet: "Commandes",
    nom: "La Kaz à Nana",
    titre: "Une commande arrive, vous confirmez.",
    texte:
      "La demande est dans l'onglet Commandes, avec les articles, l'heure de retrait et le montant. Un geste, et le client est prévenu.",
  },
  {
    cle: "rdv",
    onglet: "Rendez-vous",
    nom: "Salon Kawé",
    titre: "Une demande posée, vous acceptez.",
    texte:
      "La prestation, la durée, le créneau demandé : vous acceptez depuis votre téléphone et le client reçoit sa confirmation.",
  },
  {
    cle: "locations",
    onglet: "Locations",
    nom: "Kaz Lagon",
    titre: "Des dates réservées, vous confirmez.",
    texte:
      "Les dates, les nuits, le prix calculé : le planning montre qui arrive et qui part. Vous confirmez, la réservation est prise.",
  },
];

function Pastille({
  children,
  ton = "neutre",
}: {
  children: React.ReactNode;
  ton?: "neutre" | "vert" | "or";
}) {
  const styles =
    ton === "vert"
      ? "bg-[#e8f3ec] text-[#007956]"
      : ton === "or"
        ? "bg-[#fdf1dc] text-[#8a5a12]"
        : "bg-black/5 text-[#6c6a61]";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${styles}`}>
      {children}
    </span>
  );
}

function EcranCommandes() {
  return (
    <>
      <div className="flex flex-wrap gap-1.5">
        {["Toutes", "À confirmer · 1", "À préparer", "Prêtes", "Historique"].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-2.5 py-1 text-[9.5px] font-semibold leading-none ${
              i === 1 ? "bg-[#007956] text-white" : "bg-[#f4f0e6] text-[#6c6a61]"
            }`}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="mt-3 rounded-2xl border border-black/10 p-3">
        <p className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.08em] text-[#8a5a12]">
          Demande · il y a 2 min · pour aujourd&apos;hui 12 h 30
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-[13px] font-bold">Nathalie</p>
          <p className="text-[13.5px] font-bold tabular-nums">40,00 €</p>
        </div>
        <p className="mt-0.5 text-[11px] leading-snug text-[#6c6a61]">
          sur place · Poulet boucané ×1, Fricassée de chatrou ×1
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <Pastille ton="vert">Payé par carte</Pastille>
          <span className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#007956] px-3 py-1.5 text-[10.5px] font-bold leading-none text-white">
              Confirmer
            </span>
            <span className="grid h-6 w-6 place-items-center rounded-full border border-black/10 text-[13px] leading-none text-[#6c6a61]">
              ⋯
            </span>
          </span>
        </div>
      </div>

      <div className="mt-2 rounded-2xl border border-black/10 p-3">
        <p className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.08em] text-[#8c8679]">
          Aujourd&apos;hui · 18 h 00
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-[12.5px] font-bold">Kévin</p>
          <p className="text-[12.5px] font-semibold tabular-nums">30,00 €</p>
        </div>
        <p className="mt-0.5 text-[10.5px] leading-snug text-[#6c6a61]">
          Lambi grillé ×1, Jus local ×2 · Sur place
        </p>
      </div>
    </>
  );
}

function EcranRdv() {
  return (
    <>
      <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#8c8679]">
        À confirmer · 1
      </p>

      <div className="mt-1.5 rounded-2xl border border-black/10 p-3">
        <p className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.08em] text-[#8a5a12]">
          Demande · il y a 12 min
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-[13px] font-bold">Tresses collées</p>
          <p className="text-[13.5px] font-bold tabular-nums">45 €</p>
        </div>
        <p className="mt-0.5 text-[11px] text-[#6c6a61]">Jeudi 18 juin · 9 h 00 · 2 h</p>
        <p className="mt-0.5 text-[10.5px] text-[#6c6a61]">Nathalie · 0690 12 34 56</p>
        <div className="mt-2 flex items-center justify-end gap-1.5">
          <span className="rounded-full bg-[#007956] px-3 py-1.5 text-[10.5px] font-bold leading-none text-white">
            Accepter
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-full border border-black/10 text-[13px] leading-none text-[#6c6a61]">
            ⋯
          </span>
        </div>
      </div>

      <div className="mt-2 rounded-2xl border border-black/10 p-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[12.5px] font-bold">Coupe + brushing</p>
          <p className="text-[12.5px] font-semibold tabular-nums">35 €</p>
        </div>
        <p className="mt-0.5 text-[10.5px] text-[#6c6a61]">Vendredi 19 juin · 10 h 30 · 1 h</p>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-[10.5px] text-[#6c6a61]">Kévin</span>
          <Pastille ton="vert">Confirmé</Pastille>
        </div>
      </div>
    </>
  );
}

function EcranLocations() {
  return (
    <>
      <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#8c8679]">
        Demandes · 1
      </p>

      <div className="mt-1.5 rounded-2xl border border-black/10 p-3">
        <p className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.08em] text-[#8a5a12]">
          Demande · hier
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-[13px] font-bold">Villa lagon — 6 personnes</p>
          <p className="text-[13.5px] font-bold tabular-nums">630 €</p>
        </div>
        <p className="mt-0.5 text-[11px] text-[#6c6a61]">12 → 15 juin · 3 nuits</p>
        <p className="mt-0.5 text-[10.5px] text-[#6c6a61]">Nathalie · 0690 12 34 56</p>
        <div className="mt-2 flex items-center justify-end gap-1.5">
          <span className="rounded-full bg-[#007956] px-3 py-1.5 text-[10.5px] font-bold leading-none text-white">
            Confirmer
          </span>
          <span className="rounded-full border border-black/10 px-3 py-1.5 text-[10.5px] font-semibold leading-none text-[#6c6a61]">
            Refuser
          </span>
        </div>
      </div>

      <div className="mt-2 rounded-2xl border border-black/10 p-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[12.5px] font-bold">Case créole — 2 personnes</p>
          <p className="text-[12.5px] font-semibold tabular-nums">285 €</p>
        </div>
        <p className="mt-0.5 text-[10.5px] text-[#6c6a61]">20 → 23 juin · 3 nuits</p>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-[10.5px] text-[#6c6a61]">Kévin</span>
          <Pastille ton="vert">Confirmée</Pastille>
        </div>
      </div>
    </>
  );
}

function Telephone({ actif }: { actif: number }) {
  const t = ESPACE[actif];
  return (
    <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[30px] border border-black/10 bg-white shadow-[0_40px_80px_-48px_rgba(11,59,46,.45)]">
      <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
        <span className="flex items-center gap-2 text-[12.5px] font-bold">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#007956] text-[10px] font-extrabold text-white">
            ti
          </span>
          {t.nom}
        </span>
        <span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[9.5px] font-bold uppercase leading-none tracking-[0.08em] text-[#007956]">
          {t.onglet}
        </span>
      </div>

      <div key={actif} className="rf-etape min-h-[318px] px-4 pb-5 pt-3.5">
        {actif === 0 && <EcranCommandes />}
        {actif === 1 && <EcranRdv />}
        {actif === 2 && <EcranLocations />}
      </div>

      <p className="border-t border-black/5 bg-[#faf6ee] px-4 py-2 text-[9.5px] text-[#a8a29e]">
        Démonstration — montants d&apos;exemple.
      </p>
    </div>
  );
}

const ICONES = [ClipboardList, CalendarDays, KeyRound];

export function EspaceCommercant() {
  const [actif, setActif] = useState(0);
  const t = ESPACE[actif];

  return (
    <section id="espace" className="scroll-mt-20 border-t border-black/10 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Surtitre>Espace commerçant</Surtitre>
        <h2 className="mt-3 max-w-[760px] text-[29px] font-bold leading-[1.06] tracking-[-0.8px] lg:text-[40px] lg:tracking-[-1.2px]">
          Chaque demande a{" "}
          <span className="rf-serif">son onglet.</span>
        </h2>
        <p className="mt-3.5 max-w-[600px] text-[14.5px] leading-[1.5] text-[#6c6a61] lg:text-[16px]">
          Deux minutes entre deux clients : vous confirmez, le client est prévenu, le
          reste continue tout seul.
        </p>

        <div className="mt-6 grid gap-5 lg:mt-9 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-12">
          {/* Les onglets : une rangée de pilules sur mobile, trois fiches au bureau. */}
          <div className="order-1">
            <div role="tablist" aria-label="Choisir un écran" className="flex gap-1.5 lg:hidden">
              {ESPACE.map((x, i) => (
                <button
                  key={x.cle}
                  type="button"
                  role="tab"
                  aria-selected={i === actif}
                  onClick={() => setActif(i)}
                  className={`min-h-[44px] flex-1 rounded-full border px-2 py-2 text-[11px] font-semibold leading-none transition ${
                    i === actif
                      ? "border-[#007956] bg-[#007956] text-white"
                      : "border-black/10 bg-white text-[#6c6a61]"
                  }`}
                >
                  {x.onglet}
                </button>
              ))}
            </div>

            <div className="hidden flex-col gap-2 lg:flex">
              {ESPACE.map((x, i) => {
                const Icone = ICONES[i];
                return (
                  <button
                    key={x.cle}
                    type="button"
                    role="tab"
                    aria-selected={i === actif}
                    onClick={() => setActif(i)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      i === actif
                        ? "border-[#007956]/30 bg-white shadow-[0_18px_36px_-30px_rgba(11,59,46,.5)]"
                        : "border-transparent hover:border-black/10"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007956]">
                      <Icone className="h-4 w-4" aria-hidden="true" />
                      {x.onglet}
                    </span>
                    <span className="mt-1.5 block text-[18px] font-bold leading-[1.15] tracking-[-0.2px]">
                      {x.titre}
                    </span>
                    <span className="mt-1 block text-[14px] leading-[1.5] text-[#6c6a61]">
                      {x.texte}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* L'écran du téléphone. */}
          <div className="order-2">
            <Telephone actif={actif} />
            <p className="mx-auto mt-3 max-w-[340px] text-[13px] leading-[1.5] text-[#6c6a61] lg:hidden">
              <b className="font-bold text-[#13231d]">{t.titre}</b> {t.texte}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
