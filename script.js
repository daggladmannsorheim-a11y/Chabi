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
    lede: "Fremgangsmåten passer for elever som profitterer på 1:1-opplæring, med korte arbeidsøkter, tydelige forventninger, struktur og mange muligheter til å lykkes.",
    heroAlt: "CHABI skrevet med store, håndlagde bokstaver i ulike farger",
    summaryLead: "Eleven går fra stasjon til stasjon og samler tokens underveis.",
    summaryOne: "De typiske stasjonene er lesing, skriving, regning, verbal atferd og ADL (hverdagsferdigheter). Når en stasjon er ferdig, henges tokenbrettet på veggen utenfor belønningsrommet.",
    summaryTwo: "Når alle fem bokstaver er ferdig utfylt, får eleven en gullnøkkel som åpner rommet og gir adgang til morsomme aktiviteter. Chabi (चाबी) betyr «nøkkel» på hindi.",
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
    lede: "The approach suits students who benefit from 1:1 teaching, with short work sessions, clear expectations, structure, and many opportunities to succeed.",
    heroAlt: "CHABI written in large, handcrafted letters in different colors",
    summaryLead: "The student moves from station to station, collecting tokens along the way.",
    summaryOne: "The typical stations are reading, writing, math, verbal behavior, and daily living skills. When a station is complete, the token board is placed on the wall outside the reward room.",
    summaryTwo: "When all five letters are completed, the student receives a golden key that opens the room and gives access to fun activities. Chabi (चाबी) means “key” in Hindi.",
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
      "“Great, you started right away!”",
      "“Excellent, you held the pencil correctly!”",
      "“Amazing, you answered independently this time!”",
      "“Very good, you tidied up after yourself!”",
      "“You did excellent work solving that task!”",
      "“Great, you waited for your turn before asking!”"
    ],
    videoTitle: "Here you can hear more about the method, in a podcast with Hanne Finstad",
    videoIframeTitle: "The Chabi model in practice",
    stationsTitle: "Individually adapted instruction",
    stationTitles: ["Reading", "Writing", "Math", "Verbal behavior", "ADL (daily living skills) and social skills"],
    stationTexts: [
      "The student works on letter–sound relationships until fluent, phoneme awareness, complex graphemes, diphthongs, high-frequency words, repeated reading, reading fluency, and what to do while reading.",
      "Pencil grip, tracing, letter formation, copying, spelling, words, sentences, and written production.",
      "The student works toward individual math goals in number sense, counting, SAFMEDS flashcards, quantities, number families, and basic skills.",
      "Language training is especially systematic and includes, for example, naming, echoics, matching, listener behavior, manding, intraverbals, articulation and sentence building.",
      "Practical skills such as dressing, handwashing, brushing teeth, tidying, cooking, using cutlery, and other everyday activities."
    ],
    stationAria: ["C - Reading", "H - Writing", "A - Math", "B - Verbal behavior", "I - ADL (daily living skills)"],
    rewardTitle: "The key opens the reward room",
    rewardAlt: "Key in the lock of a wooden door, in warm light",
    rewardTexts: [
      "The room contains activities and items the student wants to use: toys, games, instruments, disco lights, VR goggles, play dough, kinetic sand, bubbles, or fun technology. Discuss with parents and close caregivers what should be in the room.",
      "The student stays in the reward room for as long as works best, without becoming bored. It can last from 5 to 30 minutes. A visual timer can help prepare for finishing, and a motivation system or behavior agreement can help if the student struggles to leave an attractive activity voluntarily."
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
      "C+h+a+b+i covers reading, writing, math, verbal behavior, and ADL before the key becomes available."
    ],
    homeTitle: "The same tasks at home",
    homeTexts: [
      "The child should get similar tasks at home as at school. If the student is working on the letter sounds i and m at the station, it is wise to practice the same sounds at home, not completely different ones.",
      "That way the repetition doubles up on exactly what the student is in the process of learning, instead of the home tasks pulling in a different direction and confusing the child. Small, identical tasks in both places give more opportunities to succeed at the same thing.",
      "Keep parents updated daily by sending photos and video of what you have been working on. Then they see exactly which tasks the student is practicing, and can do the same at home."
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

/* Glossary tooltips: difficult terms are marked once (first occurrence)
   with a dotted underline. Hovering, tapping or focusing the word shows
   a small box with a short explanation, in the current language.
   Marking runs after every language switch, because setLanguage
   replaces the text content and would otherwise wipe the markings. */
const glossary = [
  { id: "token",
    no: { pattern: "token", def: "En brikke eleven får umiddelbart etter å ha gjort noe vi ønsker at eleven skal gjøre oftere." },
    en: { pattern: "token", def: "A chip the student receives immediately after doing something we want the student to do more often." } },
  { id: "token-board",
    no: { pattern: "tokenbrett(?:et)?", def: "Et brett der eleven samler brikker. I Chabi-modellen er hvert brett formet som en av bokstavene i CHABI." },
    en: { pattern: "token board", def: "A board where the student collects chips. In the Chabi model, each board is shaped like one of the letters in CHABI." } },
  { id: "reward-room",
    no: { pattern: "belønningsrom(?:met)?", def: "Et rom fylt med leker, utstyr og aktiviteter som eleven er spesielt glad i." },
    en: { pattern: "reward room", def: "A room filled with toys, equipment, and activities the student especially likes." } },
  { id: "backward-chaining",
    no: { pattern: "bakfrakjeding", def: "En opplæringsmetode der eleven lærer det siste trinnet i en oppgaverekke først, deretter de to siste, så de tre siste og så videre." },
    en: { pattern: "backward chaining", def: "A teaching method in which the student learns the last step in a sequence of tasks first, then the last two, then the last three, and so on." } },
  { id: "verbal-behavior",
    no: { pattern: "verbal atferd", def: "Det vi gjør for å kommunisere med andre, enten vi snakker, skriver, bruker tegn eller peker på bilder." },
    en: { pattern: "verbal behavior", def: "What we do to communicate with others, whether we speak, write, use signs, or point to pictures." } },
  { id: "adl",
    no: { pattern: "ADL", def: "Forkortelse for Activities of Daily Living. Ferdigheter vi bruker i hverdagen, som å kle på oss, pusse tennene og smøre en brødskive." },
    en: { pattern: "ADL", def: "Short for Activities of Daily Living. Skills we use in everyday life, such as getting dressed, brushing our teeth, and buttering a slice of bread." } },
  { id: "reinforcement-window",
    no: { pattern: "forsterkningsvindu(?:et)?", def: "Hvor raskt en belønning må komme etter en handling for å øke sannsynligheten for at handlingen gjentas." },
    en: { pattern: "reinforcement window", def: "How quickly a reward must follow an action to increase the likelihood that the action will be repeated." } },
  { id: "phoneme-awareness",
    no: { pattern: "fonembevissthet", def: "Å kunne identifisere og manipulere enkeltlydene i ord. For eksempel å vite at «mus» blir til «hus» hvis vi bytter ut m-lyden med h-lyden." },
    en: { pattern: "phoneme awareness", def: "Being able to identify and manipulate the individual sounds in words. For example, knowing that “mouse” becomes “house” if we replace the m sound with an h sound." } },
  { id: "safmeds",
    no: { pattern: "SAFMEDS", def: "En øvingsmetode der eleven daglig øver med en bunke blandede øvingskort og registrerer antall riktige og feil svar i løpet av ett minutt." },
    en: { pattern: "SAFMEDS", def: "A practice method in which the student practices daily with a shuffled deck of flashcards and records the number of correct and incorrect answers in one minute." } },
  { id: "number-families",
    no: { pattern: "tallfamilier", def: "Regnestykker som hører sammen. For eksempel utgjør 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4 og 7 − 4 = 3 en tallfamilie." },
    en: { pattern: "number families", def: "Calculations that belong together. For example, 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, and 7 − 4 = 3 form a number family." } },
  { id: "manding",
    no: { pattern: "manding", def: "Å be om noe man ønsker seg. Eleven sier «ball» fordi hen gjerne vil ha ballen." },
    en: { pattern: "manding", def: "Asking for something you want. The student says “ball” because they want the ball." } },
  { id: "intraverbals",
    no: { pattern: "intraverbaler", def: "Å svare på det andre sier, uten å gjenta det de sier. Eleven svarer «ball» når læreren spør «Hva sparker vi i mål?»." },
    en: { pattern: "intraverbals", def: "Responding to what others say without repeating what they say. The student answers “ball” when the teacher asks, “What do we kick into the goal?”" } },
  { id: "listener-behavior",
    no: { pattern: "lytteratferd", def: "Å reagere på det andre sier. Eleven henter ballen når læreren sier «Hent ballen»." },
    en: { pattern: "listener behavior", def: "Responding to what others say. The student fetches the ball when the teacher says, “Fetch the ball.”" } },
  { id: "behavior-agreement",
    no: { pattern: "atferdsavtale", def: "En avtale mellom eleven og en voksen om hva eleven skal gjøre, og hvilken belønning eleven får når avtalen er oppfylt." },
    en: { pattern: "behavior agreement", def: "An agreement between the student and an adult about what the student will do, and what reward the student receives when the agreement is fulfilled." } },
  { id: "naming",
    no: { pattern: "benevning", def: "Å sette navn på noe man ser, hører, lukter, smaker eller kjenner. Eleven ser en ball og sier «ball»." },
    en: { pattern: "naming", def: "Naming something you see, hear, smell, taste, or feel. The student sees a ball and says “ball.”" } },
  { id: "echoics",
    no: { pattern: "lydduplisering", def: "Å gjenta en lyd, et ord eller en setning man nettopp har hørt. Læreren sier «ball», og eleven sier «ball»." },
    en: { pattern: "echoics", def: "Repeating a sound, word, or sentence you have just heard. The teacher says “ball,” and the student says “ball.”" } },
  { id: "matching",
    no: { pattern: "matching", def: "Å finne det som er likt eller hører sammen. Eleven får et bilde av en ball og legger det ved siden av en ball." },
    en: { pattern: "matching", def: "Finding what is the same or belongs together. The student is given a picture of a ball and places it next to a ball." } },
  { id: "articulation",
    no: { pattern: "artikulasjon", def: "Hvordan vi bruker blant annet tunga, leppene og kjeven til å lage språklyder." },
    en: { pattern: "articulation", def: "How we use, among other things, the tongue, lips, and jaw to make speech sounds." } },
  { id: "complex-graphemes",
    no: { pattern: "komplekse grafemer", def: "To eller flere bokstaver som til sammen representerer én språklyd, som «skj» i «skjorte» og «ng» i «sang»." },
    en: { pattern: "complex graphemes", def: "Two or more letters that together represent one speech sound, such as “sh” in “shirt” and “ng” in “song.”" } },
  { id: "diphthongs",
    no: { pattern: "diftonger", def: "To vokallyder som glir over i hverandre i samme stavelse, som «ei» i «stein», «au» i «sau» og «øy» i «høy»." },
    en: { pattern: "diphthongs", def: "Two vowel sounds that glide into each other in the same syllable, such as “oy” in “boy,” “ow” in “cow,” and “ay” in “day.”" } },
  { id: "high-frequency-words",
    no: { pattern: "høyfrekvente ord", def: "Ord som forekommer svært ofte i skriftlig språk, som «og», «det», «er» og «jeg»." },
    en: { pattern: "high-frequency words", def: "Words that occur very often in written language, such as “and,” “the,” “is,” and “I.”" } },
  { id: "tracing",
    no: { pattern: "sporing", def: "Å føre blyanten langs en bokstav eller figur som allerede er tegnet opp." },
    en: { pattern: "tracing", def: "Moving the pencil along a letter or shape that has already been drawn." } },
  { id: "visual-timer",
    no: { pattern: "visuell timer", def: "En nedtellingsklokke som gjør det mulig å se hvor mye tid som gjenstår, uten å kunne klokka." },
    en: { pattern: "visual timer", def: "A countdown clock that makes it possible to see how much time remains, without being able to tell time." } },
  { id: "motivation-system",
    no: { pattern: "motivasjonssystem", def: "En ordning der eleven kan gjøre seg fortjent til attraktive aktiviteter eller gjenstander ved å utføre bestemte handlinger." },
    en: { pattern: "motivation system", def: "An arrangement in which the student can earn attractive activities or items by performing specific actions." } },
  { id: "fluency",
    no: { pattern: "flyt", def: "Når en ferdighet er så godt innlært at eleven kan utføre den raskt og presist, holde på over tid, beholde ferdigheten etter lengre opphold og bruke den til å lære mer sammensatte ferdigheter." },
    en: { pattern: "fluency", def: "When a skill is so well learned that the student can perform it quickly and accurately, keep going over time, retain the skill after a long break, and use it to learn more complex skills." } }
];

const glossaryTooltip = document.createElement("div");
glossaryTooltip.id = "glossary-tooltip";
glossaryTooltip.className = "glossary-tooltip";
glossaryTooltip.setAttribute("role", "tooltip");
glossaryTooltip.hidden = true;
document.body.appendChild(glossaryTooltip);

let glossaryPinned = null;
let glossaryCurrent = null;

function positionGlossaryTooltip(target) {
  const rect = target.getBoundingClientRect();
  const margin = 12;
  const width = Math.min(320, window.innerWidth - margin * 2);
  glossaryTooltip.style.width = width + "px";
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - width - margin));
  glossaryTooltip.style.left = left + "px";
  const height = glossaryTooltip.offsetHeight;
  const below = rect.bottom + 10;
  const top = below + height <= window.innerHeight - margin ? below : Math.max(margin, rect.top - height - 10);
  glossaryTooltip.style.top = top + "px";
}

function showGlossaryTooltip(target) {
  glossaryCurrent = target;
  glossaryTooltip.textContent = target.dataset.def;
  glossaryTooltip.hidden = false;
  positionGlossaryTooltip(target);
}

function hideGlossaryTooltip() {
  glossaryCurrent = null;
  glossaryPinned = null;
  glossaryTooltip.hidden = true;
}

function applyGlossary(language) {
  hideGlossaryTooltip();
  const main = document.querySelector("main");
  if (!main) return;

  /* Remove any earlier markings so re-running never double-marks. */
  main.querySelectorAll(".gloss").forEach((span) => {
    span.replaceWith(document.createTextNode(span.textContent));
  });
  main.normalize();

  const remaining = glossary
    .filter((entry) => entry.id !== "backward-chaining")
    .map((entry) => ({
      entry,
      regex: new RegExp("(?<![\\p{L}\\p{N}])(" + entry[language].pattern + ")(?![\\p{L}\\p{N}])", "iu")
    }));

  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest("a, button, form, script, style, iframe, .gloss, .praise-ticker")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    let current = node;
    while (current && remaining.length) {
      let best = null;
      for (const item of remaining) {
        const match = item.regex.exec(current.nodeValue);
        if (!match) continue;
        const candidate = { item, index: match.index, text: match[1] };
        if (!best || candidate.index < best.index ||
            (candidate.index === best.index && candidate.text.length > best.text.length)) {
          best = candidate;
        }
      }
      if (!best) break;
      const rest = current.splitText(best.index);
      const after = rest.splitText(best.text.length);
      const span = document.createElement("span");
      span.className = "gloss";
      span.tabIndex = 0;
      span.dataset.term = best.item.entry.id;
      span.dataset.def = best.item.entry[language].def;
      span.setAttribute("aria-describedby", "glossary-tooltip");
      span.textContent = rest.nodeValue;
      rest.replaceWith(span);
      remaining.splice(remaining.indexOf(best.item), 1);
      current = after;
    }
    if (!remaining.length) break;
  }

  /* "Bakfrakjeding" / "Backward chaining" only appears in the menu.
     Mark the menu link itself: hovering or focusing it shows the
     explanation, clicking still navigates to the section. */
  const backward = glossary.find((entry) => entry.id === "backward-chaining");
  const navLink = document.querySelector('.nav-links > a[href="#innforing"]');
  if (navLink && backward) {
    navLink.classList.add("gloss-nav");
    navLink.dataset.term = backward.id;
    navLink.dataset.def = backward[language].def;
    navLink.setAttribute("aria-describedby", "glossary-tooltip");
  }
}

document.addEventListener("mouseover", (event) => {
  const target = event.target.closest(".gloss, .gloss-nav");
  if (target && target !== glossaryCurrent) showGlossaryTooltip(target);
});
document.addEventListener("mouseout", (event) => {
  const target = event.target.closest(".gloss, .gloss-nav");
  if (target && target === glossaryCurrent && !glossaryPinned &&
      !(event.relatedTarget && target.contains(event.relatedTarget))) {
    hideGlossaryTooltip();
  }
});
document.addEventListener("focusin", (event) => {
  const target = event.target.closest && event.target.closest(".gloss, .gloss-nav");
  if (target) showGlossaryTooltip(target);
});
document.addEventListener("focusout", (event) => {
  const target = event.target.closest && event.target.closest(".gloss, .gloss-nav");
  if (target && target === glossaryCurrent && !glossaryPinned) hideGlossaryTooltip();
});
document.addEventListener("click", (event) => {
  const target = event.target.closest(".gloss");
  if (!target) {
    if (glossaryPinned) hideGlossaryTooltip();
    return;
  }
  if (glossaryPinned === target) {
    hideGlossaryTooltip();
  } else {
    glossaryPinned = target;
    showGlossaryTooltip(target);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideGlossaryTooltip();
});
window.addEventListener("resize", () => {
  if (glossaryCurrent && !glossaryTooltip.hidden) positionGlossaryTooltip(glossaryCurrent);
});
window.addEventListener("scroll", () => {
  if (glossaryCurrent && !glossaryTooltip.hidden) positionGlossaryTooltip(glossaryCurrent);
}, { passive: true });

const languageToggle = document.querySelector(".language-toggle");

function setLanguage(language) {
  const t = translations[language];
  document.documentElement.lang = language === "en" ? "en" : "nb";
  document.title = language === "en" ? "The Chabi Model – 1:1 teaching, autism and IEP | chabi.no" : "Chabi-modellen – 1:1-undervisning, autisme og IOP | chabi.no";
  document.querySelector(".skip-link").textContent = t.skip;
  document.querySelector(".sr-only").textContent = t.menu;
  languageToggle.querySelector(".language-code").textContent = language === "en" ? "NO" : "EN";
  languageToggle.setAttribute("aria-label", t.languageAria);
  languageToggle.setAttribute("title", t.languageAria);

  const navLinks = document.querySelectorAll(".nav-links > a");
  [t.navHow, t.navStations, t.navBackward, t.navContact].forEach((text, index) => navLinks[index].textContent = text);
  document.querySelector(".hero h1").innerHTML = language === "en" ? "The Chabi<br />Model" : "Chabi-<br />modellen";
  document.querySelector(".footer p").textContent = language === "en" ? "The Chabi Model" : "Chabi-modellen";
  document.querySelector(".lede").textContent = t.lede;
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
  applyGlossary(language);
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

