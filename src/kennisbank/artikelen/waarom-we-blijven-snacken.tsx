import { maakBronnen } from "../bronnen";
import { InHetKort, ProbeerDezeWeek, VoorWerkgevers, ZekerOnzeker } from "../onderdelen";
import type { Artikel } from "../typen";

// Onderbouwing en controle: docs/kennisbank-bronnen/waarom-we-blijven-snacken.md
const { Ref, lijst } = maakBronnen({
  rivm2024: { auteurs: "Sanderman-Nawijn EL, Brants HAM, Dinnissen CS, Ocké MC, van Rossum CTM", jaar: 2024, titel: "Energy and nutrient intake in the Netherlands. Results of the Dutch National Food Consumption Survey 2019-2021", uitgave: "RIVM-rapport 2024-0071", url: "https://doi.org/10.21945/RIVM-2024-0071" },
  factsheet2018: { auteurs: "RIVM", jaar: 2018, titel: "Voedselconsumptie 2012-2016: Wat, waar en wanneer (factsheet)", uitgave: "RIVM, Bilthoven", url: "https://www.wateetnederland.nl/sites/default/files/2018-11/Factsheet_consumptie_vcp_2102-2016.pdf" },
  schijf: { auteurs: "Voedingscentrum", jaar: "geraadpleegd 1 december 2026", titel: "Gezond eten voor mens en aarde met de Schijf van Vijf", uitgave: "Voedingscentrum", url: "https://www.voedingscentrum.nl/nl/schijf-van-vijf/schijf.aspx" },
  fazzino2019: { auteurs: "Fazzino TL, Rohde K, Sullivan DK", jaar: 2019, titel: "Hyper-palatable foods: development of a quantitative definition and application to the US Food System Database", uitgave: "Obesity 27(11):1761-1768", url: "https://doi.org/10.1002/oby.22639" },
  rogers2024: { auteurs: "Rogers PJ, Vural Y, Flynn AN, Brunstrom JM", jaar: 2024, titel: "Nutrient clustering, NOVA classification, and nutrient profiling: how do they overlap, and what do they predict about food palatability?", uitgave: "Appetite 201:107596", url: "https://doi.org/10.1016/j.appet.2024.107596" },
  difeliceantonio2018: { auteurs: "DiFeliceantonio AG, Coppin G, Rigoux L, et al.", jaar: 2018, titel: "Supra-additive effects of combining fat and carbohydrate on food reward", uitgave: "Cell Metabolism 28(1):33-44", url: "https://doi.org/10.1016/j.cmet.2018.05.018" },
  hall2019: { auteurs: "Hall KD, Ayuketah A, Brychta R, et al.", jaar: 2019, titel: "Ultra-processed diets cause excess calorie intake and weight gain: an inpatient randomized controlled trial of ad libitum food intake", uitgave: "Cell Metabolism 30(1):67-77", url: "https://doi.org/10.1016/j.cmet.2019.05.008" },
  robinson2026: { auteurs: "Robinson E, Jones A, Evans R, et al.", jaar: 2026, titel: "A systematic review and meta-analysis of randomized controlled trials examining the effect of ultra-processed food on energy intake and weight gain", uitgave: "Critical Reviews in Food Science and Nutrition 66(34):7898-7913", url: "https://doi.org/10.1080/10408398.2026.2731838" },
  dicken2025: { auteurs: "Dicken SJ, Jassil FC, Brown A, et al.", jaar: 2025, titel: "Ultraprocessed or minimally processed diets following healthy dietary guidelines on weight and cardiometabolic health: a randomized, crossover trial", uitgave: "Nature Medicine 31(10):3297-3308", url: "https://doi.org/10.1038/s41591-025-03842-0" },
  robinson2014: { auteurs: "Robinson E, Almiron-Roig E, Rutters F, et al.", jaar: 2014, titel: "A systematic review and meta-analysis examining the effect of eating rate on energy intake and hunger", uitgave: "American Journal of Clinical Nutrition 100(1):123-151", url: "https://doi.org/10.3945/ajcn.113.081745" },
  viskaal2011: { auteurs: "Viskaal-van Dongen M, Kok FJ, de Graaf C", jaar: 2011, titel: "Eating rate of commonly consumed foods promotes food and energy intake", uitgave: "Appetite 56(1):25-31", url: "https://doi.org/10.1016/j.appet.2010.11.141" },
  bolhuis2014: { auteurs: "Bolhuis DP, Forde CG, Cheng Y, Xu H, Martin N, de Graaf C", jaar: 2014, titel: "Slow food: sustained impact of harder foods on the reduction in energy intake over the course of the day", uitgave: "PLoS One 9(4):e93370", url: "https://doi.org/10.1371/journal.pone.0093370" },
  teo2022: { auteurs: "Teo PS, Lim AJ, Goh AT, et al.", jaar: 2022, titel: "Texture-based differences in eating rate influence energy intake for minimally processed and ultra-processed meals", uitgave: "American Journal of Clinical Nutrition 116(1):244-254", url: "https://doi.org/10.1093/ajcn/nqac068" },
  rolls2006: { auteurs: "Rolls BJ, Roe LS, Meengs JS", jaar: 2006, titel: "Reductions in portion size and energy density of foods are additive and lead to sustained decreases in energy intake", uitgave: "American Journal of Clinical Nutrition 83(1):11-17", url: "https://doi.org/10.1093/ajcn/83.1.11" },
  holt1995: { auteurs: "Holt SH, Miller JC, Petocz P, Farmakalidis E", jaar: 1995, titel: "A satiety index of common foods", uitgave: "European Journal of Clinical Nutrition 49(9):675-690", url: "https://pubmed.ncbi.nlm.nih.gov/7498104/" },
  gearhardt2023a: { auteurs: "Gearhardt AN, DiFeliceantonio AG", jaar: 2023, titel: "Highly processed foods can be considered addictive substances based on established scientific criteria", uitgave: "Addiction 118(4):589-598", url: "https://doi.org/10.1111/add.16065" },
  gearhardt2023b: { auteurs: "Gearhardt AN, Bueno NB, DiFeliceantonio AG, et al.", jaar: 2023, titel: "Social, clinical, and policy implications of ultra-processed food addiction", uitgave: "BMJ 383:e075354", url: "https://doi.org/10.1136/bmj-2023-075354" },
  hebebrand2014: { auteurs: "Hebebrand J, Albayrak Ö, Adan R, et al.", jaar: 2014, titel: "\"Eating addiction\", rather than \"food addiction\", better captures addictive-like eating behavior", uitgave: "Neuroscience & Biobehavioral Reviews 47:295-306", url: "https://doi.org/10.1016/j.neubiorev.2014.08.016" },
  darcey2025: { auteurs: "Darcey VL, Guo J, Chi M, et al.", jaar: 2025, titel: "Brain dopamine responses to ultra-processed milkshakes are highly variable and not significantly related to adiposity in humans", uitgave: "Cell Metabolism 37(3):616-628", url: "https://doi.org/10.1016/j.cmet.2025.02.002" },
  edwin2023: { auteurs: "Edwin Thanarajah S, DiFeliceantonio AG, Albus K, et al.", jaar: 2023, titel: "Habitual daily intake of a sweet and fatty snack modulates reward processing in humans", uitgave: "Cell Metabolism 35(4):571-584", url: "https://doi.org/10.1016/j.cmet.2023.02.015" },
  alkhatib2017: { auteurs: "Al Khatib HK, Harding SV, Darzi J, Pot GK", jaar: 2017, titel: "The effects of partial sleep deprivation on energy balance: a systematic review and meta-analysis", uitgave: "European Journal of Clinical Nutrition 71(5):614-624", url: "https://doi.org/10.1038/ejcn.2016.201" },
  oconnor2008: { auteurs: "O'Connor DB, Jones F, Conner M, McMillan B, Ferguson E", jaar: 2008, titel: "Effects of daily hassles and eating style on eating behavior", uitgave: "Health Psychology 27(1S):S20-S31", url: "https://doi.org/10.1037/0278-6133.27.1.S20" },
  hill2022: { auteurs: "Hill D, Conner M, Clancy F, et al.", jaar: 2022, titel: "Stress and eating behaviours in healthy adults: a systematic review and meta-analysis", uitgave: "Health Psychology Review 16(2):280-304", url: "https://doi.org/10.1080/17437199.2021.1923406" },
  robinson2013: { auteurs: "Robinson E, Aveyard P, Daley A, et al.", jaar: 2013, titel: "Eating attentively: a systematic review and meta-analysis of the effect of food intake memory and awareness on eating", uitgave: "American Journal of Clinical Nutrition 97(4):728-742", url: "https://doi.org/10.3945/ajcn.112.045245" },
  grider2021: { auteurs: "Grider HS, Douglas SM, Raynor HA", jaar: 2021, titel: "The influence of mindful eating and/or intuitive eating approaches on dietary intake: a systematic review", uitgave: "Journal of the Academy of Nutrition and Dietetics 121(4):709-727", url: "https://doi.org/10.1016/j.jand.2020.10.019" },
  oh2012: { auteurs: "Oh H, Taylor AH", jaar: 2012, titel: "Brisk walking reduces ad libitum snacking in regular chocolate eaters during a workplace simulation", uitgave: "Appetite 58(1):387-392", url: "https://doi.org/10.1016/j.appet.2011.11.006" },
  taylor2009: { auteurs: "Taylor AH, Oliver AJ", jaar: 2009, titel: "Acute effects of brisk walking on urges to eat chocolate, affect, and responses to a stressor and chocolate cue. An experimental study", uitgave: "Appetite 52(1):155-160", url: "https://doi.org/10.1016/j.appet.2008.09.004" },
  ledochowski2015: { auteurs: "Ledochowski L, Ruedl G, Taylor AH, Kopp M", jaar: 2015, titel: "Acute effects of brisk walking on sugary snack cravings in overweight people, affect and responses to a manipulated stress situation and to a sugary snack cue: a crossover study", uitgave: "PLoS One 10(3):e0119278", url: "https://doi.org/10.1371/journal.pone.0119278" },
  maas2012: { auteurs: "Maas J, de Ridder DT, de Vet E, de Wit JB", jaar: 2012, titel: "Do distant foods decrease intake? The effect of food accessibility on consumption", uitgave: "Psychology & Health 27(Suppl 2):59-73", url: "https://doi.org/10.1080/08870446.2011.565341" },
  hollands2019: { auteurs: "Hollands GJ, Carter P, Anwer S, et al.", jaar: 2019, titel: "Altering the availability or proximity of food, alcohol, and tobacco products to change their selection and consumption", uitgave: "Cochrane Database of Systematic Reviews 9:CD012573", url: "https://doi.org/10.1002/14651858.CD012573.pub3" },
  dennis2010: { auteurs: "Dennis EA, Dengo AL, Comber DL, et al.", jaar: 2010, titel: "Water consumption increases weight loss during a hypocaloric diet intervention in middle-aged and older adults", uitgave: "Obesity 18(2):300-307", url: "https://doi.org/10.1038/oby.2009.235" },
  kohanmoo2020: { auteurs: "Kohanmoo A, Faghih S, Akhlaghi M", jaar: 2020, titel: "Effect of short- and long-term protein consumption on appetite and appetite-regulating gastrointestinal hormones, a systematic review and meta-analysis of randomized controlled trials", uitgave: "Physiology & Behavior 226:113123", url: "https://doi.org/10.1016/j.physbeh.2020.113123" },
  clark2013: { auteurs: "Clark MJ, Slavin JL", jaar: 2013, titel: "The effect of fiber on satiety and food intake: a systematic review", uitgave: "Journal of the American College of Nutrition 32(3):200-211", url: "https://doi.org/10.1080/07315724.2013.791194" },
  wanders2011: { auteurs: "Wanders AJ, van den Borne JJ, de Graaf C, et al.", jaar: 2011, titel: "Effects of dietary fibre on subjective appetite, energy intake and body weight: a systematic review of randomized controlled trials", uitgave: "Obesity Reviews 12(9):724-739", url: "https://doi.org/10.1111/j.1467-789X.2011.00895.x" },
  flood2009: { auteurs: "Flood-Obbagy JE, Rolls BJ", jaar: 2009, titel: "The effect of fruit in different forms on energy intake and satiety at a meal", uitgave: "Appetite 52(2):416-422", url: "https://doi.org/10.1016/j.appet.2008.12.001" },
  onufrak2019: { auteurs: "Onufrak SJ, Zaganjor H, Pan L, Lee-Kwan SH, Park S, Harris DM", jaar: 2019, titel: "Foods and beverages obtained at worksites in the United States", uitgave: "Journal of the Academy of Nutrition and Dietetics 119(6):999-1008", url: "https://doi.org/10.1016/j.jand.2018.11.011" },
  velema2018: { auteurs: "Velema E, Vyth EL, Hoekstra T, Steenhuis IHM", jaar: 2018, titel: "Nudging and social marketing techniques encourage employees to make healthier food choices: a randomized controlled trial in 30 worksite cafeterias in The Netherlands", uitgave: "American Journal of Clinical Nutrition 107(2):236-246", url: "https://doi.org/10.1093/ajcn/nqx045" },
  velema2019: { auteurs: "Velema E, Vyth EL, Steenhuis IHM", jaar: 2019, titel: "'I've worked so hard, I deserve a snack in the worksite cafeteria': a focus group study", uitgave: "Appetite 133:297-304", url: "https://doi.org/10.1016/j.appet.2018.11.027" },
  pechey2022: { auteurs: "Pechey R, Hollands GJ, Reynolds JP, Jebb SA, Marteau TM", jaar: 2022, titel: "Is altering the availability of healthier vs. less-healthy options effective across socioeconomic groups? A mega-analysis", uitgave: "International Journal of Behavioral Nutrition and Physical Activity 19(1):88", url: "https://doi.org/10.1186/s12966-022-01315-y" },
  french2001: { auteurs: "French SA, Jeffery RW, Story M, et al.", jaar: 2001, titel: "Pricing and promotion effects on low-fat vending snack purchases: the CHIPS Study", uitgave: "American Journal of Public Health 91(1):112-117", url: "https://doi.org/10.2105/ajph.91.1.112" },
  eetomgevingen: { auteurs: "Voedingscentrum", jaar: "geraadpleegd 1 december 2026", titel: "Gezonde eetomgeving en Checklist Richtlijn Eetomgevingen", uitgave: "Voedingscentrum, voor professionals", url: "https://www.voedingscentrum.nl/professionals/gezonde-eetomgeving.aspx" },
  allan2017: { auteurs: "Allan J, Querstret D, Banas K, de Bruin M", jaar: 2017, titel: "Environmental interventions for altering eating behaviours of employees in the workplace: a systematic review", uitgave: "Obesity Reviews 18(2):214-226", url: "https://doi.org/10.1111/obr.12470" },
});

function Inhoud() {
  return (
    <>
      <InHetKort
        punten={[
          "Nederlanders eten 28 procent van hun energie tussen de maaltijden door. Tussendoortjes horen erbij, het gaat om wat en hoeveel.",
          "Veel snacks zijn zacht en bevatten veel calorieën per hap. Die eet je snel, en wie snel eet, eet meer.",
          "Of bewerkt eten zelf verslavend is, is wetenschappelijk omstreden. Je smaak raakt wel gewend aan vet en zoet.",
          "In korte experimenten met te weinig slaap aten mensen gemiddeld zo'n 385 kilocalorieën per dag meer.",
          "Een kwartier stevig wandelen vermindert de trek in zoetigheid, en snoep op afstand zetten scheelt ook.",
        ]}
      />

      <h2>Hoeveel we tussendoor eten</h2>
      <p>
        Nederlanders eten 28 procent van hun energie tussen de maaltijden door. Dat is meer dan bij de lunch (22 procent) en niet ver van het avondeten (34 procent).
        Van alle suikers die we binnenkrijgen, gaat bijna de helft tussendoor naar binnen
        <Ref id="rivm2024" />. Volwassenen eten of drinken gemiddeld zeven keer per dag iets tussen de maaltijden door
        <Ref id="factsheet2018" />.
      </p>
      <p>
        Tussendoortjes zijn op zich geen probleem. Volgens het Voedingscentrum is er elke dag ruimte voor drie tot vijf keer iets kleins buiten de Schijf van Vijf,
        zoals een koekje, en drie keer per week voor iets groters, zoals een stuk taart of een zakje chips
        <Ref id="schijf" />. Lastig wordt het als het ongemerkt meer wordt. En dat gebeurt makkelijk, om redenen die weinig met discipline te maken hebben.
      </p>

      <h2>Lekker, zacht en snel op</h2>
      <p>
        Amerikaanse onderzoekers maakten een cijfermatige definitie van extra smakelijk eten: veel vet met veel zout, veel vet met veel suiker, of veel koolhydraten met
        veel zout. In een Amerikaanse voedingsdatabank voldeed 62 procent van de producten daaraan
        <Ref id="fazzino2019" />. Dat zegt nog niet dat mensen die producten ook lekkerder vinden. Toen Britse onderzoekers deelnemers 52 producten online lieten
        beoordelen, zonder te proeven, scoorden de producten die onder de definitie vielen niet hoger op smakelijkheid dan de rest
        <Ref id="rogers2024" />.
      </p>
      <p>
        Iets anders lijkt wel te kloppen: de combinatie van vet en koolhydraten trekt extra. In een hersenscanstudie wilden deelnemers meer betalen voor producten met
        vet én koolhydraten dan voor even bekende, even lekkere en even calorierijke producten met alleen vet of alleen koolhydraten
        <Ref id="difeliceantonio2018" />. Denk aan koek, chips of chocola.
      </p>
      <p>
        Het bekendste experiment komt van het Amerikaanse NIH. Twintig volwassenen verbleven een maand in een kliniek en aten twee weken ultrabewerkt en twee weken
        onbewerkt, zoveel als ze wilden. Op het ultrabewerkte menu aten ze zo'n 500 kilocalorieën per dag meer. Ze kwamen 0,9 kilo aan, terwijl ze op het
        onbewerkte menu 0,9 kilo afvielen. Ze vonden het bewerkte eten niet lekkerder en hadden niet meer honger. Ze aten wel sneller
        <Ref id="hall2019" />.
      </p>
      <p>
        Daar zit een addertje. Het vaste eten op het bewerkte menu bevatte veel meer calorieën per hap
        <Ref id="hall2019" />. Een recente meta-analyse van tien trials vond vooral meer inname als het ultrabewerkte menu ook energiedichter was. Bij gelijke
        energiedichtheid was er vrijwel geen verschil, al is de zekerheid van dat bewijs laag
        <Ref id="robinson2026" />. Helemaal rond is de zaak niet. In een Engelse trial met volwassenen met overgewicht, waarin beide menu's de officiële
        voedingsrichtlijnen volgden, vielen deelnemers in acht weken op allebei af. Op het minimaal bewerkte menu was dat wel twee keer zoveel: 2,1 tegen 1,0 procent
        van hun gewicht
        <Ref id="dicken2025" />.
      </p>
      <p>
        De rode draad: veel bewerkt eten is zacht, heeft veel calorieën per hap en eet je snel weg. Dat laatste telt. Een meta-analyse van 22 studies liet zien dat wie
        langzamer eet, minder eet. Na de maaltijd hadden die mensen ook niet meer honger
        <Ref id="robinson2014" />. Wageningse onderzoekers maten hoe snel mensen 45 gewone producten aten: van 4 tot 631 gram per minuut. Wat snel weg ging, werd in
        grotere hoeveelheden gegeten
        <Ref id="viskaal2011" />. Een harde lunch, waar je meer op moest kauwen, leverde 13 procent minder energie op dan een zachte, zonder dat mensen dat bij het
        avondeten inhaalden
        <Ref id="bolhuis2014" />. Ook in een studie in Singapore, met bewerkte en onbewerkte maaltijden, leverden harde lunches ruim een kwart minder energie op dan
        vergelijkbare zachte lunches
        <Ref id="teo2022" />.
      </p>

      <h2>Je buik is een slechte calorieteller</h2>
      <p>
        Een vol gevoel zegt weinig over hoeveel je binnenkrijgt. In het NIH-experiment verschilde de inname 500 kilocalorieën per dag, terwijl honger en vol gevoel
        gelijk waren
        <Ref id="hall2019" />. Het kan ook andersom. Vrouwen die in een studie twee dagen lang eten kregen met een kwart minder calorieën per hap, aten 24 procent minder, zo'n 575
        kilocalorieën per dag, zonder meer honger te krijgen
        <Ref id="rolls2006" />.
      </p>
      <p>
        Een Australische studie uit 1995 maakte er een ranglijst van. Deelnemers aten porties van 240 kilocalorieën van 38 producten en gaven twee uur lang aan hoe
        verzadigd ze waren. Gekookte aardappelen verzadigden ruim drie keer zo goed als witbrood, een croissant nog niet half zo goed. Hoe lekkerder mensen iets
        vonden, hoe minder het verzadigde
        <Ref id="holt1995" />. Die lijst is oud en de groepen waren klein. Het patroon is wel herkenbaar: eten met veel water, vezels en eiwit vult beter dan vet en
        lekker eten.
      </p>
      <div className="kb-cijfer">
        <strong>323%</strong>
        <span>zo verzadigend als witbrood waren gekookte aardappelen, bij evenveel calorieën. Een croissant kwam op 47 procent.</span>
      </div>

      <h2>Is eten verslavend?</h2>
      <p>
        Sommige onderzoekers vinden dat sterk bewerkte producten voldoen aan dezelfde criteria als tabak om verslavend te heten: dwangmatig gebruik, een effect op je
        stemming, versterking van het gedrag en sterke trek
        <Ref id="gearhardt2023a" />. Op een vragenlijst scoort volgens hen gemiddeld 14 procent van de volwassenen in onderzoeksgroepen op &quot;voedselverslaving&quot;
        <Ref id="gearhardt2023b" />. Dat is wel zelfrapportage: voedselverslaving is geen officiële diagnose in het handboek van psychiaters.
      </p>
      <p>
        Andere onderzoekers, onder wie hersenwetenschappers uit Utrecht, vinden het bewijs voor een verslavende stof in voedsel mager. Zij spreken liever van
        eetverslaving: het gaat om gedrag, en minder om een stof
        <Ref id="hebebrand2014" />. In 2025 kregen vijftig jonge volwassenen in een hersenscanner een ultrabewerkte milkshake. Een dopaminereactie zoals bij verslavende
        middelen was niet meetbaar. De reacties liepen sterk uiteen en hingen niet samen met gewicht
        <Ref id="darcey2025" />.
      </p>
      <p>
        Wat één gecontroleerde studie wel liet zien: je hersenen leren. Deelnemers die acht weken lang twee keer per dag een kleine vet-zoete yoghurtsnack aten, gingen magere producten
        minder waarderen, en hun hersenen reageerden sterker op eten. Hun gewicht bleef gelijk
        <Ref id="edwin2023" />. Gewoontes slijten dus in, ook in je smaak. Of je smaak net zo makkelijk terug te leren is, is nog niet goed onderzocht.
      </p>

      <h2>Slaap, stress en je scherm</h2>
      <p>
        Slaap telt ook mee. Een meta-analyse van elf korte experimenten vond dat mensen met te weinig slaap gemiddeld 385 kilocalorieën per dag meer aten, terwijl ze
        niet meer verbruikten
        <Ref id="alkhatib2017" />.
      </p>
      <p>
        Stress telt ook mee, al verschilt het sterk per persoon. In een dagboekstudie onder 422 mensen gingen dagelijkse ergernissen samen met meer vette en zoete
        tussendoortjes en minder groente. Vooral ergernissen op het werk en met andere mensen hadden dat effect, het sterkst bij emotionele eters
        <Ref id="oconnor2008" />. Over alle studies samen is het effect van stress op eten klein
        <Ref id="hill2022" />.
      </p>
      <p>
        En dan je scherm. Eet je terwijl je afgeleid bent, dan eet je meteen wat meer en later op de dag nog meer. Bewust onthouden wat je at, verminderde de latere
        inname juist
        <Ref id="robinson2013" />. Lunchen achter je laptop kan je dus later op de middag extra laten snoepen. Een speciaal programma voor mindful eten lijkt daarvoor
        niet nodig: in de meeste trials veranderden zulke programma's weinig aan hoeveel mensen aten
        <Ref id="grider2021" />. Gewoon opletten bij het eten, zonder scherm, is de kern.
      </p>

      <h2>Wat helpt als de trek komt</h2>
      <p>
        Ga lopen. In een Brits experiment zaten 78 vaste chocolade-eters op een nagebootste werkplek, met chocolade binnen handbereik. Wie eerst een kwartier stevig had
        gewandeld, at er 15,6 gram van. Wie had gerust, at 28,8 gram
        <Ref id="oh2012" />. Andere kleine experimenten, waaraan dezelfde onderzoeker meewerkte, vonden na een stevige wandeling ook minder trek in chocolade en zoete
        snacks, ook bij mensen met overgewicht
        <Ref id={["taylor2009", "ledochowski2015"]} />.
      </p>
      <p>
        Zet het verder weg. In een Utrechtse studie stond een schaal snoep op 20, 70 of 140 centimeter. Op 70 centimeter of verder pakten mensen minder vaak iets en
        aten ze minder, zonder meer trek te krijgen. Ze ervoeren vooral meer moeite om erbij te komen. Het snoep viel hen niet minder op
        <Ref id="maas2012" />. Een Cochrane-review vond ook dat eten verder weg zetten de consumptie matig verlaagt, al is de zekerheid laag
        <Ref id="hollands2019" />.
      </p>
      <p>
        Het bewijs voor water gaat over water vóór de maaltijd. Bij 55- tot 75-jarigen met overgewicht op een caloriearm dieet gaf een halve liter water vóór elke maaltijd in twaalf weken zo'n 2 kilo extra
        gewichtsverlies
        <Ref id="dennis2010" />. Voor het populaire advies om bij trek tussendoor eerst water te drinken, vonden we geen goed onderzoek.
      </p>
      <p>
        Kies tussendoortjes die vullen. Eiwit geeft op korte termijn minder honger en een voller gevoel, al is een effect op de lange termijn niet aangetoond
        <Ref id="kohanmoo2020" />. Met vezels ligt het ingewikkelder. In korte studies verminderde maar 39 procent van de geteste vezelbehandelingen de trek
        <Ref id="clark2013" />. Vooral de stroperige soorten werken, zoals die in haver. Die verminderden de trek veel vaker dan andere vezels
        <Ref id="wanders2011" />. En een hele appel vóór de lunch verlaagde de totale inname van appel plus lunch met 15 procent. Appelmoes of appelsap deed dat minder
        <Ref id="flood2009" />. Denk dus aan yoghurt of kwark, een stuk fruit, rauwkost of havermout.
      </p>

      <ZekerOnzeker
        zeker={[
          "Wie langzamer eet, of eten kiest waar je op moet kauwen, eet minder.",
          "Eten met minder calorieën per hap laat je minder binnenkrijgen, zonder dat je meer honger krijgt.",
          "Te kort slapen laat je in korte experimenten meer eten.",
        ]}
        onzeker={[
          "Of bewerkt voedsel zelf verslavend is.",
          "Of het bewerken het probleem is, of vooral de calorieën per hap en de eetsnelheid.",
          "Of water drinken helpt tegen trek tussendoor.",
          "Of extra eiwit of vezels op de lange termijn minder snoepen opleveren.",
          "Hoe groot het effect is van lekkers op afstand zetten. Het bewijs wijst die kant op, maar de zekerheid is laag.",
        ]}
      />

      <ProbeerDezeWeek>
        <p>
          <strong>Zet de snoeppot buiten handbereik.</strong> Thuis in een kast, op het werk minstens een armlengte van je bureau. Komt om vier uur toch de trek? Loop dan eerst
          een kwartier stevig door en kijk daarna of je nog iets wilt.
        </p>
        <p>Liever iets anders? Eet deze week je lunch zonder scherm. Of eet een hele appel vlak voor je lunch en let erop hoe je middag loopt.</p>
      </ProbeerDezeWeek>

      <VoorWerkgevers>
        <p>
          Nederlanders van 1 tot 79 jaar eten gemiddeld 8 procent van hun energie op school, in de kinderopvang of op het werk. Een apart cijfer voor werkenden is
          er niet
          <Ref id="rivm2024" />. Wat er op het werk klaarstaat, maakt wel uit. In Amerikaans onderzoek onder ruim 5.000 werkenden kwam 68,5 procent van de calorieën die mensen op
          het werk kregen uit eten dat gratis werd aangeboden
          <Ref id="onufrak2019" />.
        </p>
        <ul>
          <li>
            Een Nederlandse trial in 30 bedrijfsrestaurants testte twaalf weken lang veertien aanpassingen in aanbod, prijs, plaatsing en promotie. De verkoop van
            gezondere broodjes, gezondere kaas en fruit steeg, en dat bleef zo gedurende de twaalf weken
            <Ref id="velema2018" />. Dat waren 3 van de 7 productgroepen: bescheiden, maar meetbaar.
          </li>
          <li>
            Medewerkers gaan naar het bedrijfsrestaurant voor een pauze. Ongezonde aankopen komen volgens henzelf door verleiding en door het gevoel het verdiend te
            hebben
            <Ref id="velema2019" />. Maak de gezonde keuze daarom de makkelijkste en de zichtbaarste.
          </li>
          <li>
            Het aanbod zelf weegt zwaar. In keuze-experimenten met ruim 7.000 deelnemers kozen mensen veel vaker iets gezonds als het aanbod overwegend gezond was, bij
            hoge en lage inkomens. Het ging wel vooral om keuzes op een scherm
            <Ref id="pechey2022" />.
          </li>
          <li>
            Prijs werkt. In een Amerikaanse studie uit 2001 steeg in automaten op scholen en werkplekken de verkoop van vetarme snacks met 9, 39 en 93 procent bij prijsverlagingen van 10, 25 en 50
            procent. De winst per automaat bleef gelijk
            <Ref id="french2001" />.
          </li>
          <li>
            Het Voedingscentrum geeft in de Richtlijn Eetomgevingen concrete punten, zoals in elke productgroep een gezondere optie, gratis kraanwater, en alleen
            gezondere producten op opvallende plekken
            <Ref id="eetomgevingen" />.
          </li>
          <li>
            Zet geen standaard snoeppot op de afdeling of in de vergaderzaal. Al een kleine afstand scheelt: in een Nederlands experiment was 70 centimeter genoeg
            <Ref id="maas2012" />.
          </li>
        </ul>
        <p>
          Verwacht geen wonderen op de weegschaal. Van 22 studies naar de eetomgeving op het werk verbeterden er 13 het eetgedrag op het werk, en vond er slechts één
          een klein effect op gewicht. In de enige studie die het mat, aten mensen later op de dag buiten het werk meer
          <Ref id="allan2017" />.
        </p>
      </VoorWerkgevers>
    </>
  );
}

export const waaromWeBlijvenSnacken: Artikel = {
  meta: {
    slug: "waarom-we-blijven-snacken",
    reeks: "Voeding",
    deel: 2,
    titel: "Waarom je blijft snacken, en wat ertegen helpt",
    beschrijving:
      "Wilskracht is maar een deel van het verhaal. Wat onderzoek zegt over smakelijk eten, eetsnelheid, slaap en stress, en welke trucs tegen snoepen werken.",
    intro:
      "Om vier uur staat er een schaal koekjes op de vergadertafel en voor je het weet heb je er drie op. Dat zegt minder over je karakter dan je denkt. Je omgeving, het eten zelf, je slaap en je stress doen allemaal mee.",
    leestijd: 9,
    bijgewerkt: "2026-12-01",
  },
  bronnen: lijst,
  Inhoud,
};
