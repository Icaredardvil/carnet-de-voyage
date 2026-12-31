CARNET DE VOYAGE — PREMIER PROTOTYPE

Contenu :
- Application web installable (PWA) avec interface française.
- Données locales dans le stockage du navigateur.
- Plusieurs voyages et devise/taux configurables par voyage.
- Saisie, modification et suppression des dépenses.
- Totaux en euros, carte et espèces.
- Export CSV compatible Excel.
- Sauvegarde JSON et restauration manuelles.
- Cache hors ligne après premier chargement.

IMPORTANT :
1. Cette version est un prototype local. Elle n'intègre PAS encore la synchronisation automatique OneDrive.
2. Le navigateur doit être configuré pour conserver les données du site. Ne pas effacer les données du navigateur.
3. Pour installer une PWA, les fichiers doivent être servis depuis une adresse HTTPS (ou localhost). Ouvrir index.html directement depuis le gestionnaire de fichiers ne suffit généralement pas pour le mode hors ligne.
4. La sauvegarde JSON doit être téléchargée puis déplacée dans OneDrive. La synchronisation de OneDrive fera ensuite son travail.
5. Pour connecter Microsoft Graph, il faudra enregistrer une application dans Microsoft Entra/Azure, configurer l'authentification Android/PWA et fournir un identifiant d'application. Cette étape n'est pas incluse dans le prototype.

Données :
- Le taux EUR/local est enregistré au moment de la création de la dépense et conservé lors des modifications.
- Pour les dépenses en euros, le taux n'est pas appliqué.
- Le taux saisi signifie : 1 unité de devise locale = X EUR.
