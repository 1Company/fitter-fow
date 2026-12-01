import { maakBronnen } from "../bronnen";
import { InHetKort, ProbeerDezeWeek, VoorWerkgevers, ZekerOnzeker } from "../onderdelen";
import type { Artikel } from "../typen";

// Onderbouwing en controle: docs/kennisbank-bronnen/waarom-eten-we-eigenlijk.md
const { Ref, lijst } = maakBronnen({
  rivm2024: { auteurs: "Sanderman-Nawijn EL, Brants HAM, Dinnissen CS, Ocké MC, van Rossum CTM", jaar: 2024, titel: "Energy and nutrient intake in the Netherlands. Results of the Dutch National Food Consumption Survey 2019-2021", uitgave: "RIVM-rapport 2024-0071", url: "https://doi.org/10.21945/RIVM-2024-0071" },
  groentefruit: { auteurs: "RIVM", jaar: "geraadpleegd 1 december 2026", titel: "Groente en fruit. Resultaten van de Voedselconsumptiepeiling 2019-2021", uitgave: "Wat eet Nederland", url: "https://www.wateetnederland.nl/resultaten/richtlijnen/groente-en-fruit" },
  schwingshackl2017: { auteurs: "Schwingshackl L, Schwedhelm C, Hoffmann G, et al.", jaar: 2017, titel: "Food groups and risk of all-cause mortality: a systematic review and meta-analysis of prospective studies", uitgave: "American Journal of Clinical Nutrition 105(6):1462-1473", url: "https://doi.org/10.3945/ajcn.117.153148" },
  reynolds2019: { auteurs: "Reynolds A, Mann J, Cummings J, Winter N, Mete E, Te Morenga L", jaar: 2019, titel: "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses", uitgave: "The Lancet 393(10170):434-445", url: "https://doi.org/10.1016/S0140-6736(18)31809-9" },
  gombart2020: { auteurs: "Gombart AF, Pierre A, Maggini S", jaar: 2020, titel: "A review of micronutrients and the immune system: working in harmony to reduce the risk of infection", uitgave: "Nutrients 12(1):236", url: "https://doi.org/10.3390/nu12010236" },
  hemila2013: { auteurs: "Hemilä H, Chalker E", jaar: 2013, titel: "Vitamin C for preventing and treating the common cold", uitgave: "Cochrane Database of Systematic Reviews (1):CD000980", url: "https://doi.org/10.1002/14651858.CD000980.pub4" },
  gezondheidsraad2015: { auteurs: "Gezondheidsraad", jaar: 2015, titel: "Richtlijnen goede voeding 2015", uitgave: "Gezondheidsraad, publicatienr. 2015/24", url: "https://www.gezondheidsraad.nl/documenten/adviezen/2015/11/04/richtlijnen-goede-voeding-2015" },
  monteiro2019: { auteurs: "Monteiro CA, Cannon G, Levy RB, et al.", jaar: 2019, titel: "Ultra-processed foods: what they are and how to identify them", uitgave: "Public Health Nutrition 22(5):936-941", url: "https://doi.org/10.1017/S1368980018003762" },
  braesco2022: { auteurs: "Braesco V, Souchon I, Sauvant P, et al.", jaar: 2022, titel: "Ultra-processed foods: how functional is the NOVA system?", uitgave: "European Journal of Clinical Nutrition 76(9):1245-1253", url: "https://doi.org/10.1038/s41430-022-01099-1" },
  gibney2017: { auteurs: "Gibney MJ, Forde CG, Mullally D, Gibney ER", jaar: 2017, titel: "Ultra-processed foods in human health: a critical appraisal", uitgave: "American Journal of Clinical Nutrition 106(3):717-724", url: "https://doi.org/10.3945/ajcn.117.160440" },
  vellinga2022: { auteurs: "Vellinga RE, van Bakel M, Biesbroek S, et al.", jaar: 2022, titel: "Evaluation of foods, drinks and diets in the Netherlands according to the degree of processing for nutritional quality, environmental impact and food costs", uitgave: "BMC Public Health 22(1):877", url: "https://doi.org/10.1186/s12889-022-13282-x" },
  mertens2022: { auteurs: "Mertens E, Colizzi C, Peñalvo JL", jaar: 2022, titel: "Ultra-processed food consumption in adults across Europe", uitgave: "European Journal of Nutrition 61(3):1521-1539", url: "https://doi.org/10.1007/s00394-021-02733-7" },
  bewerktevoeding: { auteurs: "Voedingscentrum", jaar: "geraadpleegd 1 december 2026", titel: "Bewerkte voeding", uitgave: "Encyclopedie Voedingscentrum", url: "https://www.voedingscentrum.nl/encyclopedie/az/bewerkte-voeding.aspx" },
  hall2019: { auteurs: "Hall KD, Ayuketah A, Brychta R, et al.", jaar: 2019, titel: "Ultra-processed diets cause excess calorie intake and weight gain: an inpatient randomized controlled trial of ad libitum food intake", uitgave: "Cell Metabolism 30(1):67-77", url: "https://doi.org/10.1016/j.cmet.2019.05.008" },
  dicken2025: { auteurs: "Dicken SJ, Jassil FC, Brown A, et al.", jaar: 2025, titel: "Ultraprocessed or minimally processed diets following healthy dietary guidelines on weight and cardiometabolic health: a randomized, crossover trial", uitgave: "Nature Medicine 31(10):3297-3308", url: "https://doi.org/10.1038/s41591-025-03842-0" },
  robinson2026: { auteurs: "Robinson E, Jones A, Evans R, et al.", jaar: 2026, titel: "A systematic review and meta-analysis of randomized controlled trials examining the effect of ultra-processed food on energy intake and weight gain", uitgave: "Critical Reviews in Food Science and Nutrition 66(34):7898-7913", url: "https://doi.org/10.1080/10408398.2026.2731838" },
  sacn2025: { auteurs: "Scientific Advisory Committee on Nutrition (SACN)", jaar: 2025, titel: "Processed foods and health: SACN's rapid evidence update (summary)", uitgave: "Office for Health Improvement and Disparities, Londen", url: "https://www.gov.uk/government/publications/processed-foods-and-health-sacns-rapid-evidence-update/processed-foods-and-health-sacns-rapid-evidence-update-summary" },
  lane2024: { auteurs: "Lane MM, Gamage E, Du S, et al.", jaar: 2024, titel: "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses", uitgave: "BMJ 384:e077310", url: "https://doi.org/10.1136/bmj-2023-077310" },
  chen2023: { auteurs: "Chen Z, Khandpur N, Desjardins C, et al.", jaar: 2023, titel: "Ultra-processed food consumption and risk of type 2 diabetes: three large prospective U.S. cohort studies", uitgave: "Diabetes Care 46(7):1335-1344", url: "https://doi.org/10.2337/dc22-1993" },
  henney2024: { auteurs: "Henney AE, Gillespie CS, Alam U, Hydes TJ, Mackay CE, Cuthbertson DJ", jaar: 2024, titel: "High intake of ultra-processed food is associated with dementia in adults: a systematic review and meta-analysis of observational studies", uitgave: "Journal of Neurology 271(1):198-210", url: "https://doi.org/10.1007/s00415-023-12033-1" },
  buis2026: { auteurs: "Buis C, Nicolaou M, Visser M, Olthof MR, Wijnhoven HAH", jaar: 2026, titel: "Ultra-processed food intake and cognitive decline in older adults", uitgave: "European Journal of Nutrition 65(2):66", url: "https://doi.org/10.1007/s00394-026-03896-x" },
  jacka2017: { auteurs: "Jacka FN, O'Neil A, Opie R, et al.", jaar: 2017, titel: "A randomised controlled trial of dietary improvement for adults with major depression (the 'SMILES' trial)", uitgave: "BMC Medicine 15(1):23", url: "https://doi.org/10.1186/s12916-017-0791-y" },
  firth2019: { auteurs: "Firth J, Marx W, Dash S, et al.", jaar: 2019, titel: "The effects of dietary improvement on symptoms of depression and anxiety: a meta-analysis of randomized controlled trials", uitgave: "Psychosomatic Medicine 81(3):265-280", url: "https://doi.org/10.1097/PSY.0000000000000673" },
  bot2019: { auteurs: "Bot M, Brouwer IA, Roca M, et al.", jaar: 2019, titel: "Effect of multinutrient supplementation and food-related behavioral activation therapy on prevention of major depressive disorder among overweight or obese adults with subsyndromal depressive symptoms: the MooDFOOD randomized clinical trial", uitgave: "JAMA 321(9):858-868", url: "https://doi.org/10.1001/jama.2019.0556" },
  molero2025: { auteurs: "Molero P, De Lorenzi F, Gędek A, et al.", jaar: 2025, titel: "Diet quality and depression risk: a systematic review and meta-analysis of prospective studies", uitgave: "Journal of Affective Disorders 382:154-166", url: "https://doi.org/10.1016/j.jad.2025.03.162" },
  mantantzis2019: { auteurs: "Mantantzis K, Schlaghecken F, Sünram-Lea SI, Maylor EA", jaar: 2019, titel: "Sugar rush or sugar crash? A meta-analysis of carbohydrate effects on mood", uitgave: "Neuroscience & Biobehavioral Reviews 101:45-67", url: "https://doi.org/10.1016/j.neubiorev.2019.03.016" },
  gezondheidsraad2025: { auteurs: "Gezondheidsraad", jaar: 2025, titel: "Richtlijnen goede voeding: eiwitbronnen en voedingspatronen 2025", uitgave: "Gezondheidsraad, publicatienr. 2025/19", url: "https://zoek.officielebekendmakingen.nl/blg-1226497.pdf" },
  reynoldsjp2021: { auteurs: "Reynolds JP, Ventsel M, Kosīte D, et al.", jaar: 2021, titel: "Impact of decreasing the proportion of higher energy foods and reducing portion sizes on food purchased in worksite cafeterias: a stepped-wedge randomised controlled trial", uitgave: "PLoS Medicine 18(9):e1003743", url: "https://doi.org/10.1371/journal.pmed.1003743" },
  velema2018: { auteurs: "Velema E, Vyth EL, Hoekstra T, Steenhuis IHM", jaar: 2018, titel: "Nudging and social marketing techniques encourage employees to make healthier food choices: a randomized controlled trial in 30 worksite cafeterias in The Netherlands", uitgave: "American Journal of Clinical Nutrition 107(2):236-246", url: "https://doi.org/10.1093/ajcn/nqx045" },
  schliemann2019: { auteurs: "Schliemann D, Woodside JV", jaar: 2019, titel: "The effectiveness of dietary workplace interventions: a systematic review of systematic reviews", uitgave: "Public Health Nutrition 22(5):942-955", url: "https://doi.org/10.1017/S1368980018003750" },
  maier2022: { auteurs: "Maier M, Bartoš F, Stanley TD, Shanks DR, Harris AJL, Wagenmakers EJ", jaar: 2022, titel: "No evidence for nudging after adjusting for publication bias", uitgave: "Proceedings of the National Academy of Sciences 119(31):e2200300119", url: "https://doi.org/10.1073/pnas.2200300119" },
  eetomgevingen: { auteurs: "Klunder S, Velema E, Groen JM (Voedingscentrum)", jaar: 2026, titel: "Onderbouwing Richtlijn Eetomgevingen", uitgave: "Voedingscentrum, Den Haag", url: "https://www.voedingscentrum.nl/professionals/gezonde-eetomgeving/onderbouwing-richtlijn-eetomgevingen.aspx" },
  allan2017: { auteurs: "Allan J, Querstret D, Banas K, de Bruin M", jaar: 2017, titel: "Environmental interventions for altering eating behaviours of employees in the workplace: a systematic review", uitgave: "Obesity Reviews 18(2):214-226", url: "https://doi.org/10.1111/obr.12470" },
  grimani2019: { auteurs: "Grimani A, Aboagye E, Kwak L", jaar: 2019, titel: "The effectiveness of workplace nutrition and physical activity interventions in improving productivity, work performance and workability: a systematic review", uitgave: "BMC Public Health 19(1):1676", url: "https://doi.org/10.1186/s12889-019-8033-1" },
});

function Inhoud() {
  return (
    <>
      <InHetKort
        punten={[
          "Nederlandse volwassenen eten te weinig vezels. Ruim een kwart haalt de aanbevolen hoeveelheid groente, een op de vijf die van fruit.",
          "In gecontroleerde experimenten aten mensen op ultrabewerkt eten meer en vielen ze minder af. Veel calorieën per hap en snel eten kunnen daar mogelijk een groot deel van verklaren.",
          "Langlopend onderzoek koppelt veel ultrabewerkt eten aan meer diabetes type 2 en sterfte aan hart- en vaatziekten. Voor kanker en dementie is het bewijs zwak of tegenstrijdig.",
          "In een groot Amerikaans onderzoek hingen volkorenbrood en yoghurtproducten, die vaak als ultrabewerkt tellen, juist samen met minder diabetes.",
          "Supplementen zijn voor de meeste mensen niet nodig. Vitamine C voorkomt bij de meeste mensen bijvoorbeeld geen verkoudheid.",
        ]}
      />

      <h2>Meer dan brandstof</h2>
      <p>
        Eten levert energie, en daar gaat het meestal over: calorieën. Je lichaam vraagt veel meer. Vezels voor je darmen, eiwit om te herstellen, en tientallen
        vitamines en mineralen die je in kleine hoeveelheden nodig hebt, elke dag weer.
      </p>
      <p>
        Daar schiet het in Nederland nogal eens tekort. Volwassenen eten gemiddeld 21 gram vezel per dag, terwijl de richtlijn hoger ligt
        <Ref id="rivm2024" />. Ruim een kwart (27 procent) haalt de aanbevolen 200 gram groente per dag, en 19 procent de 200 gram fruit
        <Ref id="groentefruit" />. Bij 28 procent van de vrouwen tussen 18 en 50 jaar is de ijzerinname aan de lage kant. Bij 58 tot 67 procent van de 70- tot
        79-jarigen geldt dat voor vitamine D, ook als je supplementen meetelt. Dat is gemeten tegen 10 microgram per dag, en volgens het RIVM overschat dat het aandeel
        mogelijk. Tot 19 procent van de vrouwen krijgt te weinig folaat binnen
        <Ref id="rivm2024" />. Wie zwanger wil worden, krijgt sowieso het advies om foliumzuur te slikken. Een lage inname betekent nog niet meteen een tekort in je
        bloed, schrijft het RIVM erbij. Recent onderzoek naar ijzer- en folaatwaarden in het bloed van vrouwen ontbreekt in Nederland.
      </p>
      <p>
        Wat je jarenlang eet, telt. Een meta-analyse van langlopende bevolkingsstudies vond per dagelijkse portie een lagere sterfte bij volkoren (8 procent), groente
        (4 procent), fruit (6 procent), noten (24 procent) en vis (7 procent). Bij rood vlees lag de sterfte 10 procent hoger, bij bewerkt vlees 23 procent
        <Ref id="schwingshackl2017" />. Dat zijn verbanden, geen bewezen oorzaken. Voor vezels is het bewijs sterker, omdat trials ook laten zien dat gewicht,
        de bovendruk van de bloeddruk en het cholesterol iets dalen als mensen er meer van eten
        <Ref id="reynolds2019" />. Meer daarover lees je in <a href="/kennisbank/stabiele-bloedsuiker">het artikel over bloedsuiker en de middagdip</a>.
      </p>
      <p>
        En supplementen? Vitamines en mineralen zijn nodig voor je afweer. Een veel geciteerd overzichtsartikel daarover is grotendeels geschreven door mensen die
        voor een vitaminefabrikant werken
        <Ref id="gombart2020" />. Een Cochrane-review van onderzoek onder ruim 11.000 mensen vond dat dagelijks vitamine C slikken bij gewone mensen geen verkoudheid
        voorkomt. Verkoudheden duurden bij volwassenen wel 8 procent korter
        <Ref id="hemila2013" />. De Gezondheidsraad vindt supplementen niet nodig, behalve voor specifieke groepen waarvoor een suppletieadvies geldt
        <Ref id="gezondheidsraad2015" />. Vitamine D voor ouderen is daarvan het bekendste voorbeeld
        <Ref id="rivm2024" />.
      </p>

      <h2>Wat is ultrabewerkt eigenlijk?</h2>
      <p>
        Onderzoekers delen eten vaak in met het NOVA-systeem, in vier groepen: onbewerkt of minimaal bewerkt, keukeningrediënten zoals olie en suiker, bewerkt, en
        ultrabewerkt. Een product is ultrabewerkt als er iets in zit wat je thuis zelden gebruikt, zoals glucose-fructosestroop of gehydrolyseerd eiwit, of een
        toevoeging die het lekkerder of aantrekkelijker maakt, zoals aroma's, kleurstoffen of emulgatoren
        <Ref id="monteiro2019" />.
      </p>
      <p>
        Dat klinkt helder. In de praktijk valt het tegen. Toen Franse voedingsdeskundigen dezelfde producten moesten indelen, waren ze het weinig met elkaar eens
        <Ref id="braesco2022" />. Critici vinden het begrip bovendien te breed om er voedingsadviezen op te baseren
        <Ref id="gibney2017" />. Ook de cijfers voor Nederland lopen uiteen. Volgens het RIVM komt bij Nederlanders van 1 tot 79 jaar 61 procent van de energie uit
        ultrabewerkt eten, maar dan telt al het brood mee. Ultrabewerkte producten en dranken leveren in die analyse wel 72 procent van het zout, 64 procent van de suiker en 54 procent van het
        verzadigd vet in ons eten
        <Ref id="vellinga2022" />. Een Europese studie kwam met dezelfde peiling, voor volwassenen van 18 tot 64 jaar en met een andere indeling, op 37 procent. Dat is
        nog altijd boven het Europese gemiddelde van 27 procent
        <Ref id="mertens2022" />.
      </p>
      <div className="kb-cijfer">
        <strong>37 of 61%</strong>
        <span>
          van de energie in het Nederlandse eetpatroon komt uit ultrabewerkt eten. Het verschil komt door de indeling en de leeftijdsgroep, en brood weegt daarin
          zwaar.
        </span>
      </div>
      <p>
        Het Voedingscentrum zet het in perspectief. Volkorenbrood uit de supermarkt en halvarine zijn bewerkt of ultrabewerkt, en staan toch in de Schijf van Vijf.
        Vruchtensap en honing zijn onbewerkt, en staan er niet in. Kiezen voor minder bewerkt eten en zelf koken met verse producten noemt het Voedingscentrum wel een
        goede vuistregel
        <Ref id="bewerktevoeding" />.
      </p>

      <h2>Wat experimenten laten zien</h2>
      <p>
        In het bekendste experiment verbleven twintig volwassenen een maand in een Amerikaanse onderzoekskliniek. Twee weken kregen ze ultrabewerkt eten, twee weken
        onbewerkt, en ze mochten eten zoveel ze wilden. Op het ultrabewerkte menu aten ze 508 kilocalorieën per dag meer en kwamen ze 0,9 kilo aan. Op het onbewerkte
        menu vielen ze 0,9 kilo af. Het vaste ultrabewerkte eten bevatte wel ongeveer 85 procent meer calorieën per gram, en mensen aten het sneller
        <Ref id="hall2019" />. Waarom dat uitmaakt, lees je in <a href="/kennisbank/waarom-we-blijven-snacken">het artikel over snacken</a>. Opvallend: na twee
        weken was er geen verschil in insulinegevoeligheid of in bloedsuikerschommelingen. Op het onbewerkte menu daalden wel een ontstekingswaarde en het
        hongerhormoon ghreline, en steeg een hormoon dat verzadiging geeft.
      </p>
      <p>
        In 2025 volgde een Britse trial die dichter bij het gewone leven lag. Vijfenvijftig Engelse volwassenen met overgewicht of obesitas, vrijwel allemaal vrouwen
        die in een ziekenhuis werkten, aten thuis acht weken minimaal bewerkt en acht weken ultrabewerkt. Beide menu's volgden de officiële Britse voedingsrichtlijnen. Op het minimaal bewerkte menu vielen ze 2,1 procent van hun gewicht af, op
        het ultrabewerkte 1,0 procent
        <Ref id="dicken2025" />. Een klein verschil, ongeveer een kilo, maar wel binnen een gezond menu. Vermoeidheid werd op het ultrabewerkte menu vaker als klacht
        gemeld, 16 tegen 4 keer. Dat was geen vooraf geplande uitkomst, dus het is een aanwijzing en geen bewijs.
      </p>
      <p>
        Een meta-analyse van tien gecontroleerde trials uit 2026 zet het op een rij: op ultrabewerkt eten kwamen mensen iets meer aan en aten ze sneller. Of ze ook meer
        calorieën binnenkregen, hing vooral af van hoeveel calorieën er per hap in het eten zaten. De zekerheid van dat bewijs is laag
        <Ref id="robinson2026" />. De Britse wetenschappelijke adviesraad voor voeding noemt de verbanden tussen ultrabewerkt eten en gezondheid zorgwekkend, maar weet
        niet of het aan de bewerking ligt of aan de voedingsstoffen
        <Ref id="sacn2025" />.
      </p>

      <h2>En op de lange termijn?</h2>
      <p>
        Voor ziektes moet je naar bevolkingsonderzoek kijken. Een overzicht van 45 analyses met samen bijna tien miljoen mensen vond statistisch sterke verbanden tussen
        veel ultrabewerkt eten en sterfte aan hart- en vaatziekten, diabetes type 2, angst en psychische klachten. Per 10 procent meer ultrabewerkt eten lag het
        risico op diabetes type 2 12 procent hoger. Dat was een van de vier verbanden, van de 45, met een matige zekerheid. De rest had een lage of zeer lage
        zekerheid. Voor kanker was het bewijs
        zwak, en met sterfte aan kanker was er geen verband
        <Ref id="lane2024" />. Mensen die veel ultrabewerkt eten, verschillen ook in inkomen, opleiding en leefstijl. Dat valt in zulke studies nooit helemaal weg te
        rekenen.
      </p>
      <p>
        Bovendien is ultrabewerkt geen eenheid. In drie grote Amerikaanse cohorten met bijna 200.000 zorgprofessionals hing de hoogste inname samen met 46 procent meer
        diabetes type 2. Witbrood, sauzen, gezoete en light frisdrank, dierlijke producten en kant-en-klaarmaaltijden hingen samen met een hoger risico. Ontbijtgranen,
        bruin- en volkorenbrood, verpakte zoete en hartige snacks, fruitproducten, en yoghurt en zuiveldesserts hingen samen met een lager risico
        <Ref id="chen2023" />.
      </p>
      <p>
        Voor de hersenen is het beeld nog rommeliger. Een meta-analyse vond 44 procent meer dementie bij de hoogste inname, maar de onderliggende studies spraken
        elkaar sterk tegen
        <Ref id="henney2024" />. In een Nederlands onderzoek dat 1.371 mensen van 55 jaar en ouder tien jaar volgde, hing ultrabewerkt eten niet samen met
        achteruitgang van het geheugen of andere denkfuncties
        <Ref id="buis2026" />.
      </p>

      <h2>Eten en je hoofd</h2>
      <p>
        Kan gezonder eten je ook somberheid besparen? In een Australische studie kregen 67 mensen met een depressie, de meesten al in behandeling, daarnaast zeven
        gesprekken met een diëtist of sociale steun. Na twaalf weken waren 10 van de 31 deelnemers in de dieetgroep hersteld, tegen 2 van de 25 in de andere groep
        <Ref id="jacka2017" />. Een meta-analyse vond gemiddeld een klein effect op depressieve klachten
        <Ref id="firth2019" />. Een grote Europese trial, ook met Nederlandse deelnemers, vond bij ruim 1.000 mensen met overgewicht en lichte klachten dat
        een voedingsgerichte gedragstherapie of supplementen geen depressie voorkwamen
        <Ref id="bot2019" />. Een recent overzicht noemt de zekerheid van het bewijs dat eetkwaliteit depressie beïnvloedt zeer laag
        <Ref id="molero2025" />. Gezond eten kan meehelpen. Het vervangt geen behandeling.
      </p>
      <p>
        En je energie? We vonden geen studie die laat zien dat ultrabewerkt eten energiedips veroorzaakt. In het experiment in de kliniek waren de
        bloedsuikerschommelingen gelijk
        <Ref id="hall2019" />. Wel onderzocht: suiker geeft in het eerste uur eerder vermoeidheid dan een oppepper
        <Ref id="mantantzis2019" />.
      </p>

      <h2>Wat betekent dit voor je bord?</h2>
      <p>
        De Gezondheidsraad adviseert onder meer elke dag minstens 200 gram groente, 200 gram fruit en 90 gram bruin- of volkorenbrood of andere volkorenproducten, zo
        min mogelijk suikerhoudende dranken en niet meer dan 6 gram zout
        <Ref id="gezondheidsraad2015" />. In 2025 herzag de raad de richtlijnen voor eiwitbronnen. Die noemen onder meer 250 gram peulvruchten per week, 15 tot 30
        gram ongezouten noten per dag en zo min mogelijk bewerkt vlees
        <Ref id="gezondheidsraad2025" />. Over de mate van bewerking zegt de raad nog niets. Hij wil wel nagaan of daar, net als over eetsnelheid en textuur, een advies
        over nodig is
        <Ref id="gezondheidsraad2025" />.
      </p>
      <p>
        Onze vertaling: schrap niet alles wat bewerkt is. Volkorenbrood, halvarine en ongezoete yoghurt passen in een gezond eetpatroon. Kook wel vaker zelf met
        basisproducten, kies vaker eten waar je op moet kauwen, en wees zuinig met frisdrank en bewerkt vlees. Dat levert meer vezels en vitamines op en past
        bij de Nederlandse richtlijnen.
      </p>

      <ZekerOnzeker
        zeker={[
          "De meeste Nederlanders eten te weinig vezels, groente en fruit.",
          "Meer vezels eten verlaagt in trials iets het gewicht, de bovendruk en het cholesterol.",
          "Dagelijks vitamine C slikken voorkomt bij gewone mensen geen verkoudheid.",
          "Voor de meeste mensen zijn supplementen niet nodig.",
        ]}
        onzeker={[
          "Of de bewerking zelf schaadt, of vooral de calorieën per hap en de eetsnelheid.",
          "Of ultrabewerkt eten kanker of dementie veroorzaakt.",
          "Of gezonder eten depressie voorkomt.",
          "Hoeveel van wat Nederlanders eten precies ultrabewerkt is.",
        ]}
      />

      <ProbeerDezeWeek>
        <p>
          <strong>Kook deze week drie avonden vanuit basisproducten.</strong> Groente, peulvruchten of vis, volkorenpasta of zilvervliesrijst, en kruiden uit een
          potje of vers. Kijk daarna eens naar de etiketten van wat je normaal koopt: hoeveel ingrediënten staan erop die je zelf nooit in huis hebt?
        </p>
        <p>Te veel in één keer? Begin bij je lunch en zet er elke dag een portie groente of fruit naast. Rauwkost telt ook.</p>
      </ProbeerDezeWeek>

      <VoorWerkgevers>
        <p>Het sterkste bewijs gaat over het aanbod zelf, meer dan over bordjes en stickers.</p>
        <ul>
          <li>
            In 19 Britse bedrijfsrestaurants met ruim 20.000 medewerkers daalde de gekochte energie uit de aangepaste productgroepen met 4,8 procent toen een deel van
            de calorierijke producten werd vervangen. Met kleinere porties erbij was dat 11,5 procent
            <Ref id="reynoldsjp2021" />.
          </li>
          <li>
            In 30 Nederlandse bedrijfsrestaurants verhoogde een pakket van veertien maatregelen in aanbod, prijs, plaatsing en promotie de verkoop van gezondere
            producten in drie van de zeven productgroepen
            <Ref id="velema2018" />.
          </li>
          <li>
            Een overzicht van 21 systematische reviews vond dat werkplekprogramma's het eetgedrag kunnen verbeteren, met het sterkste bewijs voor meer groente en fruit
            <Ref id="schliemann2019" />.
          </li>
          <li>
            Een heranalyse van een grote nudge-meta-analyse vond na correctie voor publicatiebias geen overtuigend algemeen effect van nudging. Voor maatregelen die
            het aanbod en de porties veranderen, is het bewijs onbeslist
            <Ref id="maier2022" />. Begin daarom bij het aanbod zelf.
          </li>
          <li>
            Het Voedingscentrum geeft in de Richtlijn Eetomgevingen concrete punten, zoals gratis kraanwater, op (vrijwel) alle opvallende plekken alleen betere
            keuzes, volkoren als standaard, altijd een vegetarische optie en kleinere porties van minder gezonde producten als standaard
            <Ref id="eetomgevingen" />.
          </li>
        </ul>
        <p>
          Beloof er geen wonderen bij. Van 22 studies naar de eetomgeving op het werk verbeterden er 13 de eetkeuzes, en vond er maar één een klein effect op gewicht
          <Ref id="allan2017" />. Programma's voor voeding en/of bewegen hadden in 14 van 39 studies, de meeste niet gerandomiseerd, een meetbaar effect op het
          werk, vooral op verzuim. Dat een
          gezonde lunch tot een productievere middag leidt, is niet aangetoond
          <Ref id="grimani2019" />.
        </p>
      </VoorWerkgevers>
    </>
  );
}

export const waaromEtenWeEigenlijk: Artikel = {
  meta: {
    slug: "waarom-eten-we-eigenlijk",
    reeks: "Voeding",
    deel: 1,
    titel: "Waarom eten we eigenlijk? Over voedingsstoffen en bewerkt eten",
    beschrijving:
      "Eten is meer dan brandstof. Wat Nederlanders tekortkomen, wat onderzoek zegt over ultrabewerkt eten, en waarom volkorenbrood geen probleem is.",
    intro:
      "Eten levert energie, maar je lichaam vraagt veel meer: vezels, vitamines, mineralen. Ultrabewerkt eten krijgt intussen de schuld van zo ongeveer alles. Een deel daarvan is terecht, een deel niet.",
    leestijd: 9,
    bijgewerkt: "2026-12-01",
  },
  bronnen: lijst,
  Inhoud,
};
