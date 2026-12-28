"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { FAQ, INCLUS, MobileBar } from "@/components/landing-app";
import { instrument } from "@/components/landing-refonte-fonts";
import "@/app/landing-charte.css";

/* La landing « charte v1 » — maquette validée par Killian le 28/12/2026.
 *
 * Elle reprend la charte de l'app refondue (crème, bouteille, soleil,
 * Instrument Serif en accent) et les écrans validés de l'espace commerçant :
 * les téléphones sont des iframes vers public/refonte/ecrans/*.html, qui sont
 * les fragments mobile des maquettes (maquettes-ti-boutik/screens).
 * Tout le style vit dans app/landing-charte.css, scopé sous .lc.
 */

const APP_URL = "https://app.ti-boutik.fr";
const LIEN_CREER = `${APP_URL}/inscription`;
const exemple = (peau: string) => `${APP_URL}/exemples/${peau}`;

const BANDE = [
  "0 % de commission",
  "1er mois offert, sans carte",
  "Puis 39 €/mois",
  "Boutique en ligne en 10 minutes",
  "Demande déjà rédigée sur WhatsApp",
];

const FAMILLES = [
  {
    titre: "Une commande",
    modele: "Rétro",
    peau: "retro",
    texte:
      "Le client compose son panier et choisit son créneau de retrait. Sa demande part sur WhatsApp avec la référence.",
  },
  {
    titre: "Un rendez-vous",
    modele: "Zetwal",
    peau: "zetwal",
    texte:
      "Vos prestations et vos durées. Les créneaux libres se calculent tout seuls, la demande arrive écrite.",
  },
  {
    titre: "Une réservation",
    modele: "Lagon",
    peau: "lagon",
    texte:
      "Le client choisit ses dates. Le prix se calcule, et la demande part sur WhatsApp avec la référence.",
  },
];

const MODELES: [string, string][] = [
  ["Zetwal", "zetwal"],
  ["Rétro", "retro"],
  ["Lagon", "lagon"],
  ["Woulé", "woule"],
  ["Néon", "neon"],
  ["Kay", "kay"],
  ["Kannòt", "kannot"],
  ["Papier", "papier"],
  ["Sable", "sable"],
  ["Bwa Floté", "bwaflote"],
  ["Magazine", "magazine"],
  ["Lagune", "lagune"],
  ["Bistrot nature", "nature"],
  ["Brutaliste", "brutaliste"],
  ["Design simple", "demo"],
];

const ETAPES: [string, string][] = [
  [
    "La carte",
    "La Fricassée de lambi, son prix, son bouton « Ajouter » — sur son téléphone, sans compte.",
  ],
  [
    "Le panier",
    "Un geste : le panier passe à 1, le total se calcule, la barre s’allume.",
  ],
  [
    "Mode de commande",
    "Sur place ou à emporter : la première question du panier, celle qui règle la suite.",
  ],
  ["Jour et heure", "Seules les heures ouvertes s’affichent. Ici, 12 h 30."],
  [
    "Coordonnées",
    "Son prénom, son téléphone, son e-mail — pour sa confirmation.",
  ],
  [
    "Récapitulatif",
    "Il relit tout : le plat, le service, le créneau, le total, le règlement.",
  ],
  [
    "Envoi",
    "E-mail au compte de la boutique, WhatsApp déjà rédigé. Le client reçoit sa confirmation.",
  ],
];

const PILOTER: [string, string][] = [
  [
    "Acompte et paiement en ligne",
    "Encaissement sur place par défaut. Si vous voulez la carte, elle arrive sur votre compte Stripe, et vous pouvez demander un acompte.",
  ],
  [
    "Rappel de rendez-vous",
    "Le client reçoit sa confirmation, puis un rappel par e-mail. Après la vente ou le rendez-vous, une demande d’avis Google part avec le dernier message.",
  ],
  [
    "Trouvable sur Google",
    "Adresse, horaires, prix et photos sont écrits en données structurées pour être trouvés sur Google. Vous pouvez coller votre lien d’avis Google : il part au client après une vente.",
  ],
  [
    "Assistant IA en option",
    "10 €/mois ou 90 €/an (trois mois offerts à l’année), offert deux mois avec l’abonnement annuel. Il modifie votre boutique à votre place ; il ne répond pas à vos clients. Il s’appuie sur une IA externe (DeepSeek) : les consignes que vous écrivez lui sont transmises.",
  ],
];

/** Un écran de l'espace commerçant dans un cadre de téléphone (iframe non cliquable). */
function Ecran({
  nom,
  zoom,
  legende,
  differe = false,
}: {
  nom: string;
  zoom: number;
  legende?: string;
  differe?: boolean;
}) {
  const w = Math.round(390 * zoom);
  const h = Math.round(844 * zoom);
  return (
    <figure className="ph">
      <div className="ph-bez" style={{ width: w + 18 }}>
        <div className="ph-scr" style={{ width: w, height: h }}>
          <iframe
            src={`/refonte/ecrans/${nom}.html`}
            title={legende ? `Écran ${legende} de l’espace commerçant` : "Écran de l’espace commerçant"}
            tabIndex={-1}
            loading={differe ? "lazy" : "eager"}
            scrolling="no"
            style={{
              width: 390,
              height: 844,
              border: 0,
              display: "block",
              transform: `scale(${zoom})`,
              transformOrigin: "top left",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
      {legende ? <figcaption className="ph-cap">{legende}</figcaption> : null}
    </figure>
  );
}

export default function LandingCharte() {
  return (
    <div className={`lc ${instrument.variable}`}>
      <SiteHeader clair />

      {/* ============ HÉRO ============ */}
      <section className="hero" id="hero">
        <div className="wrap hero-g">
          <div>
            <div className="eyebrow">
              <i />
              Commandes · rendez-vous · locations
            </div>
            <h1>
              Votre boutique en ligne,
              <br />
              reliée à votre <em>WhatsApp</em>.
            </h1>
            <p className="lead">
              Vos articles, vos prix, vos horaires. Le client choisit, et la
              demande arrive déjà rédigée sur votre WhatsApp.
            </p>
            <ul className="chips">
              <li>En ligne en 10 minutes</li>
              <li>0 % de commission</li>
              <li>
                1<sup>er</sup> mois offert, sans carte
              </li>
            </ul>
            <div className="cta">
              <a className="btn primary" href={LIEN_CREER}>
                Créer ma boutique
              </a>
              <Link className="btn lnk" href="/demo">
                Voir la démo ↗
              </Link>
            </div>
            <p className="note">
              Puis 39 €/mois. Trois commandes de 15 € dépassent le prix du mois.
            </p>
          </div>
          <div className="hero-a">
            <div className="wa">
              <div className="k">Sur votre WhatsApp</div>
              <b>Bonjour La Kaz à Nana, je commande :</b>
              <br />• 1 × Fricassée de lambi
              <div className="f">Total 18,50 € · Retrait 12 h 30</div>
            </div>
            <Ecran nom="accueil" zoom={0.82} />
            <div className="wa2">
              <b>Nouvelle commande</b>
              <span>18,50 € · réf K7m2QpXa</span>
            </div>
          </div>
        </div>
      </section>

      <div className="band">
        <div className="band-in">
          {BANDE.map((t) => (
            <span key={t}>
              {t.includes("1er mois") ? (
                <>
                  1<sup>er</sup> mois offert, sans carte
                </>
              ) : (
                t
              )}
            </span>
          ))}
        </div>
      </div>

      {/* ============ TROIS FAÇONS ============ */}
      <section className="sec" id="familles">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Trois façons de travailler
            </div>
            <h2>
              Vous vendez, recevez ou louez.
              <br />
              <em>Une adresse publique.</em>
            </h2>
          </div>
          <div className="g3">
            {FAMILLES.map((f) => (
              <article className="card fam-c" key={f.peau}>
                <div className="fam-k">Modèle · {f.modele}</div>
                <h3>{f.titre}</h3>
                <p>{f.texte}</p>
                <a className="lnk" href={exemple(f.peau)}>
                  Ouvrir la boutique d’exemple ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HABILLAGES ============ */}
      <section className="sec alt" id="allure">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Les habillages
            </div>
            <h2>
              Chaque boutique a <em>son allure.</em>
            </h2>
            <p className="lead">
              Quinze modèles pour trois familles. Vous changez d’habillage
              depuis votre téléphone : vos articles, vos prix et vos photos
              restent.
            </p>
          </div>
          <div className="tiles">
            {MODELES.map(([nom, peau]) => (
              <a
                className="tile"
                href={exemple(peau)}
                key={peau}
                title={`Boutique d’exemple — ${nom}`}
              >
                <Image
                  src={`/apercus/mini/${peau}.jpg`}
                  alt=""
                  width={480}
                  height={300}
                  loading="lazy"
                />
                <span className="m">{nom}</span>
              </a>
            ))}
          </div>
          <div className="tile-pied">
            <span>Quinze modèles. Chaque carte ouvre une boutique d’exemple.</span>
            <Link className="lk" href="/modeles">
              Voir les modèles ↗
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PARCOURS ============ */}
      <section className="sec" id="parcours">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Du choix du client à votre WhatsApp
            </div>
            <h2>
              Ce que votre client fait.
              <br />
              <em>Ce que vous recevez.</em>
            </h2>
          </div>
          <div className="parc">
            <ol className="steps">
              {ETAPES.map(([titre, texte], i) => (
                <li key={titre}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{titre}</b>
                    <p>{texte}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="msg">
              <div className="k">Sur votre WhatsApp</div>
              <h3>La demande, déjà rédigée</h3>
              <p>
                Le client valide sur votre boutique. Chez vous, tout arrive en
                même temps : l’e-mail et le message prêt à être confirmé.
              </p>
              <div className="bulle">
                <b>Bonjour La Kaz à Nana, je commande :</b>
                • 1 × Fricassée de lambi
                <br />• 1 × Jus de goyave
                <br />
                Total 22,00 € · Retrait 12 h 30
                <br />
                À emporter · Nathalie, 0690 12 34 56
              </div>
              <div className="mail">
                <i>✉</i>
                Nouvelle commande — 22,00 € (réf K7m2QpXa) · e-mail au compte de
                la boutique
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ ESPACE COMMERÇANT ============ */}
      <section className="sec alt" id="espace">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Espace commerçant
            </div>
            <h2>
              Chaque demande a <em>son onglet.</em>
            </h2>
            <p className="lead">
              Deux minutes entre deux clients : vous confirmez, le client est
              prévenu, le reste continue tout seul.
            </p>
          </div>
          <div className="espace">
            <Ecran nom="commandes" zoom={0.74} legende="Commandes" differe />
            <Ecran nom="rdv" zoom={0.74} legende="Rendez-vous" differe />
            <Ecran nom="locations" zoom={0.74} legende="Locations" differe />
          </div>
        </div>
      </section>

      {/* ============ CE QUI TOURNE SANS VOUS ============ */}
      <section className="sec" id="piloter">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Paiement, rappels, Google
            </div>
            <h2>
              Ce qui tourne <em>sans vous.</em>
            </h2>
          </div>
          <div className="pil">
            {PILOTER.map(([titre, texte], i) => (
              <article key={titre}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{titre}</h3>
                <p>{texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRIX ============ */}
      <section className="sec alt" id="tarif">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Le prix
            </div>
            <h2>
              Le 1<sup>er</sup> mois est offert.
              <br />
              <em>Ensuite, vous choisissez.</em>
            </h2>
            <p className="lead">
              Vous publiez sans carte bancaire et vous ne payez rien le premier
              mois. Au bout d’un mois, deux formules : par mois ou par an.
            </p>
          </div>
          <div className="prix">
            <div className="pr">
              <div className="k">Par mois</div>
              <div className="m">
                <b>39 €</b>
                <span>/ mois</span>
              </div>
              <p>
                Sans engagement, résiliable en un clic. Trois commandes de 15 €
                dépassent le prix du mois.
              </p>
            </div>
            <div className="pr sel">
              <div className="k">Par an</div>
              <div className="m">
                <b>390 €</b>
                <span>/ an</span>
              </div>
              <p>
                Le 1<sup>er</sup> mois offert s’ajoute : 13 mois pour 390 €, soit
                30 € par mois.
              </p>
            </div>
          </div>
          <div className="inclus">
            <div>
              <div className="k">Dans tous les cas</div>
              <ul>
                {INCLUS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="r">
              <p>
                L’abonnement n’est pas remboursable au prorata : résilier arrête
                le renouvellement, la période en cours reste due. Option
                assistant : 10 €/mois ou 90 €/an.
              </p>
              <a className="btn soleil" href={LIEN_CREER}>
                Créer ma boutique
              </a>
              <p style={{ color: "#b9cdc4", fontSize: 12.5 }}>
                0 € pour créer · sans carte · le premier mois offert dans les
                deux cas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="sec" id="faq">
        <div className="wrap">
          <div className="sec-hd">
            <div className="eyebrow">
              <i />
              Le détail des fonctions
            </div>
            <h2>
              Questions <em>fréquentes</em>
            </h2>
          </div>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPEL FINAL ============ */}
      <section className="final" id="final">
        <div className="wrap">
          <h2>
            Préparez votre boutique ce soir,
            <br />
            <em>publiez-la quand elle est prête.</em>
          </h2>
          <div className="cta">
            <a className="btn soleil" href={LIEN_CREER}>
              Créer ma boutique
            </a>
          </div>
          <p>
            1<sup>er</sup> mois offert · sans carte bancaire · 0 % de commission
          </p>
        </div>
      </section>

      <footer className="ft">
        <div className="wrap ft-g">
          <div>
            Ti-Boutik — boutiques en ligne pour commerces des Antilles.
            <br />
            Édité par Killian Lecrut, Guadeloupe.
          </div>
          <div>
            Une question ?{" "}
            <a href="https://wa.me/590691244857">WhatsApp +590 691 24 48 57</a> ·{" "}
            <a href="mailto:contact@ti-boutik.fr">contact@ti-boutik.fr</a>
            <br />
            Un site sur mesure vous conviendrait mieux ?{" "}
            <a
              href="https://killian-lecrut.com/?utm_source=ti-boutik&utm_medium=site&utm_campaign=portfolio"
              data-umami-event="portfolio-depuis-ti-boutik"
            >
              Développeur web en Guadeloupe
            </a>
          </div>
          <div className="ft-links">
            <Link href="/fonctions">Fonctions</Link>
            <Link href="/modeles">Modèles</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgv">CGV</Link>
          </div>
        </div>
      </footer>

      <MobileBar />
    </div>
  );
}
