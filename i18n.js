// =====================================================================
// Rutivo – traducciones (ES · EN · FR · DE · IT · PT)
// La appli está escrita en español; este archivo traduce lo que aparece
// en pantalla al idioma elegido (o al del teléfono la primera vez).
// =====================================================================
const IDIOMAS = { es: "Español", en: "English", fr: "Français", de: "Deutsch", it: "Italiano", pt: "Português" };
const LOCALES = { es: "es-ES", en: "en-GB", fr: "fr-FR", de: "de-DE", it: "it-IT", pt: "pt-PT" };
const idioma = (() => {
  try { const g = JSON.parse(localStorage.getItem("idioma") || "null"); if (g && IDIOMAS[g]) return g; } catch {}
  const tel = (navigator.language || "es").slice(0, 2).toLowerCase();
  return IDIOMAS[tel] ? tel : "es";
})();
const LOCALE = LOCALES[idioma];
const COL = { en: 1, fr: 2, de: 3, it: 4, pt: 5 };
document.documentElement.lang = idioma;

// [español, inglés, francés, alemán, italiano, portugués]
const FRASES = [
  ["Misiones de convoyaje publicadas directamente por las empresas, en tiempo real.", "Vehicle-delivery missions posted directly by the companies, in real time.", "Missions de convoyage publiées directement par les entreprises, en temps réel.", "Überführungsaufträge direkt von den Unternehmen, in Echtzeit.", "Missioni di convogliamento pubblicate direttamente dalle aziende, in tempo reale.", "Missões de convoyagem publicadas diretamente pelas empresas, em tempo real."],
  ["Política de privacidad", "Privacy policy", "Politique de confidentialité", "Datenschutzerklärung", "Informativa sulla privacy", "Política de privacidade"],
  ["Eliminar mi cuenta", "Delete my account", "Supprimer mon compte", "Mein Konto löschen", "Elimina il mio account", "Eliminar a minha conta"],
  ["Esta cuenta no tiene una suscripción activa.", "This account has no active subscription.", "Ce compte n'a pas d'abonnement actif.", "Dieses Konto hat kein aktives Abo.", "Questo account non ha un abbonamento attivo.", "Esta conta não tem uma subscrição ativa."],
  ["Denunciar", "Report", "Signaler", "Melden", "Segnala", "Denunciar"],
  ["Bloquear", "Block", "Bloquer", "Blockieren", "Blocca", "Bloquear"],
  ["Desbloquear a todos los usuarios", "Unblock all users", "Débloquer tous les utilisateurs", "Alle Nutzer entsperren", "Sblocca tutti gli utenti", "Desbloquear todos os utilizadores"],
  ["¿Bloquear a este usuario? No verás más sus anuncios ni sus mensajes.", "Block this user? You will no longer see their ads or messages.", "Bloquer cet utilisateur ? Tu ne verras plus ses annonces ni ses messages.", "Diesen Nutzer blockieren? Du siehst seine Anzeigen und Nachrichten nicht mehr.", "Bloccare questo utente? Non vedrai più i suoi annunci né i suoi messaggi.", "Bloquear este utilizador? Não verá mais os seus anúncios nem as suas mensagens."],
  ["🔔 Activa los avisos para recibir las misiones al instante, aunque la app esté cerrada.", "🔔 Turn on alerts to get missions instantly, even when the app is closed.", "🔔 Active les alertes pour recevoir les missions tout de suite, même app fermée.", "🔔 Aktiviere die Hinweise, um Aufträge sofort zu erhalten, auch bei geschlossener App.", "🔔 Attiva gli avvisi per ricevere subito le missioni, anche ad app chiusa.", "🔔 Ativa os avisos para receberes as missões de imediato, mesmo com a app fechada."],
  ["Activar avisos", "Turn on alerts", "Activer les alertes", "Hinweise aktivieren", "Attiva gli avvisi", "Ativar avisos"],
  ["📤 Compartir", "📤 Share", "📤 Partager", "📤 Teilen", "📤 Condividi", "📤 Partilhar"],
  ["❓ Ayuda", "❓ Help", "❓ Aide", "❓ Hilfe", "❓ Aiuto", "❓ Ajuda"],
  ["✉️ Sugerencias", "✉️ Suggestions", "✉️ Suggestions", "✉️ Vorschläge", "✉️ Suggerimenti", "✉️ Sugestões"],
  ["Enlace copiado", "Link copied", "Lien copié", "Link kopiert", "Link copiato", "Link copiado"],
  ["📲 Instalar la aplicación", "📲 Install the app", "📲 Installer l'application", "📲 App installieren", "📲 Installa l'app", "📲 Instalar a aplicação"],
  ["💳 Probar 7 días gratis", "💳 Try 7 days free", "💳 Essayer 7 jours gratuits", "💳 7 Tage kostenlos testen", "💳 Prova 7 giorni gratis", "💳 Experimentar 7 dias grátis"],
  ["¿Olvidaste tu contraseña?", "Forgot your password?", "Mot de passe oublié ?", "Passwort vergessen?", "Password dimenticata?", "Esqueceu-se da palavra-passe?"],
  ["Escribe tu email arriba para recibir el enlace.", "Enter your email above to get the link.", "Écris ton email ci-dessus pour recevoir le lien.", "Gib oben deine E-Mail ein, um den Link zu erhalten.", "Scrivi qui sopra la tua email per ricevere il link.", "Escreva o seu email acima para receber a ligação."],
  ["Te hemos enviado un email para cambiar tu contraseña.", "We've sent you an email to change your password.", "Nous t'avons envoyé un email pour changer ton mot de passe.", "Wir haben dir eine E-Mail zum Ändern deines Passworts gesendet.", "Ti abbiamo inviato un'email per cambiare la password.", "Enviámos-lhe um email para alterar a palavra-passe."],
  ["Elige una nueva contraseña.", "Choose a new password.", "Choisis un nouveau mot de passe.", "Wähle ein neues Passwort.", "Scegli una nuova password.", "Escolha uma nova palavra-passe."],
  ["Nueva contraseña", "New password", "Nouveau mot de passe", "Neues Passwort", "Nuova password", "Nova palavra-passe"],
  ["Guardar contraseña", "Save password", "Enregistrer le mot de passe", "Passwort speichern", "Salva password", "Guardar palavra-passe"],
  ["Contraseña actualizada.", "Password updated.", "Mot de passe mis à jour.", "Passwort aktualisiert.", "Password aggiornata.", "Palavra-passe atualizada."],
  ["No se pudo cambiar la contraseña. Inténtalo de nuevo.", "Could not change the password. Try again.", "Impossible de changer le mot de passe. Réessaie.", "Passwort konnte nicht geändert werden. Versuche es erneut.", "Impossibile cambiare la password. Riprova.", "Não foi possível alterar a palavra-passe. Tente novamente."],
  ["🏢 Soy una empresa de convoyaje", "🏢 I'm a vehicle delivery company", "🏢 Je suis une société de convoyage", "🏢 Ich bin ein Überführungsunternehmen", "🏢 Sono un'azienda di convoyage", "🏢 Sou uma empresa de convoyagem"],
  ["Nombre de la empresa", "Company name", "Nom de la société", "Firmenname", "Nome dell'azienda", "Nome da empresa"],
  ["Teléfono (opcional)", "Phone (optional)", "Téléphone (facultatif)", "Telefon (optional)", "Telefono (facoltativo)", "Telefone (opcional)"],
  ["Enlace de su página de misiones o de su app (opcional)", "Link to your missions page or app (optional)", "Lien de votre page de missions ou de votre appli (facultatif)", "Link zu Ihrer Auftragsseite oder App (optional)", "Link alla vostra pagina missioni o app (facoltativo)", "Ligação da vossa página de missões ou app (opcional)"],
  ["Mensaje (opcional)", "Message (optional)", "Message (facultatif)", "Nachricht (optional)", "Messaggio (facoltativo)", "Mensagem (opcional)"],
  ["Enviar", "Send", "Envoyer", "Senden", "Invia", "Enviar"],
  ["Volver", "Back", "Retour", "Zurück", "Indietro", "Voltar"],
  ["Indique el nombre de la empresa y un email válido.", "Enter the company name and a valid email.", "Indiquez le nom de la société et un e-mail valide.", "Bitte Firmenname und gültige E-Mail angeben.", "Indica il nome dell'azienda e un'email valida.", "Indique o nome da empresa e um email válido."],
  ["Enviando…", "Sending…", "Envoi…", "Wird gesendet…", "Invio…", "A enviar…"],
  ["No se pudo enviar. Inténtelo de nuevo.", "Could not send. Please try again.", "Envoi impossible. Veuillez réessayer.", "Senden fehlgeschlagen. Bitte erneut versuchen.", "Invio non riuscito. Riprova.", "Não foi possível enviar. Tente novamente."],
  ["¡Gracias! Le contactamos muy pronto.", "Thank you! We'll contact you very soon.", "Merci ! Nous vous contactons très vite.", "Danke! Wir melden uns in Kürze.", "Grazie! La contatteremo presto.", "Obrigado! Contactamos em breve."],
  ["Empresas de convoyaje: 0 € para su empresa. Deje sus datos y le contactamos.", "Vehicle delivery companies: €0 for your company. Leave your details and we'll contact you.", "Sociétés de convoyage : 0 € pour votre société. Laissez vos coordonnées, nous vous contactons.", "Überführungsunternehmen: 0 € für Ihr Unternehmen. Hinterlassen Sie Ihre Daten, wir melden uns.", "Aziende di convoyage: 0 € per la tua azienda. Lascia i tuoi dati e ti contattiamo.", "Empresas de convoyagem: 0 € para a sua empresa. Deixe os seus dados e contactamos."],
  ["Contraseña", "Password", "Mot de passe", "Passwort", "Password", "Palavra-passe"],
  ["Mínimo 8 caracteres", "At least 8 characters", "8 caractères minimum", "Mindestens 8 Zeichen", "Minimo 8 caratteri", "Mínimo 8 caracteres"],
  ["Entrar", "Log in", "Se connecter", "Anmelden", "Accedi", "Entrar"],
  ["Crear cuenta", "Create account", "Créer un compte", "Konto erstellen", "Crea account", "Criar conta"],
  ["Ya tengo cuenta", "I already have an account", "J'ai déjà un compte", "Ich habe schon ein Konto", "Ho già un account", "Já tenho conta"],
  ["Contactar por WhatsApp", "Contact on WhatsApp", "Contacter sur WhatsApp", "Auf WhatsApp kontaktieren", "Contatta su WhatsApp", "Contactar pelo WhatsApp"],
  ["¿Aún no tienes suscripción? Suscríbete aquí", "No subscription yet? Subscribe here", "Pas encore abonné ? Abonne-toi ici", "Noch kein Abo? Hier abonnieren", "Non hai ancora un abbonamento? Abbonati qui", "Ainda não tem subscrição? Subscreva aqui"],
  ["Sin suscripción", "No subscription", "Pas d'abonnement", "Kein Abo", "Nessun abbonamento", "Sem subscrição"],
  ["Suscribirme", "Subscribe", "M'abonner", "Abonnieren", "Abbonati", "Subscrever"],
  ["Comprobar de nuevo", "Check again", "Vérifier à nouveau", "Erneut prüfen", "Controlla di nuovo", "Verificar novamente"],
  ["Usar otro email", "Use another email", "Utiliser un autre email", "Andere E-Mail verwenden", "Usa un'altra email", "Usar outro email"],
  ["Conectando…", "Connecting…", "Connexion…", "Verbinde…", "Connessione…", "A ligar…"],
  ["Misiones", "Missions", "Missions", "Aufträge", "Missioni", "Missões"],
  ["Anuncios", "Listings", "Annonces", "Anzeigen", "Annunci", "Anúncios"],
  ["Mapa", "Map", "Carte", "Karte", "Mappa", "Mapa"],
  ["Mensajes", "Messages", "Messages", "Nachrichten", "Messaggi", "Mensagens"],
  ["PV", "Report", "PV", "Protokoll", "Verbale", "Auto"],
  ["Mis ciudades", "My cities", "Mes villes", "Meine Städte", "Le mie città", "As minhas cidades"],
  ["Solo mis ciudades", "Only my cities", "Seulement mes villes", "Nur meine Städte", "Solo le mie città", "Só as minhas cidades"],
  ["Salida o llegada", "Departure or arrival", "Départ ou arrivée", "Abfahrt oder Ankunft", "Partenza o arrivo", "Partida ou chegada"],
  ["Solo salida", "Departure only", "Départ seulement", "Nur Abfahrt", "Solo partenza", "Só partida"],
  ["Solo llegada", "Arrival only", "Arrivée seulement", "Nur Ankunft", "Solo arrivo", "Só chegada"],
  ["Salida", "Departure", "Départ", "Abfahrt", "Partenza", "Partida"],
  ["Llegada", "Arrival", "Arrivée", "Ankunft", "Arrivo", "Chegada"],
  ["Lugares", "Places", "Lieux", "Orte", "Luoghi", "Locais"],
  ["Añadir un lugar", "Add a place", "Ajouter un lieu", "Ort hinzufügen", "Aggiungi un luogo", "Adicionar um local"],
  ["Nuevo lugar", "New place", "Nouveau lieu", "Neuer Ort", "Nuovo luogo", "Novo local"],
  ["Nombre", "Name", "Nom", "Name", "Nome", "Nome"],
  ["Dirección", "Address", "Adresse", "Adresse", "Indirizzo", "Morada"],
  ["Mi posición", "My location", "Ma position", "Mein Standort", "La mia posizione", "A minha posição"],
  ["Elegir en el mapa", "Pick on the map", "Choisir sur la carte", "Auf der Karte wählen", "Scegli sulla mappa", "Escolher no mapa"],
  ["Cómo llegar", "How to get there", "Comment y aller", "Anfahrt", "Come arrivare", "Como chegar"],
  ["Consejos (opcional)", "Tips (optional)", "Conseils (facultatif)", "Tipps (optional)", "Consigli (facoltativo)", "Dicas (opcional)"],
  ["Compartir con la comunidad", "Share with the community", "Partager avec la communauté", "Mit der Community teilen", "Condividi con la community", "Partilhar com a comunidade"],
  ["Campa", "Vehicle yard", "Parc / campa", "Fahrzeugplatz", "Piazzale", "Parque de viaturas"],
  ["Concesionario", "Dealership", "Concessionnaire", "Autohaus", "Concessionaria", "Concessionário"],
  ["Agencia de alquiler", "Rental agency", "Agence de location", "Autovermietung", "Autonoleggio", "Agência de aluguer"],
  ["Estación / aeropuerto", "Station / airport", "Gare / aéroport", "Bahnhof / Flughafen", "Stazione / aeroporto", "Estação / aeroporto"],
  ["Otro", "Other", "Autre", "Andere", "Altro", "Outro"],
  ["Tren", "Train", "Train", "Zug", "Treno", "Comboio"],
  ["Metro", "Metro", "Métro", "U-Bahn", "Metro", "Metro"],
  ["Bus", "Bus", "Bus", "Bus", "Bus", "Autocarro"],
  ["Tranvía", "Tram", "Tramway", "Straßenbahn", "Tram", "Elétrico"],
  ["A pie", "On foot", "À pied", "Zu Fuß", "A piedi", "A pé"],
  ["Taxi / VTC", "Taxi / ride-hailing", "Taxi / VTC", "Taxi / Fahrdienst", "Taxi / NCC", "Táxi / TVDE"],
  ["Bici / patinete", "Bike / scooter", "Vélo / trottinette", "Fahrrad / Roller", "Bici / monopattino", "Bicicleta / trotinete"],
  ["Lanzadera", "Shuttle", "Navette", "Shuttle", "Navetta", "Vaivém"],
  ["lugar(es) compartidos por la comunidad. Toca uno para ver cómo llegar.", "place(s) shared by the community. Tap one to see how to get there.", "lieu(x) partagé(s) par la communauté. Touche-en un pour voir comment y aller.", "Ort(e) von der Community geteilt. Tippe auf einen, um die Anfahrt zu sehen.", "luogo/hi condivisi dalla community. Toccane uno per vedere come arrivare.", "local(is) partilhado(s) pela comunidade. Toca num para ver como chegar."],
  ["Cómo llegar (Google Maps)", "Directions (Google Maps)", "Itinéraire (Google Maps)", "Route (Google Maps)", "Indicazioni (Google Maps)", "Como chegar (Google Maps)"],
  ["¿Borrar este lugar?", "Delete this place?", "Supprimer ce lieu ?", "Diesen Ort löschen?", "Eliminare questo luogo?", "Apagar este local?"],
  ["Señalar un error", "Report a problem", "Signaler une erreur", "Fehler melden", "Segnala un errore", "Assinalar um erro"],
  ["¿Este lugar es falso, ya no existe o es spam? Con 3 señales desaparece.", "Is this place fake, gone or spam? It disappears after 3 reports.", "Ce lieu est faux, n'existe plus ou c'est du spam ? Il disparaît après 3 signalements.", "Ist dieser Ort falsch, existiert nicht mehr oder Spam? Nach 3 Meldungen verschwindet er.", "Questo luogo è falso, non esiste più o è spam? Sparisce dopo 3 segnalazioni.", "Este local é falso, já não existe ou é spam? Desaparece com 3 sinalizações."],
  ["Gracias", "Thanks", "Merci", "Danke", "Grazie", "Obrigado"],
  ["Falta la posición: busca la dirección, usa tu posición o elige en el mapa.", "Location missing: search the address, use your location or pick on the map.", "Position manquante : cherche l'adresse, utilise ta position ou choisis sur la carte.", "Position fehlt: Adresse suchen, Standort nutzen oder auf der Karte wählen.", "Manca la posizione: cerca l'indirizzo, usa la tua posizione o scegli sulla mappa.", "Falta a posição: procura a morada, usa a tua posição ou escolhe no mapa."],
  ["Posición", "Location", "Position", "Position", "Posizione", "Posição"],
  ["Activa la ubicación (GPS).", "Turn on location (GPS).", "Active la localisation (GPS).", "Standort (GPS) aktivieren.", "Attiva la posizione (GPS).", "Ativa a localização (GPS)."],
  ["Toca el mapa donde está el lugar.", "Tap the map where the place is.", "Touche la carte à l'endroit du lieu.", "Tippe auf der Karte auf den Ort.", "Tocca la mappa dove si trova il luogo.", "Toca no mapa onde fica o local."],
  ["Dirección no encontrada. Prueba con la ciudad o elige en el mapa.", "Address not found. Try the city or pick on the map.", "Adresse introuvable. Essaie avec la ville ou choisis sur la carte.", "Adresse nicht gefunden. Versuche die Stadt oder wähle auf der Karte.", "Indirizzo non trovato. Prova con la città o scegli sulla mappa.", "Morada não encontrada. Tenta a cidade ou escolhe no mapa."],
  ["Escribe el nombre del lugar.", "Enter the place name.", "Écris le nom du lieu.", "Gib den Namen des Ortes ein.", "Scrivi il nome del luogo.", "Escreve o nome do local."],
  ["Indica cómo llegar (al menos un medio de transporte).", "Say how to get there (at least one means of transport).", "Indique comment y aller (au moins un moyen de transport).", "Gib die Anfahrt an (mindestens ein Verkehrsmittel).", "Indica come arrivare (almeno un mezzo di trasporto).", "Indica como chegar (pelo menos um meio de transporte)."],
  ["No se pudo guardar", "Could not save", "Impossible d'enregistrer", "Konnte nicht speichern", "Impossibile salvare", "Não foi possível guardar"],
  ["¡Gracias! Tu lugar ya está en el mapa para todos.", "Thanks! Your place is now on the map for everyone.", "Merci ! Ton lieu est maintenant sur la carte pour tous.", "Danke! Dein Ort ist jetzt für alle auf der Karte.", "Grazie! Il tuo luogo è ora sulla mappa per tutti.", "Obrigado! O teu local já está no mapa para todos."],
  ["Ej: Campa Hertz Barajas, Concesionario Renault Getafe", "E.g. Hertz yard Barajas, Renault dealer Getafe", "Ex : Parc Hertz Roissy, Concession Renault Lyon", "Z. B.: Hertz-Platz Flughafen, Renault-Autohaus Köln", "Es: Piazzale Hertz Fiumicino, Concessionaria Renault Milano", "Ex: Parque Hertz Aeroporto, Concessionário Renault Lisboa"],
  ["Calle, ciudad", "Street, city", "Rue, ville", "Straße, Stadt", "Via, città", "Rua, cidade"],
  ["Ej: Cercanías C1 hasta Aeropuerto T4, luego bus 200 (gratis) hasta la campa, 10 min a pie.", "E.g. Train to Airport T4, then free bus 200 to the yard, 10 min walk.", "Ex : RER B jusqu'à l'aéroport, puis navette gratuite jusqu'au parc, 10 min à pied.", "Z. B.: S-Bahn bis Flughafen, dann kostenloser Bus 200 zum Platz, 10 Min. zu Fuß.", "Es: Treno fino all'aeroporto, poi bus 200 gratuito fino al piazzale, 10 min a piedi.", "Ex: Comboio até ao aeroporto, depois autocarro 200 grátis até ao parque, 10 min a pé."],
  ["Horario, a quién preguntar, dónde dejar las llaves…", "Opening hours, who to ask, where to leave the keys…", "Horaires, à qui demander, où laisser les clés…", "Öffnungszeiten, wen fragen, wo die Schlüssel lassen…", "Orari, a chi chiedere, dove lasciare le chiavi…", "Horário, a quem perguntar, onde deixar as chaves…"],
  ["Nuevo", "New", "Nouveau", "Neu", "Nuovo", "Novo"],
  ["Lugares cerca", "Places nearby", "Lieux à proximité", "Orte in der Nähe", "Luoghi vicini", "Locais perto"],
  ["Cerca de la salida", "Near the departure", "Près du départ", "In der Nähe der Abfahrt", "Vicino alla partenza", "Perto da partida"],
  ["Cerca de la llegada", "Near the arrival", "Près de l'arrivée", "In der Nähe der Ankunft", "Vicino all'arrivo", "Perto da chegada"],
  ["Más", "More", "Plus", "Mehr", "Altro", "Mais"],
  ["Herramientas", "Tools", "Outils", "Werkzeuge", "Strumenti", "Ferramentas"],
  ["Ajustes", "Settings", "Réglages", "Einstellungen", "Impostazioni", "Definições"],
  ["PV (estado del vehículo)", "Vehicle report (PV)", "PV (état du véhicule)", "Fahrzeugprotokoll (PV)", "Verbale (stato del veicolo)", "Auto de entrega (estado do veículo)"],
  ["Mis Fechas", "My dates", "Mes dates", "Meine Daten", "Le mie date", "As minhas datas"],
  ["Orden de la app", "App order", "Ordre de l'appli", "Reihenfolge der App", "Ordine dell'app", "Ordem da app"],
  ["Por fecha del viaje", "By trip date", "Par date du trajet", "Nach Fahrtdatum", "Per data del viaggio", "Por data da viagem"],
  ["Más recientes", "Most recent", "Plus récentes", "Neueste", "Più recenti", "Mais recentes"],
  ["Mejor €/km", "Best €/km", "Meilleur €/km", "Bester €/km", "Miglior €/km", "Melhor €/km"],
  ["Precio mín.: no", "Min. price: off", "Prix min. : non", "Mindestpreis: aus", "Prezzo min.: no", "Preço mín.: não"],
  ["Tema: auto", "Theme: auto", "Thème : auto", "Design: auto", "Tema: auto", "Tema: auto"],
  ["Tema: claro", "Theme: light", "Thème : clair", "Design: hell", "Tema: chiaro", "Tema: claro"],
  ["Tema: oscuro", "Theme: dark", "Thème : sombre", "Design: dunkel", "Tema: scuro", "Tema: escuro"],
  ["Abrir apps", "Open apps", "Ouvrir les applis", "Apps öffnen", "Apri app", "Abrir apps"],
  ["Cerca de mí: no", "Near me: off", "Près de moi : non", "In meiner Nähe: aus", "Vicino a me: no", "Perto de mim: não"],
  ["Buscando tu posición…", "Finding your location…", "Recherche de ta position…", "Standort wird gesucht…", "Ricerca della posizione…", "A procurar a tua posição…"],
  ["Activa la ubicación (GPS) para ver las misiones cerca de ti.", "Turn on location (GPS) to see missions near you.", "Active la localisation (GPS) pour voir les missions près de toi.", "Aktiviere den Standort (GPS), um Aufträge in deiner Nähe zu sehen.", "Attiva la posizione (GPS) per vedere le missioni vicino a te.", "Ativa a localização (GPS) para ver as missões perto de ti."],
  ["Mis ciudades como:", "My cities as:", "Mes villes comme :", "Meine Städte als:", "Le mie città come:", "As minhas cidades como:"],
  ["Todo (mis ciudades primero)", "All (my cities first)", "Tout (mes villes d'abord)", "Alle (meine Städte zuerst)", "Tutto (prima le mie città)", "Tudo (as minhas cidades primeiro)"],
  ["Avisos", "Alerts", "Alertes", "Benachrichtigungen", "Avvisi", "Alertas"],
  ["Avisos ON", "Alerts ON", "Alertes ON", "Hinweise AN", "Avvisi ON", "Alertas ON"],
  ["Avisos OFF", "Alerts OFF", "Alertes OFF", "Hinweise AUS", "Avvisi OFF", "Alertas OFF"],
  ["Instalar", "Install", "Installer", "Installieren", "Installa", "Instalar"],
  ["Salir", "Log out", "Déconnexion", "Abmelden", "Esci", "Sair"],
  ["Publicar un anuncio", "Post a listing", "Publier une annonce", "Anzeige aufgeben", "Pubblica un annuncio", "Publicar um anúncio"],
  ["Pulsa un botón para avisar a los demás conductores de lo que ves en la carretera.", "Tap a button to warn other drivers about what you see on the road.", "Appuie sur un bouton pour prévenir les autres chauffeurs de ce que tu vois sur la route.", "Tippe auf eine Taste, um andere Fahrer zu warnen, was du auf der Straße siehst.", "Tocca un pulsante per avvisare gli altri autisti di ciò che vedi sulla strada.", "Toque num botão para avisar os outros condutores do que vê na estrada."],
  ["Solo con el vehículo parado o si lo hace un pasajero. Nunca uses el móvil conduciendo.", "Only when the vehicle is stopped or if a passenger does it. Never use your phone while driving.", "Seulement véhicule à l'arrêt ou par un passager. N'utilise jamais ton téléphone en conduisant.", "Nur bei stehendem Fahrzeug oder durch einen Beifahrer. Nie das Handy beim Fahren benutzen.", "Solo a veicolo fermo o se lo fa un passeggero. Non usare mai il telefono mentre guidi.", "Só com o veículo parado ou se for um passageiro. Nunca use o telemóvel a conduzir."],
  ["Nuevo PV (recogida)", "New report (pickup)", "Nouveau PV (enlèvement)", "Neues Protokoll (Abholung)", "Nuovo verbale (ritiro)", "Novo auto (recolha)"],
  ["Acta de estado del vehículo: fotos, kilometraje, combustible y firma del cliente, en salida y en llegada. Solo tú ves tus PV.", "Vehicle condition report: photos, mileage, fuel and customer signature, at pickup and delivery. Only you can see your reports.", "PV d'état du véhicule : photos, kilométrage, carburant et signature du client, au départ et à l'arrivée. Toi seul vois tes PV.", "Fahrzeugzustandsprotokoll: Fotos, Kilometerstand, Tankfüllung und Kundenunterschrift bei Abholung und Übergabe. Nur du siehst deine Protokolle.", "Verbale sullo stato del veicolo: foto, chilometraggio, carburante e firma del cliente, alla partenza e all'arrivo. Solo tu vedi i tuoi verbali.", "Auto de estado do veículo: fotos, quilometragem, combustível e assinatura do cliente, na partida e na chegada. Só você vê os seus autos."],
  ["Nuevo anuncio", "New listing", "Nouvelle annonce", "Neue Anzeige", "Nuovo annuncio", "Novo anúncio"],
  ["Tipo", "Type", "Type", "Art", "Tipo", "Tipo"],
  ["Ciudad de salida", "Departure city", "Ville de départ", "Abfahrtsort", "Città di partenza", "Cidade de partida"],
  ["Ciudad de llegada", "Arrival city", "Ville d'arrivée", "Zielort", "Città di arrivo", "Cidade de chegada"],
  ["Fecha", "Date", "Date", "Datum", "Data", "Data"],
  ["Precio en € (opcional)", "Price in € (optional)", "Prix en € (facultatif)", "Preis in € (optional)", "Prezzo in € (facoltativo)", "Preço em € (opcional)"],
  ["Mensaje", "Message", "Message", "Nachricht", "Messaggio", "Mensagem"],
  ["Detalles: hora, tipo de vehículo, billete de tren…", "Details: time, vehicle type, train ticket…", "Détails : heure, type de véhicule, billet de train…", "Details: Uhrzeit, Fahrzeugtyp, Zugticket…", "Dettagli: ora, tipo di veicolo, biglietto del treno…", "Detalhes: hora, tipo de veículo, bilhete de comboio…"],
  ["Tu nombre (lo verán los demás)", "Your name (others will see it)", "Ton nom (visible par les autres)", "Dein Name (für andere sichtbar)", "Il tuo nome (lo vedranno gli altri)", "O seu nome (os outros vão vê-lo)"],
  ["Publicar", "Post", "Publier", "Veröffentlichen", "Pubblica", "Publicar"],
  ["Conversación", "Conversation", "Conversation", "Unterhaltung", "Conversazione", "Conversa"],
  ["Escribe un mensaje…", "Write a message…", "Écris un message…", "Nachricht schreiben…", "Scrivi un messaggio…", "Escreva uma mensagem…"],
  ["Enviar", "Send", "Envoyer", "Senden", "Invia", "Enviar"],
  ["Regreso", "Return trip", "Retour", "Rückfahrt", "Ritorno", "Regresso"],
  ["Tu ciudad base", "Your home city", "Ta ville de base", "Dein Heimatort", "La tua città base", "A sua cidade base"],
  ["Elige tus ciudades", "Choose your cities", "Choisis tes villes", "Wähle deine Städte", "Scegli le tue città", "Escolha as suas cidades"],
  ["Borrar", "Delete", "Supprimer", "Löschen", "Elimina", "Apagar"],
  ["Listo", "Done", "OK", "Fertig", "Fatto", "Pronto"],
  ["Buscar ciudad…", "Search city…", "Chercher une ville…", "Stadt suchen…", "Cerca città…", "Procurar cidade…"],
  ["Sin ciudades elegidas verás todas las misiones.", "With no cities selected you'll see all missions.", "Sans ville choisie, tu verras toutes les missions.", "Ohne ausgewählte Städte siehst du alle Aufträge.", "Senza città scelte vedrai tutte le missioni.", "Sem cidades escolhidas verá todas as missões."],
  ["ahora", "now", "maintenant", "jetzt", "ora", "agora"],
  ["hoy", "today", "aujourd'hui", "heute", "oggi", "hoje"],
  ["mañana", "tomorrow", "demain", "morgen", "domani", "amanhã"],
  ["Ninguna misión por ahora.", "No missions yet.", "Aucune mission pour l'instant.", "Noch keine Aufträge.", "Nessuna missione per ora.", "Nenhuma missão por agora."],
  ["Ninguna misión por ahora con tus filtros.", "No missions matching your filters yet.", "Aucune mission pour l'instant avec tes filtres.", "Noch keine Aufträge mit deinen Filtern.", "Nessuna missione per ora con i tuoi filtri.", "Nenhuma missão por agora com os seus filtros."],
  ["Las nuevas aparecerán aquí al instante", "New ones will show up here instantly", "Les nouvelles apparaîtront ici instantanément", "Neue erscheinen hier sofort", "Le nuove appariranno qui all'istante", "As novas aparecerão aqui de imediato"],
  ["Misión", "Mission", "Mission", "Auftrag", "Missione", "Missão"],
  ["Todas", "All", "Toutes", "Alle", "Tutte", "Todas"],
  ["Todos", "All", "Tous", "Alle", "Tutti", "Todos"],
  ["Ver misión", "View mission", "Voir la mission", "Auftrag ansehen", "Vedi missione", "Ver missão"],
  ["Ver en la web", "View on the web", "Voir sur le site", "Im Web ansehen", "Vedi sul web", "Ver na web"],
  ["Abrir la app", "Open the app", "Ouvrir l'appli", "App öffnen", "Apri l'app", "Abrir a app"],
  ["Error", "Error", "Erreur", "Fehler", "Errore", "Erro"],
  ["En directo", "Live", "En direct", "Live", "In diretta", "Em direto"],
  ["Reconectando…", "Reconnecting…", "Reconnexion…", "Neu verbinden…", "Riconnessione…", "A religar…"],
  ["No se pudo comprobar la suscripción. Inténtalo de nuevo.", "Could not check your subscription. Try again.", "Impossible de vérifier l'abonnement. Réessaie.", "Abo konnte nicht geprüft werden. Versuche es erneut.", "Impossibile verificare l'abbonamento. Riprova.", "Não foi possível verificar a subscrição. Tente novamente."],
  ["Email o contraseña incorrectos.", "Wrong email or password.", "Email ou mot de passe incorrect.", "E-Mail oder Passwort falsch.", "Email o password errati.", "Email ou palavra-passe incorretos."],
  ["Este email ya tiene cuenta: pulsa «Entrar».", "This email already has an account: tap “Log in”.", "Cet email a déjà un compte : appuie sur « Se connecter ».", "Diese E-Mail hat schon ein Konto: tippe auf „Anmelden“.", "Questa email ha già un account: tocca «Accedi».", "Este email já tem conta: toque em «Entrar»."],
  ["La contraseña debe tener al menos 8 caracteres.", "Password must be at least 8 characters.", "Le mot de passe doit contenir au moins 8 caractères.", "Das Passwort muss mindestens 8 Zeichen haben.", "La password deve avere almeno 8 caratteri.", "A palavra-passe deve ter pelo menos 8 caracteres."],
  ["Revisa el email.", "Check the email.", "Vérifie l'email.", "Prüfe die E-Mail.", "Controlla l'email.", "Verifique o email."],
  ["Escribe tu email y una contraseña.", "Enter your email and a password.", "Saisis ton email et un mot de passe.", "Gib deine E-Mail und ein Passwort ein.", "Inserisci la tua email e una password.", "Escreva o seu email e uma palavra-passe."],
  ["Creando cuenta…", "Creating account…", "Création du compte…", "Konto wird erstellt…", "Creazione account…", "A criar conta…"],
  ["Entrando…", "Logging in…", "Connexion…", "Anmeldung…", "Accesso…", "A entrar…"],
  ["Cuenta creada. Ahora pulsa «Entrar».", "Account created. Now tap “Log in”.", "Compte créé. Appuie maintenant sur « Se connecter ».", "Konto erstellt. Tippe jetzt auf „Anmelden“.", "Account creato. Ora tocca «Accedi».", "Conta criada. Agora toque em «Entrar»."],
  ["Comprobando…", "Checking…", "Vérification…", "Wird geprüft…", "Verifica…", "A verificar…"],
  ["Aún no aparece. Espera unos minutos.", "Not there yet. Wait a few minutes.", "Pas encore visible. Attends quelques minutes.", "Noch nicht da. Warte ein paar Minuten.", "Non risulta ancora. Attendi qualche minuto.", "Ainda não aparece. Aguarde alguns minutos."],
  ["Busco un regreso", "Looking for a ride back", "Je cherche un retour", "Suche Rückfahrt", "Cerco un ritorno", "Procuro regresso"],
  ["Busco una ida", "Looking for a ride there", "Je cherche un aller", "Suche Hinfahrt", "Cerco un'andata", "Procuro ida"],
  ["Cedo una misión", "Mission to hand over", "Je cède une mission", "Gebe Auftrag ab", "Cedo una missione", "Cedo uma missão"],
  ["Billete / abono", "Ticket / pass", "Billet / abonnement", "Ticket / Abo", "Biglietto / abbonamento", "Bilhete / passe"],
  ["Ningún anuncio por ahora.\n¡Publica el primero!", "No listings yet.\nPost the first one!", "Aucune annonce pour l'instant.\nPublie la première !", "Noch keine Anzeigen.\nGib die erste auf!", "Nessun annuncio per ora.\nPubblica il primo!", "Nenhum anúncio por agora.\nPublique o primeiro!"],
  ["Contactar", "Contact", "Contacter", "Kontaktieren", "Contatta", "Contactar"],
  ["¿Borrar este anuncio?", "Delete this listing?", "Supprimer cette annonce ?", "Diese Anzeige löschen?", "Eliminare questo annuncio?", "Apagar este anúncio?"],
  ["Origen del billete / ciudad del abono", "Ticket origin / pass city", "Départ du billet / ville de l'abonnement", "Abfahrtsort des Tickets / Stadt des Abos", "Origine del biglietto / città dell'abbonamento", "Origem do bilhete / cidade do passe"],
  ["Destino del billete (opcional)", "Ticket destination (optional)", "Destination du billet (facultatif)", "Ziel des Tickets (optional)", "Destinazione del biglietto (facoltativo)", "Destino do bilhete (opcional)"],
  ["Escribe la ciudad de salida.", "Enter the departure city.", "Indique la ville de départ.", "Gib den Abfahrtsort ein.", "Inserisci la città di partenza.", "Escreva a cidade de partida."],
  ["Escribe la ciudad de llegada.", "Enter the arrival city.", "Indique la ville d'arrivée.", "Gib den Zielort ein.", "Inserisci la città di arrivo.", "Escreva a cidade de chegada."],
  ["Elige una fecha (hoy o después).", "Pick a date (today or later).", "Choisis une date (aujourd'hui ou plus tard).", "Wähle ein Datum (heute oder später).", "Scegli una data (oggi o dopo).", "Escolha uma data (hoje ou depois)."],
  ["Escribe tu nombre.", "Enter your name.", "Indique ton nom.", "Gib deinen Namen ein.", "Inserisci il tuo nome.", "Escreva o seu nome."],
  ["Publicando…", "Posting…", "Publication…", "Wird veröffentlicht…", "Pubblicazione…", "A publicar…"],
  ["Todavía no tienes mensajes.\nPulsa «Contactar» en un anuncio para escribir.", "No messages yet.\nTap “Contact” on a listing to write.", "Pas encore de messages.\nAppuie sur « Contacter » dans une annonce pour écrire.", "Noch keine Nachrichten.\nTippe bei einer Anzeige auf „Kontaktieren“, um zu schreiben.", "Non hai ancora messaggi.\nTocca «Contatta» in un annuncio per scrivere.", "Ainda não tem mensagens.\nToque em «Contactar» num anúncio para escrever."],
  ["Anuncio caducado", "Listing expired", "Annonce expirée", "Anzeige abgelaufen", "Annuncio scaduto", "Anúncio expirado"],
  ["Escribe tu primer mensaje. No hace falta dar tu teléfono", "Write your first message. No need to give your phone number", "Écris ton premier message. Pas besoin de donner ton numéro", "Schreib deine erste Nachricht. Deine Nummer musst du nicht angeben", "Scrivi il tuo primo messaggio. Non serve dare il tuo numero", "Escreva a sua primeira mensagem. Não precisa de dar o seu número"],
  ["Atasco", "Traffic jam", "Bouchon", "Stau", "Coda", "Trânsito"],
  ["Accidente", "Accident", "Accident", "Unfall", "Incidente", "Acidente"],
  ["Control", "Police check", "Contrôle", "Kontrolle", "Controllo", "Fiscalização"],
  ["Obras", "Roadworks", "Travaux", "Baustelle", "Lavori", "Obras"],
  ["Peligro", "Danger", "Danger", "Gefahr", "Pericolo", "Perigo"],
  ["Gasolinera 24h", "24h fuel station", "Station 24h", "Tankstelle 24h", "Distributore 24h", "Bomba 24h"],
  ["No se pudo cargar el mapa. Revisa tu conexión.", "Could not load the map. Check your connection.", "Impossible de charger la carte. Vérifie ta connexion.", "Karte konnte nicht geladen werden. Prüfe deine Verbindung.", "Impossibile caricare la mappa. Controlla la connessione.", "Não foi possível carregar o mapa. Verifique a ligação."],
  ["Activa la ubicación (GPS) para ver los avisos cerca de ti y poder enviar uno.", "Turn on location (GPS) to see alerts near you and send one.", "Active la localisation (GPS) pour voir les alertes près de toi et en envoyer.", "Aktiviere den Standort (GPS), um Meldungen in deiner Nähe zu sehen und selbst zu melden.", "Attiva la posizione (GPS) per vedere gli avvisi vicino a te e inviarne uno.", "Ative a localização (GPS) para ver os alertas perto de si e enviar um."],
  ["Necesito tu ubicación: activa el GPS y espera unos segundos.", "I need your location: turn on GPS and wait a few seconds.", "J'ai besoin de ta position : active le GPS et attends quelques secondes.", "Ich brauche deinen Standort: GPS einschalten und ein paar Sekunden warten.", "Serve la tua posizione: attiva il GPS e attendi qualche secondo.", "Preciso da sua localização: ative o GPS e aguarde alguns segundos."],
  ["Detalle opcional (ej: carril derecho, A-7 sentido Valencia):", "Optional detail (e.g. right lane, A-7 towards Valencia):", "Détail facultatif (ex : voie de droite, A-7 direction Valencia) :", "Optionales Detail (z. B. rechte Spur, A-7 Richtung Valencia):", "Dettaglio facoltativo (es: corsia destra, A-7 direzione Valencia):", "Detalhe opcional (ex: faixa da direita, A-7 sentido Valencia):"],
  ["Ya no está, borrar", "Gone, delete", "Plus là, supprimer", "Nicht mehr da, löschen", "Non c'è più, elimina", "Já não está, apagar"],
  ["Vuelos", "Flights", "Vols", "Flüge", "Voli", "Voos"],
  ["Escribe tu ciudad base arriba para ver cómo volver a casa.", "Enter your home city above to see how to get home.", "Indique ta ville de base en haut pour voir comment rentrer.", "Gib oben deinen Heimatort ein, um zu sehen, wie du heimkommst.", "Inserisci la tua città base qui sopra per vedere come tornare a casa.", "Escreva a sua cidade base acima para ver como voltar a casa."],
  ["Entregado", "Delivered", "Livré", "Übergeben", "Consegnato", "Entregue"],
  ["En curso", "In progress", "En cours", "Laufend", "In corso", "Em curso"],
  ["Entrega", "Delivery", "Livraison", "Übergabe", "Consegna", "Entrega"],
  ["¿Salir sin guardar este PV?", "Leave without saving this report?", "Quitter sans enregistrer ce PV ?", "Ohne Speichern verlassen?", "Uscire senza salvare questo verbale?", "Sair sem guardar este auto?"],
  ["Recogida (salida)", "Pickup (departure)", "Enlèvement (départ)", "Abholung (Abfahrt)", "Ritiro (partenza)", "Recolha (partida)"],
  ["Entrega (llegada)", "Delivery (arrival)", "Livraison (arrivée)", "Übergabe (Ankunft)", "Consegna (arrivo)", "Entrega (chegada)"],
  ["Matrícula", "Plate number", "Immatriculation", "Kennzeichen", "Targa", "Matrícula"],
  ["Marca y modelo", "Make and model", "Marque et modèle", "Marke und Modell", "Marca e modello", "Marca e modelo"],
  ["Cliente / empresa", "Customer / company", "Client / société", "Kunde / Firma", "Cliente / azienda", "Cliente / empresa"],
  ["Email del cliente (opcional)", "Customer email (optional)", "Email du client (facultatif)", "Kunden-E-Mail (optional)", "Email del cliente (facoltativo)", "Email do cliente (opcional)"],
  ["Origen", "Origin", "Départ", "Abholort", "Origine", "Origem"],
  ["Destino", "Destination", "Destination", "Zielort", "Destinazione", "Destino"],
  ["Kilometraje", "Mileage", "Kilométrage", "Kilometerstand", "Chilometraggio", "Quilometragem"],
  ["Combustible / batería", "Fuel / battery", "Carburant / batterie", "Tank / Akku", "Carburante / batteria", "Combustível / bateria"],
  ["Fotos (toca para hacer la foto)", "Photos (tap to take the photo)", "Photos (appuie pour prendre la photo)", "Fotos (zum Fotografieren tippen)", "Foto (tocca per scattare)", "Fotos (toque para tirar a foto)"],
  ["Observaciones", "Remarks", "Observations", "Bemerkungen", "Osservazioni", "Observações"],
  ["Nombre de quien firma", "Name of the signer", "Nom du signataire", "Name des Unterzeichners", "Nome di chi firma", "Nome de quem assina"],
  ["Firma del cliente", "Customer signature", "Signature du client", "Unterschrift des Kunden", "Firma del cliente", "Assinatura do cliente"],
  ["Descripción del daño", "Damage description", "Description du dégât", "Schadensbeschreibung", "Descrizione del danno", "Descrição do dano"],
  ["Estado general, accesorios entregados (llaves, documentación, rueda de repuesto…)", "General condition, items handed over (keys, documents, spare wheel…)", "État général, accessoires remis (clés, papiers, roue de secours…)", "Allgemeiner Zustand, übergebenes Zubehör (Schlüssel, Papiere, Ersatzrad…)", "Stato generale, accessori consegnati (chiavi, documenti, ruota di scorta…)", "Estado geral, acessórios entregues (chaves, documentos, pneu sobresselente…)"],
  ["Persona que entrega el vehículo", "Person handing over the vehicle", "Personne qui remet le véhicule", "Person, die das Fahrzeug übergibt", "Persona che consegna il veicolo", "Pessoa que entrega o veículo"],
  ["Persona que recibe el vehículo", "Person receiving the vehicle", "Personne qui reçoit le véhicule", "Person, die das Fahrzeug übernimmt", "Persona che riceve il veicolo", "Pessoa que recebe o veículo"],
  ["Daños (opcional)", "Damage (optional)", "Dégâts (facultatif)", "Schäden (optional)", "Danni (facoltativo)", "Danos (opcional)"],
  ["Añadir otra foto (daños, detalles…)", "Add another photo (damage, details…)", "Ajouter une autre photo (dégâts, détails…)", "Weiteres Foto hinzufügen (Schäden, Details…)", "Aggiungi un'altra foto (danni, dettagli…)", "Adicionar outra foto (danos, detalhes…)"],
  ["Borrar firma", "Clear signature", "Effacer la signature", "Unterschrift löschen", "Cancella firma", "Apagar assinatura"],
  ["Guardar recogida", "Save pickup", "Enregistrer l'enlèvement", "Abholung speichern", "Salva ritiro", "Guardar recolha"],
  ["Guardar entrega", "Save delivery", "Enregistrer la livraison", "Übergabe speichern", "Salva consegna", "Guardar entrega"],
  ["Frontal", "Front", "Avant", "Vorne", "Anteriore", "Frente"],
  ["Trasera", "Rear", "Arrière", "Hinten", "Posteriore", "Traseira"],
  ["Lateral izquierdo", "Left side", "Côté gauche", "Linke Seite", "Lato sinistro", "Lateral esquerda"],
  ["Lateral derecho", "Right side", "Côté droit", "Rechte Seite", "Lato destro", "Lateral direita"],
  ["Interior", "Interior", "Intérieur", "Innenraum", "Interni", "Interior"],
  ["Cuadro / km", "Dashboard / km", "Tableau de bord / km", "Armaturenbrett / km", "Cruscotto / km", "Painel / km"],
  ["Ángulo delantero derecho", "Front right corner", "Angle avant droit", "Vorne rechts (schräg)", "Angolo anteriore destro", "Ângulo dianteiro direito"],
  ["Ángulo trasero derecho", "Rear right corner", "Angle arrière droit", "Hinten rechts (schräg)", "Angolo posteriore destro", "Ângulo traseiro direito"],
  ["Ángulo trasero izquierdo", "Rear left corner", "Angle arrière gauche", "Hinten links (schräg)", "Angolo posteriore sinistro", "Ângulo traseiro esquerdo"],
  ["Ángulo delantero izquierdo", "Front left corner", "Angle avant gauche", "Vorne links (schräg)", "Angolo anteriore sinistro", "Ângulo dianteiro esquerdo"],
  ["Techo", "Roof", "Toit", "Dach", "Tetto", "Tejadilho"],
  ["Asiento conductor", "Driver seat", "Siège conducteur", "Fahrersitz", "Sedile guidatore", "Banco do condutor"],
  ["Asiento pasajero", "Passenger seat", "Siège passager", "Beifahrersitz", "Sedile passeggero", "Banco do passageiro"],
  ["Asientos traseros", "Rear seats", "Sièges arrière", "Rücksitze", "Sedili posteriori", "Bancos traseiros"],
  ["Maletero", "Boot / trunk", "Coffre", "Kofferraum", "Bagagliaio", "Mala"],
  ["Documentos (opcional)", "Documents (optional)", "Documents (optionnel)", "Dokumente (optional)", "Documenti (facoltativo)", "Documentos (opcional)"],
  ["Llaves (opcional)", "Keys (optional)", "Clés (optionnel)", "Schlüssel (optional)", "Chiavi (facoltativo)", "Chaves (opcional)"],
  ["Reserva", "Reserve", "Réserve", "Reserve", "Riserva", "Reserva"],
  ["Lleno", "Full", "Plein", "Voll", "Pieno", "Cheio"],
  ["Escribe la matrícula.", "Enter the plate number.", "Indique l'immatriculation.", "Gib das Kennzeichen ein.", "Inserisci la targa.", "Escreva a matrícula."],
  ["Escribe el kilometraje.", "Enter the mileage.", "Indique le kilométrage.", "Gib den Kilometerstand ein.", "Inserisci il chilometraggio.", "Escreva a quilometragem."],
  ["Elige el nivel de combustible / batería.", "Choose the fuel / battery level.", "Choisis le niveau de carburant / batterie.", "Wähle den Tank-/Akkustand.", "Scegli il livello di carburante / batteria.", "Escolha o nível de combustível / bateria."],
  ["Haz al menos una foto del vehículo.", "Take at least one photo of the vehicle.", "Prends au moins une photo du véhicule.", "Mach mindestens ein Foto vom Fahrzeug.", "Scatta almeno una foto del veicolo.", "Tire pelo menos uma foto do veículo."],
  ["Escribe el nombre de quien firma.", "Enter the signer's name.", "Indique le nom du signataire.", "Gib den Namen des Unterzeichners ein.", "Inserisci il nome di chi firma.", "Escreva o nome de quem assina."],
  ["Falta la firma del cliente.", "Customer signature missing.", "Il manque la signature du client.", "Unterschrift des Kunden fehlt.", "Manca la firma del cliente.", "Falta a assinatura do cliente."],
  ["SALIDA", "PICKUP", "DÉPART", "ABHOLUNG", "PARTENZA", "PARTIDA"],
  ["LLEGADA", "DELIVERY", "ARRIVÉE", "ÜBERGABE", "ARRIVO", "CHEGADA"],
  ["Guardando firma…", "Saving signature…", "Enregistrement de la signature…", "Unterschrift wird gespeichert…", "Salvataggio firma…", "A guardar assinatura…"],
  ["PV guardado.\n¿Quieres enviar el PDF ahora (email, WhatsApp…)?", "Report saved.\nSend the PDF now (email, WhatsApp…)?", "PV enregistré.\nEnvoyer le PDF maintenant (email, WhatsApp…) ?", "Protokoll gespeichert.\nPDF jetzt senden (E-Mail, WhatsApp…)?", "Verbale salvato.\nVuoi inviare il PDF ora (email, WhatsApp…)?", "Auto guardado.\nQuer enviar o PDF agora (email, WhatsApp…)?"],
  ["ACTA DE ESTADO DEL VEHÍCULO", "VEHICLE CONDITION REPORT", "PROCÈS-VERBAL D'ÉTAT DU VÉHICULE", "FAHRZEUGZUSTANDSPROTOKOLL", "VERBALE DI STATO DEL VEICOLO", "AUTO DE ESTADO DO VEÍCULO"],
  ["Rutivo · Transporte de vehículos", "Rutivo · Vehicle transport", "Rutivo · Convoyage de véhicules", "Rutivo · Fahrzeugüberführung", "Rutivo · Trasporto di veicoli", "Rutivo · Transporte de veículos"],
  ["Vehículo", "Vehicle", "Véhicule", "Fahrzeug", "Veicolo", "Veículo"],
  ["Cliente", "Customer", "Client", "Kunde", "Cliente", "Cliente"],
  ["Email cliente", "Customer email", "Email client", "Kunden-E-Mail", "Email cliente", "Email cliente"],
  ["Trayecto", "Route", "Trajet", "Strecke", "Tragitto", "Trajeto"],
  ["Conductor", "Driver", "Chauffeur", "Fahrer", "Autista", "Condutor"],
  ["Km recorridos", "Km driven", "Km parcourus", "Gefahrene km", "Km percorsi", "Km percorridos"],
  ["RECOGIDA (SALIDA)", "PICKUP (DEPARTURE)", "ENLÈVEMENT (DÉPART)", "ABHOLUNG (ABFAHRT)", "RITIRO (PARTENZA)", "RECOLHA (PARTIDA)"],
  ["ENTREGA (LLEGADA)", "DELIVERY (ARRIVAL)", "LIVRAISON (ARRIVÉE)", "ÜBERGABE (ANKUNFT)", "CONSEGNA (ARRIVO)", "ENTREGA (CHEGADA)"],
  ["Fecha y hora", "Date and time", "Date et heure", "Datum und Uhrzeit", "Data e ora", "Data e hora"],
  ["Combustible", "Fuel", "Carburant", "Tank", "Carburante", "Combustível"],
  ["Ubicación GPS", "GPS location", "Position GPS", "GPS-Standort", "Posizione GPS", "Localização GPS"],
  ["Creando…", "Creating…", "Création…", "Wird erstellt…", "Creazione…", "A criar…"],
  ["Países", "Countries", "Pays", "Länder", "Paesi", "Países"],
  ["Países por plataforma", "Countries per platform", "Pays par plateforme", "Länder pro Plattform", "Paesi per piattaforma", "Países por plataforma"],
  ["Elige de qué países quieres ver las misiones de cada plataforma. Sin nada marcado: todos los países.", "Choose which countries you want to see missions from, for each platform. Nothing selected: all countries.", "Choisis de quels pays tu veux voir les missions pour chaque plateforme. Rien de coché : tous les pays.", "Wähle pro Plattform, aus welchen Ländern du Aufträge sehen willst. Nichts ausgewählt: alle Länder.", "Scegli di quali paesi vuoi vedere le missioni di ogni piattaforma. Niente selezionato: tutti i paesi.", "Escolha de que países quer ver as missões de cada plataforma. Nada marcado: todos os países."],
  ["todos los países", "all countries", "tous les pays", "alle Länder", "tutti i paesi", "todos os países"],
];
const DIC = new Map(FRASES.map(f => [f[0], f]));

// Frases con partes variables: [expresión, {en, fr, de, it, pt}] ($1, $2 = partes variables)
const UNIDADES = { en: { d: "d" }, fr: { d: "j" }, de: { h: "Std.", d: "T." }, it: { d: "g" }, pt: {} };
const PATRONES = [
  [/^hace (\d+) (min|h|d)$/, (m, l) => {
    const n = m[1], u = (UNIDADES[l] || {})[m[2]] || m[2];
    return { en: `${n} ${u} ago`, fr: `il y a ${n} ${u}`, de: `vor ${n} ${u}`, it: `${n} ${u} fa`, pt: `há ${n} ${u}` }[l];
  }],
  [/^(\d+) fecha\(s\)$/, (m, l) => ({ en: `${m[1]} date(s)`, fr: `${m[1]} date(s)`, de: `${m[1]} Datum/Daten`, it: `${m[1]} data/e`, pt: `${m[1]} data(s)` })[l]],
  [/^(\d+) nueva\(s\) desde tu última visita$/, (m, l) => ({ en: `${m[1]} new since your last visit`, fr: `${m[1]} nouvelle(s) depuis ta dernière visite`, de: `${m[1]} neu seit deinem letzten Besuch`, it: `${m[1]} nuova/e dall'ultima visita`, pt: `${m[1]} nova(s) desde a tua última visita` })[l]],
  [/^(\d+) misión\(es\)(?: de (\d+))? · (?:(\d+) ciudad\(es\)|todas las ciudades)((?: · .+)?)$/, (m, l) => {
    const [, a, b, c] = m;
    const resto = m[4] ? m[4].split(" · ").slice(1).map(x => " · " + tr(x)).join("") : "";
    const T = {
      en: [`${a} mission(s)`, ` of ${b}`, `${c} city(ies)`, "all cities"],
      fr: [`${a} mission(s)`, ` sur ${b}`, `${c} ville(s)`, "toutes les villes"],
      de: [`${a} Auftrag/Aufträge`, ` von ${b}`, `${c} Stadt/Städte`, "alle Städte"],
      it: [`${a} missione/i`, ` su ${b}`, `${c} città`, "tutte le città"],
      pt: [`${a} missão(ões)`, ` de ${b}`, `${c} cidade(s)`, "todas as cidades"],
    }[l];
    return T[0] + (b ? T[1] : "") + " · " + (c ? T[2] : T[3]) + resto;
  }],
  [/^Mis ciudades \((\d+)\)$/, (m) => tr("Mis ciudades") + " (" + m[1] + ")"],
  [/^Mis Fechas \((\d+)\)$/, (m) => tr("Mis Fechas") + " (" + m[1] + ")"],
  [/^Cerca de mí: (\d+) km$/, (m, l) => ({ en: `Near me: ${m[1]} km`, fr: `Près de moi : ${m[1]} km`, de: `In meiner Nähe: ${m[1]} km`, it: `Vicino a me: ${m[1]} km`, pt: `Perto de mim: ${m[1]} km` })[l]],
  [/^Desde (\d+) €$/, (m, l) => ({ en: `From ${m[1]} €`, fr: `Dès ${m[1]} €`, de: `Ab ${m[1]} €`, it: `Da ${m[1]} €`, pt: `Desde ${m[1]} €` })[l]],
  [/^Países \((\d+)\)$/, (m) => tr("Países") + " (" + m[1] + ")"],
  [/^Mensajes \((\d+)\)$/, (m) => tr("Mensajes") + " (" + m[1] + ")"],
  [/^(.*) \*$/, (m) => tr(m[1]) + " *"],
  [/^(\d+) anuncio\(s\)( · tus ciudades)?$/, (m, l) => {
    const T = { en: ["listing(s)", "your cities"], fr: ["annonce(s)", "tes villes"], de: ["Anzeige(n)", "deine Städte"],
                it: ["annuncio/i", "le tue città"], pt: ["anúncio(s)", "as suas cidades"] }[l];
    return m[1] + " " + T[0] + (m[2] ? " · " + T[1] : "");
  }],
  [/^([\s\S]*?)\s+· (\d+) nuevo\(s\)$/, { en: "$1  · $2 new", fr: "$1  · $2 nouveau(x)", de: "$1  · $2 neu", it: "$1  · $2 nuovi", pt: "$1  · $2 nova(s)" }],
  [/^Tú: ([\s\S]*)$/, { en: "You: $1", fr: "Toi : $1", de: "Du: $1", it: "Tu: $1", pt: "Você: $1" }],
  [/^No se pudieron cargar las misiones: (.*)$/, { en: "Could not load missions: $1", fr: "Impossible de charger les missions : $1", de: "Aufträge konnten nicht geladen werden: $1", it: "Impossibile caricare le missioni: $1", pt: "Não foi possível carregar as missões: $1" }],
  [/^Error: (.*)\. Revisa tu conexión y vuelve a pulsar Guardar\.$/, { en: "Error: $1. Check your connection and tap Save again.", fr: "Erreur : $1. Vérifie ta connexion et appuie de nouveau sur Enregistrer.", de: "Fehler: $1. Prüfe deine Verbindung und tippe erneut auf Speichern.", it: "Errore: $1. Controlla la connessione e tocca di nuovo Salva.", pt: "Erro: $1. Verifique a ligação e toque novamente em Guardar." }],
  [/^Error: (.*)$/, { en: "Error: $1", fr: "Erreur : $1", de: "Fehler: $1", it: "Errore: $1", pt: "Erro: $1" }],
  [/^No se pudo publicar: (.*)$/, { en: "Could not post: $1", fr: "Publication impossible : $1", de: "Veröffentlichen fehlgeschlagen: $1", it: "Impossibile pubblicare: $1", pt: "Não foi possível publicar: $1" }],
  [/^No se pudo enviar: (.*)$/, { en: "Could not send: $1", fr: "Envoi impossible : $1", de: "Senden fehlgeschlagen: $1", it: "Impossibile inviare: $1", pt: "Não foi possível enviar: $1" }],
  [/^¿Avisar de «(.+)» en tu posición actual\?\n\nHazlo solo con el vehículo parado o si eres pasajero\.$/, { en: "Report “$1” at your current position?\n\nOnly do it when stopped or if you are a passenger.", fr: "Signaler « $1 » à ta position actuelle ?\n\nUniquement à l'arrêt ou si tu es passager.", de: "„$1“ an deinem aktuellen Standort melden?\n\nNur bei stehendem Fahrzeug oder als Beifahrer.", it: "Segnalare «$1» nella tua posizione attuale?\n\nFallo solo a veicolo fermo o se sei un passeggero.", pt: "Avisar de «$1» na sua posição atual?\n\nFaça-o só com o veículo parado ou se for passageiro." }],
  [/^No se pudo enviar el aviso: (.*)$/, { en: "Could not send the alert: $1", fr: "Impossible d'envoyer l'alerte : $1", de: "Meldung konnte nicht gesendet werden: $1", it: "Impossibile inviare l'avviso: $1", pt: "Não foi possível enviar o alerta: $1" }],
  [/^Aviso enviado\. ¡Gracias! Desaparecerá solo en (\d+) h\.$/, { en: "Alert sent. Thanks! It will disappear by itself in $1 h.", fr: "Alerte envoyée. Merci ! Elle disparaîtra toute seule dans $1 h.", de: "Meldung gesendet. Danke! Sie verschwindet in $1 Std. von selbst.", it: "Avviso inviato. Grazie! Sparirà da solo tra $1 h.", pt: "Alerta enviado. Obrigado! Desaparece sozinho em $1 h." }],
  [/^(\d+) aviso\(s\) activos · (\d+) a menos de 30 km de ti$/, { en: "$1 active alert(s) · $2 within 30 km of you", fr: "$1 alerte(s) active(s) · $2 à moins de 30 km de toi", de: "$1 aktive Meldung(en) · $2 im Umkreis von 30 km", it: "$1 avvisi attivi · $2 entro 30 km da te", pt: "$1 alerta(s) ativo(s) · $2 a menos de 30 km de si" }],
  [/^a ([\d.,]+) km$/, { en: "$1 km away", fr: "à $1 km", de: "$1 km entfernt", it: "a $1 km", pt: "a $1 km" }],
  [/^Regreso desde (.+)$/, { en: "Return trip from $1", fr: "Retour depuis $1", de: "Rückfahrt ab $1", it: "Ritorno da $1", pt: "Regresso de $1" }],
  [/^Volver a (.+)$/, { en: "Back to $1", fr: "Rentrer à $1", de: "Zurück nach $1", it: "Tornare a $1", pt: "Voltar a $1" }],
  [/^Misiones que salen de (.+)$/, { en: "Missions leaving from $1", fr: "Missions au départ de $1", de: "Aufträge ab $1", it: "Missioni in partenza da $1", pt: "Missões a partir de $1" }],
  [/^Ninguna por ahora\. Activa los avisos y elige (.+) en «Mis ciudades» para enterarte al momento\.$/, { en: "None yet. Turn on alerts and pick $1 in “My cities” to know right away.", fr: "Aucune pour l'instant. Active les alertes et choisis $1 dans « Mes villes » pour être prévenu tout de suite.", de: "Noch keine. Aktiviere Hinweise und wähle $1 unter „Meine Städte“, um sofort Bescheid zu bekommen.", it: "Nessuna per ora. Attiva gli avvisi e scegli $1 in «Le mie città» per saperlo subito.", pt: "Nenhuma por agora. Ative os alertas e escolha $1 em «As minhas cidades» para saber logo." }],
  [/^Anuncios desde (.+)$/, { en: "Listings from $1", fr: "Annonces depuis $1", de: "Anzeigen ab $1", it: "Annunci da $1", pt: "Anúncios de $1" }],
  [/^Ningún anuncio desde (.+)\.$/, { en: "No listings from $1.", fr: "Aucune annonce depuis $1.", de: "Keine Anzeigen ab $1.", it: "Nessun annuncio da $1.", pt: "Nenhum anúncio de $1." }],
  [/^Publicar «Busco un regreso» desde (.+)$/, { en: "Post “Looking for a ride back” from $1", fr: "Publier « Je cherche un retour » depuis $1", de: "„Suche Rückfahrt“ ab $1 veröffentlichen", it: "Pubblica «Cerco un ritorno» da $1", pt: "Publicar «Procuro regresso» de $1" }],
  [/^No se pudieron cargar los PV: (.*)$/, { en: "Could not load reports: $1", fr: "Impossible de charger les PV : $1", de: "Protokolle konnten nicht geladen werden: $1", it: "Impossibile caricare i verbali: $1", pt: "Não foi possível carregar os autos: $1" }],
  [/^Todavía no tienes ningún PV\.\nPulsa «Nuevo PV» al recoger un vehículo\.$/, { en: "No reports yet.\nTap “New report” when you pick up a vehicle.", fr: "Tu n'as encore aucun PV.\nAppuie sur « Nouveau PV » en récupérant un véhicule.", de: "Noch keine Protokolle.\nTippe bei der Abholung auf „Neues Protokoll“.", it: "Non hai ancora nessun verbale.\nTocca «Nuovo verbale» quando ritiri un veicolo.", pt: "Ainda não tem nenhum auto.\nToque em «Novo auto» ao recolher um veículo." }],
  [/^Ej: (.+)$/, { en: "e.g. $1", fr: "Ex : $1", de: "z. B. $1", it: "Es: $1", pt: "Ex: $1" }],
  [/^Mínimo (\d+)$/, { en: "Minimum $1", fr: "Minimum $1", de: "Mindestens $1", it: "Minimo $1", pt: "Mínimo $1" }],
  [/^Salida: ([\s\S]*)$/, { en: "Pickup: $1", fr: "Départ : $1", de: "Abholung: $1", it: "Partenza: $1", pt: "Partida: $1" }],
  [/^Foto extra (\d+)$/, { en: "Extra photo $1", fr: "Photo supplémentaire $1", de: "Zusatzfoto $1", it: "Foto extra $1", pt: "Foto extra $1" }],
  [/^El kilometraje de llegada es menor que el de salida \((\d+)\)\.$/, { en: "Arrival mileage is lower than at pickup ($1).", fr: "Le kilométrage d'arrivée est inférieur à celui du départ ($1).", de: "Der Kilometerstand bei Ankunft ist niedriger als bei Abholung ($1).", it: "Il chilometraggio d'arrivo è inferiore a quello di partenza ($1).", pt: "A quilometragem de chegada é inferior à de partida ($1)." }],
  [/^Faltan fotos: (.+)\.\n¿Guardar de todas formas\?$/, { en: "Missing photos: $1.\nSave anyway?", fr: "Photos manquantes : $1.\nEnregistrer quand même ?", de: "Fehlende Fotos: $1.\nTrotzdem speichern?", it: "Mancano foto: $1.\nSalvare comunque?", pt: "Faltam fotos: $1.\nGuardar mesmo assim?" }],
  [/^Subiendo fotos… (\d+\/\d+)$/, { en: "Uploading photos… $1", fr: "Envoi des photos… $1", de: "Fotos werden hochgeladen… $1", it: "Caricamento foto… $1", pt: "A enviar fotos… $1" }],
  [/^¿Borrar definitivamente el PV de (.+) y sus fotos\?$/, { en: "Permanently delete the report for $1 and its photos?", fr: "Supprimer définitivement le PV de $1 et ses photos ?", de: "Protokoll für $1 samt Fotos endgültig löschen?", it: "Eliminare definitivamente il verbale di $1 e le sue foto?", pt: "Apagar definitivamente o auto de $1 e as suas fotos?" }],
  [/^Documento generado con Rutivo · (.+) · pág\. (\d+)$/, { en: "Document generated with Rutivo · $1 · page $2", fr: "Document généré avec Rutivo · $1 · page $2", de: "Erstellt mit Rutivo · $1 · Seite $2", it: "Documento generato con Rutivo · $1 · pag. $2", pt: "Documento gerado com Rutivo · $1 · pág. $2" }],
  [/^Daños: ([\s\S]*)$/, { en: "Damage: $1", fr: "Dégâts : $1", de: "Schäden: $1", it: "Danni: $1", pt: "Danos: $1" }],
  [/^Firma de (.+):$/, { en: "Signature of $1:", fr: "Signature de $1 :", de: "Unterschrift von $1:", it: "Firma di $1:", pt: "Assinatura de $1:" }],
  [/^Acta de estado del vehículo (.+) – (entrega|recogida)\.$/, (m, l) => {
    const e = m[2] === "entrega";
    return { en: `Vehicle condition report ${m[1]} – ${e ? "delivery" : "pickup"}.`,
             fr: `PV d'état du véhicule ${m[1]} – ${e ? "livraison" : "enlèvement"}.`,
             de: `Fahrzeugzustandsprotokoll ${m[1]} – ${e ? "Übergabe" : "Abholung"}.`,
             it: `Verbale di stato del veicolo ${m[1]} – ${e ? "consegna" : "ritiro"}.`,
             pt: `Auto de estado do veículo ${m[1]} – ${e ? "entrega" : "recolha"}.` }[l];
  }],
  [/^Hola,\n\nAdjunto el PV del vehículo (.+)\.\n\nSaludos,\n([\s\S]*)$/, { en: "Hello,\n\nPlease find attached the condition report for vehicle $1.\n\nBest regards,\n$2", fr: "Bonjour,\n\nCi-joint le PV du véhicule $1.\n\nCordialement,\n$2", de: "Hallo,\n\nanbei das Übergabeprotokoll für das Fahrzeug $1.\n\nViele Grüße,\n$2", it: "Buongiorno,\n\nin allegato il verbale del veicolo $1.\n\nCordiali saluti,\n$2", pt: "Olá,\n\nEm anexo o auto do veículo $1.\n\nCumprimentos,\n$2" }],
  [/^No se pudo crear el PDF: (.*)$/, { en: "Could not create the PDF: $1", fr: "Impossible de créer le PDF : $1", de: "PDF konnte nicht erstellt werden: $1", it: "Impossibile creare il PDF: $1", pt: "Não foi possível criar o PDF: $1" }],
];

// Textos con formato (negrita) que se traducen enteros
const HTML_TR = {
  pPitch: {
    en: 'All vehicle-delivery missions from the platforms, in real time and in one place.<br><b>€34.99/month</b> · <b>7 days free</b>',
    fr: 'Toutes les missions de convoyage des plateformes, en temps réel et au même endroit.<br><b>34,99 €/mois</b> · <b>7 jours gratuits</b>',
    de: 'Alle Überführungsaufträge der Plattformen, in Echtzeit an einem Ort.<br><b>34,99 €/Monat</b> · <b>7 Tage gratis</b>',
    it: 'Tutte le missioni di convogliamento delle piattaforme, in tempo reale e in un unico posto.<br><b>34,99 €/mese</b> · <b>7 giorni gratis</b>',
    pt: 'Todas as missões de convoyagem das plataformas, em tempo real e num só lugar.<br><b>34,99 €/mês</b> · <b>7 dias grátis</b>',
  },
  h1SinAbono: {
    en: '🔒 No subscription', fr: '🔒 Pas d\'abonnement', de: '🔒 Kein Abo', it: '🔒 Nessun abbonamento', pt: '🔒 Sem subscrição',
  },
  pEntrar: {
    en: 'Sign in with the <b>same email</b> you used to subscribe.',
    fr: 'Connecte-toi avec le <b>même email</b> que celui de ton abonnement.',
    de: 'Melde dich mit der <b>gleichen E-Mail</b> an, mit der du abonniert hast.',
    it: 'Accedi con la <b>stessa email</b> che hai usato per abbonarti.',
    pt: 'Entra com o <b>mesmo email</b> que usaste para subscrever.',
  },
  pSinAbono: {
    en: 'We couldn\'t find an active subscription for <b id="emailSin"></b>.<br>Subscribe with <b>this same email</b>. Then wait a few minutes and tap “Check again”.',
    fr: 'Aucun abonnement actif trouvé pour <b id="emailSin"></b>.<br>Abonne-toi avec <b>ce même email</b>. Attends ensuite quelques minutes et appuie sur « Vérifier à nouveau ».',
    de: 'Kein aktives Abo für <b id="emailSin"></b> gefunden.<br>Abonniere mit <b>genau dieser E-Mail</b>. Warte dann ein paar Minuten und tippe auf „Erneut prüfen“.',
    it: 'Nessun abbonamento attivo per <b id="emailSin"></b>.<br>Abbonati con <b>questa stessa email</b>. Poi attendi qualche minuto e tocca «Controlla di nuovo».',
    pt: 'Não encontrámos uma subscrição ativa para <b id="emailSin"></b>.<br>Subscreva com <b>este mesmo email</b>. Depois aguarde alguns minutos e toque em «Verificar novamente».',
  },
};

// ---------- Traducir un texto ----------
const BORDES = /^([\s\p{Extended_Pictographic}️‍]*)([\s\S]*?)([\s\p{Extended_Pictographic}️‍]*)$/u;
function trNucleo(s) {
  const f = DIC.get(s);
  if (f) return f[COL[idioma]];
  for (const [re, plantilla] of PATRONES) {
    const m = s.match(re);
    if (!m) continue;
    if (typeof plantilla === "function") { const r = plantilla(m, idioma); if (r != null) return r; continue; }
    if (plantilla[idioma]) return plantilla[idioma].replace(/\$(\d)/g, (_, n) => m[+n] ?? "");
  }
  return null;
}
function tr(s) {
  if (idioma === "es" || s == null) return s;
  s = String(s);
  const directo = trNucleo(s);
  if (directo != null) return directo;
  const b = s.match(BORDES);
  if (b && b[2] && (b[1] || b[3])) {
    const r = trNucleo(b[2]);
    if (r != null) return b[1] + r + b[3];
  }
  return s;
}

// alert / confirm / prompt traducidos
if (idioma !== "es") {
  const _a = window.alert.bind(window), _c = window.confirm.bind(window), _p = window.prompt.bind(window);
  window.alert = (m) => _a(tr(m));
  window.confirm = (m) => _c(tr(m));
  window.prompt = (m, d) => _p(tr(m), d);
}

// ---------- Traducir la pantalla (y lo que aparezca después) ----------
const SALTAR = "h1, .texto, .burbuja, .ciudad, .plat, script, style, textarea, .leaflet-control-attribution, #selIdioma, #selIdioma2";
const hechoTexto = new WeakMap(), hechoAttr = new WeakMap();
function trNodo(n) {
  if (n.nodeType === 3) {
    const p = n.parentElement;
    if (!p || p.closest(SALTAR) || !n.data.trim() || hechoTexto.get(n) === n.data) return;
    const t = tr(n.data);
    if (t !== n.data) { hechoTexto.set(n, t); n.data = t; }
    return;
  }
  if (n.nodeType !== 1 || n.matches(SALTAR)) return;
  for (const a of ["placeholder", "title"]) {
    const v = n.getAttribute(a);
    if (!v) continue;
    const ya = hechoAttr.get(n) || {};
    if (ya[a] === v) continue;
    const t = tr(v);
    if (t !== v) { ya[a] = t; hechoAttr.set(n, ya); n.setAttribute(a, t); }
  }
  for (const c of n.childNodes) trNodo(c);
}

function iniciarIdioma() {
  // Selectores de idioma (pantalla de acceso + cabecera)
  for (const id of ["selIdioma", "selIdioma2"]) {
    const s = document.getElementById(id);
    if (!s) continue;
    for (const [k, v] of Object.entries(IDIOMAS)) { const o = document.createElement("option"); o.value = k; o.textContent = v; s.append(o); }
    s.value = idioma;
    s.onchange = () => { try { localStorage.setItem("idioma", JSON.stringify(s.value)); } catch {} location.reload(); };
  }
  if (idioma === "es") return;
  for (const [id, t] of Object.entries(HTML_TR)) { const e = document.getElementById(id); if (e && t[idioma]) e.innerHTML = t[idioma]; }
  trNodo(document.body);
  new MutationObserver((cambios) => {
    for (const c of cambios) {
      if (c.type === "characterData") trNodo(c.target);
      else if (c.type === "attributes") trNodo(c.target);
      else for (const n of c.addedNodes) trNodo(n);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title"] });
}
