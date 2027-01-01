"""Fabrique les pages par métier. Modifier les textes ici, puis : python3 outils/metiers.py"""
import html, json, os, re
from PIL import Image
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://eliesdev.fr/'
JOUR = '2027-01-02'

PAGES = [
 dict(slug='site-internet-restaurant', id='restaurant', img='restaurant', lien='Restaurant', demo='Maison Odette', fond='#0E1412',
  titre='Création de site internet pour restaurant en Île-de-France | Elies.dev',
  desc='Un site pour votre restaurant avec la carte lisible sur téléphone et la réservation de table. 890 € tout compris la première année, sans commission par couvert.',
  h1='Le site de votre restaurant, avec la carte et la réservation',
  lead='Le client regarde la carte, voit que vous êtes ouvert et prend sa table. Vous, pendant ce temps, vous êtes en cuisine.',
  cta='Parler de mon restaurant',
  alt='Site de démonstration Maison Odette sur téléphone : photo d’un plat, statut ouvert, bouton réserver et début de la carte',
  t1='Ce qu’un client cherche avant de venir manger',
  l1=[('La carte et les prix','Écrits sur la page. Un PDF oblige à zoomer et à faire glisser l’écran pour lire le prix du plat du jour.'),
      ('Les services du jour','Midi, soir, jour de fermeture, congés d’août. Le site affiche tout seul « Ouvert, ferme à 22h30 ».'),
      ('Une table pour ce soir','Il choisit le nombre de personnes et l’heure. Les créneaux complets sont barrés.'),
      ('L’ambiance','Trois ou quatre vraies photos de la salle et des assiettes, prises chez vous.')],
  m=[('La réservation tient sur un écran','Nombre de couverts, jour, service, heure. Le client peut préciser que c’est un anniversaire, et vous le savez avant qu’il arrive.','Outil de réservation : 2 personnes, mercredi 10, 19h30'),
     ('La carte se lit d’une main','Entrées, plats et desserts sont séparés par des onglets, avec le prix en face de chaque plat. Quand la carte change, seul le texte change.','Carte du restaurant avec onglets entrées, plats et desserts')],
  prix=('890 €','avec la réservation','C’est la formule qu’il vous faut si vous prenez des réservations. Si vous travaillez sans, un site vitrine avec la carte, les horaires et le plan coûte 490 €.'),
  pret=['Votre carte, même en photo','Vos jours et heures de service','Le nombre de tables que vous voulez ouvrir en ligne','Quelques photos, ou un quart d’heure pour en faire'],
  qa=[('Je suis déjà sur une plateforme de réservation, je dois la quitter ?','Vous pouvez garder les deux. Votre site permet à vos habitués et à ceux qui vous trouvent par votre nom de réserver directement chez vous. Je ne prends rien sur ces réservations.'),
      ('Et si je suis complet un soir ?','Vous fixez à l’avance combien de tables sont ouvertes en ligne. Une fois prises, l’heure n’est plus proposée.'),
      ('On peut afficher les allergènes ?','Oui, sous chaque plat ou dans un tableau à part. Vous me donnez la liste, je la mets en forme.'),
      ('Ma carte change toutes les semaines. C’est gênant ?','Non. Je vous montre comment la modifier depuis votre téléphone. Avec le suivi à 30 € par mois, vous m’envoyez la photo de l’ardoise et je m’en occupe.')]),

 dict(slug='site-internet-coiffeur', id='coiffeur', img='coiffeur', lien='Salon de coiffure', demo='Atelier Nora', fond='#F6F2EF',
  titre='Création de site internet pour salon de coiffure en Île-de-France | Elies.dev',
  desc='Un site pour votre salon de coiffure : prestations, tarifs et prise de rendez-vous à toute heure. Prix fixe de 890 €, maquette visible en 3 jours.',
  h1='Un site pour votre salon, où l’on prend rendez-vous même la nuit',
  lead='Quand le téléphone sonne, vous avez les mains dans une couleur. Votre cliente choisit sa prestation et son heure sur le site, et vous la retrouvez dans votre planning.',
  cta='Parler de mon salon',
  alt='Site de démonstration Atelier Nora sur téléphone : photo du salon, bouton réserver et liste des prestations avec leurs prix',
  t1='Les questions qu’on vous pose dix fois par jour',
  l1=[('« C’est combien, un balayage ? »','Chaque prestation a son prix et sa durée. Les tarifs « à partir de » restent possibles pour les cheveux longs.'),
      ('« Vous avez une place samedi ? »','Le planning répond à votre place. Les heures déjà prises sont barrées.'),
      ('« Vous faites ce genre de coupe ? »','Vos photos de coupes, rangées par prestation. Une photo plaît : on la touche, et la bonne prestation est choisie.'),
      ('« Vous êtes ouverts le lundi ? »','Vos horaires sont affichés avec le statut du moment, ouvert ou fermé.')],
  m=[('Deux étapes, et c’est réservé','La prestation d’abord, l’heure ensuite. Le bouton rappelle l’heure et le prix avant de valider : « Réserver à 14:30, 42 € ».','Choix d’un créneau jeudi 11 à 14h30 dans la démo du salon'),
     ('Vos coupes servent de catalogue','Les photos que vous postez déjà sur Instagram peuvent vivre ici aussi, chacune reliée à la prestation qui va avec.','Galerie de photos du salon reliées aux prestations')],
  prix=('890 €','avec la prise de rendez-vous','Le salon sans rendez-vous peut partir sur le site vitrine à 490 € : prestations, tarifs, photos, horaires et bouton d’appel.'),
  pret=['Votre liste de prestations, avec prix et durées','Vos horaires et jours de congé','Le prénom des coiffeurs, si on peut choisir','Dix photos de coupes que vous aimez'],
  qa=[('J’utilise déjà un logiciel de rendez-vous. Il faut en changer ?','Pas forcément. Si votre logiciel donne un lien de réservation, le bouton « Réserver » du site peut l’ouvrir. Dans ce cas, le site vitrine à 490 € suffit.'),
      ('On peut réserver avec une coiffeuse précise ?','Oui. On ajoute le choix de la personne entre la prestation et l’heure.'),
      ('Comment éviter les rendez-vous oubliés ?','On peut prévoir un message de rappel la veille. L’envoi par mail est simple à mettre en place, le SMS a un petit coût par message que je vous annonce avant.'),
      ('Je n’ai qu’Instagram, ça ne suffit pas ?','Instagram montre votre travail à ceux qui vous suivent déjà. Une personne qui tape « coiffeur près de moi » sur Google cherche une adresse, un prix et une heure libre.')]),

 dict(slug='site-internet-boulangerie', id='boulangerie', img='boulangerie', lien='Boulangerie', demo='Fournil Lemaire', fond='#FFF7EA',
  titre='Création de site internet pour boulangerie en Île-de-France | Elies.dev',
  desc='Un site pour votre boulangerie : horaires à jour, heures des fournées et commande à retirer en boutique. 490 € en vitrine, 890 € avec la commande.',
  h1='Le site de votre boulangerie, avec l’heure des fournées',
  lead='Vos horaires justes, le pain du jour, et les gâteaux du dimanche commandés sans appeler pendant le coup de feu de midi.',
  cta='Parler de ma boulangerie',
  alt='Site de démonstration Fournil Lemaire sur téléphone : photo de pains, statut ouvert, bouton commander et carte du jour',
  t1='À quoi sert un site quand on a déjà la queue devant la porte',
  l1=[('Prendre les commandes de fêtes','Galettes, bûches, pièces montées : le client choisit le nombre de parts et le jour de retrait, et vous avez une liste écrite.'),
      ('Annoncer les fermetures','Le lundi, les ponts, les trois semaines d’août. Une seule page à jour, que Google lit aussi.'),
      ('Remplir la fin de matinée','Quand on sait que les baguettes sortent à 11h30, on passe à 11h35.'),
      ('Faire connaître le reste','Sandwichs, plateaux pour les bureaux, pains spéciaux du week-end : ce que les passants ne voient pas depuis le trottoir.')],
  m=[('La commande se retire en boutique','Le client met deux traditions et une tarte dans son panier, choisit son heure, et paie en venant. Vous préparez le sachet.','Carte du jour de la démo avec baguette et pain de campagne'),
     ('« Quand c’est chaud »','Un petit tableau avec vos heures de cuisson. Le site met en avant la prochaine fournée tout seul.','Tableau des fournées : 7h, 9h, 11h30, 16h30')],
  prix=('490 €','pour commencer','Le site vitrine suffit à beaucoup de boulangeries : horaires, fournées, spécialités, plan et bouton d’appel. Comptez 890 € si vous voulez prendre des commandes en ligne.'),
  pret=['Vos horaires et vos heures de cuisson','La liste de vos pains et gâteaux, avec les prix','Vos délais pour les commandes spéciales','Des photos de la vitrine, un matin'],
  qa=[('Je me lève à 3 heures, je n’ai pas le temps de m’en occuper.','Je passe vous voir un quart d’heure à l’heure qui vous arrange, ou on fait tout par mail. J’écris les textes et je vous montre la maquette sur votre téléphone.'),
      ('Le client paie en ligne ?','Par défaut, il paie en boutique. Pour les grosses commandes, on peut ajouter un paiement par carte : le service de paiement prend alors ses frais, et rien ne passe par moi.'),
      ('Je peux bloquer les commandes après une certaine heure ?','Oui. Par exemple, plus de commande pour le lendemain après 18 heures, ou 48 heures de délai pour un gâteau d’anniversaire.'),
      ('Et si je suis en rupture ?','Un produit se retire de la page en quelques secondes depuis votre téléphone.')]),

 dict(slug='site-internet-artisan', id='plombier', img='plombier', lien='Artisan', demo='Roussel Plomberie', fond='#F1F6FC',
  titre='Création de site internet pour artisan en Île-de-France | Elies.dev',
  desc='Plombier, électricien, couvreur, peintre : un site clair avec vos tarifs, vos chantiers et une vraie demande de devis. Prix fixe, dès 490 €, sans abonnement imposé.',
  h1='Un site d’artisan clair, avec vos tarifs et vos demandes de devis',
  lead='Plombier, électricien, couvreur, peintre, paysagiste : le client vérifie que vous êtes sérieux, voit ce que vous faites et vous laisse sa demande pendant que vous êtes sur un chantier.',
  cta='Parler de mon activité',
  alt='Site de démonstration Roussel Plomberie sur téléphone : bouton appeler, bouton intervention et liste de tarifs',
  t1='Ce qui rassure avant d’appeler un artisan',
  l1=[('Vos chantiers','Des photos avant et après, avec le type de travaux. Un seul vrai chantier parle mieux que dix images achetées.'),
      ('Un ordre de prix','« Dès 89 € » ou « devis gratuit » : le client sait à quoi s’attendre, et vous recevez moins d’appels pour rien.'),
      ('Vos garanties','SIRET, assurance décennale, labels : ce que les clients demandent au téléphone est écrit sur la page.'),
      ('Votre zone','Les départements où vous vous déplacez, et ceux où vous n’allez pas.')],
  m=[('Une demande utile','Le client choisit le type d’intervention et un créneau. Vous rappelez en sachant déjà s’il s’agit d’une fuite ou d’une salle de bain complète.','Liste des interventions avec prix dès 89 euros et devis gratuit'),
     ('Un conseil en attendant','En cas de fuite, le site dit d’abord de couper l’eau, et où. Le client vous fait confiance avant même de vous avoir eu.','Conseil affiché en cas de fuite : couper l’eau')],
  prix=('490 €','pour la plupart des artisans','Présentation, tarifs, photos de chantiers, bouton d’appel et formulaire de demande. La prise de rendez-vous en ligne fait passer le prix à 890 €.'),
  pret=['Cinq photos de chantiers, même prises au téléphone','Votre SIRET et votre attestation d’assurance','Vos interventions les plus courantes','Les départements où vous travaillez'],
  qa=[('Je paie déjà un abonnement pour mon site actuel.','Regardez d’abord à qui appartient le nom de domaine, et la durée de votre contrat. S’il est à vous, je peux refaire le site à la même adresse, pour le même prix qu’un site neuf.'),
      ('Je n’ai pas de belles photos.','Une photo nette prise au téléphone en fin de chantier convient. Je les recadre et je règle la lumière.'),
      ('Le bouche-à-oreille me suffit, pourquoi un site ?','Une personne à qui on vous recommande tape souvent votre nom sur Google avant d’appeler. Le site confirme ce qu’on lui a dit, avec votre numéro juste à côté.'),
      ('Je vais recevoir des demandes hors de ma zone ?','Le formulaire peut demander le code postal. Votre zone est affichée avant, donc la plupart des gens s’arrêtent là.')]),

 dict(slug='site-internet-fleuriste', id='fleuriste', img='fleuriste', lien='Fleuriste', demo='Pétale Sauvage', fond='#F7F3EC',
  titre='Création de site internet pour fleuriste en Île-de-France | Elies.dev',
  desc='Un site de fleuriste avec vos bouquets, la livraison et l’aide au choix selon l’occasion. 890 € avec la commande en ligne, sans commission sur vos ventes.',
  h1='Le site de votre boutique de fleurs, pour commander un bouquet à distance',
  lead='Celui qui veut envoyer des fleurs à sa mère habite souvent loin de chez vous. Avec un site, il commande à la fleuriste du quartier : vous.',
  cta='Parler de ma boutique',
  alt='Site de démonstration Pétale Sauvage sur téléphone : photos de la boutique, bouton livrer et bouquets avec leurs prix',
  t1='Ce qui change quand la commande passe par votre site',
  l1=[('Vous gardez votre bouquet','Le client voit vos compositions, avec vos fleurs et vos prix.'),
      ('La carte est bien écrite','Il tape son message lui-même. Fini les prénoms épelés au téléphone.'),
      ('L’adresse est complète','Étage, code, numéro du destinataire : le formulaire demande tout avant de valider.'),
      ('Les jours de rush sont cadrés','Pour la fête des mères, vous fixez une heure limite et un nombre de livraisons.')],
  m=[('« C’est pour quelle occasion ? »','Un anniversaire, un merci, une crémaillère : la plupart des gens hésitent. Le site leur propose un bouquet, avec son prix et le bouton pour l’ajouter.','Aide au choix d’un bouquet pour dire merci'),
     ('Livré le jour même, si c’est dans les temps','« Commandé avant 14h, livré aujourd’hui. » La règle est affichée avant le panier, et c’est vous qui choisissez l’heure.','Boutique de la démo avec bouquets et mention de livraison')],
  prix=('890 €','avec la commande et la livraison','Si vous préférez que tout se passe en boutique ou au téléphone, le site vitrine à 490 € montre vos bouquets, vos horaires et votre adresse.'),
  pret=['Cinq à dix bouquets photographiés, avec un prix','Votre zone de livraison et vos frais','L’heure limite pour livrer le jour même','Vos services à part : mariages, deuil, abonnements'],
  qa=[('Mes fleurs changent tout le temps, les photos seront fausses.','On vend des styles et des tailles : « Bouquet du moment, 35 € ». Une phrase précise que la composition suit l’arrivage.'),
      ('Je suis dans un réseau de transmission florale, je peux garder les deux ?','En général oui, mais relisez votre contrat. Les commandes prises sur votre site sont les vôtres, et je ne prends pas de commission dessus.'),
      ('Le paiement se fait en ligne ?','Pour une livraison, c’est préférable. On passe par un service de paiement reconnu : il prend ses frais, par exemple 1,5 % + 0,25 € chez Stripe pour une carte européenne courante, et l’argent arrive sur votre compte.'),
      ('Je peux présenter les mariages et les deuils ?','Oui, chacun a sa page dans la formule à 890 €, avec un formulaire adapté et un ton différent.')]),
]

e = lambda s: html.escape(s, quote=False)
a = lambda s: html.escape(s)
def typo(s): return re.sub(r' ([?!:;»])', '\u00a0\\1', s).replace('« ', '«\u00a0').replace(' €', '\u00a0€').replace(' %', '\u00a0%')
def dims(n):
    w, h = Image.open(f'{RACINE}/img/metier-{n}.webp').size
    return f'width="{w}" height="{h}"'

index = open(f'{RACINE}/index.html', encoding='utf-8').read()
LOGO = re.search(r'<a class="brand".*?</a>', index, re.S).group(0).replace('href="#haut"', 'href="/"')
PIED = re.search(r'<footer class="band">.*?</footer>', index, re.S).group(0)
PHOTO = None

CSS = open(f'{RACINE}/outils/metiers.css', encoding='utf-8').read()

def page(p):
    t = lambda s: e(typo(s))
    url = SITE + p['slug']
    clair = p['fond'] != '#0E1412'
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Service", "name": p['titre'].split(' | ')[0], "description": p['desc'], "url": url, "areaServed": {"@type": "AdministrativeArea", "name": "Île-de-France"}, "provider": {"@type": "ProfessionalService", "name": "Elies.dev", "url": SITE}, "offers": [{"@type": "Offer", "name": "Site vitrine", "price": "490", "priceCurrency": "EUR"}, {"@type": "Offer", "name": "Site avec réservation ou commande", "price": "890", "priceCurrency": "EUR"}]},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Elies.dev", "item": SITE}, {"@type": "ListItem", "position": 2, "name": p['lien'], "item": url}]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in p['qa']]}]}
    contact = f"/?metier={p['id']}#contact"
    demo = f"/#demo-{p['id']}"
    autres = ''.join(f'<a href="/{o["slug"]}">{e(o["lien"])}</a>' for o in PAGES if o is not p)
    m = ''.join(f'''<div class="mo"><div class="mi" style="background:{p['fond']}"><img src="/img/metier-{p['img']}-{k+1}.webp" {dims(p['img']+'-'+str(k+1))} alt="{a(typo(alt))}" loading="lazy" decoding="async"></div><div><h3>{t(h)}</h3><p>{t(x)}</p></div></div>''' for k, (h, x, alt) in enumerate(p['m']))
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p['titre'])}</title>
<meta name="description" content="{a(p['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#060B1A">
<link rel="canonical" href="{url}">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{a(p['h1'])}">
<meta property="og:description" content="{a(p['desc'])}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Elies.dev">
<meta property="og:image" content="{SITE}og-2.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{CSS}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False).replace('<', chr(92)+'u003c')}</script>
</head>
<body>
<a class="skip" href="#haut">Aller au contenu</a>
<header class="top"><div class="wrap">{LOGO}<nav aria-label="Principal"><a href="/#travaux">Réalisations</a><a href="/#tarifs">Tarifs</a></nav><a class="btn" href="{contact}">Me contacter</a></div></header>
<main id="haut">
<section class="hero"><div class="wrap hg">
<div class="ht"><p class="who"><a href="/">Elies.dev</a>, sites pour commerces en Île-de-France</p><h1>{t(p['h1'])}</h1><p class="lead">{t(p['lead'])}</p><div class="ctas"><a class="btn" href="{demo}">Essayer la démo</a><a class="btn ghost" href="{contact}">{t(p['cta'])}</a></div><p class="im">{e(p['demo'])} est un commerce imaginaire. Le site, lui, fonctionne : chaque bouton répond.</p></div>
<a class="ph" href="{demo}" tabindex="-1"><img src="/img/metier-{p['img']}.webp" {dims(p['img'])} alt="{a(typo(p['alt']))}" fetchpriority="high"></a>
</div></section>
<section class="cl"><div class="wrap"><h2>{t(p['t1'])}</h2><div class="l1">{''.join(f'<div><h3>{t(h)}</h3><p>{t(x)}</p></div>' for h, x in p['l1'])}</div></div></section>
<section class="cl suite"><div class="wrap">{m}<p class="dc"><a class="btn" href="{demo}">Essayer la démo {e(p['demo'])}</a></p></div></section>
<section class="px"><div class="wrap pg"><div><p class="big">{t(p['prix'][0])}</p><p class="bs">{t(p['prix'][1])}</p></div><div><h2>Le prix, annoncé avant de commencer</h2><p>{t(p['prix'][2])}</p><p>{t('Nom de domaine et hébergement sont compris la première année. Vous payez la moitié au départ, le reste à la mise en ligne.')}</p><a class="lk" href="/#tarifs">Voir le détail des tarifs</a></div></div></section>
<section class="cl"><div class="wrap deux"><div><h2>Ce que je vous demande</h2><ul class="pr">{''.join(f'<li>{t(x)}</li>' for x in p['pret'])}</ul></div><div><h2>Ensuite, je m’en occupe</h2><p>{t('Je vous montre une maquette sur votre téléphone en 3 jours. Vous me dites ce qui ne va pas, je corrige. La mise en ligne prend en général une semaine, avec votre fiche Google reliée au site si vous en avez une.')}</p><p>Je suis seul à travailler sur votre site, et c’est moi qui vous réponds.</p></div></div></section>
<section class="qa"><div class="wrap qg"><h2>Vos questions</h2><div>{''.join(f'<details{" open" if k == 0 else ""}><summary>{t(q)}</summary><p>{t(r)}</p></details>' for k, (q, r) in enumerate(p['qa']))}</div></div></section>
<section class="cl fin"><div class="wrap"><h2>On regarde ensemble ?</h2><p>{t('Laissez votre numéro ou votre mail, je vous réponds le jour même. La première visite est gratuite, partout en Île-de-France.')}</p><a class="btn" href="{contact}">{t(p['cta'])}</a><nav class="au" aria-label="Autres métiers"><span>Autres métiers</span>{autres}</nav></div></section>
</main>
{PIED}
</body>
</html>
'''

for p in PAGES:
    open(f"{RACINE}/{p['slug']}.html", 'w', encoding='utf-8').write(page(p))
urls = ''.join(f"  <url>\n    <loc>{SITE}{s}</loc>\n    <lastmod>{JOUR}</lastmod>\n  </url>\n" for s in [''] + [p['slug'] for p in PAGES])
open(f'{RACINE}/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
print('ok', [len(p['titre']) for p in PAGES], [len(p['desc']) for p in PAGES])
