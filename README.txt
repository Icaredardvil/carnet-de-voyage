V2 — première intégration Microsoft OneDrive.
Remplacer les cinq fichiers fournis dans le dépôt GitHub puis attendre GitHub Pages.
Client ID configuré : b4e17517-990b-4585-a4a4-907de417bf2f.
Redirection : https://icaredardvil.github.io/carnet-de-voyage/
Autorité Microsoft : consumers. Permissions : User.Read et Files.ReadWrite.AppFolder.
La synchronisation utilise Microsoft Graph /me/drive/special/approot et un fichier JSON.
Ceci est une première version de test. Garder des sauvegardes JSON manuelles.
La synchronisation s'effectue à l'ouverture/reprise, au retour en ligne et après modification lorsque connecté. Android peut suspendre l'application en arrière-plan.
Ne jamais publier de jeton ou de secret. Le Client ID est public.
