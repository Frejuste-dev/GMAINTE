# GMAINT v3.0 — Gestion de Maintenance Préventive
## DSI · Société SIBM

---

## 📋 Description

GMAINT est une application web complète de gestion de maintenance préventive du parc informatique de la société SIBM.

### Fonctionnalités principales
- **Tableau de bord dynamique** — KPIs en temps réel, filtres par trimestre et année
- **Répertoire des équipements** — Inventaire par site, direction, service + Top 20 machines à remplacer
- **Gestion des types** — LAPTOP, DESKTOP, PRINTER, Serveur, Autre (onduleurs, etc.)
- **Interventions** — Planification avec heure début/fin, durée calculée automatiquement
- **Maintenance des Sites** — Planification S2 (Juillet–Décembre) pour chaque site
- **Calendrier** — Vue mensuelle multi-années (2025, 2026, 2027...)
- **Historique** — Consultation des maintenances par année (2025, 2026, 2027...)
- **Import CSV** — Importation équipements, utilisateurs, interventions
- **Notifications** — Alertes temps réel
- **Rapports** — Export CSV, impression

---

## 🚀 Démarrage rapide

### Prérequis
- Docker ≥ 20.x
- Docker Compose ≥ 2.x

### Lancement

```bash
# 1. Cloner ou copier le dossier GMAINT_SIBM sur votre serveur

# 2. Se placer dans le dossier
cd GMAINT_SIBM

# 3. Construire et démarrer
docker compose up -d --build

# 4. Vérifier que le conteneur tourne
docker compose ps

# 5. Accéder à l'application
# Ouvrir un navigateur : http://VOTRE_IP_SERVEUR:8080
```

### Arrêter l'application
```bash
docker compose down
```

### Voir les logs
```bash
docker compose logs -f gmaint
```

### Reconstruire après modification
```bash
docker compose up -d --build --force-recreate
```

---

## 🔑 Comptes utilisateurs par défaut

| Nom | Identifiant | Mot de passe | Rôle |
|-----|------------|-------------|------|
| Ephrem TROH | admin | admin123 | Super Admin |
| Jean Philippe Kouadio | jean | admin123 | Admin |
| Support Info | support | tech123 | Technicien |

---

## 🗂️ Structure du projet

```
GMAINT_SIBM/
├── index.html          ← Application complète (HTML/CSS/JS)
├── Dockerfile          ← Image Docker (nginx:alpine)
├── docker-compose.yml  ← Orchestration du service
├── nginx.conf          ← Configuration serveur web
└── README.md           ← Ce fichier
```

---

## 🔧 Configuration

### Changer le port d'accès
Modifier dans `docker-compose.yml` :
```yaml
ports:
  - "VOTRE_PORT:80"    # Ex: "9090:80" → accès sur port 9090
```

### Accès réseau local
Par défaut l'application est accessible sur `http://IP_SERVEUR:8080`.
Pour la rendre accessible sur le réseau SIBM, vérifiez que le port 8080 est ouvert dans le pare-feu.

```bash
# Ubuntu/Debian — ouvrir le port
sudo ufw allow 8080/tcp

# CentOS/RHEL
sudo firewall-cmd --permanent --add-port=8080/tcp
sudo firewall-cmd --reload
```

---

## 📱 Logique métier

### Fréquence de maintenance
| Âge machine | Fréquence |
|-------------|-----------|
| ≤ 2 ans | 1 maintenance / an |
| > 2 ans | 2 maintenances / an |

### Objectif : 10 maintenances / mois / direction
La génération automatique respecte cette règle en priorisant les machines les plus anciennes.

### Maintenance des sites
Planifiée sur le **2ème semestre** (Juillet à Décembre) par convention SIBM.

### Types d'équipements
| Nom affiché | Description |
|-------------|-------------|
| LAPTOP | Ordinateur portable |
| DESKTOP | Ordinateur de bureau |
| PRINTER | Imprimante |
| Serveur | Serveur physique |
| Autre | Onduleurs, NAS, switches, etc. |

---

## 🗃️ Données et persistance

> ⚠️ **Important** : Les données sont stockées dans le `localStorage` du navigateur.
> Cela signifie que les données persistent sur le même navigateur/machine.
> Pour une solution multi-utilisateur avec base de données partagée, une migration vers un backend (Node.js + PostgreSQL) serait nécessaire.

### Export des données
Utilisez les boutons **"Exporter CSV"** présents sur chaque page pour sauvegarder vos données.

### Import des données
La page **"Importer données"** permet de charger des fichiers CSV pour :
- Les équipements du parc
- Les utilisateurs
- Les interventions historiques

---

## 🛠️ Support

**DSI SIBM**
- Email technique : support.info@sibmci.com
- Responsable : Ephrem TROH

---

*GMAINT v3.0 — © 2026 DSI SIBM. Tous droits réservés.*
