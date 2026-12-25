import type { Idioma } from './config.ts';

/** Cadenas de interfaz. El contenido editorial vive en el CMS, no aqui. */
export const UI = {
  'nav.coches':      { es: 'Porsche en venta', en: 'Porsche for sale', fr: 'Porsche à vendre', it: 'Porsche in vendita', de: 'Porsche kaufen', ca: 'Porsche en venda' },
  'nav.taller':      { es: 'Taller', en: 'Workshop', fr: 'Atelier', it: 'Officina', de: 'Werkstatt', ca: 'Taller' },
  'nav.servicios':   { es: 'Servicios', en: 'Services', fr: 'Services', it: 'Servizi', de: 'Leistungen', ca: 'Serveis' },
  'nav.tarifas':     { es: 'Tarifas', en: 'Pricing', fr: 'Tarifs', it: 'Tariffe', de: 'Preise', ca: 'Tarifes' },
  'nav.magazine':    { es: 'Magazine', en: 'Magazine', fr: 'Magazine', it: 'Magazine', de: 'Magazine', ca: 'Magazine' },
  'nav.herramientas': { es: 'Herramientas', en: 'Tools', fr: 'Outils', it: 'Strumenti', de: 'Werkzeuge', ca: 'Eines' },
  'nav.nosotros':    { es: 'Nosotros', en: 'About', fr: 'À propos', it: 'Chi siamo', de: 'Über uns', ca: 'Nosaltres' },
  'nav.contacto':    { es: 'Contacto', en: 'Contact', fr: 'Contact', it: 'Contatti', de: 'Kontakt', ca: 'Contacte' },

  'a11y.saltar':     { es: 'Saltar al contenido', en: 'Skip to content', fr: 'Aller au contenu', it: 'Vai al contenuto', de: 'Zum Inhalt springen', ca: 'Salta al contingut' },
  'a11y.galeria':    { es: 'Galería de fotografías', en: 'Photo gallery', fr: 'Galerie photo', it: 'Galleria fotografica', de: 'Fotogalerie', ca: 'Galeria de fotografies' },
  'a11y.anterior':   { es: 'Foto anterior', en: 'Previous photo', fr: 'Photo précédente', it: 'Foto precedente', de: 'Vorheriges Foto', ca: 'Foto anterior' },
  'a11y.siguiente':  { es: 'Foto siguiente', en: 'Next photo', fr: 'Photo suivante', it: 'Foto successiva', de: 'Nächstes Foto', ca: 'Foto següent' },
  'a11y.irFoto':     { es: 'Ir a la foto', en: 'Go to photo', fr: 'Aller à la photo', it: 'Vai alla foto', de: 'Zum Foto', ca: 'Ves a la foto' },
  'a11y.idioma':     { es: 'Cambiar idioma', en: 'Change language', fr: 'Changer de langue', it: 'Cambia lingua', de: 'Sprache wechseln', ca: 'Canvia idioma' },

  'scroll':          { es: 'Desliza', en: 'Scroll', fr: 'Défiler', it: 'Scorri', de: 'Scrollen', ca: 'Llisca' },
  'precio':          { es: 'Precio', en: 'Price', fr: 'Prix', it: 'Prezzo', de: 'Preis', ca: 'Preu' },
  'estado.disponible': { es: 'Disponible', en: 'Available', fr: 'Disponible', it: 'Disponibile', de: 'Verfügbar', ca: 'Disponible' },
  'estado.reservado':  { es: 'Reservado', en: 'Reserved', fr: 'Réservé', it: 'Riservato', de: 'Reserviert', ca: 'Reservat' },
  'estado.vendido':    { es: 'Vendido', en: 'Sold', fr: 'Vendu', it: 'Venduta', de: 'Verkauft', ca: 'Venut' },
  'cta.info':        { es: 'Más información', en: 'Enquire', fr: 'Plus d’informations', it: 'Maggiori informazioni', de: 'Mehr erfahren', ca: 'Més informació' },
  'cta.interesa':    { es: 'Me interesa', en: 'I’m interested', fr: 'Ça m’intéresse', it: 'Mi interessa', de: 'Ich habe Interesse', ca: 'M’interessa' },
  'cta.llamar':      { es: 'Llamar', en: 'Call', fr: 'Appeler', it: 'Chiama', de: 'Anrufen', ca: 'Trucar' },
  'cta.ficha':       { es: 'Ver ficha', en: 'View details', fr: 'Voir la fiche', it: 'Vedi scheda', de: 'Details ansehen', ca: 'Veure fitxa' },

  'post.fecha':      { es: 'Fecha', en: 'Date', fr: 'Date', it: 'Data', de: 'Datum', ca: 'Data' },
  'post.seccion':    { es: 'Sección', en: 'Section', fr: 'Rubrique', it: 'Sezione', de: 'Rubrik', ca: 'Secció' },
  'post.texto':      { es: 'Texto', en: 'Words', fr: 'Texte', it: 'Testo', de: 'Text', ca: 'Text' },
  'post.volver':     { es: 'Volver al Magazine', en: 'Back to Magazine', fr: 'Retour au Magazine', it: 'Torna al Magazine', de: 'Zurück zum Magazine', ca: 'Torna al Magazine' },

  'pie.legal':       { es: 'Aviso legal', en: 'Legal notice', fr: 'Mentions légales', it: 'Note legali', de: 'Impressum', ca: 'Avis legal' },
  'pie.privacidad':  { es: 'Privacidad', en: 'Privacy', fr: 'Confidentialité', it: 'Privacy', de: 'Datenschutz', ca: 'Privacitat' },
  'pie.cookies':     { es: 'Cookies', en: 'Cookies', fr: 'Cookies', it: 'Cookie', de: 'Cookies', ca: 'Cookies' },
  'pie.idioma': { es: 'Idioma', en: 'Language', fr: 'Langue', it: 'Lingua', de: 'Sprache', ca: 'Idioma' },
  'pie.configurarCookies': { es: 'Configurar cookies', en: 'Cookie settings', fr: 'Paramètres des cookies', it: 'Impostazioni cookie', de: 'Cookie-Einstellungen', ca: 'Configura les galetes' },

  'catalogo.titulo': {
    es: 'Porsche en venta: segunda mano y colección · Valentín Motors',
    en: 'Collector Porsche for sale · Valentín Motors',
    fr: 'Porsche de collection à vendre · Valentín Motors',
    it: 'Porsche da collezione in vendita · Valentín Motors',
    de: 'Sammler-Porsche zu verkaufen · Valentín Motors',
    ca: 'Porsche de col·lecció en venda · Valentín Motors' },
  'catalogo.descripcion': {
    es: 'Selección de Porsche verificados por un especialista independiente desde 1979. Cada coche con historial documentado y 12 meses de garantía.',
    en: 'A selection of Porsche vetted by an independent specialist since 1979. Every car with documented history and a 12-month warranty.',
    fr: 'Une sélection de Porsche vérifiées par un spécialiste indépendant depuis 1979. Chaque voiture avec historique documenté et douze mois de garantie.',
    it: 'Una selezione di Porsche verificate da uno specialista indipendente dal 1979. Ogni vettura con storia documentata e dodici mesi di garanzia.',
    de: 'Eine Auswahl von Porsche, geprüft von einem freien Spezialisten seit 1979. Jedes Fahrzeug mit dokumentierter Historie und zwölf Monaten Garantie.',
    ca: 'Selecció de Porsche verificats per un especialista independent des de 1979. Cada cotxe amb historial documentat i dotze mesos de garantia.' },

  'cookies.titulo':  { es: 'Cookies', en: 'Cookies', fr: 'Cookies', it: 'Cookie', de: 'Cookies', ca: 'Galetes' },
  'cookies.texto': {
    es: 'Usamos analítica sin cookies para saber qué páginas se leen. Si aceptas, añadimos Google Analytics para entender mejor de dónde llegas.',
    en: 'We use cookieless analytics to see which pages get read. If you accept, we add Google Analytics to better understand where you come from.',
    fr: 'Nous utilisons une analyse sans cookies pour savoir quelles pages sont lues. Si vous acceptez, nous ajoutons Google Analytics pour mieux comprendre d’où vous venez.',
    it: 'Usiamo analisi senza cookie per sapere quali pagine vengono lette. Se accetta, aggiungiamo Google Analytics per capire meglio da dove arriva.',
    de: 'Wir nutzen eine Analyse ohne Cookies, um zu sehen, welche Seiten gelesen werden. Wenn Sie zustimmen, ergänzen wir Google Analytics, um besser zu verstehen, woher Sie kommen.',
    ca: 'Fem servir analítica sense galetes per saber quines pàgines es llegeixen. Si ho acceptes, hi afegim Google Analytics per entendre millor d’on arribes.' },
  'cookies.aceptar':  { es: 'Aceptar', en: 'Accept', fr: 'Accepter', it: 'Accetto', de: 'Zustimmen', ca: 'Accepta' },
  'cookies.rechazar': { es: 'Solo lo necesario', en: 'Essential only', fr: 'Strictement nécessaire', it: 'Solo il necessario', de: 'Nur das Nötige', ca: 'Només el necessari' },
  'cookies.masInfo':  { es: 'Política de cookies', en: 'Cookie policy', fr: 'Politique de cookies', it: 'Informativa cookie', de: 'Cookie-Richtlinie', ca: 'Política de galetes' },

  'vendido.explicacion': {
    es: 'Este Porsche ya se ha vendido. Mantenemos su página porque forma parte del stock que ha pasado por nuestras manos, y porque quien buscaba este modelo merece encontrar algo mejor que un error.',
    en: 'This Porsche has been sold. We keep its page because it is part of the stock that has passed through our hands, and because anyone searching for this model deserves to find something better than an error.',
    fr: 'Cette Porsche a été vendue. Nous conservons sa page parce qu’elle fait partie des voitures passées entre nos mains, et parce que celui qui cherchait ce modèle mérite mieux qu’une page d’erreur.',
    it: 'Questa Porsche è stata venduta. Manteniamo la sua pagina perché fa parte delle vetture passate per le nostre mani, e perché chi cercava questo modello merita qualcosa di meglio di un errore.',
    de: 'Dieser Porsche ist verkauft. Wir behalten seine Seite, weil er zu den Fahrzeugen gehört, die durch unsere Hände gegangen sind, und weil, wer dieses Modell sucht, Besseres verdient als eine Fehlerseite.',
    ca: 'Aquest Porsche ja s’ha venut. Mantenim la seva pàgina perquè forma part de l’estoc que ha passat per les nostres mans, i perquè qui buscava aquest model mereix trobar alguna cosa millor que un error.' },
  'vendido.avisame': {
    es: 'Avísame si entra uno similar', en: 'Tell me if a similar one comes in',
    fr: 'Prévenez-moi si une similaire arrive', it: 'Avvisatemi se ne arriva una simile',
    de: 'Benachrichtigen Sie mich bei einem ähnlichen', ca: 'Avisa’m si n’entra un de similar' },
  'vendido.verStock': {
    es: 'Ver los Porsche disponibles', en: 'See available Porsche',
    fr: 'Voir les Porsche disponibles', it: 'Vedi le Porsche disponibili',
    de: 'Verfügbare Porsche ansehen', ca: 'Veure els Porsche disponibles' },

  // --- Formulario de contacto ---
  'form.titulo': {
    es: 'Escríbenos', en: 'Write to us', fr: 'Écrivez-nous',
    it: 'Scrivici', de: 'Schreiben Sie uns', ca: 'Escriu-nos' },
  'form.intro': {
    es: 'Cuéntanos qué necesitas',
    en: 'Tell us what you need',
    fr: 'Dites-nous ce dont vous avez besoin',
    it: 'Ci dica di cosa ha bisogno',
    de: 'Sagen Sie uns, was Sie brauchen',
    ca: 'Explica’ns què necessites' },
  'form.nombre': {
    es: 'Nombre', en: 'Name', fr: 'Nom', it: 'Nome', de: 'Name', ca: 'Nom' },
  'form.email': {
    es: 'Email', en: 'Email', fr: 'E-mail', it: 'Email', de: 'E-Mail', ca: 'Correu' },
  'form.telefono': {
    es: 'Teléfono', en: 'Phone', fr: 'Téléphone', it: 'Telefono', de: 'Telefon', ca: 'Telèfon' },
  'form.opcional': {
    es: 'opcional', en: 'optional', fr: 'facultatif', it: 'facoltativo', de: 'optional', ca: 'opcional' },
  'form.asunto': {
    es: 'Motivo', en: 'Subject', fr: 'Motif', it: 'Motivo', de: 'Anliegen', ca: 'Motiu' },
  'form.asunto.taller': {
    es: 'Cita de taller', en: 'Workshop appointment', fr: 'Rendez-vous atelier',
    it: 'Appuntamento in officina', de: 'Werkstatttermin', ca: 'Cita de taller' },
  'form.asunto.compra': {
    es: 'Comprar un Porsche', en: 'Buying a Porsche', fr: 'Acheter une Porsche',
    it: 'Comprare una Porsche', de: 'Einen Porsche kaufen', ca: 'Comprar un Porsche' },
  'form.asunto.venta': {
    es: 'Vender mi Porsche', en: 'Selling my Porsche', fr: 'Vendre ma Porsche',
    it: 'Vendere la mia Porsche', de: 'Meinen Porsche verkaufen', ca: 'Vendre el meu Porsche' },
  'form.asunto.restauracion': {
    es: 'Restauración', en: 'Restoration', fr: 'Restauration',
    it: 'Restauro', de: 'Restaurierung', ca: 'Restauració' },
  'form.asunto.otro': {
    es: 'Otro', en: 'Other', fr: 'Autre', it: 'Altro', de: 'Sonstiges', ca: 'Altre' },
  'form.modelo': {
    es: 'Tu Porsche', en: 'Your Porsche', fr: 'Votre Porsche',
    it: 'La sua Porsche', de: 'Ihr Porsche', ca: 'El teu Porsche' },
  'form.modelo.ayuda': {
    es: 'Modelo y año. Por ejemplo: 997 Carrera S, 2006',
    en: 'Model and year. For example: 997 Carrera S, 2006',
    fr: 'Modèle et année. Par exemple : 997 Carrera S, 2006',
    it: 'Modello e anno. Per esempio: 997 Carrera S, 2006',
    de: 'Modell und Baujahr. Zum Beispiel: 997 Carrera S, 2006',
    ca: 'Model i any. Per exemple: 997 Carrera S, 2006' },
  'form.centro': {
    es: 'Centro', en: 'Location', fr: 'Centre', it: 'Sede', de: 'Standort', ca: 'Centre' },
  'form.centro.cualquiera': {
    es: 'Me da igual', en: 'No preference', fr: 'Peu importe',
    it: 'Indifferente', de: 'Egal', ca: 'M’és igual' },
  'form.mensaje': {
    es: 'Mensaje', en: 'Message', fr: 'Message', it: 'Messaggio', de: 'Nachricht', ca: 'Missatge' },
  'form.rgpd': {
    es: 'He leído y acepto la',
    en: 'I have read and accept the',
    fr: 'J’ai lu et j’accepte la',
    it: 'Ho letto e accetto l’',
    de: 'Ich habe die Datenschutzerklärung gelesen und akzeptiere sie',
    ca: 'He llegit i accepto la' },
  'form.rgpd.enlace': {
    es: 'política de privacidad', en: 'privacy policy', fr: 'politique de confidentialité',
    it: 'informativa sulla privacy', de: 'Datenschutzerklärung', ca: 'política de privacitat' },
  'form.enviar': {
    es: 'Enviar', en: 'Send', fr: 'Envoyer', it: 'Invia', de: 'Senden', ca: 'Envia' },
  'form.enviando': {
    es: 'Enviando', en: 'Sending', fr: 'Envoi', it: 'Invio', de: 'Wird gesendet', ca: 'Enviant' },
  'form.ok': {
    es: 'Mensaje recibido. Te contestamos en breve.',
    en: 'Message received. We will reply shortly.',
    fr: 'Message reçu. Nous vous répondons sous peu.',
    it: 'Messaggio ricevuto. Le risponderemo a breve.',
    de: 'Nachricht erhalten. Wir melden uns in Kürze.',
    ca: 'Missatge rebut. Et contestem ben aviat.' },
  'form.error': {
    es: 'No hemos podido enviar el mensaje. Escríbenos a info@valentinmotors.es o llámanos al 933 479 856.',
    en: 'We could not send the message. Write to info@valentinmotors.es or call +34 933 479 856.',
    fr: 'Nous n’avons pas pu envoyer le message. Écrivez à info@valentinmotors.es ou appelez le +34 933 479 856.',
    it: 'Non siamo riusciti a inviare il messaggio. Scriva a info@valentinmotors.es o chiami il +34 933 479 856.',
    de: 'Die Nachricht konnte nicht gesendet werden. Schreiben Sie an info@valentinmotors.es oder rufen Sie +34 933 479 856 an.',
    ca: 'No hem pogut enviar el missatge. Escriu-nos a info@valentinmotors.es o truca al 933 479 856.' },
  'form.faltan': {
    es: 'Revisa los campos marcados.', en: 'Please check the highlighted fields.',
    fr: 'Vérifiez les champs signalés.', it: 'Controlli i campi segnalati.',
    de: 'Bitte prüfen Sie die markierten Felder.', ca: 'Revisa els camps marcats.' },
  'form.interes': {
    es: 'Me interesa este Porsche', en: 'I am interested in this Porsche',
    fr: 'Cette Porsche m’intéresse', it: 'Mi interessa questa Porsche',
    de: 'Ich interessiere mich für diesen Porsche', ca: 'M’interessa aquest Porsche' },

  // --- Landings por generacion (997, 996, 992...) ---
  'generacion.unidad':   { es: 'unidad', en: 'car', fr: 'voiture', it: 'vettura', de: 'Fahrzeug', ca: 'unitat' },
  'generacion.unidades': { es: 'unidades', en: 'cars', fr: 'voitures', it: 'vetture', de: 'Fahrzeuge', ca: 'unitats' },
  'generacion.ninguna':  { es: 'sin unidades ahora', en: 'none in stock now', fr: 'aucune en stock', it: 'nessuna in stock', de: 'derzeit keins', ca: 'sense unitats ara' },
  'generacion.vacio': {
    es: 'De momento no tenemos ningún {gen} en venta. Déjanos tus datos y te avisamos cuando entre una unidad.',
    en: 'We have no {gen} for sale at the moment. Leave us your details and we will let you know when one comes in.',
    fr: 'Nous n’avons aucune {gen} à vendre pour le moment. Laissez-nous vos coordonnées et nous vous préviendrons dès qu’une arrive.',
    it: 'Al momento non abbiamo nessuna {gen} in vendita. Ci lasci i suoi dati e la avviseremo quando ne arriva una.',
    de: 'Derzeit haben wir keinen {gen} zum Verkauf. Hinterlassen Sie uns Ihre Daten und wir melden uns, sobald einer hereinkommt.',
    ca: 'De moment no tenim cap {gen} en venda. Deixa’ns les teves dades i t’avisem quan n’entri una unitat.' },
  'generacion.enVenta': {
    es: '{gen} en venta', en: '{gen} for sale', fr: '{gen} à vendre',
    it: '{gen} in vendita', de: '{gen} zu verkaufen', ca: '{gen} en venda' },
  'generacion.guia': {
    es: 'Guía de compra', en: 'Buying guide', fr: 'Guide d’achat',
    it: 'Guida all’acquisto', de: 'Kaufberatung', ca: 'Guia de compra' },
  'generacion.avisame': {
    es: 'Avísame cuando entre un {gen}', en: 'Tell me when a {gen} comes in',
    fr: 'Prévenez-moi quand une {gen} arrive', it: 'Avvisatemi quando arriva una {gen}',
    de: 'Benachrichtigen Sie mich bei einem {gen}', ca: 'Avisa’m quan entri un {gen}' },
  'generacion.vendidos': {
    es: '{gen} que han pasado por Valentín Motors', en: '{gen} sold by Valentín Motors',
    fr: '{gen} vendues par Valentín Motors', it: '{gen} vendute da Valentín Motors',
    de: 'Von Valentín Motors verkaufte {gen}', ca: '{gen} que han passat per Valentín Motors' },
  'generacion.otras': {
    es: 'Otras generaciones', en: 'Other generations', fr: 'Autres générations',
    it: 'Altre generazioni', de: 'Andere Generationen', ca: 'Altres generacions' },
  'generacion.formTitulo': {
    es: 'Te avisamos cuando entre un {gen}', en: 'We will tell you when a {gen} comes in',
    fr: 'Nous vous prévenons quand une {gen} arrive', it: 'La avvisiamo quando arriva una {gen}',
    de: 'Wir melden uns, sobald ein {gen} hereinkommt', ca: 'T’avisem quan entri un {gen}' },
  'generacion.formIntro': {
    es: 'Dinos qué versión, cambio o color buscas y te escribimos en cuanto tengamos una unidad que encaje. Sin listas de correo: un mensaje cuando haya coche.',
    en: 'Tell us which version, gearbox or colour you are after and we will write to you as soon as we have a matching car. No mailing lists: one message when there is a car.',
    fr: 'Dites-nous quelle version, boîte ou couleur vous cherchez et nous vous écrirons dès qu’une voiture correspond. Pas de liste de diffusion : un message quand il y a une voiture.',
    it: 'Ci dica quale versione, cambio o colore cerca e le scriveremo appena avremo una vettura adatta. Nessuna mailing list: un messaggio quando c’è l’auto.',
    de: 'Sagen Sie uns, welche Version, welches Getriebe oder welche Farbe Sie suchen, und wir schreiben Ihnen, sobald ein passendes Fahrzeug da ist. Kein Verteiler: eine Nachricht, wenn es ein Auto gibt.',
    ca: 'Digues-nos quina versió, canvi o color busques i t’escrivim quan tinguem una unitat que encaixi. Sense llistes de correu: un missatge quan hi hagi cotxe.' },
  'form.busco': {
    es: 'Busco un {que}. Avisadme cuando entre una unidad.',
    en: 'I am looking for a {que}. Please let me know when one comes in.',
    fr: 'Je cherche une {que}. Prévenez-moi quand une voiture arrive.',
    it: 'Cerco una {que}. Avvisatemi quando ne arriva una.',
    de: 'Ich suche einen {que}. Bitte informieren Sie mich, sobald einer hereinkommt.',
    ca: 'Busco un {que}. Aviseu-me quan n’entri una unitat.' },
  'vende.formTitulo': {
    es: 'Cuéntanos qué Porsche quieres vender', en: 'Tell us which Porsche you want to sell',
    fr: 'Dites-nous quelle Porsche vous voulez vendre', it: 'Ci dica quale Porsche vuole vendere',
    de: 'Sagen Sie uns, welchen Porsche Sie verkaufen möchten', ca: 'Explica’ns quin Porsche vols vendre' },
  'vende.formIntro': {
    es: 'Modelo, año, kilómetros y estado. Te hacemos una propuesta sin compromiso.',
    en: 'Model, year, mileage and condition. We will make you a no-obligation proposal.',
    fr: 'Modèle, année, kilométrage et état. Nous vous faisons une proposition sans engagement.',
    it: 'Modello, anno, chilometri e condizioni. Le facciamo una proposta senza impegno.',
    de: 'Modell, Baujahr, Kilometerstand und Zustand. Wir machen Ihnen ein unverbindliches Angebot.',
    ca: 'Model, any, quilòmetres i estat. Et fem una proposta sense compromís.' },
  'pie.fam.911':      { es: '911', en: '911', fr: '911', it: '911', de: '911', ca: '911' },
  'pie.fam.boxster':  { es: 'Boxster y Cayman', en: 'Boxster and Cayman', fr: 'Boxster et Cayman', it: 'Boxster e Cayman', de: 'Boxster und Cayman', ca: 'Boxster i Cayman' },
  'pie.fam.transaxle': { es: 'Transaxle', en: 'Transaxle', fr: 'Transaxle', it: 'Transaxle', de: 'Transaxle', ca: 'Transaxle' },
  'pie.fam.clasicos': { es: 'Clásicos', en: 'Classics', fr: 'Classiques', it: 'Classiche', de: 'Klassiker', ca: 'Clàssics' },
  'pie.fam.suv':      { es: 'SUV y berlina', en: 'SUV and saloon', fr: 'SUV et berline', it: 'SUV e berlina', de: 'SUV und Limousine', ca: 'SUV i berlina' },
  'magazine.enVenta': { es: 'Ver los {gen} en venta', en: 'See the {gen} for sale', fr: 'Voir les {gen} à vendre', it: 'Vedi le {gen} in vendita', de: '{gen} zum Verkauf ansehen', ca: 'Veure els {gen} en venda' },
  'casos.introCaso': {
    es: 'Trabajos documentados en el Magazine, con fotos del proceso.',
    en: 'Jobs documented in the Magazine, with photos of the process.',
    fr: 'Travaux documentés dans le Magazine, avec photos du processus.',
    it: 'Lavori documentati nel Magazine, con foto del processo.',
    de: 'Im Magazine dokumentierte Arbeiten, mit Fotos des Ablaufs.',
    ca: 'Treballs documentats al Magazine, amb fotos del procés.' },
  'casos.introGuia': {
    es: 'Lo que conviene saber de este modelo antes de comprarlo, en el Magazine.',
    en: 'What to know about this model before buying it, in the Magazine.',
    fr: 'Ce qu’il faut savoir sur ce modèle avant de l’acheter, dans le Magazine.',
    it: 'Cosa sapere di questo modello prima di comprarlo, nel Magazine.',
    de: 'Was man über dieses Modell vor dem Kauf wissen sollte, im Magazine.',
    ca: 'El que convé saber d’aquest model abans de comprar-lo, al Magazine.' },
  'casos.chipCaso': { es: 'Magazine · Caso real', en: 'Magazine · Real case', fr: 'Magazine · Cas réel', it: 'Magazine · Caso reale', de: 'Magazine · Echter Fall', ca: 'Magazine · Cas real' },
  'casos.chipGuia': { es: 'Magazine · Guía', en: 'Magazine · Guide', fr: 'Magazine · Guide', it: 'Magazine · Guida', de: 'Magazine · Ratgeber', ca: 'Magazine · Guia' },
  'casos.leer':     { es: 'Leer el artículo', en: 'Read the article', fr: 'Lire l’article', it: 'Leggi l’articolo', de: 'Artikel lesen', ca: 'Llegir l’article' },
  'testimonio.rol': { es: 'Cliente', en: 'Customer', fr: 'Client', it: 'Cliente', de: 'Kunde', ca: 'Client' },
  'entrevista.etiqueta': { es: 'Entrevista', en: 'Interview', fr: 'Entretien', it: 'Intervista', de: 'Interview', ca: 'Entrevista' },
  'tarifas.verFamilia': { es: 'Más información', en: 'More information', fr: 'Plus d’informations', it: 'Maggiori informazioni', de: 'Mehr erfahren', ca: 'Més informació' },
  'tarifas.todas':      { es: 'Todas las familias y modelos', en: 'All families and models', fr: 'Toutes les familles et modèles', it: 'Tutte le famiglie e i modelli', de: 'Alle Familien und Modelle', ca: 'Totes les famílies i models' },
  'tarifas.pideCita':   { es: 'Pide una cita', en: 'Book an appointment', fr: 'Prendre rendez-vous', it: 'Prenota un appuntamento', de: 'Termin vereinbaren', ca: 'Demana una cita' },
  'tarifas.formTitulo': { es: 'Pide cita para tu Porsche', en: 'Book your Porsche in', fr: 'Prenez rendez-vous pour votre Porsche', it: 'Prenota per la tua Porsche', de: 'Termin für Ihren Porsche', ca: 'Demana cita per al teu Porsche' },
  'tarifas.formIntro': {
    es: 'Dinos el modelo y el servicio que necesitas y te confirmamos fecha y precio cerrado en el mismo día laborable.',
    en: 'Tell us the model and the service you need and we will confirm date and fixed price the same working day.',
    fr: 'Indiquez-nous le modèle et le service souhaité : nous confirmons la date et le prix ferme le jour ouvré même.',
    it: 'Ci dica il modello e il servizio che le serve: confermiamo data e prezzo chiuso entro la stessa giornata lavorativa.',
    de: 'Nennen Sie uns Modell und gewünschte Leistung, und wir bestätigen Termin und Festpreis noch am selben Werktag.',
    ca: 'Digues-nos el model i el servei que necessites i et confirmem data i preu tancat el mateix dia laborable.' },
  'restauracion.formTitulo': { es: 'Cuéntanos tu proyecto', en: 'Tell us about your project', fr: 'Parlez-nous de votre projet', it: 'Ci parli del suo progetto', de: 'Erzählen Sie uns von Ihrem Projekt', ca: 'Explica’ns el teu projecte' },
  'restauracion.formIntro': {
    es: 'Modelo, estado de partida y qué quieres conseguir. Te decimos cómo lo abordaríamos y con qué alcance.',
    en: 'Model, starting condition and what you want to achieve. We will tell you how we would approach it and to what extent.',
    fr: 'Modèle, état de départ et ce que vous voulez obtenir. Nous vous disons comment nous l’aborderions et avec quelle portée.',
    it: 'Modello, stato di partenza e cosa vuole ottenere. Le diciamo come lo affronteremmo e con quale portata.',
    de: 'Modell, Ausgangszustand und was Sie erreichen möchten. Wir sagen Ihnen, wie wir es angehen würden und in welchem Umfang.',
    ca: 'Model, estat de partida i què vols aconseguir. Et diem com ho abordaríem i amb quin abast.' },
  'tarifas.resumenLabel': { es: 'Precios cerrados', en: 'Fixed prices', fr: 'Prix fermes', it: 'Prezzi chiusi', de: 'Festpreise', ca: 'Preus tancats' },
  'tarifas.resumenIntro': {
    es: 'Tarifas publicadas para {n} modelos, en seis familias, con piezas y mano de obra. Elige la tuya o consúltalas todas.',
    en: 'Published prices for {n} models, in six families, parts and labour included. Pick yours or see them all.',
    fr: 'Tarifs publiés pour {n} modèles, en six familles, pièces et main-d’œuvre comprises. Choisissez la vôtre ou consultez-les toutes.',
    it: 'Tariffe pubblicate per {n} modelli, in sei famiglie, ricambi e manodopera compresi. Scelga la sua o le consulti tutte.',
    de: 'Veröffentlichte Preise für {n} Modelle in sechs Baureihen, Teile und Arbeit inklusive. Wählen Sie Ihre oder sehen Sie alle.',
    ca: 'Tarifes publicades per a {n} models, en sis famílies, amb peces i mà d’obra. Tria la teva o consulta-les totes.' },
  'tarifas.verTodas': { es: 'Ver todas las tarifas', en: 'See all prices', fr: 'Voir tous les tarifs', it: 'Vedi tutte le tariffe', de: 'Alle Preise ansehen', ca: 'Veure totes les tarifes' },
  'tarifas.modelosN': { es: '{n} modelos', en: '{n} models', fr: '{n} modèles', it: '{n} modelli', de: '{n} Modelle', ca: '{n} models' },
  'tarifas.desde':    { es: 'desde', en: 'from', fr: 'dès', it: 'da', de: 'ab', ca: 'des de' },
  'servicios.grupoMotor': { es: 'Motor y transmisión', en: 'Engine and transmission', fr: 'Moteur et transmission', it: 'Motore e trasmissione', de: 'Motor und Getriebe', ca: 'Motor i transmissió' },
  'servicios.grupoResto': { es: 'Carrocería, compra y servicio', en: 'Bodywork, buying and service', fr: 'Carrosserie, achat et service', it: 'Carrozzeria, acquisto e servizio', de: 'Karosserie, Kauf und Service', ca: 'Carrosseria, compra i servei' },
  'servicios.label':      { es: 'Servicios del taller', en: 'Workshop services', fr: 'Services de l’atelier', it: 'Servizi dell’officina', de: 'Leistungen der Werkstatt', ca: 'Serveis del taller' },
  'tarifas.resumenTitulo': { es: 'Tarifas de mantenimiento', en: 'Maintenance prices', fr: 'Tarifs d’entretien', it: 'Tariffe di manutenzione', de: 'Wartungspreise', ca: 'Tarifes de manteniment' },
  // --- Herramientas ---
  'herr.titulo': { es: 'Herramientas · Valentin Motors', en: 'Tools · Valentin Motors', fr: 'Outils · Valentin Motors', it: 'Strumenti · Valentin Motors', de: 'Werkzeuge · Valentin Motors', ca: 'Eines · Valentin Motors' },
  'herr.descripcion': {
    es: 'Herramientas de consulta para propietarios de Porsche, hechas por los especialistas de Valentin Motors.',
    en: 'Reference tools for Porsche owners, built by the specialists at Valentin Motors.',
    fr: 'Outils de consultation pour propriétaires de Porsche, conçus par les spécialistes de Valentin Motors.',
    it: 'Strumenti di consultazione per proprietari Porsche, realizzati dagli specialisti di Valentin Motors.',
    de: 'Nachschlagewerkzeuge für Porsche-Besitzer, entwickelt von den Spezialisten von Valentin Motors.',
    ca: 'Eines de consulta per a propietaris de Porsche, fetes pels especialistes de Valentin Motors.' },
  'herr.ims.nombre':  { es: 'Calculadora IMS Porsche', en: 'Porsche IMS calculator', fr: 'Calculateur IMS Porsche', it: 'Calcolatore IMS Porsche', de: 'Porsche-IMS-Rechner', ca: 'Calculadora IMS Porsche' },
  'herr.ims.eyebrow': { es: 'Diagnóstico orientativo', en: 'Indicative diagnosis', fr: 'Diagnostic indicatif', it: 'Diagnosi orientativa', de: 'Orientierende Diagnose', ca: 'Diagnòstic orientatiu' },
  'herr.ims.descripcion': {
    es: 'Comprueba, a partir del modelo y el año, qué tipo de rodamiento del eje intermedio puede montar tu Porsche, cuál es su incidencia relativa y qué hace falta para confirmarlo.',
    en: 'Check, from model and year, which type of intermediate shaft bearing your Porsche may carry, its relative failure rate and what it takes to confirm it.',
    fr: 'Vérifiez, à partir du modèle et de l’année, quel type de roulement d’arbre intermédiaire votre Porsche peut monter, son incidence relative et ce qu’il faut pour le confirmer.',
    it: 'Verifichi, da modello e anno, che tipo di cuscinetto dell’albero intermedio può montare la sua Porsche, la sua incidenza relativa e cosa serve per confermarlo.',
    de: 'Prüfen Sie anhand von Modell und Baujahr, welches Zwischenwellenlager Ihr Porsche tragen kann, wie hoch seine relative Ausfallrate ist und was es zur Bestätigung braucht.',
    ca: 'Comprova, a partir del model i l’any, quin tipus de rodament de l’eix intermedi pot muntar el teu Porsche, quina és la seva incidència relativa i què cal per confirmar-ho.' },
  'herr.ims.para': { es: '911 996 y 997.1 · Boxster 986 y 987.1 · Cayman 987.1', en: '911 996 and 997.1 · Boxster 986 and 987.1 · Cayman 987.1', fr: '911 996 et 997.1 · Boxster 986 et 987.1 · Cayman 987.1', it: '911 996 e 997.1 · Boxster 986 e 987.1 · Cayman 987.1', de: '911 996 und 997.1 · Boxster 986 und 987.1 · Cayman 987.1', ca: '911 996 i 997.1 · Boxster 986 i 987.1 · Cayman 987.1' },
  'herr.bs.nombre':  { es: 'Evaluador de bore scoring Porsche', en: 'Porsche bore scoring checker', fr: 'Évaluateur de bore scoring Porsche', it: 'Valutatore di bore scoring Porsche', de: 'Porsche-Bore-Scoring-Check', ca: 'Avaluador de bore scoring Porsche' },
  'herr.bs.eyebrow': { es: 'Susceptibilidad e indicios', en: 'Susceptibility and signs', fr: 'Susceptibilité et indices', it: 'Suscettibilità e indizi', de: 'Anfälligkeit und Anzeichen', ca: 'Susceptibilitat i indicis' },
  'herr.bs.descripcion': {
    es: 'Comprueba la susceptibilidad de tu motor al rayado de cilindros y valora si sus síntomas o sus pruebas justifican una boroscopia. No diagnostica: separa lo que se sabe de esa familia de motores de lo que se sabe de tu unidad.',
    en: 'Check your engine’s susceptibility to cylinder scoring and assess whether its symptoms or tests justify a borescope inspection. It does not diagnose: it separates what is known about that engine family from what is known about your car.',
    fr: 'Vérifiez la susceptibilité de votre moteur au rayage des cylindres et évaluez si ses symptômes ou ses essais justifient une endoscopie. Il ne diagnostique pas : il sépare ce que l’on sait de cette famille de moteurs de ce que l’on sait de votre voiture.',
    it: 'Verifichi la suscettibilità del suo motore alla rigatura dei cilindri e valuti se i sintomi o le prove giustificano un’endoscopia. Non diagnostica: separa ciò che si sa di quella famiglia di motori da ciò che si sa della sua vettura.',
    de: 'Prüfen Sie die Anfälligkeit Ihres Motors für Zylinderriefen und ob Symptome oder Prüfungen eine Endoskopie rechtfertigen. Er diagnostiziert nicht: Er trennt das Wissen über die Motorenfamilie vom Wissen über Ihr Fahrzeug.',
    ca: 'Comprova la susceptibilitat del teu motor al ratllat de cilindres i valora si els símptomes o les proves justifiquen una boroscòpia. No diagnostica: separa el que se sap d’aquella família de motors del que se sap de la teva unitat.' },
  'herr.bs.para': { es: '911 desde el 996 · Boxster y Cayman · Cayenne, Panamera y Macan con motor identificable', en: '911 from the 996 · Boxster and Cayman · Cayenne, Panamera and Macan with an identifiable engine', fr: '911 à partir de la 996 · Boxster et Cayman · Cayenne, Panamera et Macan à moteur identifiable', it: '911 dalla 996 · Boxster e Cayman · Cayenne, Panamera e Macan con motore identificabile', de: '911 ab dem 996 · Boxster und Cayman · Cayenne, Panamera und Macan mit identifizierbarem Motor', ca: '911 des del 996 · Boxster i Cayman · Cayenne, Panamera i Macan amb motor identificable' },
  'pie.modelos': { es: 'Porsche de segunda mano por modelo', en: 'Used Porsche by model', fr: 'Porsche d’occasion par modèle', it: 'Porsche usate per modello', de: 'Gebrauchte Porsche nach Modell', ca: 'Porsche de segona mà per model' },

  'footer.desde':    { es: 'Especialistas Porsche desde 1979', en: 'Porsche specialists since 1979', fr: 'Spécialistes Porsche depuis 1979', it: 'Specialisti Porsche dal 1979', de: 'Porsche-Spezialisten seit 1979', ca: 'Especialistes Porsche des de 1979' },
  'tarifas.familia':   { es: 'Familia', en: 'Family', fr: 'Famille', it: 'Famiglia', de: 'Familie', ca: 'Família' },
  'tarifas.modelo':    { es: 'Modelo', en: 'Model', fr: 'Modèle', it: 'Modello', de: 'Modell', ca: 'Model' },
  'tarifas.nota':      { es: 'Precios sin IVA. Son tarifas cerradas de referencia: el presupuesto en firme depende del estado de la unidad.', en: 'Prices exclude VAT. These are reference fixed rates: the firm quote depends on the condition of the car.', fr: 'Prix hors TVA. Tarifs forfaitaires de référence : le devis ferme dépend de l\'état de la voiture.', it: 'Prezzi IVA esclusa. Tariffe fisse di riferimento: il preventivo definitivo dipende dalle condizioni della vettura.', de: 'Preise ohne MwSt. Richtwerte als Festpreis: das verbindliche Angebot hängt vom Zustand des Fahrzeugs ab.', ca: 'Preus sense IVA. Són tarifes tancades de referència: el pressupost en ferm depèn de l\'estat de la unitat.' },
  'catalogo.generaciones': { es: 'Por generación', en: 'By generation', fr: 'Par génération', it: 'Per generazione', de: 'Nach Generation', ca: 'Per generació' },
  'catalogo.vende':        { es: 'Te ayudamos a vender el tuyo', en: 'We help you sell yours', fr: 'Nous vous aidons à vendre la vôtre', it: 'Ti aiutiamo a vendere la tua', de: 'Wir helfen Ihnen, Ihren zu verkaufen', ca: 'T\'ajudem a vendre el teu' },
  'catalogo.busca':        { es: '¿Buscas una unidad concreta?', en: 'Looking for a specific car?', fr: 'Vous cherchez une voiture précise ?', it: 'Cerchi un\'auto precisa?', de: 'Sie suchen ein bestimmtes Fahrzeug?', ca: 'Busques una unitat concreta?' },
  'nav.builds':        { es: 'Builds', en: 'Builds', fr: 'Builds', it: 'Builds', de: 'Builds', ca: 'Builds' },
  'nav.centros':       { es: 'Centros', en: 'Locations', fr: 'Centres', it: 'Sedi', de: 'Standorte', ca: 'Centres' },
  'nav.verTodo':       { es: 'Ver todo', en: 'See all', fr: 'Tout voir', it: 'Vedi tutto', de: 'Alle ansehen', ca: 'Veure-ho tot' },
  'nav.abrir':         { es: 'Abrir el submenú', en: 'Open submenu', fr: 'Ouvrir le sous-menu', it: 'Apri il sottomenu', de: 'Untermenü öffnen', ca: 'Obre el submenú' },
  'pagina.articulos':  { es: 'Verlo hecho', en: 'See it done', fr: 'Le voir en pratique', it: 'Vederlo fatto', de: 'In der Praxis', ca: 'Veure-ho fet' },
  'pie.secciones':   { es: 'Secciones', en: 'Sections', fr: 'Sections', it: 'Sezioni', de: 'Bereiche', ca: 'Seccions' },
  'pie.talleres':    { es: 'Talleres', en: 'Workshops', fr: 'Ateliers', it: 'Officine', de: 'Werkstätten', ca: 'Tallers' },
  'pie.horario':     { es: 'Lunes a viernes', en: 'Monday to Friday', fr: 'Du lundi au vendredi', it: 'Da lunedì a venerdì', de: 'Montag bis Freitag', ca: 'De dilluns a divendres' },
  'pie.taller':      { es: 'Taller', en: 'Workshop', fr: 'Atelier', it: 'Officina', de: 'Werkstatt', ca: 'Taller' },
  'pie.ventas':      { es: 'Ventas', en: 'Sales', fr: 'Ventes', it: 'Vendite', de: 'Verkauf', ca: 'Vendes' },
  'pie.siguenos':    { es: 'Síguenos', en: 'Follow us', fr: 'Suivez-nous', it: 'Seguici', de: 'Folgen Sie uns', ca: 'Segueix-nos' },
  'mapa.llegar':     { es: 'Cómo llegar', en: 'Get directions', fr: 'Itinéraire', it: 'Indicazioni', de: 'Route planen', ca: 'Com arribar-hi' },
  'mapa.etiqueta':   { es: 'Mapa del taller de', en: 'Map of the workshop in', fr: 'Plan de l’atelier de', it: 'Mappa dell’officina di', de: 'Karte der Werkstatt in', ca: 'Mapa del taller de' },
  'nav.menu':          { es: 'Menú', en: 'Menu', fr: 'Menu', it: 'Menu', de: 'Menü', ca: 'Menú' },

  'magazine.descripcion': {
    es: 'Restauraciones, mecánica y modelos Porsche contados por los especialistas de Valentin Motors.',
    en: 'Porsche restorations, mechanics and models, written by the specialists at Valentin Motors.',
    fr: 'Restaurations, mécanique et modèles Porsche racontés par les spécialistes de Valentin Motors.',
    it: 'Restauri, meccanica e modelli Porsche raccontati dagli specialisti di Valentin Motors.',
    de: 'Porsche-Restaurierungen, Technik und Modelle, erzählt von den Spezialisten von Valentin Motors.',
    ca: 'Restauracions, mecànica i models Porsche explicats pels especialistes de Valentin Motors.' },
  'magazine.articulos': { es: '{n} artículos', en: '{n} articles', fr: '{n} articles', it: '{n} articoli', de: '{n} Artikel', ca: '{n} articles' },

  '404.titulo':  { es: 'Página no encontrada', en: 'Page not found', fr: 'Page introuvable', it: 'Pagina non trovata', de: 'Seite nicht gefunden', ca: 'Pàgina no trobada' },
  '404.texto': {
    es: 'La dirección que buscas no existe o ha cambiado de sitio. Puedes seguir por aquí:',
    en: 'The address you are looking for does not exist or has moved. You can carry on from here:',
    fr: 'L’adresse que vous cherchez n’existe pas ou a changé. Vous pouvez continuer ici :',
    it: 'L’indirizzo che cerca non esiste o è stato spostato. Può proseguire da qui:',
    de: 'Die gesuchte Adresse existiert nicht oder wurde verschoben. Hier geht es weiter:',
    ca: 'L’adreça que busques no existeix o ha canviat de lloc. Pots continuar per aquí:' },
  '404.inicio':  { es: 'Inicio', en: 'Home', fr: 'Accueil', it: 'Home', de: 'Startseite', ca: 'Inici' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type ClaveUI = keyof typeof UI;

/** Devuelve el traductor para un idioma. */
export const traductor = (idioma: Idioma) => (clave: ClaveUI): string => UI[clave][idioma];
