const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((element) => observer.observe(element));
document.getElementById("year").textContent = new Date().getFullYear();

const progressBar = document.querySelector(".reading-progress span");
if (progressBar) {
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

const translations = {
  no: {
    skip: "Hopp til innhold",
    menu: "Meny",
    languageAria: "Switch to English",
    navHow: "Slik fungerer det",
    navStations: "Stasjonene",
    navBackward: "Bakfrakjeding",
    navContact: "Kontakt",
    author: "Av Dag Gladmann Sørheim",
    lede: "Chabi (चाबी) betyr «nøkkel» på hindi. Modellen er laget for elever som trenger korte arbeidsøkter, tydelige forventninger, struktur og mange muligheter til å lykkes.",
    heroButton: "Se hvordan modellen fungerer",
    heroAlt: "CHABI skrevet med store, håndlagde bokstaver i ulike farger",
    summaryLead: "Eleven går fra stasjon til stasjon og samler tokens underveis.",
    summaryOne: "De typiske stasjonene er lesing, skriving, regning, verbal atferd og ADL (hverdagsferdigheter). Når en stasjon er ferdig, henges tokenbrettet på veggen utenfor belønningsrommet.",
    summaryTwo: "Når alle fem bokstaver er ferdig utfylt, får eleven en gullnøkkel som åpner rommet og gir adgang til morsomme aktiviteter.",
    processTitles: ["Kort tid på hver stasjon", "Token og tommel opp", "Synlig fremdrift", "Gullnøkkel"],
    processTexts: [
      "Eleven arbeider på en stasjon om gangen med oppgaver med høy suksessrate som bygger på forrige økt.",
      "Den voksne gir token straks eleven gjør noe man ønsker mer av, sammen med spesifikk ros.",
      "Bokstaven som nå er full av tokens festes på veggen utenfor belønningsrommet. Eleven ser hva som er gjort og hva som gjenstår.",
      "Når alle fem stasjonene er gjennomført, får eleven en gullnøkkel som åpner belønningsrommet."
    ],
    practiceTitle: "Trinn for trinn",
    practiceTexts: [
      "Hver stasjon har sitt eget tokenbrett. Den voksne gir oppgaver som eleven har god sannsynlighet for å mestre. Hjelpen reduseres gradvis etter hvert som eleven blir mer selvstendig.",
      "Tokenet festes umiddelbart på bokstaven. Det er viktig at brikken kommer raskt nok i henhold til elevens forsterkningsvindu."
    ],
    praises: [
      "«Supert, du begynte med en gang!»",
      "«Flott, du holdt blyanten på riktig måte!»",
      "«Kjempebra, du svarte selv denne gangen!»",
      "«Veldig fint, du ryddet unna etter deg!»",
      "«Du gjorde et godt arbeid da du løste oppgaven!»",
      "«Flott, du ventet på tur før du spurte!»"
    ],
    videoTitle: "Her kan man høre mer om metoden, i en podkast med Hanne Finstad",
    videoIframeTitle: "Chabi-modellen i praksis",
    stationsTitle: "Individuelt tilpasset opplæring",
    stationTitles: ["Lesing", "Skriving", "Regning", "Verbal atferd", "ADL (hverdags­ferdigheter) og sosiale ferdigheter"],
    stationTexts: [
      "Eleven arbeider med bokstav–lydforbindelse til flyt er oppnådd, fonembevissthet, komplekse grafemer, diftonger, høyfrekvente ord, repetert lesing, leseflyt og hva man skal gjøre mens man leser.",
      "Blyantgrep, sporing, bokstavforming, kopiering, staving, ord, setninger og skriftlig produksjon.",
      "Eleven arbeider mot å nå egne matematikkmål innen tallforståelse, telling, SAFMEDS (flashcards), mengder, tallfamilier og grunnferdigheter.",
      "Språktrening foregår særlig systematisk og inkluderer for eksempel benevning, lydduplisering, matching, lytteratferd, manding, intraverbaler, artikulasjon og setningsbygging.",
      "Praktiske ferdigheter som påkledning, håndvask, tannpuss, rydding, matlaging, bruk av bestikk og andre hverdagsaktiviteter."
    ],
    stationAria: ["C - Lesing", "H - Skriving", "A - Regning", "B - Verbal atferd", "I - ADL (hverdagsferdigheter)"],
    rewardTitle: "Nøkkelen åpner belønningsrommet",
    rewardAlt: "Nøkkel i låsen på en tredør, i varmt lys",
    rewardTexts: [
      "Rommet inneholder aktiviteter og ting eleven ønsker å bruke: leker, spill, instrumenter, diskolys, VR-briller, plastelina, kinetisk sand, såpebobler eller teknologiske dupeditter. Snakk også med foreldre og andre nærpersoner om hva som bør være i et slikt rom.",
      "Eleven er i belønningsrommet så lenge som passer best for eleven, uten at hen rekker å bli lei. Varighet kan være alt fra 5 til 30 minutter. En visuell timer kan hjelpe eleven med å forberede seg på avslutning, og man kan lage et eget motivasjonssystem eller atferdsavtale i de tilfellene der eleven strever med å avslutte en attraktiv aktivitet frivillig."
    ],
    backwardTitle: "Modellen innføres steg for steg med siste stasjon først",
    backwardTitles: [
      "Aller først",
      "Eleven gjør én oppgave på den siste stasjonen.",
      "Eleven gjennomfører hele den siste stasjonen (bokstaven i).",
      "Eleven gjennomfører de to siste stasjonene (bokstavene b og i) før nøkkel og belønning.",
      "Deretter jobber eleven med de tre siste stasjonene (a, b og i).",
      "Eleven jobber seg gjennom de fire siste stasjonene (h, a, b og i)",
      "Alle fem stasjoner gjennomføres."
    ],
    backwardTexts: [
      "Eleven får den siste bokstaven ferdig utfylt som hen fester på veggen. Eleven får gullnøkkelen og umiddelbart tilgang til belønningsrommet. Dette gjentas gjerne flere ganger.",
      "Bare ett token mangler på bokstaven. Eleven får gullnøkkelen og tilgang til belønningsrommet.",
      "Eleven tjener ett og ett token til hele bokstaven er full.",
      "",
      "",
      "",
      "C+h+a+b+i utgjør lesing, skriving, regning, verbal atferd og ADL før nøkkelen blir tilgjengelig."
    ],
    homeTitle: "Samme oppgaver hjemme",
    homeTexts: [
      "Barnet bør få lignende oppgaver hjemme som på skolen. Jobber eleven med bokstavlydene i og m på stasjonen, er det lurt om de samme lydene øves hjemme, ikke helt andre.",
      "Da blir det dobbelt opp med repetisjon på akkurat det eleven er i ferd med å lære, i stedet for at hjemmeoppgavene trekker i en annen retning og forvirrer barnet. Små, like oppgaver begge steder gir flere muligheter til å lykkes med det samme.",
      "Hold gjerne foreldrene daglig oppdatert ved å sende bilder og video av hva man har jobbet med. Da ser de nøyaktig hvilke oppgaver eleven øver på, og kan gjøre de samme hjemme."
    ],
    contactTitle: "Ta kontakt hvis du lurer på noe",
    phoneLabel: "Telefon / SMS",
    emailLabel: "E-post",
    formName: "Navn",
    formEmail: "E-post",
    formMessage: "Melding",
    formSubmit: "Send melding"
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    languageAria: "Switch to Norwegian",
    navHow: "How it works",
    navStations: "The stations",
    navBackward: "Backward chaining",
    navContact: "Contact",
    author: "By Dag Gladmann Sørheim",
    lede: "Chabi (चाबी) means “key” in Hindi. The model is designed for students who need short work sessions, clear expectations, structure, and many opportunities to succeed.",
    heroButton: "See how the model works",
    heroAlt: "CHABI written in large, handcrafted letters in different colours",
    summaryLead: "The pupil moves from station to station, collecting tokens along the way.",
    summaryOne: "The typical stations are reading, writing, maths, verbal behaviour, and daily living skills. When a station is complete, the token board is placed on the wall outside the reward room.",
    summaryTwo: "When all five letters are completed, the student receives a golden key that opens the room and gives access to fun activities.",
    processTitles: ["Short time at each station", "Tokens and praise", "Visible progress", "Golden key"],
    processTexts: [
      "The student works at one station at a time on tasks with a high success rate that build on the previous session.",
      "The adult gives a token immediately when the student does something desirable, together with specific praise.",
      "The completed letter filled with tokens is placed on the wall outside the reward room. The student can see what is complete and what remains.",
      "After completing all five stations, the student receives a golden key that opens the reward room."
    ],
    practiceTitle: "Step by step",
    practiceTexts: [
      "Each station has its own token board. The adult presents tasks that the student is likely to master. Support is gradually reduced as the student becomes more independent.",
      "The token is placed on the letter immediately. It is important that the token arrives quickly enough to fall within the student's reinforcement window."
    ],
    praises: [
      "“Great, you started straight away!”",
      "“Excellent, you held the pencil correctly!”",
      "“Amazing, you answered independently this time!”",
      "“Very good, you tidied up after yourself!”",
      "“You did excellent work solving that task!”",
      "“Great, you waited for your turn before asking!”"
    ],
    videoTitle: "Here you can hear more about the method, in a podcast with Hanne Finstad",
    videoIframeTitle: "The Chabi model in practice",
    stationsTitle: "Individually adapted instruction",
    stationTitles: ["Reading", "Writing", "Maths", "Verbal behaviour", "ADL (daily living skills) and social skills"],
    stationTexts: [
      "The student works on letter–sound relationships until fluent, phoneme awareness, complex graphemes, diphthongs, high-frequency words, repeated reading, reading fluency, and what to do while reading.",
      "Pencil grip, tracing, letter formation, copying, spelling, words, sentences, and written production.",
      "The student works toward individual maths goals in number sense, counting, SAFMEDS flashcards, quantities, number families, and basic skills.",
      "Language training is especially systematic and includes, for example, naming, echoics, matching, listener behaviour, manding, intraverbals, articulation and sentence building.",
      "Practical skills such as dressing, handwashing, brushing teeth, tidying, cooking, using cutlery, and other everyday activities."
    ],
    stationAria: ["C - Reading", "H - Writing", "A - Maths", "B - Verbal behaviour", "I - ADL (daily living skills)"],
    rewardTitle: "The key opens the reward room",
    rewardAlt: "Key in the lock of a wooden door, in warm light",
    rewardTexts: [
      "The room contains activities and items the student wants to use: toys, games, instruments, disco lights, VR goggles, play dough, kinetic sand, bubbles, or fun technology. Discuss with parents and close carers what should be in the room.",
      "The student stays in the reward room for as long as works best, without becoming bored. It can last from 5 to 30 minutes. A visual timer can help prepare for finishing, and a motivation system or behaviour agreement can help if the student struggles to leave an attractive activity voluntarily."
    ],
    backwardTitle: "The model is introduced step by step, starting with the last station",
    backwardTitles: [
      "First",
      "The student completes one task at the last station.",
      "The student completes the whole last station (letter i).",
      "The student completes the two last stations (letters b and i) before earning the key and reward.",
      "Then the student works at the three last stations (a, b and i).",
      "The student works through the four last stations (h, a, b and i)",
      "All five stations are completed."
    ],
    backwardTexts: [
      "The student receives the last letter fully completed and places it on the wall. The student also receives the golden key and immediate access to the reward room. This is repeated several times.",
      "Only one token is missing from the letter. The student earns the golden key and access to the reward room.",
      "The student earns one token at a time until the whole letter is complete.",
      "",
      "",
      "",
      "C+h+a+b+i covers reading, writing, maths, verbal behaviour, and ADL before the key becomes available."
    ],
    homeTitle: "The same tasks at home",
    homeTexts: [
      "The child should get similar tasks at home as at school. If the pupil is working on the letter sounds i and m at the station, it is wise to practise the same sounds at home, not completely different ones.",
      "That way the repetition doubles up on exactly what the pupil is in the process of learning, instead of the home tasks pulling in a different direction and confusing the child. Small, identical tasks in both places give more opportunities to succeed at the same thing.",
      "Keep parents updated daily by sending photos and video of what you have been working on. Then they see exactly which tasks the pupil is practising, and can do the same at home."
    ],
    contactTitle: "Get in touch if you have any questions",
    phoneLabel: "Phone / SMS",
    emailLabel: "Email",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Send message"
  }
};

const languageToggle = document.querySelector(".language-toggle");

function setLanguage(language) {
  const t = translations[language];
  document.documentElement.lang = language;
  document.title = language === "en" ? "The Chabi Model" : "Chabi-modellen";
  document.querySelector(".skip-link").textContent = t.skip;
  document.querySelector(".sr-only").textContent = t.menu;
  languageToggle.textContent = language === "en" ? "NO" : "EN";
  languageToggle.setAttribute("aria-label", t.languageAria);

  const navLinks = document.querySelectorAll(".nav-links > a");
  [t.navHow, t.navStations, t.navBackward, t.navContact].forEach((text, index) => navLinks[index].textContent = text);
  document.querySelector(".eyebrow").textContent = t.author;
  document.querySelector(".hero h1").innerHTML = language === "en" ? "The Chabi<br />Model" : "Chabi-<br />modellen";
  document.querySelector(".footer p").textContent = language === "en" ? "The Chabi Model" : "Chabi-modellen";
  document.querySelector(".lede").textContent = t.lede;
  document.querySelector(".button span").textContent = t.heroButton;
  const heroImg = document.querySelector(".hero-image img"); if (heroImg) heroImg.alt = t.heroAlt;
  const summaryLead = document.querySelector(".standfirst");
  const tokenWord = language === "en" ? "tokens" : "tokens";
  const leadParts = t.summaryLead.split(tokenWord);
  summaryLead.replaceChildren(document.createTextNode(leadParts[0]));
  const tokenLink = document.createElement("a");
  tokenLink.className = "token-link";
  tokenLink.href = "https://film.oslomet.no/innforing-tegnokonomi";
  tokenLink.target = "_blank";
  tokenLink.rel = "noopener noreferrer";
  tokenLink.textContent = tokenWord;
  summaryLead.append(tokenLink, document.createTextNode(leadParts.slice(1).join(tokenWord)));
  const summaryParagraphs = document.querySelectorAll(".summary-copy > p:not(.standfirst)");
  summaryParagraphs[0].textContent = t.summaryOne;
  summaryParagraphs[1].textContent = t.summaryTwo;

  document.querySelectorAll(".process-grid article").forEach((article, index) => {
    article.querySelector("h3").textContent = t.processTitles[index];
    article.querySelector("p").textContent = t.processTexts[index];
  });

  document.querySelector(".practice-copy h2").textContent = t.practiceTitle;
  document.querySelectorAll(".practice-copy > p").forEach((paragraph, index) => paragraph.textContent = t.practiceTexts[index]);
  document.querySelectorAll(".praise-track p").forEach((paragraph, index) => {
    paragraph.textContent = t.praises[index % t.praises.length];
  });

  document.querySelector("#video-heading").textContent = t.videoTitle;
  document.querySelector(".video-frame iframe").title = t.videoIframeTitle;
  document.querySelector(".stations .section-header h2").textContent = t.stationsTitle;
  document.querySelectorAll(".station-list article").forEach((article, index) => {
    article.querySelector("h3").textContent = t.stationTitles[index];
    article.querySelector("p").textContent = t.stationTexts[index];
    article.querySelector(".station-letter").setAttribute("aria-label", t.stationAria[index]);
  });

  document.querySelector(".reward-copy h2").textContent = t.rewardTitle;
  const rewardImg = document.querySelector(".reward-image img"); if (rewardImg) rewardImg.alt = t.rewardAlt;
  document.querySelectorAll(".reward-copy > p").forEach((paragraph, index) => paragraph.textContent = t.rewardTexts[index]);

  document.querySelector(".backward .section-header h2").textContent = t.backwardTitle;
  document.querySelectorAll(".timeline li").forEach((item, index) => {
    item.querySelector("h3").textContent = t.backwardTitles[index];
    const text = item.querySelector("p");
    if (text) text.textContent = t.backwardTexts[index];
  });

  document.querySelector(".home-copy h2").textContent = t.homeTitle;
  document.querySelectorAll(".home-copy > p").forEach((paragraph, index) => paragraph.textContent = t.homeTexts[index]);

  document.querySelector(".contact h2").textContent = t.contactTitle;
  const phoneLabel = document.querySelector('.contact-details a[href^="tel"] span');
  if (phoneLabel) phoneLabel.textContent = t.phoneLabel;
  document.querySelector('.contact-details a[href^="mailto"] span').textContent = t.emailLabel;
  document.querySelector(".form-name-label").textContent = t.formName;
  document.querySelector(".form-email-label").textContent = t.formEmail;
  document.querySelector(".form-message-label").textContent = t.formMessage;
  document.querySelector(".form-submit").textContent = t.formSubmit;
  localStorage.setItem("chabi-language", language);
}

languageToggle.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "no" : "en");
});

setLanguage(localStorage.getItem("chabi-language") === "en" ? "en" : "no");

const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", (event) => {
  const submitButton = contactForm.querySelector(".form-submit");
  submitButton.disabled = true;
  submitButton.textContent = document.documentElement.lang === "en" ? "Sending…" : "Sender…";
});
