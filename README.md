# Lamolinairie — site vitrine

Site statique (HTML / CSS / JS) sans framework ni dépendance à installer.
Tu peux l'ouvrir et le modifier directement dans VS Code.

## Structure du projet

```
lamolinairie/
├── index.html          → toute la page (header, hero, services, à propos, réalisations, contact, footer)
├── css/
│   └── style.css       → tous les styles (couleurs, typographies, mise en page, responsive)
├── js/
│   └── script.js       → menu mobile + animation d'apparition au scroll
├── assets/
│   └── images/
│       └── favicon.svg → icône de l'onglet du navigateur
└── README.md
```

## Voir le site en local

Pas besoin d'installer quoi que ce soit. Deux options :

1. **Le plus simple** : double-clique sur `index.html`, il s'ouvre dans ton navigateur.
2. **Recommandé pour le développement** : dans VS Code, installe l'extension
   **Live Server**, puis clique droit sur `index.html` → *Open with Live Server*.
   La page se recharge automatiquement à chaque modification.

## Modifier le contenu

Tout le texte se trouve dans `index.html`. Les zones les plus utiles à
personnaliser au fil du temps :

- **Section `#tarifs`** : les deux formules (700 € tout compris / sur devis).
  C'est ici que tu changes le prix, ce qui est inclus, ou que tu ajoutes
  une troisième formule si besoin (duplique un `<article class="price-card">`).
- **Section `#realisations`** : remplace les 3 cartes "Projet à venir" par
  tes vrais projets une fois que tu en as (titre, courte description,
  éventuellement un lien `<a href="...">`).
- **Section `#services`** : à adapter si tu ajoutes ou retires une prestation.
- **Coordonnées** : le téléphone et l'email apparaissent à deux endroits dans
  `index.html` (bouton du hero et section contact). Pense à modifier les deux
  si jamais ils changent — recherche `0688493714` et `tomlamolinairie.82000@gmail.com`.

## Modifier les couleurs

Tout est centralisé en haut de `css/style.css`, dans le bloc `:root` :

```css
--bg-deep:  #060C1F;  /* fond, le plus sombre */
--bg-mid:   #0E2358;  /* fond, dégradé intermédiaire */
--bg-high:  #13316E;  /* fond, dégradé le plus clair */
--blue:     #3E7CFF;  /* accent bleu (boutons, liens) */
--green:    #2FE3A6;  /* accent vert (survols, détails) */
```

Changer une valeur ici met à jour automatiquement tout le dégradé de fond,
les halos lumineux et les accents de toute la page.

## Mettre le site en ligne sur OVH (hébergement web mutualisé)

1. Connecte-toi à ton **espace client OVH** → *Hébergements* → ton hébergement
   → onglet **FTP-SSH** pour récupérer l'identifiant, le mot de passe et
   l'adresse du serveur FTP.
2. Ouvre un client FTP (FileZilla par exemple, gratuit) et connecte-toi avec
   ces informations.
3. Sur le serveur, place-toi dans le dossier `www` (c'est la racine de ton
   site).
4. Transfère **le contenu du dossier `lamolinairie/`** (et non le dossier
   lui-même) à la racine de `www` : `index.html`, `css/`, `js/`, `assets/`.
5. Une fois le transfert terminé, ton site est visible à l'adresse de ton
   nom de domaine.

Si tu utilises un nom de domaine acheté chez OVH, vérifie dans
*Noms de domaine* → ton domaine → *DNS* que la zone pointe bien vers ton
hébergement (c'est généralement déjà le cas si tu as commandé les deux
ensemble).

## À propos des boutons "Appeler" et "Écrire un email"

Ces boutons utilisent les liens `tel:` et `mailto:`, qui ouvrent l'application
par défaut de l'appareil (téléphone ou client mail). Sur un smartphone, ça
fonctionne toujours. Sur un ordinateur sans logiciel mail configuré (si tu
utilises Gmail uniquement dans le navigateur par exemple), il est possible
que rien ne se passe visiblement au clic.

Pour pallier ça, chaque bouton copie aussi automatiquement le numéro ou
l'email dans le presse-papier et affiche une petite confirmation
("Numéro copié", "Email copié") — la personne peut donc toujours le coller
où elle veut, même sans application associée.

## Idées pour la suite (facultatif)

- Ajouter de vraies captures d'écran de projets dans `assets/images/` et les
  afficher dans la section réalisations.
- Ajouter une favicon personnalisée (logo) à la place de celle fournie.
- Ajouter une page de mentions légales (obligatoire en France pour un site
  professionnel — mentionne ton statut, ton SIRET si tu en as un, etc.).
