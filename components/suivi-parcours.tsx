"use client";

/**
 * Suivi du parcours visiteur dans Umami.
 * Aucune modification des composants existants : tout passe par délégation
 * d'événements sur le document + IntersectionObserver sur les <section>.
 *
 * Événements envoyés (window.umami.track) :
 *  - "clic"        { cible, zone, texte, url }
 *  - "zone-vue"    { zone }
 *  - "profondeur"  { pourcent }
 *
 * Les propriétés Umami doivent être des chaînes : tout est converti en String.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Donnees = Record<string, string>;

declare global {
  interface Window {
    umami?: { track: (nom: string, donnees?: Donnees) => void };
  }
}

const file: Array<[string, Donnees]> = [];
let attente = false;

function envoyer(nom: string, donnees: Donnees) {
  if (typeof window === "undefined") return;
  if (window.umami?.track) {
    window.umami.track(nom, donnees);
    return;
  }
  file.push([nom, donnees]);
  if (attente) return;
  attente = true;
  let essais = 0;
  const minuteur = window.setInterval(() => {
    essais += 1;
    if (window.umami?.track) {
      window.clearInterval(minuteur);
      while (file.length) {
        const [n, d] = file.shift()!;
        window.umami.track(n, d);
      }
      attente = false;
    } else if (essais > 50) {
      // Le script Umami n'est pas arrivé (bloqueur, réseau) : on abandonne.
      window.clearInterval(minuteur);
      file.length = 0;
      attente = false;
    }
  }, 300);
}

function texteCourt(valeur: string | null | undefined, max = 60) {
  const t = (valeur ?? "").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

/** Nom lisible de la zone : id de la section, sinon son premier titre. */
function nomZone(el: Element | null): string {
  let courant: Element | null = el;
  while (courant) {
    if (courant.tagName === "SECTION") {
      const id = courant.getAttribute("id");
      if (id) return texteCourt(id, 40);
      const titre = courant.querySelector("h1, h2, h3");
      if (titre?.textContent) return texteCourt(titre.textContent, 40);
      return "section";
    }
    courant = courant.parentElement;
  }
  return "haut-de-page";
}

function cibleDe(lien: HTMLAnchorElement | null, bouton: HTMLElement | null) {
  const href = lien?.getAttribute("href") ?? "";
  if (href.includes("wa.me") || href.includes("whatsapp")) return "whatsapp";
  if (href.includes("/inscription")) return "inscription";
  if (href.includes("/demo") || href.startsWith("#demo")) return "demo";
  if (href.includes("app.ti-boutik.fr")) return "app";
  if (href.startsWith("#")) return "ancre";
  if (href.startsWith("/")) return "interne";
  if (href) return "externe";
  return bouton ? "bouton" : "inconnu";
}

export default function SuiviParcours() {
  const chemin = usePathname();

  useEffect(() => {
    const vus = new Set<string>();
    const envoyes = new Set<string>();

    // --- clics (délégation, capturés avant que la page ne change) ---
    const surClic = (e: MouseEvent) => {
      const cible = e.target as HTMLElement | null;
      if (!cible) return;
      const lien = cible.closest("a") as HTMLAnchorElement | null;
      const bouton = cible.closest("button, [role='button']") as HTMLElement | null;
      if (!lien && !bouton) return;

      const href = lien?.getAttribute("href") ?? "";
      envoyer("clic", {
        cible: cibleDe(lien, bouton),
        zone: nomZone(lien ?? bouton),
        texte: texteCourt(lien?.textContent || bouton?.textContent || ""),
        url: texteCourt(href, 80),
        page: chemin,
      });
    };

    // --- profondeur de lecture (25 / 50 / 75 / 100 %) ---
    let palier = 0;
    const surDefilement = () => {
      const doc = document.documentElement;
      const hauteur = doc.scrollHeight - window.innerHeight;
      const pourcent = hauteur <= 0 ? 100 : Math.round((window.scrollY / hauteur) * 100);
      const suivant = [25, 50, 75, 100].find((p) => pourcent >= p && !envoyes.has(`p${p}`));
      if (suivant === undefined || suivant === palier) return;
      palier = suivant;
      envoyes.add(`p${suivant}`);
      envoyer("profondeur", { pourcent: String(suivant), page: chemin });
    };

    // --- zones vues ---
    const observateur =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entrees) => {
              for (const entree of entrees) {
                if (!entree.isIntersecting) continue;
                if (entree.intersectionRatio < 0.4) continue;
                const zone = nomZone(entree.target);
                if (vus.has(zone)) continue;
                vus.add(zone);
                envoyer("zone-vue", { zone, page: chemin });
              }
            },
            { threshold: [0.4] },
          )
        : null;

    const sections = Array.from(document.querySelectorAll("section"));
    if (observateur) sections.forEach((s) => observateur.observe(s));

    document.addEventListener("click", surClic, { capture: true });
    window.addEventListener("scroll", surDefilement, { passive: true });
    surDefilement();

    return () => {
      document.removeEventListener("click", surClic, { capture: true } as EventListenerOptions);
      window.removeEventListener("scroll", surDefilement);
      observateur?.disconnect();
    };
  }, [chemin]);

  return null;
}
