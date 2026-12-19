"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Play, Star } from "lucide-react";
import {
  HeroPhone,
  HeroPhoneLocation,
  HeroPhoneRdv,
} from "@/components/landing-animations";
import ApercuAdmin from "@/components/apercu-admin";
import SiteHeader from "@/components/site-header";

/* La page d'accueil de ti-boutik.fr.
 *
 * Le sélecteur de métier ne change pas seulement une liste : il change la
 * démonstration, les exemples du quotidien, l'avant/après et l'aperçu de
 * l'espace commerçant. Un loueur de canoës ne doit jamais lire « vos plats ».
 *
 * Rien n'est affirmé qui ne soit vérifiable : 0 € pour créer, 39 €/mois à la
 * publication, 0 % de commission, sept habillages. Aucun client inventé.
 */

const CONTACT_WHATSAPP = "https://wa.me/590691244857";
const APP_URL = "https://app.ti-boutik.fr";
const LIEN_CREER = `${APP_URL}/inscription`;
const LIEN_CONNEXION = `${APP_URL}/boutique/connexion`;
const AVIS_GOOGLE =
  "https://www.google.com/maps/search/?api=1&query=ti-boutik&query_place_id=ChIJWyvjQw1Dh6oR2GyHPWee2k4";

type Paire = [string, string];

type Contenu = {
  /* Les deux phrases du premier écran. Elles changent avec le métier : c'est
     ce qui fait qu'un loueur ne lit jamais « vos plats ». Le titre porte un
     mot entre **étoiles** : il est rendu dans la couleur WhatsApp. */
  hero: { titre: string; sousTitre: string };
  accroche: string;
  demo: {
    texte: string;
    nom: string;
    sous: string;
    lignes: Paire[];
    pied: string;
    total: string;
    bouton: string;
  };
  pilotage: {
    phrases: [string, string, string];
    carte1: { etat: string; titre: string; sous: string; total: string; note: string; bouton: string };
    carte2: { titre: string; lignes: Paire[]; pied: string };
    carte3: { titre: string; montant: string; sous: string; bouton: string; pied: string };
  };
  avantApres: Paire[];
};

type Famille = {
  cle: "commerce" | "rdv" | "location";
  /* Le premier écran ne peut pas afficher trois fois « Je vends des plats ou
     des produits » : trois boutons courts, un verbe que le commerçant se dit,
     et un qualificatif qui nomme ce qu'il vend. */
  bouton: string;
  qualificatif: string;
  carte: string;
  promesse: string;
  compte: string;
  detail: string[];
  lien: { href: string; libelle: string };
  onglets: [string, string, string];
  contenu: Contenu;
};

const FAMILLES: Famille[] = [
  {
    cle: "commerce",
    bouton: "Je vends",
    qualificatif: "plats, produits",
    carte: "Je vends des plats ou des produits",
    promesse: "Restaurant, snack, traiteur, épicerie.",
    compte: "Trois ventes à 15 € couvrent le mois.",
    detail: [
      "Chaque ligne a ses options — taille, supplément, précision du client — et le prix suit.",
      "Ce qui n'est plus disponible sort de la vitrine tout seul.",
      "Le client choisit son créneau, vous recevez la demande écrite.",
      "Vous encaissez sur place. La carte est une option, sur votre compte Stripe. Acompte possible.",
    ],
    lien: { href: "/demo", libelle: "Voir une boutique en ligne" },
    onglets: ["Commandes", "Ma boutique", "Paiements"],
    contenu: {
      hero: {
        titre:
          "Votre boutique en ligne. Le client commande, vous recevez tout **écrit** sur WhatsApp.",
        sousTitre:
          "Carte, prix, options, stock : tout se règle depuis votre téléphone, en 10 minutes.",
      },
      accroche: "La demande arrive écrite sur WhatsApp, avec le créneau et la référence.",
      demo: {
        texte:
          "Il ouvre votre boutique, voit vos prix et ce qui est disponible, choisit, et valide. La validation ouvre WhatsApp avec le récapitulatif déjà écrit — vous n'avez plus rien à recopier.",
        nom: "Kaz à Manjé · Le Gosier",
        sous: "Ouvert · jusqu'à 14 h",
        lignes: [
          ["Poulet boucané", "12,00 €"],
          ["Accras de morue", "5,00 €"],
          ["Jus de goyave", "3,50 €"],
        ],
        pied: "2 articles · retrait 12 h 30",
        total: "17,00 €",
        bouton: "Commander sur WhatsApp",
      },
      pilotage: {
        phrases: [
          "Vous confirmez d'un clic, le client reçoit son e-mail. Une demande entièrement payée ne se reconfirme pas — l'écran vous le dit au lieu de vous laisser cliquer.",
          "Un prix change, une offre s'arrête : trente secondes, sans passer par moi. À zéro, elle sort de la vitrine toute seule.",
          "Vous voyez ce qui est encaissé et ce qui reste à régler. Pour annuler, vous remboursez l'acompte, le solde, ou les deux : si le client a payé d'avance, vous pouvez garder l'acompte.",
        ],
        carte1: {
          etat: "À confirmer",
          titre: "Client · 2 articles",
          sous: "Aujourd'hui, retrait 12 h 30",
          total: "Total 50,00 €",
          note: "Acompte 10,00 € reçu · reste 40,00 €",
          bouton: "Confirmer la commande",
        },
        carte2: {
          titre: "Mes prix",
          lignes: [
            ["Poulet boucané", "12,00 €"],
            ["Accras de morue", "5,00 €"],
            ["Jus de goyave", "3,50 €"],
          ],
          pied: "En rupture : l'article sort de la vitrine",
        },
        carte3: {
          titre: "Argent reçu",
          montant: "10,00 € encaissés",
          sous: "Reste à régler au retrait : 40,00 €",
          bouton: "Rembourser l'acompte · 10,00 €",
          pied: "Le solde n'est pas encore encaissé : rien à rembourser.",
        },
      },
      avantApres: [
        ["« C'est combien ? » — vous répondez dix fois par jour", "Vos prix sont affichés, à jour, sur son téléphone"],
        ["Vous recopiez la demande à la main, vous oubliez une option", "Le récapitulatif arrive écrit, avec la référence"],
        ["Vous cherchez la demande dans quarante conversations", "Chaque demande a sa référence"],
        ["Un client qui ne vous connaît pas ne vous trouve pas", "Votre boutique s'affiche sur son téléphone"],
      ],
    },
  },
  {
    cle: "rdv",
    bouton: "Je reçois",
    qualificatif: "sur rendez-vous",
    carte: "Je reçois sur rendez-vous",
    promesse: "Coiffeur, barbier, onglerie, soins, réparation.",
    compte: "Deux rendez-vous à 25 € couvrent le mois.",
    detail: [
      "Vos prestations, leurs durées, leurs prix : le carnet se remplit tout seul.",
      "Le client voit les créneaux libres et réserve sans vous appeler.",
      "Le rendez-vous arrive écrit sur votre WhatsApp, avec la référence.",
      "Un QR code à coller au salon, ou le lien dans votre bio.",
    ],
    lien: { href: "/demo", libelle: "Voir la démo rendez-vous" },
    onglets: ["Rendez-vous", "Ma boutique", "Paiements"],
    contenu: {
      hero: {
        titre:
          "Vos créneaux libres. Le client réserve, vous recevez le rendez-vous **écrit** sur WhatsApp.",
        sousTitre:
          "Prestations, durées, créneaux. Il réserve, vous confirmez d'un clic.",
      },
      accroche: "Le rendez-vous se pose dans votre carnet, pas dans une conversation.",
      demo: {
        texte:
          "Il voit les prestations, les durées et les créneaux encore libres, choisit son heure. La validation ouvre WhatsApp avec la demande déjà écrite — vous n'avez plus qu'à dire oui.",
        nom: "Kannot · Salon · Le Gosier",
        sous: "Ouvert · dernier créneau 17 h 30",
        lignes: [
          ["Tresses longues · 1 h 30", "45,00 €"],
          ["Coupe + barbe · 45 min", "30,00 €"],
          ["Coloration · 2 h", "60,00 €"],
        ],
        pied: "Jeudi 14 h 30 · 1 h 30",
        total: "45,00 €",
        bouton: "Réserver ce créneau",
      },
      pilotage: {
        phrases: [
          "La demande arrive avec la prestation, la durée, l'heure — et sa référence. Vous confirmez, il reçoit son e-mail. Un créneau déjà réservé ne peut plus l'être.",
          "Une prestation change de prix ou de durée en trente secondes. Un congé bloque les créneaux d'avance, sans toucher au reste.",
          "L'acompte reçu se rembourse sur le bon paiement, pas sur le voisin. Le solde se règle au salon : rien à rembourser puisqu'il n'est pas encaissé.",
        ],
        carte1: {
          etat: "À confirmer",
          titre: "Mélissa C. · Tresses longues",
          sous: "Jeudi 14 h 30 · 1 h 30",
          total: "Total 45,00 €",
          note: "Paiement au salon · aucun acompte",
          bouton: "Confirmer le rendez-vous",
        },
        carte2: {
          titre: "Mes prestations",
          lignes: [
            ["Tresses · 1 h 30", "45,00 €"],
            ["Coupe + barbe · 45 min", "30,00 €"],
            ["Coloration · 2 h", "60,00 €"],
          ],
          pied: "Congé d'août bloqué à l'avance",
        },
        carte3: {
          titre: "Acomptes reçus",
          montant: "45,00 € reçus d'avance",
          sous: "Reste à régler au salon : 0,00 €",
          bouton: "Rembourser l'acompte · 45,00 €",
          pied: "Le client annule ? Le créneau se libère tout seul.",
        },
      },
      avantApres: [
        ["Le téléphone sonne au milieu d'une coupe", "Le client voit les créneaux libres et réserve"],
        ["« Jeudi 14 h » noté sur un carnet, une main dans les cheveux", "Le rendez-vous est écrit, avec la durée"],
        ["Deux clientes arrivent sur le même créneau", "Un créneau réservé ne peut plus l'être"],
        ["Vous rappelez la veille, cliente par cliente", "Le rappel part tout seul"],
      ],
    },
  },
  {
    cle: "location",
    bouton: "Je loue",
    qualificatif: "biens, dates",
    carte: "Je loue un bien, un gîte, une intervention",
    promesse: "Canoë, vélo, engin, logement, chantier.",
    compte: "Une location de 50 € couvre le mois.",
    detail: [
      "Le client choisit ses dates : l'heure, le jour, la nuit ou la semaine.",
      "Le planning montre ce qui est pris — plus de double réservation.",
      "Plusieurs exemplaires d'un même bien, chacun son stock.",
      "Caution notée, solde réclamé avant l'arrivée, acompte si vous voulez.",
    ],
    lien: { href: "/fonctions", libelle: "Tout ce que ça fait pour une location" },
    onglets: ["Locations", "Ma boutique", "Paiements"],
    contenu: {
      hero: {
        titre:
          "Vos dates libres. Le client réserve, vous recevez la réservation **écrite** sur WhatsApp.",
        sousTitre:
          "Dates, prix calculé, caution notée. Il réserve, le planning se remplit.",
      },
      accroche: "Les dates libres se voient, le prix se calcule, le planning se remplit sans vous.",
      demo: {
        texte:
          "Il voit ce qui est libre sur ses dates, le prix se calcule selon la durée, la caution est affichée. La validation ouvre WhatsApp avec la réservation écrite.",
        nom: "Kanoé Kreyol · Location · Le Gosier",
        sous: "Ouvert · retrait à 8 h",
        lignes: [
          ["Canoë 2 places · 30 €/jour", "90,00 €"],
          ["Paddle · 20 €/jour", "60,00 €"],
          ["Kayak 2 places · 25 €/jour", "75,00 €"],
        ],
        pied: "12 → 15 août · 3 jours",
        total: "90,00 €",
        bouton: "Réserver ces dates",
      },
      pilotage: {
        phrases: [
          "La demande porte les dates, le bien et la référence. Vous confirmez, le planning se remplit : un bien et une date ne peuvent plus être loués deux fois.",
          "Un bien passe en rupture, un tarif change de période : vous le faites depuis le téléphone. Plus un exemplaire de libre, il sort de la vitrine.",
          "L'acompte est encaissé à la réservation, le solde réclamé avant l'arrivée, la caution seulement notée — aucun argent bloqué. L'annulation rembourse l'acompte, le solde, ou les deux.",
        ],
        carte1: {
          etat: "À confirmer",
          titre: "Kévin R. · 2 canoës",
          sous: "12 → 15 août · 3 jours",
          total: "Total 90,00 €",
          note: "Caution 100 € notée · solde avant l'arrivée",
          bouton: "Confirmer la réservation",
        },
        carte2: {
          titre: "Mes biens",
          lignes: [
            ["Canoë · 30 €/jour", "6 libres"],
            ["Paddle · 20 €/jour", "4 libres"],
            ["Kayak · 25 €/jour", "0 libre"],
          ],
          pied: "Plus rien de libre : sorti de la vitrine",
        },
        carte3: {
          titre: "Acomptes reçus",
          montant: "30,00 € d'acompte",
          sous: "Solde 60,00 € réclamé le 9 août",
          bouton: "Rembourser l'acompte · 30,00 €",
          pied: "La caution n'est jamais bloquée : elle est notée.",
        },
      },
      avantApres: [
        ["« C'est libre le 14 ? » — vous vérifiez dans trois carnets", "Le planning montre ce qui est pris"],
        ["Le même canoë loué deux fois le 14", "Un bien et une date ne se réservent qu'une fois"],
        ["Vous calculez à la main : 3 jours, deux canoës", "Le prix se calcule avec les dates"],
        ["Vous courez après le solde à l'arrivée", "Le solde est réclamé avant, tout seul"],
      ],
    },
  },
];

export const INCLUS = [
  "Votre adresse votrenom.ti-boutik.fr",
  "Carte, prestations ou biens, photos illimitées",
  "Stock, options, créneaux, horaires",
  "Demande écrite sur WhatsApp, avec référence",
  "Encaissement sur place, carte en option",
  "Page prête pour Google : horaires, adresse, menu",
];

const OBJECTIONS = [
  {
    titre: "« Je n'ai pas le temps. »",
    texte:
      "Dix minutes depuis votre téléphone pour ouvrir la boutique. Vous pouvez arrêter en cours de route : vous n'avez rien payé.",
  },
  {
    titre: "« Je ne suis pas doué en informatique. »",
    texte:
      "Rien à installer, rien à mettre à jour : tout se fait depuis votre téléphone, et chaque écran dit quoi faire. Si vous bloquez, écrivez-moi sur WhatsApp — je réponds moi-même.",
  },
  {
    titre: "« Mes clients m'écrivent déjà sur WhatsApp. »",
    texte:
      "C'est le principe : rien ne change pour eux. Vous recevez une demande écrite au lieu d'un message à recopier.",
  },
  {
    titre: "« Et si j'arrête ? »",
    texte:
      "Votre boutique passe en pause : plus commandable, rien de supprimé. Vous reprenez quand vous voulez, avec votre catalogue tel quel.",
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Combien ça coûte ?",
    a: "0 € pour créer. Le 1er mois est offert : vous publiez sans carte bancaire, et le premier paiement arrive à la fin de ce mois, si vous continuez — puis 39 € par mois, ou 390 € pour 12 mois. Sans engagement, résiliable en un clic. Aucune commission sur vos ventes : seuls les frais bancaires s'appliquent, sur votre propre compte.",
  },
  {
    q: "Est-ce que ça marche pour mon métier ?",
    a: "Trois mécaniques existent : la commande (plats, produits), le rendez-vous (prestations, durées) et la réservation (dates, périodes). Si vous vendez, recevez ou louez, l'une des trois est la vôtre.",
  },
  {
    q: "Et le paiement par carte, comment ça marche ?",
    a: "C'est une option, pas une obligation : par défaut, vous encaissez sur place. Si vous voulez accepter la carte, vous créez un compte Stripe gratuit et vous le reliez depuis votre page Paiements — cinq minutes, une seule fois. Carte, Apple Pay, Google Pay. L'argent va directement sur votre compte : il ne passe jamais par Ti-Boutik.",
  },
  {
    q: "Combien de temps pour être en ligne ?",
    a: "Une dizaine de minutes pour votre nom, vos prix et vos photos. Relier la carte bancaire prend quelques minutes de plus, et c'est facultatif. Vous publiez sans rien payer : le premier paiement n'arrive qu'à la fin du mois offert, si vous continuez.",
  },
  {
    q: "Que se passe-t-il à la fin du mois offert ?",
    a: "Vous choisissez : 39 € par mois, ou 390 € pour 12 mois. Sans règlement, la boutique est mise en pause — rien n'est supprimé, vos articles et vos photos restent.",
  },
  {
    q: "Mes clients doivent-ils créer un compte ?",
    a: "Non. Ils ouvrent votre boutique sur leur téléphone, choisissent et valident. Rien à installer, aucun mot de passe à retenir.",
  },
];

export default function LandingApp() {
  // Une seule famille affichée : la page parle de l'app en général, le choix
  // du métier se fera dans la démo, pas dans le premier écran.
  const active = FAMILLES[0];
  const c = active.contenu;

  return (
    <div className="min-h-screen bg-cream pb-24 text-foreground sm:pb-0">
      <SiteHeader />

      {/* 1 — Premier écran : la promesse, le métier, le prix, un bouton.
             Le sélecteur ne s'ajoute pas au hero : il en fait partie, et le
             titre change avec lui. Un visiteur ne lit donc jamais le métier
             de quelqu'un d'autre. */}
      <section
        id="metier"
        className="relative flex min-h-[calc(100svh-120px)] flex-col justify-center overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 px-4 pb-8 pt-10 text-white sm:pb-16 sm:pt-16 lg:block lg:min-h-0"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <FadeIn>
              <h1 className="mx-auto max-w-xl text-[30px] font-extrabold leading-tight tracking-tight sm:text-4xl lg:mx-0 lg:text-[42px]">
                <Accent texte="Votre boutique en ligne, reliée à votre **WhatsApp**." />
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-emerald-50/85 lg:mx-0">
                Paramétrer votre boutique selon votre profession : tout se règle
                depuis votre téléphone, en 10 minutes.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="mt-5">
                <a
                  href={LIEN_CREER}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-emerald-800 shadow-lg transition hover:bg-emerald-50 sm:inline-flex sm:w-auto"
                >
                  Créer ma boutique
                  <ArrowRight className="h-5 w-5" />
                </a>
                <p className="mt-4 text-[22px] font-extrabold tracking-tight">
                  1<sup>er</sup> mois offert
                  <span className="ml-2 text-sm font-bold text-emerald-100/70">puis 39 €/mois</span>
                </p>
                <p className="mt-0.5 text-[13px] font-bold text-amber-200">{active.compte}</p>
                <p className="mt-1 text-[12px] text-emerald-100/70">
                  0 € pour créer · sans carte bancaire · aucune commission
                </p>
              </div>
            </FadeIn>

            <BullesHero />
          </div>

          <FadeIn delay={0.1} className="hidden justify-center lg:flex">
            {active.cle === "rdv" ? (
              <HeroPhoneRdv />
            ) : active.cle === "location" ? (
              <HeroPhoneLocation />
            ) : (
              <HeroPhone />
            )}
          </FadeIn>
        </div>
      </section>

      {/* 2 — Bande de preuve */}
      <section className="border-y border-emerald-950/10 bg-emerald-950 px-4 py-3 text-white">
        <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs font-semibold sm:text-sm">
          {[
            "0 % de commission sur vos ventes",
            "0 € pour créer, sans carte bancaire",
            "Sans engagement, résiliable en un clic",
          ].map((p) => (
            <li key={p} className="flex items-center gap-1.5 text-emerald-50/90">
              <Check className="h-4 w-4 shrink-0 text-amber-300" />
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* 2 — Ce qu'on achète, avant de dire comment ça marche. Sans ce bloc,
             le visiteur comprend le mécanisme (WhatsApp) sans savoir qu'il
             achète un vrai site web, à son adresse, trouvable sur Google. */}
      <section
        id="cest-quoi"
        className="scroll-mt-20 border-t border-black/5 bg-cream px-4 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">
              En deux mots
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              Qu&apos;est-ce que Ti-Boutik ?
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-600">
              Un site web de commerce, à votre nom, prêt à prendre des demandes.
              Pas une application à installer, pas un compte à créer pour vos
              clients : une adresse qu&apos;on ouvre depuis un lien, depuis votre
              bio Instagram, ou depuis Google.
            </p>
          </FadeIn>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <FadeIn delay={0.05} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-700">
                Une adresse à vous
              </p>
              <h3 className="mt-2 text-base font-extrabold">
                votrenom.ti-boutik.fr
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                En HTTPS, prête en dix minutes. Rien à installer, rien à
                héberger, aucun nom de domaine à acheter.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-700">
                Trouvable
              </p>
              <h3 className="mt-2 text-base font-extrabold">
                Construite pour être trouvée sur Google
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                Adresse, horaires, prix et photos en données structurées, plus
                le lien vers votre fiche Google. Les clients qui cherchent votre
                commerce tombent sur votre site, pas sur une page Facebook.
              </p>
            </FadeIn>

            <FadeIn delay={0.15} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-700">
                Réglable
              </p>
              <h3 className="mt-2 text-base font-extrabold">
                De bout en bout, depuis votre téléphone
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                Le modèle, le paiement en ligne ou sur place,
                l&apos;acompte, les disponibilités, les e-mails automatiques :
                chaque réglage se fait vous-même, sans passer par moi.
              </p>
            </FadeIn>
          </div>

          {/* Les trois mécaniques : la première question d'un commerçant est
              « est-ce que c'est pour moi ? ». Trois lignes, trois métiers. */}
          <div className="mt-10">
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-800">
              Trois façons de travailler, un seul outil
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                <h3 className="text-[15px] font-extrabold">Une commande</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600">
                  Vous vendez des plats, des produits, des articles. Le client
                  remplit son panier et choisit son créneau.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                <h3 className="text-[15px] font-extrabold">Un rendez-vous</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600">
                  Vous recevez sur rendez-vous. Vos prestations, vos durées, des
                  créneaux libres calculés seuls.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                <h3 className="text-[15px] font-extrabold">Une réservation</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600">
                  Vous louez un bien, un gîte, un engin. Le client choisit ses
                  dates, le prix se calcule tout seul.
                </p>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-zinc-500">
              Si vous vendez, recevez ou louez, l&apos;une des trois est la
              vôtre.{" "}
              <Link
                href="/modeles"
                className="font-semibold text-emerald-800 underline underline-offset-4"
              >
                Voir les 11 modèles
              </Link>
            </p>
          </div>

          {/* Ce qu'on demande au moment de créer : trois étapes, rien de plus.
              On n'explique pas « comment s'inscrire » — c'est un formulaire. */}
          <div className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-black/5">
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-800">
              À la création
            </p>
            <ol className="mt-3 grid gap-4 sm:grid-cols-3">
              <li className="text-[13.5px] leading-relaxed text-zinc-600">
                <span className="block text-[15px] font-extrabold text-emerald-900">
                  1. Votre nom
                </span>
                Vous choisissez votre adresse — votrenom.ti-boutik.fr.
              </li>
              <li className="text-[13.5px] leading-relaxed text-zinc-600">
                <span className="block text-[15px] font-extrabold text-emerald-900">
                  2. Vos réglages
                </span>
                Le modèle, vos prix, vos photos, vos horaires — et la carte
                bancaire seulement si vous la voulez.
              </li>
              <li className="text-[13.5px] leading-relaxed text-zinc-600">
                <span className="block text-[15px] font-extrabold text-emerald-900">
                  3. La publication
                </span>
                Vous publiez quand vous êtes prêt. Les demandes arrivent sur
                votre WhatsApp.
              </li>
            </ol>
          </div>

          <p className="mt-5 text-[13px] text-zinc-500">
            Un site prêt à l&apos;emploi, pas un site sur mesure qui se construit
            en six semaines. C&apos;est ce qui le rend utilisable ce soir.
          </p>
        </div>
      </section>

      {/* 3 — La douleur d'abord. Avant, la page montrait la démo (la solution)
             avant d'avoir nommé le problème ; or c'est cette phrase qui vend. */}
      <section id="probleme" className="scroll-mt-20 border-t border-black/5 bg-white px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight">
              Avec et sans Ti-Boutik
            </h2>
          </FadeIn>
          <div key={`${active.cle}-aa`} className="mt-8 overflow-hidden rounded-2xl ring-1 ring-black/5">
            <div className="grid grid-cols-2 bg-zinc-100 text-[11px] font-bold uppercase tracking-[.12em] text-zinc-500">
              <p className="px-4 py-2.5">Aujourd&apos;hui</p>
              <p className="border-l border-black/5 px-4 py-2.5 text-emerald-800">Avec Ti-Boutik</p>
            </div>
            {c.avantApres.map(([avant, apres]) => (
              <div key={avant} className="grid grid-cols-2 border-t border-black/5 bg-white">
                <p className="px-4 py-3 text-[13.5px] text-zinc-600">{avant}</p>
                <p className="border-l border-black/5 px-4 py-3 text-[13.5px] font-semibold text-emerald-900">
                  {apres}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Rien ne change pour vos habitudes : les demandes continuent d&apos;arriver
            dans votre WhatsApp.
          </p>
        </div>
      </section>

      {/* 4 — La solution : la boutique telle que le client la voit, puis les
             quatre choses que le commerçant ne gère plus à la main. */}
      <section id="demo" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn key={`${active.cle}-demo`}>
            <h2 className="text-3xl font-extrabold tracking-tight">
              Votre boutique vue par un client
            </h2>
            <p className="mt-3 text-zinc-600">{c.demo.texte}</p>
            <p className="mt-3 text-[13.5px] text-zinc-500">
              L&apos;exemple ci-dessous est une boutique de quartier. Un salon ou
              un loueur voient la même chose — leurs prestations, leurs dates, à
              la place des plats.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/demo"
                className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-emerald-800"
              >
                Ouvrir la démo
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={LIEN_CREER}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-emerald-800 ring-1 ring-emerald-200 transition hover:bg-emerald-50"
              >
                Créer la mienne
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="flex flex-col items-center">
            {/* La boutique d'exemple, dessinée avec la palette du modèle Rétro
                (crème #f7e9c9, encre #1b1512, tomate #cf3a1f, beurre #f0c24a).
                Rien n'est une image : la carte ne pèse rien et reste nette à
                toutes les tailles. */}
            <div
              className="w-full max-w-sm bg-[#fffaf0] shadow-[6px_6px_0_#1b1512]"
              style={{ border: "3px solid #1b1512" }}
            >
              <div
                className="h-[9px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg,#cf3a1f 0 26px,#f0c24a 26px 52px,#1c5754 52px 78px)",
                  borderBottom: "3px solid #1b1512",
                }}
              />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-black uppercase tracking-[.2em] text-[#1c5754]">
                      Boutique de quartier · Le Gosier
                    </p>
                    <p className="mt-1.5 text-[27px] font-black uppercase leading-[.88] tracking-tight text-[#1b1512]">
                      Kaz à
                      <span className="block text-[#cf3a1f]">Manjé</span>
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 border-2 border-[#1b1512] bg-[#1c5754] px-2 py-1 text-[8px] font-black uppercase tracking-[.14em] text-[#f7e9c9]">
                    Rétro
                  </span>
                </div>

                <p className="mt-2 border-t-2 border-[#1b1512]/25 pt-1.5 text-[11px] font-semibold text-[#1c5754]">
                  Ouvert · jusqu&apos;à 22 h
                </p>

                <div className="mt-2">
                  {c.demo.lignes.map(([nom, prix]) => (
                    <div
                      key={nom}
                      className="flex items-baseline gap-2 border-b border-dotted border-[#1b1512]/35 py-1.5 text-[13px] text-[#1b1512]"
                    >
                      <span className="font-semibold">{nom}</span>
                      <span className="ml-auto font-black">{prix}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[13px] text-[#1b1512]">
                  <span className="font-semibold">{c.demo.pied}</span>
                  <span className="border-2 border-[#1b1512] bg-[#f0c24a] px-2 py-0.5 font-black">
                    {c.demo.total}
                  </span>
                </div>

                <p className="mt-3 border-2 border-[#1b1512] bg-wa px-3 py-2 text-center text-[12.5px] font-black uppercase tracking-[.08em] text-white shadow-[3px_3px_0_#1b1512]">
                  Envoyer sur WhatsApp
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-center text-[12px] leading-relaxed text-zinc-500">
              Aperçu non contractuel : cette carte est redessinée à la main.
              Les vraies maquettes sont plus soignées, et se parcourent en
              entier.
            </p>
            <Link
              href="/modeles"
              className="mt-2 text-[13px] font-bold text-emerald-800 underline underline-offset-4 transition hover:text-emerald-900"
            >
              Voir les 11 vrais modèles →
            </Link>
          </FadeIn>
        </div>

        {/* La carte du métier : ce qu'il n'a plus à faire lui-même. Elle vivait
            dans l'ancienne section « Quelle est votre façon de vendre ? » ; le
            sélecteur ayant monté dans le premier écran, le contenu descend ici
            au lieu de disparaître. */}
        <FadeIn key={`${active.cle}-detail`} className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-black/5">
          <p className="text-[15px] font-bold text-emerald-900">{c.accroche}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {active.detail.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[14.5px] text-zinc-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                {d}
              </li>
            ))}
          </ul>
          <Link
            href={active.lien.href}
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 underline underline-offset-4"
          >
            {active.lien.libelle}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </section>

      {/* 5 — Le différenciateur : l'espace commerçant, reconstruit en code (et
             non en capture d'écran, qui vieillit au premier changement d'écran). */}
      <section id="piloter" className="scroll-mt-20 border-t border-black/5 bg-white px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight">
              Une interface claire pour gérer votre boutique
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-600">
              La vitrine, c&apos;est ce que le client voit. Le reste, c&apos;est
              vous. Depuis votre téléphone, entre deux clients.
            </p>
            <p className="mt-2 text-[11.5px] uppercase tracking-wide text-zinc-400">
              Aperçus de l&apos;espace commerçant — exemple d&apos;une boutique
              de quartier.
            </p>
          </FadeIn>

          <div className="mx-auto mt-8 max-w-3xl">
            <ApercuAdmin
              nomBoutique={c.demo.nom.split(" · ")[0]}
              libelles={active.onglets}
              onglets={[
                {
                  titre: "Commandes",
                  sous: c.pilotage.carte1.etat,
                  lignes: [
                    [c.pilotage.carte1.titre, ""],
                    [c.pilotage.carte1.sous, ""],
                  ],
                  total: c.pilotage.carte1.total,
                  note: c.pilotage.carte1.note,
                  action: c.pilotage.carte1.bouton,
                  actionFaite: "le client a reçu son e-mail",
                  pied: "",
                },
                {
                  titre: c.pilotage.carte2.titre,
                  sous: "",
                  lignes: c.pilotage.carte2.lignes,
                  total: "",
                  note: "",
                  action: "",
                  actionFaite: "",
                  pied: "",
                },
                {
                  titre: "Paiements",
                  sous: "",
                  lignes: [[c.pilotage.carte3.montant, ""]],
                  total: "",
                  note: c.pilotage.carte3.sous,
                  action: c.pilotage.carte3.bouton,
                  actionFaite: "remboursé, le client est prévenu",
                  pied: c.pilotage.carte3.pied,
                },
              ]}
            />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {[
              ["La demande qui arrive", c.pilotage.phrases[0]],
              ["Ce que vous modifiez seul", c.pilotage.phrases[1]],
              ["L'argent", c.pilotage.phrases[2]],
            ].map(([titre, texte]) => (
              <div key={titre}>
                <h3 className="text-[15px] font-extrabold">{titre}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Qui est derrière, AVANT le prix. L'objection n°1 d'un commerçant
             d'ici n'est pas le tarif, c'est « il va disparaître dans six mois ».
             La proximité rassure avant qu'il regarde le prix, pas après. */}
      <section className="border-t border-black/5 bg-cream px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Qui est derrière Ti-Boutik
            </h2>
            <div className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <p className="text-[14.5px] leading-relaxed text-zinc-700">
                Je m&apos;appelle Killian, je développe des sites pour des commerces
                guadeloupéens. Ti-Boutik, c&apos;est mon outil : je le fais tourner,
                je réponds moi-même sur WhatsApp, et je corrige ce qui bloque.
                Avant, j&apos;ai fait tablemaster.fr, un logiciel de réservation pour
                les restaurants, sans commission sur les couverts.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="flex items-center gap-1.5 font-bold text-zinc-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 5,0
                  <span className="font-medium text-zinc-500">· 4 avis Google</span>
                </span>
                <a
                  href={AVIS_GOOGLE}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 text-zinc-600"
                >
                  Les lire
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8 — Prix */}
      <section id="tarif" className="scroll-mt-20 mx-auto max-w-3xl px-4 py-14 sm:py-16">
        <FadeIn>
          <h2 className="text-3xl font-extrabold tracking-tight">
            Le 1<sup>er</sup> mois est offert. Ensuite 39 €/mois — le mois se paie avec deux ou trois
            ventes de plus.
          </h2>
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-5xl font-extrabold tracking-tight">
                1<sup>er</sup> mois offert
                <span className="ml-2 text-lg font-bold text-zinc-500">puis 39 €/mois</span>
              </p>
              <p className="text-sm font-semibold text-zinc-500">
                0 € pour créer · sans carte · 390 €/an, deux mois offerts
              </p>
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {INCLUS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[14px] text-zinc-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-1.5 rounded-2xl bg-cream p-4 text-[13px] text-zinc-700">
              {FAMILLES.map((f) => (
                <p key={f.cle} className={f.cle === active.cle ? "font-bold text-emerald-900" : ""}>
                  {f.promesse.split(".")[0]} : {f.compte}
                </p>
              ))}
            </div>
            <a
              href={LIEN_CREER}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-6 py-3.5 text-base font-bold text-white transition hover:bg-emerald-800"
            >
              Créer ma boutique
              <ArrowRight className="h-5 w-5" />
            </a>
            <p className="mt-3 text-center text-[13px] text-zinc-500">
              Option assistant : 10 €/mois ou 90 €/an — il modifie la boutique à
              votre place, il ne parle jamais à vos clients.{" "}
              <Link href="/fonctions" className="underline underline-offset-4">
                Tout ce que ça fait
              </Link>
            </p>
            <p className="mt-2 text-center text-[13px] text-zinc-500">
              Onze modèles au choix, interchangeables à tout moment.{" "}
              <Link href="/modeles" className="underline underline-offset-4">
                Les voir
              </Link>
            </p>
          </div>
        </FadeIn>
      </section>

      {/* 9 — Objections */}
      <section className="border-t border-black/5 bg-white px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight">Vous vous dites peut-être…</h2>
          </FadeIn>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {OBJECTIONS.map((o) => (
              <div key={o.titre} className="rounded-2xl bg-cream p-5 ring-1 ring-black/5">
                <p className="font-extrabold">{o.titre}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">{o.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — FAQ */}
      <section id="faq" className="scroll-mt-20 mx-auto max-w-2xl px-4 py-14 sm:py-16">
        <FadeIn>
          <h2 className="text-3xl font-extrabold tracking-tight">Questions fréquentes</h2>
        </FadeIn>
        <div className="mt-8 space-y-2">
          {FAQ.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* 12 — Appel final */}
      <section
        id="contact"
        className="bg-gradient-to-br from-emerald-900 to-teal-900 px-4 py-14 text-center text-white sm:py-16"
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Préparez votre boutique ce soir, publiez-la quand elle est prête.
          </h2>
          <p className="mt-3 text-emerald-50/90">
            La création est à 0 €. Vous ne payez qu&apos;au moment de publier, et
            vous pouvez arrêter en cours de route.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={LIEN_CREER}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-emerald-800 shadow-lg transition hover:bg-emerald-50 sm:w-auto"
            >
              Créer ma boutique
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={CONTACT_WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
            >
              Écrire sur WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm text-emerald-100/70">
            Sans engagement · résiliable en un clic · je réponds moi-même
          </p>
        </div>
      </section>

      <Footer />
      <MobileBar />
    </div>
  );
}


/* ---------- Coquille ---------- */

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-[13px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>
            Ti-Boutik — boutiques en ligne pour commerces des Antilles. Édité par
            Killian Lecrut, Guadeloupe.
          </p>
          <p className="mt-1.5">
            Une question ?{" "}
            <a
              href="https://wa.me/590691244857"
              className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-700"
            >
              WhatsApp +590 691 24 48 57
            </a>{" "}
            ·{" "}
            <a
              href="mailto:contact@ti-boutik.fr"
              className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-700"
            >
              contact@ti-boutik.fr
            </a>
          </p>
          <p className="mt-1.5">
            Un site sur mesure vous conviendrait mieux ?{" "}
            <a
              href="https://killian-lecrut.com/?utm_source=ti-boutik&utm_medium=site&utm_campaign=portfolio"
              className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-700"
              data-umami-event="portfolio-depuis-ti-boutik"
            >
              Développeur web en Guadeloupe
            </a>
          </p>
        </div>
        <nav className="flex flex-wrap gap-4">
          <Link href="/fonctions" className="hover:text-zinc-800">
            Fonctions
          </Link>
          <Link href="/modeles" className="hover:text-zinc-800">
            Modèles
          </Link>
          <Link href="/mentions-legales" className="hover:text-zinc-800">
            Mentions légales
          </Link>
          <Link href="/cgv" className="hover:text-zinc-800">
            CGV
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 px-3 py-2.5 backdrop-blur sm:hidden">
      <div className="flex items-center gap-2">
        <Link
          href="/demo"
          className="sautille flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f0c24a] px-3 py-2.5 text-[13.5px] font-extrabold text-[#241a0c] shadow-[0_1px_0_rgba(0,0,0,.12)]"
        >
          <Play className="h-4 w-4" />
          Voir la démo
        </Link>
        <a
          href={LIEN_CREER}
          className="flex flex-1 flex-col items-center justify-center rounded-xl bg-emerald-800 px-3 py-1.5 text-[13.5px] font-bold leading-tight text-white"
        >
          Créer ma boutique
          <span className="text-[11px] font-semibold text-white/75">1<sup>er</sup> mois offert · puis 39 €/mois</span>
        </a>
      </div>
    </div>
  );
}

/* Deux bulles, décalées en escalier : on lit un écran de téléphone sans
   dessiner de téléphone. Les textes évitent volontairement « commande »,
   « plat » ou « rendez-vous » — ils doivent parler à un resto, à un coiffeur
   et à un loueur de canoës. */
function BullesHero() {
  return (
    <div className="mx-auto mt-8 w-full max-w-[350px] lg:hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mr-9 rounded-2xl rounded-bl-md bg-white px-4 py-3 text-left shadow-lg"
      >
        <p className="text-[15px] leading-snug text-zinc-800">
          Bonjour, voici ce que j&apos;ai choisi sur votre boutique.
        </p>
        <p className="mt-1.5 text-right text-[10.5px] font-medium text-zinc-400">14:32</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.55, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="ml-9 mt-2.5 rounded-2xl rounded-br-md bg-[#d9fdd3] px-4 py-3 text-left shadow-lg"
      >
        <p className="text-[15px] leading-snug text-emerald-950">
          Merci, c&apos;est noté. À bientôt !
        </p>
        <p className="mt-1.5 text-right text-[10.5px] font-medium text-emerald-800/60">
          14:32 ✓✓
        </p>
      </motion.div>
    </div>
  );
}

function Accent({ texte }: { texte: string }) {
  /* Un titre porte son mot décisif entre **étoiles** : « la commande arrive
     **écrite** sur WhatsApp ». On le rend dans la couleur WhatsApp, sans
     dangerouslySetInnerHTML — le contenu reste une chaîne, pas du HTML. */
  return (
    <>
      {texte.split("**").map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-wa">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-bold">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-4 text-[14px] leading-relaxed text-zinc-600">{a}</p>
      </motion.div>
    </div>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
