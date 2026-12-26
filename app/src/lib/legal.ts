import type { Locale } from '~/paraglide/runtime'

/** `link`: a page of the site the section points to, with its label (SKATGO-185: deleting an account). */
type LegalSection = { id: string; title: string; paragraphs: string[]; contact?: boolean; link?: { to: '/delete-account'; label: string } }
type LegalDocument = { intro: string; sections: LegalSection[] }
type LegalCopy = { privacy: LegalDocument; terms: LegalDocument }

export const LEGAL_UPDATED = '2026-12-26'
export const TERMS_UPDATED = '2026-11-09'

export const LEGAL_OPERATOR = {
  name: 'Olena Holub',
  email: 'intentplex@gmail.com',
  phone: '+353 830091396',
  phoneHref: 'tel:+353830091396',
  address: '2 Hume Street, Dublin 2, Ireland',
}

const operator: Record<Locale, LegalSection> = {
  en: {
    id: 'operator',
    title: 'Operator and contact',
    contact: true,
    paragraphs: [
      'SkatGo is operated by Olena Holub, an individual operating from Ireland. She is responsible for the service, its commercial operation and the processing of personal data described here.',
      'References to "we", "us" and the "SkatGo team" mean this operator and the people authorised to work on the service. SkatGo is the product name; it is not a claim that a company has been incorporated.',
      'Contact the operator using the details below, including for questions about the service or requests concerning your account, tournament records or other personal data.',
    ],
  },
  de: {
    id: 'operator',
    title: 'Anbieter und Kontakt (Impressum)',
    contact: true,
    paragraphs: [
      'SkatGo wird von Olena Holub als Einzelperson von Irland aus betrieben. Sie ist für den Dienst, seinen kommerziellen Betrieb und die hier beschriebene Verarbeitung personenbezogener Daten verantwortlich.',
      'Mit "wir", "uns" und dem "SkatGo-Team" sind diese Betreiberin und die zur Mitarbeit am Dienst befugten Personen gemeint. SkatGo ist der Produktname; damit wird nicht behauptet, dass eine Gesellschaft gegründet wurde.',
      'Über die folgenden Kontaktdaten erreichst du die Betreiberin auch bei Fragen zum Dienst oder Anfragen zu deinem Konto, Turnierdaten und anderen personenbezogenen Daten.',
    ],
  },
}

export const LEGAL: Record<Locale, LegalCopy> = {
  en: {
    privacy: {
      intro: 'SkatGo uses data to run its Skat course, games, optional accounts and forum, and to understand how the site is used.',
      sections: [
        operator.en,
        {
          id: 'accounts',
          title: 'Accounts and Google sign-in',
          paragraphs: [
            'You can use the course and free play without an account. If you choose to register, Clerk manages your account, email address and login session.',
            'If you choose Google sign-in, Google supplies Clerk with your account identifier, email address and basic profile, such as your name and profile picture. SkatGo uses these details for authentication and account display. It does not request access to Gmail, Drive, Calendar or your Google password.',
            'Your Clerk account identifier can identify your daily tournament entry, your record of play and what you write in the forum. Google login details are not deliberately sent to product analytics.',
          ],
        },
        {
          id: 'device',
          title: 'Data on your device',
          paragraphs: [
            'Lesson progress, stars, game totals and card-colour preferences are saved in this browser. They are not synchronized to your account. A language cookie remembers a language you select, and an appearance cookie remembers light or dark if you choose one.',
            'Clearing site data removes local progress and preferences.',
            'Clerk uses cookies and similar storage for authentication and security. Playing the deal of the day or finishing a free game as a guest sets a secure device cookie, lasting up to 400 days, to keep your games on this device. The game service receives a hash of that identifier, not the cookie value.',
          ],
        },
        {
          id: 'games',
          title: 'Games and public results',
          paragraphs: [
            'The daily tournament stores a player identifier, moves, results, scores and timestamps on the server. When you finish a tournament, your entry appears with its score and rank on the public leaderboard under a name of two words assigned at random, which you can change. Do not choose a name that reveals information you do not want to publish.',
            'Signing in attaches this device\'s guest games to your account: today\'s guest entry, and every game kept for this device. Daily records do not automatically disappear at midnight. Free-play state is instead held in an encrypted game token that is valid for one day. This browser keeps it, with the round\'s finished deals, so that a reload continues the game. Each finished free-play deal is also stored — your score and the AI\'s on the same cards, the day and who played — with your account when you are signed in, or as a guest with this device, for your record of play, which only you see.',
            'If you share your deal of the day, its result — the day, your score and the AI\'s — is stored under a short code, so that the link you send can show it and let others play the same deal. The shared page and its picture show no name. Sharing to WhatsApp, Facebook, Telegram, X or Instagram happens in those apps, under their terms; SkatGo loads none of their scripts.',
            'Opening a private table takes an account; joining one does not. If you sit at someone else\'s table as a guest and sign up while you are there, we record once whose table it was, so that it is known who invited you.',
          ],
        },
        {
          id: 'forum',
          title: 'The forum',
          paragraphs: [
            'Reading the forum needs no account. If you write a post, comment or report there, we store it on the server with your account identifier and the time. Posts and comments are public and appear under your leaderboard name, never your email address. Announcements and articles by SkatGo appear under SkatGo.',
            'A report and its optional reason are seen only by the operator. If the operator hides a post or comment, the reason is stored with it and shown to you. The forum sends no notifications. You can delete your own posts and comments at any time; deleting a post also deletes its comments. Posts the operator approves can be indexed by search engines.',
          ],
        },
        {
          id: 'analytics',
          title: 'Usage measurement',
          paragraphs: [
            'On the published site, PostHog Cloud EU receives page views and interaction events, such as course and game actions. It uses a browser identifier stored in local storage. A persistent identifier can distinguish visits even without a name or email address.',
            'After you sign in, these events, including earlier ones from the same browser, are linked to your SkatGo account identifier until you sign out. They reach PostHog via skatgo.com. Session recording and surveys are disabled. This is usage measurement, not a recording of your screen. The current integration starts automatically when you visit; it does not present an analytics consent choice.',
          ],
        },
        {
          id: 'providers',
          title: 'Service providers and technical data',
          paragraphs: [
            'RackNerd hosts the site and tournament database on a server in France, and Cloudflare stores the database\'s encrypted backups. Clerk provides authentication, Google provides Google sign-in and externally loaded fonts, Microsoft (Azure OpenAI) translates forum posts and comments into the site\'s other language, and PostHog provides usage measurement.',
            'Requests to the site and these services transmit technical information such as IP address, browser information and the requested resource. SkatGo also uses an IP address or account identifier to limit abusive requests. Providers can process data outside your country under their own applicable terms and safeguards.',
            'Data is shared for these functions, not to sell your Google profile or use Google login data for advertising or AI training. Provider security, log retention and international processing are not controlled solely by this application.',
          ],
        },
        {
          id: 'deletion',
          title: 'Deleting your account',
          paragraphs: [
            'You can delete your account yourself at any time, on skatgo.com or in the SkatGo app for Android: in the settings, under your nickname, or on the page linked below. This deletes your account at Clerk and everything SkatGo holds under it: your nickname, your daily tournament entries and places on the boards, your record of play, including the games of devices you signed in on, your practice answers, your shared results and the record of whose table you signed up at.',
            'Your forum posts and comments stay public, under "Deleted player" and without any link to you. Data saved in your browser stays until you clear it. What service providers keep under their own terms, such as logs, is not part of this deletion.',
          ],
          link: { to: '/delete-account', label: 'Delete your account' },
        },
        {
          id: 'choices',
          title: 'Your choices and data requests',
          paragraphs: [
            'You can remain signed out, clear browser site data, and manage your Google connection in your Google Account. Revoking Google access does not itself delete data already held by Clerk or SkatGo.',
            'Applicable privacy law may give you rights to access, correct, delete or receive your personal data, restrict processing, object to processing, or withdraw consent where processing relies on consent. You may also complain to your data protection authority.',
            'Browser data remains until cleared or expired. Account and tournament records remain after you stop using the site, until you delete your account (see "Deleting your account"). You can also contact the operator above to request access or deletion. Include enough information to identify the relevant account or entry, but do not send your password.',
          ],
        },
      ],
    },
    terms: {
      intro: 'SkatGo is a free Skat learning and practice service. These terms apply to its course, games, daily tournament and optional account.',
      sections: [
        operator.en,
        {
          id: 'use',
          title: 'Using SkatGo',
          paragraphs: [
            'You may use the course and free play without registering. An account is optional. Keep your login credentials private and use an account you are entitled to use.',
            'Account providers can impose age requirements. Children should involve a parent or guardian when creating an account or sharing personal information. Do not bypass provider restrictions.',
          ],
        },
        {
          id: 'fair-play',
          title: 'Fair play and public nicknames',
          paragraphs: [
            'The daily tournament of six deals allows one entry per player per day. Scores and leaderboard positions follow the applicable scoring rules and the completed games recorded by the server. Do not manipulate scores, create extra identities to gain an advantage, automate abusive requests or interfere with other players.',
            'Leaderboard names, whether assigned at random or chosen by you, appear publicly with tournament results. Do not impersonate someone, disclose private information or use illegal or abusive content. SkatGo may remove an unsuitable nickname or restrict abusive access.',
          ],
        },
        {
          id: 'forum',
          title: 'Writing in the forum',
          paragraphs: [
            'Be friendly and stay on topic: Skat, SkatGo and feedback. Do not post illegal content, insults, harassment, advertising or spam, other people\'s personal data, or content you have no right to publish. One account may write a limited number of posts, comments and reports a day.',
            'Anyone signed in can report a post or comment. SkatGo may hide content that breaks these rules or the law; the author sees the reason and can contact the operator to object. You keep the rights to what you write and allow SkatGo to show it in the forum and its search results until you delete it.',
          ],
        },
        {
          id: 'guidance',
          title: 'Learning and hints',
          paragraphs: [
            'Games, hints and explanations are for learning and practice. Check important rule questions against the published Skat rules.',
            'Scores have no cash value. The service does not take stakes or provide cash gambling. Completing the course does not guarantee a particular result in games or competitions.',
          ],
        },
        {
          id: 'content',
          title: 'Content and availability',
          paragraphs: [
            'You may access the course for learning and practice. Copyright and third-party licence rights remain with their owners; these terms do not grant ownership of the site or its content.',
            'SkatGo may update its lessons, games and features. Network failures and maintenance can interrupt play or affect unsaved progress. Continuous availability and preservation of every game are not guaranteed. These terms do not exclude rights or liability that applicable law does not allow to be excluded.',
          ],
        },
        {
          id: 'privacy',
          title: 'Privacy and changes',
          paragraphs: [
            'The Privacy Policy explains how accounts, device storage, game records, analytics and forum posts are handled. These terms are not consent to optional data processing.',
            'The date above identifies this version. Changes will be published here. You can stop using the service at any time.',
          ],
        },
      ],
    },
  },
  de: {
    privacy: {
      intro: 'SkatGo verwendet Daten für den Skatkurs, Spiele, freiwillige Konten und das Forum sowie zur Auswertung der Websitenutzung.',
      sections: [
        operator.de,
        {
          id: 'accounts',
          title: 'Konto und Google-Anmeldung',
          paragraphs: [
            'Du kannst den Kurs und das freie Spiel ohne Konto nutzen. Wenn du dich registrierst, verwaltet Clerk dein Konto, deine E-Mail-Adresse und deine Anmeldesitzung.',
            'Bei der Google-Anmeldung übermittelt Google an Clerk deine Kontokennung, E-Mail-Adresse und grundlegende Profildaten, etwa Name und Profilbild. SkatGo nutzt diese Angaben zur Anmeldung und Kontoanzeige. Es fordert keinen Zugriff auf Gmail, Drive, Kalender oder dein Google-Passwort an.',
            'Deine Clerk-Kontokennung kann deinen Eintrag im Tagesturnier, dein Spielprofil und deine Forenbeiträge zuordnen. Google-Anmeldedaten werden nicht gezielt an die Nutzungsanalyse übermittelt.',
          ],
        },
        {
          id: 'device',
          title: 'Daten auf deinem Gerät',
          paragraphs: [
            'Lernfortschritt, Sterne, Spielstatistik und Kartenfarben werden in diesem Browser gespeichert. Sie werden nicht mit deinem Konto synchronisiert. Ein Sprach-Cookie merkt sich die Sprache, die du auswählst, und ein Darstellungs-Cookie Hell oder Dunkel, wenn du eines wählst.',
            'Das Löschen der Websitedaten entfernt lokalen Fortschritt und Einstellungen.',
            'Clerk verwendet Cookies und ähnliche Speicher für Anmeldung und Sicherheit. Wenn du als Gast das Spiel des Tages spielst oder ein freies Spiel beendest, wird ein sicheres Geräte-Cookie für bis zu 400 Tage gesetzt, um deine Spiele auf diesem Gerät zu behalten. Der Spielserver erhält nur einen Hash dieser Kennung, nicht den Cookie-Wert.',
          ],
        },
        {
          id: 'games',
          title: 'Spiele und öffentliche Ergebnisse',
          paragraphs: [
            'Das Tagesturnier speichert Spielerkennung, Spielzüge, Ergebnisse, Punkte und Zeitangaben auf dem Server. Wenn du ein Turnier beendest, erscheint dein Eintrag mit Punktzahl und Rang in der öffentlichen Bestenliste – unter einem zufällig vergebenen Namen aus zwei Wörtern, den du ändern kannst. Wähle keinen Namen, der unerwünschte persönliche Informationen offenlegt.',
            'Bei der Anmeldung werden die Gastspiele dieses Geräts deinem Konto zugeordnet: der heutige Gasteintrag und jedes für dieses Gerät gespeicherte Spiel. Turnierdaten werden nicht automatisch um Mitternacht gelöscht. Beim freien Spiel liegt der Spielstand dagegen in einem verschlüsselten Spiel-Token, das einen Tag gültig ist. Dieser Browser speichert es mit den fertigen Spielen der Runde, damit Neuladen das Spiel fortsetzt. Jedes fertige Spiel im freien Spiel wird außerdem gespeichert – deine Punkte und die der KI auf denselben Karten, der Tag und wer gespielt hat –, angemeldet mit deinem Konto, als Gast mit diesem Gerät, für dein Spielprofil, das nur du siehst.',
            'Teilst du dein Spiel des Tages, wird sein Ergebnis – der Tag, deine Punkte und die der KI – unter einem kurzen Code gespeichert, damit der geteilte Link es zeigen und andere dasselbe Spiel spielen lassen kann. Die geteilte Seite und ihr Bild zeigen keinen Namen. Das Teilen über WhatsApp, Facebook, Telegram, X oder Instagram geschieht in diesen Apps, nach deren Bedingungen; SkatGo lädt keine ihrer Skripte.',
            'Einen privaten Tisch eröffnest du mit einem Konto, mitspielen kannst du ohne. Wenn du als Gast an einem fremden Tisch sitzt und dich dort registrierst, speichern wir einmalig, an wessen Tisch das war – damit bekannt ist, wer dich eingeladen hat.',
          ],
        },
        {
          id: 'forum',
          title: 'Das Forum',
          paragraphs: [
            'Zum Lesen des Forums brauchst du kein Konto. Wenn du dort einen Beitrag, Kommentar oder eine Meldung schreibst, speichern wir ihn mit deiner Kontokennung und der Uhrzeit auf dem Server. Beiträge und Kommentare sind öffentlich und erscheinen unter deinem Namen auf der Rangliste, nie unter deiner E-Mail-Adresse. Ankündigungen und Artikel von SkatGo erscheinen unter SkatGo.',
            'Eine Meldung und ihr optionaler Grund sind nur für die Betreiberin sichtbar. Blendet die Betreiberin einen Beitrag oder Kommentar aus, wird der Grund dazu gespeichert und dir angezeigt. Das Forum verschickt keine Benachrichtigungen. Deine eigenen Beiträge und Kommentare kannst du jederzeit löschen; mit einem Beitrag werden auch seine Kommentare gelöscht. Beiträge, die die Betreiberin freigibt, können von Suchmaschinen erfasst werden.',
          ],
        },
        {
          id: 'analytics',
          title: 'Nutzungsanalyse',
          paragraphs: [
            'Auf der veröffentlichten Website erhält PostHog Cloud EU Seitenaufrufe und Interaktionsereignisse, etwa Kurs- und Spielaktionen. Eine Browserkennung wird im lokalen Speicher abgelegt. Auch ohne Namen oder E-Mail-Adresse kann eine dauerhafte Kennung Besuche unterscheiden.',
            'Nach der Anmeldung werden diese Ereignisse, auch frühere aus demselben Browser, bis zur Abmeldung mit deiner SkatGo-Kontokennung verknüpft. Sie gehen über skatgo.com an PostHog. Sitzungsaufzeichnungen und Umfragen sind deaktiviert. Es geht um Nutzungsereignisse, nicht um Bildschirmaufnahmen. Die aktuelle Integration startet beim Besuch automatisch und bietet keine Auswahl zur Zustimmung zur Analyse.',
          ],
        },
        {
          id: 'providers',
          title: 'Dienstleister und technische Daten',
          paragraphs: [
            'RackNerd hostet Website und Turnierdatenbank auf einem Server in Frankreich, und Cloudflare speichert die verschlüsselten Sicherungen der Datenbank. Clerk übernimmt die Anmeldung, Google die Google-Anmeldung und extern geladene Schriftarten, Microsoft (Azure OpenAI) übersetzt Forenbeiträge und Kommentare in die andere Sprache der Website, und PostHog übernimmt die Nutzungsanalyse.',
            'Anfragen an die Website und diese Dienste übermitteln technische Angaben wie IP-Adresse, Browserinformationen und angeforderte Ressource. SkatGo verwendet eine IP-Adresse oder Kontokennung auch zur Begrenzung missbräuchlicher Anfragen. Dienstleister können Daten außerhalb deines Landes nach ihren anwendbaren Bedingungen und Schutzmaßnahmen verarbeiten.',
            'Die Weitergabe dient diesen Funktionen, nicht dem Verkauf deines Google-Profils oder der Verwendung von Google-Anmeldedaten für Werbung oder KI-Training. Sicherheit, Protokollaufbewahrung und internationale Verarbeitung der Dienstleister werden nicht allein von dieser Anwendung bestimmt.',
          ],
        },
        {
          id: 'deletion',
          title: 'Konto löschen',
          paragraphs: [
            'Du kannst dein Konto jederzeit selbst löschen, auf skatgo.com oder in der SkatGo-App für Android: in den Einstellungen unter deinem Spitznamen oder auf der unten verlinkten Seite. Gelöscht werden dein Konto bei Clerk und alles, was SkatGo darunter speichert: dein Spitzname, deine Einträge im Tagesturnier und deine Plätze in den Wertungen, dein Skat-Profil einschließlich der Spiele von Geräten, auf denen du angemeldet warst, deine Übungsantworten, deine geteilten Ergebnisse und der Vermerk, an wessen Tisch du dich registriert hast.',
            'Deine Beiträge und Kommentare im Forum bleiben öffentlich, unter „Gelöschter Spieler“ und ohne Bezug zu dir. Daten in deinem Browser bleiben, bis du sie löschst. Was Dienstleister nach ihren eigenen Bedingungen speichern, etwa Protokolle, gehört nicht zu dieser Löschung.',
          ],
          link: { to: '/delete-account', label: 'Konto löschen' },
        },
        {
          id: 'choices',
          title: 'Deine Möglichkeiten und Datenanfragen',
          paragraphs: [
            'Du kannst ohne Anmeldung bleiben, Websitedaten im Browser löschen und die Google-Verbindung in deinem Google-Konto verwalten. Der Widerruf des Google-Zugriffs löscht nicht automatisch bereits bei Clerk oder SkatGo gespeicherte Daten.',
            'Das anwendbare Datenschutzrecht kann dir Rechte auf Auskunft, Berichtigung, Löschung, Datenübertragbarkeit, Einschränkung und Widerspruch geben. Beruht eine Verarbeitung auf Einwilligung, kannst du diese widerrufen. Du kannst dich auch bei deiner Datenschutzaufsichtsbehörde beschweren.',
            'Browserdaten bleiben bis zum Löschen oder Ablauf erhalten. Konto- und Turnierdaten bleiben auch nach Ende der Nutzung gespeichert, bis du dein Konto löschst (siehe „Konto löschen“). Du kannst auch bei der oben genannten Betreiberin Auskunft oder Löschung anfragen. Nenne ausreichend Angaben zur Zuordnung des Kontos oder Eintrags, aber sende kein Passwort.',
          ],
        },
      ],
    },
    terms: {
      intro: 'SkatGo ist ein kostenloses Angebot zum Skatlernen und Üben. Diese Bedingungen gelten für Kurs, Spiele, Tagesturnier und das freiwillige Konto.',
      sections: [
        operator.de,
        {
          id: 'use',
          title: 'SkatGo nutzen',
          paragraphs: [
            'Kurs und freies Spiel sind ohne Registrierung nutzbar. Ein Konto ist freiwillig. Halte Zugangsdaten geheim und nutze nur ein Konto, zu dessen Nutzung du berechtigt bist.',
            'Anmeldeanbieter können Altersvorgaben haben. Kinder sollten Eltern oder Sorgeberechtigte einbeziehen, wenn sie ein Konto erstellen oder persönliche Daten teilen. Umgehe keine Beschränkungen der Anbieter.',
          ],
        },
        {
          id: 'fair-play',
          title: 'Fair spielen und Spitznamen wählen',
          paragraphs: [
            'Im Tagesturnier mit sechs Spielen ist ein Eintrag pro Spieler und Tag vorgesehen. Punkte und Ranglistenplätze richten sich nach den geltenden Wertungsregeln und den auf dem Server aufgezeichneten abgeschlossenen Spielen. Manipuliere keine Ergebnisse, lege keine zusätzlichen Identitäten zur Vorteilsnahme an und störe andere Spieler oder den Dienst nicht durch automatisierte missbräuchliche Anfragen.',
            'Namen in der Rangliste – zufällig vergeben oder von dir gewählt – erscheinen öffentlich mit den Turnierergebnissen. Gib dich nicht als andere Person aus und veröffentliche keine privaten, rechtswidrigen oder beleidigenden Inhalte. SkatGo kann ungeeignete Spitznamen entfernen und missbräuchliche Zugriffe beschränken.',
          ],
        },
        {
          id: 'forum',
          title: 'Im Forum schreiben',
          paragraphs: [
            'Bleib freundlich und beim Thema: Skat, SkatGo und Feedback. Keine rechtswidrigen Inhalte, Beleidigungen, Belästigung, Werbung oder Spam, keine personenbezogenen Daten anderer und nichts, was du nicht veröffentlichen darfst. Ein Konto kann am Tag nur eine begrenzte Zahl von Beiträgen, Kommentaren und Meldungen schreiben.',
            'Wer angemeldet ist, kann einen Beitrag oder Kommentar melden. SkatGo kann Inhalte ausblenden, die gegen diese Regeln oder das Gesetz verstoßen; der Autor sieht den Grund und kann sich bei der Betreiberin dagegen wenden. Die Rechte an deinen Texten behältst du; du erlaubst SkatGo, sie im Forum und in dessen Suchergebnissen zu zeigen, bis du sie löschst.',
          ],
        },
        {
          id: 'guidance',
          title: 'Lernen und Hinweise',
          paragraphs: [
            'Spiele, Hinweise und Erklärungen dienen dem Lernen und Üben. Prüfe wichtige Regelfragen anhand der veröffentlichten Skatregeln.',
            'Punkte haben keinen Geldwert. Das Angebot nimmt keine Geldeinsätze an und bietet kein Glücksspiel um Geld. Der Kursabschluss garantiert kein bestimmtes Ergebnis in Spielen oder Wettbewerben.',
          ],
        },
        {
          id: 'content',
          title: 'Inhalte und Verfügbarkeit',
          paragraphs: [
            'Du darfst den Kurs zum Lernen und Üben nutzen. Urheberrechte und Lizenzrechte Dritter verbleiben bei ihren Inhabern; diese Bedingungen übertragen kein Eigentum an der Website oder ihren Inhalten.',
            'SkatGo kann Lektionen, Spiele und Funktionen aktualisieren. Netzstörungen und Wartung können Spiele unterbrechen oder ungesicherten Fortschritt beeinträchtigen. Dauerhafte Verfügbarkeit und der Erhalt jedes Spiels werden nicht garantiert. Gesetzlich nicht ausschließbare Rechte und Haftung bleiben unberührt.',
          ],
        },
        {
          id: 'privacy',
          title: 'Datenschutz und Änderungen',
          paragraphs: [
            'Die Datenschutzerklärung erläutert den Umgang mit Konten, Gerätespeicher, Spielaufzeichnungen, Nutzungsanalyse und Forenbeiträgen. Diese Bedingungen sind keine Einwilligung in optionale Datenverarbeitung.',
            'Das Datum oben bezeichnet diese Fassung. Änderungen werden hier veröffentlicht. Du kannst die Nutzung jederzeit beenden.',
          ],
        },
      ],
    },
  },
}
