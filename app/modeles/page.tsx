import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

/* Les modèles de boutique, réunis sur une seule page.
 *
 * Avant, ils vivaient sur deux pages séparées (/habillages et
 * /habillages-rdv) : un visiteur qui cherchait « à quoi ressemblera ma
 * boutique » devait tomber sur la bonne. Ici, les deux familles se suivent,
 * et chacune garde son vocabulaire.
 *
 * La distinction avec /demo est volontaire et tient à un verbe : ici on
 * regarde (maquettes), là on essaie (boutiques qui fonctionnent).
 */

const APP = "https://app.ti-boutik.fr";

const RDV = [
  { peau: "kannot", nom: "Kannòt", note: "crème et bleu encre" },
  { peau: "zetwal", nom: "Zétwal", note: "nuit et violet" },
  { peau: "bwaflote", nom: "Bwa Floté", note: "papier et photo" },
  { peau: "woule", nom: "Woulé", note: "jaune et noir" },
];

const LOCATION = [
  { peau: "kay", nom: "Kay", note: "la case créole, grande photo" },
  { peau: "lagon", nom: "Lagon", note: "nuit verte, l'image plein cadre" },
  { peau: "lagune", nom: "Lagune", note: "vert lagune, arrondis discrets" },
  { peau: "sable", nom: "Sable", note: "sable et terre cuite, titres serif" },
];

const COMPTOIR = [
  { peau: "retro", nom: "Rétro", note: "l'enseigne d'avant", img: "02-retro" },
  { peau: "papier", nom: "Papier", note: "crème et terre cuite", img: "07-papier" },
  { peau: "nature", nom: "Bistrot nature", note: "sable et vert forêt", img: "05-organic" },
  { peau: "neon", nom: "Néon", note: "la nuit, les prix en gros", img: "01-neon" },
  { peau: "magazine", nom: "Magazine", note: "la une d'un journal", img: "03-editorial" },
  { peau: "brutaliste", nom: "Brutaliste", note: "l'affiche, sans détour", img: "04-brutalist" },
  { peau: "demo", nom: "Design simple", note: "l'essentiel, tout de suite", img: "06-demo" },
];

export const metadata: Metadata = {
  title: "Les modèles de boutique — ti-boutik",
  description:
    "Quinze modèles de boutique en ligne : sept pour la commande (plats, produits), quatre pour les rendez-vous (coiffeur, barbier, onglerie, soins), quatre pour la location (gîte, matériel). Interchangeables à tout moment.",
  alternates: { canonical: "/modeles" },
};

export default function Modeles() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">
          Modèles
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Quinze modèles, trois métiers
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600">
          Vous choisissez l&apos;allure, pas le contenu : les plats, les prix et
          les photos suivent quand vous changez de modèle. Cliquez sur un
          modèle pour l&apos;ouvrir en immersion : c&apos;est une boutique de
          démonstration, telle que la verrait votre client.
        </p>

        {/* --- Comptoir : sept modèles, chacun une vraie boutique ouverte --- */}
        <section id="commande" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Commande — plats, produits
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            La même maison — mêmes plats, mêmes prix — vue avec sept modèles.
            Cliquez : ce sont des boutiques de démonstration de l&apos;application.
          </p>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPTOIR.map((h) => (
              <li key={h.peau}>
                <a
                  href={`${APP}/exemples/${h.peau}`}
                  className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 transition hover:ring-emerald-700/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/apercus/${h.peau}.jpg`}
                    alt={`Aperçu du modèle ${h.nom}`}
                    className="h-44 w-full object-cover transition group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="px-4 py-3">
                    <p className="font-bold">{h.nom}</p>
                    <p className="text-sm text-zinc-500">{h.note}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f0c24a] px-3 py-1.5 text-xs font-extrabold text-[#241a0c] transition group-hover:brightness-95">
                      Voir en immersion →
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* --- Rendez-vous : quatre modèles, la galerie avec aperçu intégré --- */}
        <section id="rendez-vous" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Rendez-vous — prestations
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Le même salon — mêmes prestations, mêmes créneaux — vu avec quatre
            modèles. Cliquez : chaque carte ouvre une vraie boutique de
            l&apos;application, réservable.
          </p>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RDV.map((h) => (
              <li key={h.peau}>
                <a
                  href={`${APP}/exemples/${h.peau}`}
                  className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 transition hover:ring-emerald-700/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/apercus/${h.peau}.jpg`}
                    alt={`Aperçu du modèle ${h.nom}`}
                    className="h-44 w-full object-cover object-top transition group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="px-4 py-3">
                    <p className="font-bold">{h.nom}</p>
                    <p className="text-sm text-zinc-500">{h.note}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f0c24a] px-3 py-1.5 text-xs font-extrabold text-[#241a0c] transition group-hover:brightness-95">
                      Voir en immersion →
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* --- Location : quatre modèles, gîtes et matériel --- */}
        <section id="location" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Location — gîtes, matériel
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            La même maison — mêmes logements, mêmes prix — vue avec quatre
            modèles. Cliquez : chaque carte ouvre une vraie boutique de
            l&apos;application, réservable.
          </p>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LOCATION.map((h) => (
              <li key={h.peau}>
                <a
                  href={`${APP}/exemples/${h.peau}`}
                  className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 transition hover:ring-emerald-700/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/apercus/${h.peau}.jpg`}
                    alt={`Aperçu du modèle ${h.nom}`}
                    className="h-44 w-full object-cover object-top transition group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="px-4 py-3">
                    <p className="font-bold">{h.nom}</p>
                    <p className="text-sm text-zinc-500">{h.note}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f0c24a] px-3 py-1.5 text-xs font-extrabold text-[#241a0c] transition group-hover:brightness-95">
                      Voir en immersion →
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 rounded-2xl bg-white p-6 ring-1 ring-black/5">
          <p className="text-sm text-zinc-600">
            Un exemple se clique : la boutique est la vraie page de
            l&apos;application, avec ses propres contenus.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="rounded-2xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Essayer une boutique qui fonctionne
            </Link>
            <a
              href={`${APP}/inscription`}
              className="rounded-2xl bg-cream px-5 py-3 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200 transition hover:bg-emerald-50"
            >
              Créer ma boutique
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
