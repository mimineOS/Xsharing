# Xsharing

Envoyer et recevoir des photos, des fichiers et des textes entre **tous les appareils** : iPhone, Android, ordinateur, et les appareils **modestOS 11** (application Xsharing).

**Ouvrir l'appli : https://mimineos.github.io/Xsharing/**

## Comment ça marche
- **Envoyer** : choisir les fichiers, toucher l'appareil sur le radar, puis « Envoyer ».
- **Lien** : « Créer un lien » donne une adresse et un QR code. La personne n'a rien à installer. Le contenu est chiffré et le lien marche 24 h.
- **Recevoir** : montrer son QR code ou son code à 6 caractères, puis accepter l'envoi.

## Mise en ligne
Settings › Pages › Branch : `main`, dossier `/ (root)` › Save.

## Serveur
Même base Firebase que modestOS 11 (projet `modestos-11`), chemins `m11/xsu` et `blobs`. L'adresse est la constante `SERVEUR` au début du script de `index.html`. Il ne faut pas publier d'autres règles : celles de modestOS suffisent.

| Chemin | Contenu |
|---|---|
| `m11/xsu/pres/<appareil>` | appareils visibles |
| `m11/xsu/codes/<code>` | code ami → appareil |
| `m11/xsu/fr/<appareil>` | amis et demandes |
| `m11/xsu/in/<appareil>` | envois en attente |
| `m11/xsu/ack/<appareil>` | réponses (accepté / refusé) |
| `m11/xsu/links/<lien>` | liens chiffrés (Xsharing seul) |
| `blobs/<fichier>` | fichiers, en morceaux de 1 Mo |

## Limites
- 200 Mo par envoi. Firebase gratuit : 1 Go stocké et 10 Go téléchargés par mois, partagés avec modestOS.
- L'appli doit être ouverte pour recevoir.
- La base est ouverte : les envois directs vers un appareil ne sont pas chiffrés. Pour un document privé, utiliser un lien.

QR codes : [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (licence MIT, Kazuhiko Arase).
