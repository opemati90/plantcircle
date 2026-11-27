// Auth email copy in every app language. Informal "you", no em-dashes, the app's own word for
// a Plan in each language. Native-speaker review pending, like the app's own translations.

export const LANGUAGES = ['en', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt'] as const;
export type Language = (typeof LANGUAGES)[number];

export type EmailCopy = {
  /** {code} is replaced with the code. */
  subject: string;
  heading: string;
  lead: string;
  expiry: string;
  ignore: string;
  webSubject: string;
  webHeading: string;
  webLead: string;
  webButton: string;
  orCode: string;
  tagline: string;
  why: string;
};

export const COPY: Record<Language, EmailCopy> = {
  en: {
    subject: '{code} is your PlantCircle code',
    heading: 'Your sign-in code',
    lead: 'Enter this code in PlantCircle to sign in.',
    expiry: 'It works for 10 minutes.',
    ignore: 'Didn’t ask for this? You can ignore this email. Nobody can sign in without the code.',
    webSubject: 'Confirm your spot on PlantCircle',
    webHeading: 'Confirm your spot',
    webLead: 'Tap the button to confirm your email and see your Plan.',
    webButton: 'Open my Plan',
    orCode: 'Or enter this code:',
    tagline: 'PlantCircle, the weekly cook club.',
    why: 'You’re getting this email because this address was entered in PlantCircle.',
  },
  de: {
    subject: '{code} ist dein PlantCircle-Code',
    heading: 'Dein Anmeldecode',
    lead: 'Gib diesen Code in PlantCircle ein, um dich anzumelden.',
    expiry: 'Er ist 10 Minuten gültig.',
    ignore:
      'Das warst du nicht? Dann kannst du diese E-Mail ignorieren. Ohne den Code kann sich niemand anmelden.',
    webSubject: 'Bestätige deinen Platz bei PlantCircle',
    webHeading: 'Bestätige deinen Platz',
    webLead: 'Tippe auf den Button, um deine E-Mail zu bestätigen und deinen Plan zu sehen.',
    webButton: 'Meinen Plan öffnen',
    orCode: 'Oder gib diesen Code ein:',
    tagline: 'PlantCircle, der wöchentliche Kochclub.',
    why: 'Du bekommst diese E-Mail, weil diese Adresse bei PlantCircle eingegeben wurde.',
  },
  es: {
    subject: '{code} es tu código de PlantCircle',
    heading: 'Tu código de acceso',
    lead: 'Introduce este código en PlantCircle para iniciar sesión.',
    expiry: 'Es válido durante 10 minutos.',
    ignore: '¿No lo has pedido tú? Puedes ignorar este correo. Nadie puede entrar sin el código.',
    webSubject: 'Confirma tu plaza en PlantCircle',
    webHeading: 'Confirma tu plaza',
    webLead: 'Toca el botón para confirmar tu correo y ver tu plan.',
    webButton: 'Abrir mi plan',
    orCode: 'O introduce este código:',
    tagline: 'PlantCircle, el club de cocina semanal.',
    why: 'Recibes este correo porque alguien introdujo esta dirección en PlantCircle.',
  },
  fr: {
    subject: '{code} est ton code PlantCircle',
    heading: 'Ton code de connexion',
    lead: 'Saisis ce code dans PlantCircle pour te connecter.',
    expiry: 'Il est valable 10 minutes.',
    ignore:
      'Ce n’était pas toi ? Tu peux ignorer cet e-mail. Personne ne peut se connecter sans le code.',
    webSubject: 'Confirme ta place sur PlantCircle',
    webHeading: 'Confirme ta place',
    webLead: 'Appuie sur le bouton pour confirmer ton e-mail et voir ton plan.',
    webButton: 'Ouvrir mon plan',
    orCode: 'Ou saisis ce code :',
    tagline: 'PlantCircle, le club de cuisine hebdomadaire.',
    why: 'Tu reçois cet e-mail parce que cette adresse a été saisie dans PlantCircle.',
  },
  it: {
    subject: '{code} è il tuo codice PlantCircle',
    heading: 'Il tuo codice di accesso',
    lead: 'Inserisci questo codice in PlantCircle per accedere.',
    expiry: 'È valido per 10 minuti.',
    ignore: 'Non l’hai chiesto tu? Puoi ignorare questa email. Nessuno può accedere senza il codice.',
    webSubject: 'Conferma il tuo posto su PlantCircle',
    webHeading: 'Conferma il tuo posto',
    webLead: 'Tocca il pulsante per confermare la tua email e vedere il tuo piano.',
    webButton: 'Apri il mio piano',
    orCode: 'Oppure inserisci questo codice:',
    tagline: 'PlantCircle, il club di cucina settimanale.',
    why: 'Ricevi questa email perché questo indirizzo è stato inserito in PlantCircle.',
  },
  nl: {
    subject: '{code} is je PlantCircle-code',
    heading: 'Je inlogcode',
    lead: 'Vul deze code in PlantCircle in om in te loggen.',
    expiry: 'Hij is 10 minuten geldig.',
    ignore:
      'Heb je dit niet aangevraagd? Dan kun je deze e-mail negeren. Zonder de code kan niemand inloggen.',
    webSubject: 'Bevestig je plek bij PlantCircle',
    webHeading: 'Bevestig je plek',
    webLead: 'Tik op de knop om je e-mail te bevestigen en je plan te zien.',
    webButton: 'Mijn plan openen',
    orCode: 'Of vul deze code in:',
    tagline: 'PlantCircle, de wekelijkse kookclub.',
    why: 'Je krijgt deze e-mail omdat dit adres in PlantCircle is ingevuld.',
  },
  pl: {
    subject: '{code} to Twój kod PlantCircle',
    heading: 'Twój kod logowania',
    lead: 'Wpisz ten kod w PlantCircle, żeby się zalogować.',
    expiry: 'Jest ważny przez 10 minut.',
    ignore: 'To nie Ty? Możesz zignorować tę wiadomość. Bez kodu nikt się nie zaloguje.',
    webSubject: 'Potwierdź swoje miejsce w PlantCircle',
    webHeading: 'Potwierdź swoje miejsce',
    webLead: 'Stuknij przycisk, żeby potwierdzić e-mail i zobaczyć swój Plan.',
    webButton: 'Otwórz mój Plan',
    orCode: 'Albo wpisz ten kod:',
    tagline: 'PlantCircle, cotygodniowy klub kulinarny.',
    why: 'Dostajesz tę wiadomość, bo ktoś wpisał ten adres w PlantCircle.',
  },
  pt: {
    subject: '{code} é o teu código PlantCircle',
    heading: 'O teu código de acesso',
    lead: 'Introduz este código na PlantCircle para entrares.',
    expiry: 'É válido durante 10 minutos.',
    ignore: 'Não foste tu? Podes ignorar este email. Ninguém consegue entrar sem o código.',
    webSubject: 'Confirma o teu lugar na PlantCircle',
    webHeading: 'Confirma o teu lugar',
    webLead: 'Toca no botão para confirmares o teu email e veres o teu plano.',
    webButton: 'Abrir o meu plano',
    orCode: 'Ou introduz este código:',
    tagline: 'PlantCircle, o clube de cozinha semanal.',
    why: 'Recebes este email porque alguém introduziu este endereço na PlantCircle.',
  },
};

export const isLanguage = (value: unknown): value is Language =>
  typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
