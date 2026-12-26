# Sécurité — Guide de mise en production

Ce document décrit ce qui est déjà protégé **dans le code** et ce qu'il reste à
faire **côté réseau** (Cloudflare) pour une protection réellement robuste contre
les attaques par force brute et les attaques DDoS.

## 1. Ce qui est déjà en place dans le code

| Menace | Protection | Fichiers |
| --- | --- | --- |
| Force brute (connexion admin) | Limitation 8 tentatives / 15 min par IP **et** par e-mail | [lib/rate-limit.js](../lib/rate-limit.js), [app/admin/login/actions.js](../app/admin/login/actions.js) |
| Force brute (connexion entreprise) | Limitation 8 tentatives / 15 min par IP et par e-mail | [app/(site)/connexion/actions.js](../app/(site)/connexion/actions.js) |
| Spam / abus formulaires | Limitation 5 requêtes / 10 min par IP + champ piège + contrôle de vitesse | [app/api/contact/route.js](../app/api/contact/route.js), [app/api/newsletter/route.js](../app/api/newsletter/route.js) |
| Amplification / DoS applicatif | Limite de taille des corps JSON, tracking limité à 240 req/min/IP | [lib/security.js](../lib/security.js), [app/api/track/route.js](../app/api/track/route.js) |
| CSRF | Vérification de l'en-tête `Origin` sur les routes API | [lib/security.js](../lib/security.js) |
| Énumération de comptes | Message d'erreur unique (« E-mail ou mot de passe incorrect ») | actions de connexion |
| Fuite d'informations | Les erreurs techniques ne sont plus renvoyées au client | routes API |
| XSS / clickjacking / sniffing | En-têtes de sécurité + CSP | [next.config.mjs](../next.config.mjs) |

> Le compteur de débit est stocké dans Supabase (table `rate_limits` + fonction
> `rate_limit_hit`). Il est donc **partagé entre toutes les instances Vercel**,
> contrairement à un stockage en mémoire.

### Important : l'IP réelle

Derrière Cloudflare puis Vercel, l'IP client est lue dans l'ordre
`CF-Connecting-IP` → `X-Forwarded-For` → `X-Real-IP`
(voir `getClientIp` dans [lib/security.js](../lib/security.js)). Aucune action
supplémentaire n'est requise, mais ne placez pas d'autre proxy devant Cloudflare.

## 2. Configuration Cloudflare (anti-DDoS)

La limitation de débit applicative ne suffit pas contre un DDoS volumétrique.
Cloudflare doit être le premier rempart.

### 2.1 Mettre le domaine derrière Cloudflare
1. Ajouter le domaine dans Cloudflare et changer les serveurs DNS chez le registre.
2. Dans **DNS**, activer le proxy (nuage **orange**) sur les enregistrements web.
3. **SSL/TLS → Overview** : mode **Full (strict)** (jamais « Flexible »).
4. **SSL/TLS → Edge Certificates** : activer **Always Use HTTPS** et **Automatic HTTPS Rewrites**.

### 2.2 WAF managé
1. **Security → WAF → Managed rules** : activer le **Cloudflare Managed Ruleset**
   et l'**OWASP Core Ruleset**.
2. **Security → Settings** : régler **Security Level = High**.

### 2.3 Règles de limitation de débit (Rate limiting)
Créer ces règles dans **Security → WAF → Rate limiting rules** :

| Nom | Expression | Seuil | Action |
| --- | --- | --- | --- |
| Protéger les connexions | `(http.request.uri.path in {"/admin/login" "/connexion"})` | 10 req / 1 min par IP | Block 10 min |
| Protéger les API publiques | `(http.request.uri.path in {"/api/contact" "/api/newsletter"})` | 10 req / 1 min par IP | Block 1 min |
| Limite globale | `true` | 300 req / 1 min par IP | Managed Challenge |

(Adaptez les seuils ; l'important est d'avoir un second niveau, côté edge, en
plus de la limitation applicative.)

### 2.4 Anti-bots
1. **Security → Bots** : activer **Bot Fight Mode** (offre gratuite) ou
   **Super Bot Fight Mode** (payant) et mettre les bots « Definitely automated »
   en **Block**.
2. Activer un **Managed Challenge** pour le trafic suspect.

### 2.5 Cacher les zones privées
Créer des **Cache Rules** (Caching → Cache Rules) :
- **Bypass cache** pour `/admin*`, `/api/*`, `/connexion*`, `/espace-client*`.
- **Cache everything** (avec respect des en-têtes) pour les pages marketing statiques.

### 2.6 En cas d'attaque active
1. Activer **Security → Settings → Under Attack Mode** (bouton « I'm under attack »).
2. Surveiller **Security → Events** pour identifier et bloquer les sources.
3. Créer une règle WAF temporaire bloquant les ASN / pays concernés si nécessaire.

## 3. Côté Vercel (complément)

- Vercel bloque déjà les déploiements suspects et fournit une protection DDoS de
  base. Le **WAF Vercel** (offre payante) ajoute des règles personnalisées et un
  rate limiting natif, utile en complément de Cloudflare.
- Vérifier que les variables sensibles (`SUPABASE_SERVICE_ROLE_KEY`,
  `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `COMPANY_SESSION_SECRET`) sont
  définies dans **Project Settings → Environment Variables** et **jamais**
  préfixées `NEXT_PUBLIC_`.

## 4. À faire dans Supabase

Exécuter la section « Limitation de débit » de
[supabase/schema.sql](../supabase/schema.sql) (table `rate_limits` + fonction
`rate_limit_hit` + `grant`). Sans cela, la limitation de débit est simplement
ignorée (mode *fail-open*), mais le reste des protections reste actif.

## 5. Checklist avant mise en ligne

- [ ] `schema.sql` exécuté (table `rate_limits` et fonction `rate_limit_hit` présentes).
- [ ] Secrets définis dans Vercel, non publics.
- [ ] `NEXT_PUBLIC_SITE_URL=https://www.streex.agency` défini.
- [ ] Cloudflare en proxy orange, SSL **Full (strict)**.
- [ ] WAF managé + règles de rate limiting actives.
- [ ] Bot Fight Mode activé.
- [ ] Cache Rules : bypass sur `/admin`, `/api`, `/connexion`, `/espace-client`.
