# Node.js - Point de Contrôle

Ce projet contient une série d'exercices pour découvrir Node.js à travers différents modules : console, HTTP, système de fichiers, npm packages et envoi d'emails.

---

## 📁 Structure du projet

- **1-hello-world.js**  
  Affiche simplement "HELLO WORLD" dans la console.

- **2-server.js**  
  Crée un serveur HTTP sur le port 3000 qui renvoie : `<h1>Hello Node !!!!</h1>`.

- **3-readWrite.js**  
  Crée un fichier `welcome.txt` contenant "Hello Node".
  Lit le contenu de `welcome.txt` et l'affiche dans la console.

- **4-generate-password.js**  
  Utilise le package `generate-password` pour générer un mot de passe aléatoire.

- **5-email-sender.js**  
  Utilise `nodemailer` pour envoyer un email (⚠️ N'oubliez pas de retirer vos informations personnelles avant de publier sur GitHub).

---

## 🚀 Installation

1. Installer Node.js : https://nodejs.org/
2. Cloner ce projet
3. Installer les dépendances (si nécessaire) :
   ```bash
   npm install
▶️ Exécution des fichiers
node hello-world.js
node server.js
node readWrite.js
node generate-password.js
node email-sender.js
