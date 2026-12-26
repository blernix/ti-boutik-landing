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
    // Un saut (ancre, retour en haut) traverse plusieurs paliers d'un coup :
    // on envoie tous ceux qui sont atteints, pas seulement le premier manquant.
    const surDefilement = () => {
      const doc = document.documentElement;
      const hauteur = doc.scrollHeight - window.innerHeight;
      const pourcent = hauteur <= 0 ? 100 : Math.round((window.scrollY / hauteur) * 100);
      for (const palier of [25, 50, 75, 100]) {
        const cle = `p${palier}`;
        if (pourcent < palier || envoyes.has(cle)) continue;
        envoyes.add(cle);
        envoyer("profondeur", { pourcent: String(palier), page: chemin });
      }
    };

    // --- zones vues ---
    // Un seuil unique à 0,4 ne voit jamais une section plus haute qu'un écran :
    // elle ne peut pas être visible à 40 %. Mesuré sur mobile en 360×640 :
    // « Trois façons de travailler » fait 1757 px (ratio max 0,36) et le
    // parcours 2304 px → zone-vue ne partait jamais. On demande 40 % de la
    // section, ou 35 % de l'écran quand la section est plus haute que lui.
    const observateur =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entrees) => {
              for (const entree of entrees) {
                if (!entree.isIntersecting) continue;
                const zone = nomZone(entree.target);
                if (vus.has(zone)) continue;
                const seuil = Math.min(
                  entree.boundingClientRect.height * 0.4,
                  window.innerHeight * 0.35,
                );
                if (entree.intersectionRect.height < seuil) continue;
                vus.add(zone);
                envoyer("zone-vue", { zone, page: chemin });
              }
            },
            { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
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
