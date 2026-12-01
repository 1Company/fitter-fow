import { maakBronnen } from "../bronnen";
import { InHetKort, ProbeerDezeWeek, VoorWerkgevers, ZekerOnzeker } from "../onderdelen";
import type { Artikel } from "../typen";

// Onderbouwing en controle: docs/kennisbank-bronnen/stabiele-bloedsuiker.md
const { Ref, lijst } = maakBronnen({
  carskadon1992: { auteurs: "Carskadon MA, Dement WC", jaar: 1992, titel: "Multiple sleep latency tests during the constant routine", uitgave: "Sleep 15(5):396-399", url: "https://doi.org/10.1093/sleep/15.5.396" },
  monk2005: { auteurs: "Monk TH", jaar: 2005, titel: "The post-lunch dip in performance", uitgave: "Clinics in Sports Medicine 24(2):e15-e23", url: "https://doi.org/10.1016/j.csm.2004.12.002" },
  reyner2012: { auteurs: "Reyner LA, Wells SJ, Mortlock V, Horne JA", jaar: 2012, titel: "'Post-lunch' sleepiness during prolonged, monotonous driving: effects of meal size", uitgave: "Physiology & Behavior 105(4):1088-1091", url: "https://doi.org/10.1016/j.physbeh.2011.11.025" },
  wells1995: { auteurs: "Wells AS, Read NW, Craig A", jaar: 1995, titel: "Influences of dietary and intraduodenal lipid on alertness, mood, and sustained concentration", uitgave: "British Journal of Nutrition 74(1):115-123", url: "https://doi.org/10.1079/bjn19950111" },
  kaneda2025: { auteurs: "Kaneda H, Kageyama I, Kobayashi Y, Kodama K", jaar: 2025, titel: "The influence of food intake and blood glucose on postprandial sleepiness and work productivity: a scoping review", uitgave: "Nutrients 17(20):3217", url: "https://doi.org/10.3390/nu17203217" },
  shah2019: { auteurs: "Shah VN, DuBose SN, Li Z, et al.", jaar: 2019, titel: "Continuous glucose monitoring profiles in healthy nondiabetic participants: a multicenter prospective study", uitgave: "Journal of Clinical Endocrinology & Metabolism 104(10):4356-4364", url: "https://doi.org/10.1210/jc.2018-02763" },
  hall2018: { auteurs: "Hall H, Perelman D, Breschi A, et al.", jaar: 2018, titel: "Glucotypes reveal new patterns of glucose dysregulation", uitgave: "PLoS Biology 16(7):e2005143", url: "https://doi.org/10.1371/journal.pbio.2005143" },
  hulman2021: { auteurs: "Hulman A, Foreman YD, Brouwers MCGJ, et al.", jaar: 2021, titel: "Towards precision medicine in diabetes? A critical review of glucotypes", uitgave: "PLoS Biology 19(3):e3000890", url: "https://doi.org/10.1371/journal.pbio.3000890" },
  hengist2025: { auteurs: "Hengist A, Ong JA, McNeel K, Guo J, Hall KD", jaar: 2025, titel: "Imprecision nutrition? Intraindividual variability of glucose responses to duplicate presented meals in adults without diabetes", uitgave: "American Journal of Clinical Nutrition 121(1):74-82", url: "https://doi.org/10.1016/j.ajcnut.2024.10.007" },
  mantantzis2019: { auteurs: "Mantantzis K, Schlaghecken F, Sünram-Lea SI, Maylor EA", jaar: 2019, titel: "Sugar rush or sugar crash? A meta-analysis of carbohydrate effects on mood", uitgave: "Neuroscience & Biobehavioral Reviews 101:45-67", url: "https://doi.org/10.1016/j.neubiorev.2019.03.016" },
  philippou2014: { auteurs: "Philippou E, Constantinou M", jaar: 2014, titel: "The influence of glycemic index on cognitive functioning: a systematic review of the evidence", uitgave: "Advances in Nutrition 5(2):119-130", url: "https://doi.org/10.3945/an.113.004960" },
  breymeyer2016: { auteurs: "Breymeyer KL, Lampe JW, McGregor BA, Neuhouser ML", jaar: 2016, titel: "Subjective mood and energy levels of healthy weight and overweight/obese healthy adults on high- and low-glycemic load experimental diets", uitgave: "Appetite 107:253-259", url: "https://doi.org/10.1016/j.appet.2016.08.008" },
  decode2001: { auteurs: "DECODE Study Group", jaar: 2001, titel: "Glucose tolerance and cardiovascular mortality: comparison of fasting and 2-hour diagnostic criteria", uitgave: "Archives of Internal Medicine 161(3):397-405", url: "https://doi.org/10.1001/archinte.161.3.397" },
  nivel2024: { auteurs: "Vanhommerig J, Knottnerus B", jaar: 2024, titel: "Diabetes mellitus type 1 en type 2 in Nederland: prevalentie en incidentie in 2022", uitgave: "Nivel, Utrecht", url: "https://nivel.nl/sites/default/files/bestanden/1004572_0.pdf" },
  diabetesfonds2026: { auteurs: "Malestein D, Fani L, Schram MT, namens het Nederlands Cohorten Consortium", jaar: 2026, titel: "Ongediagnosticeerde diabetes type 2 in Nederland", uitgave: "Factsheet Diabetes Fonds", url: "https://www.diabetesfonds.nl/uploads/2026-02/factsheet_df_ongediagnosticeerde_dm2.pdf" },
  reynolds2019: { auteurs: "Reynolds A, Mann J, Cummings J, Winter N, Mete E, Te Morenga L", jaar: 2019, titel: "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses", uitgave: "The Lancet 393(10170):434-445", url: "https://doi.org/10.1016/S0140-6736(18)31809-9" },
  rivm2024: { auteurs: "Sanderman-Nawijn EL, Brants HAM, Dinnissen CS, Ocké MC, van Rossum CTM", jaar: 2024, titel: "Energy and nutrient intake in the Netherlands. Results of the Dutch National Food Consumption Survey 2019-2021", uitgave: "RIVM-rapport 2024-0071", url: "https://doi.org/10.21945/RIVM-2024-0071" },
  voedingscentrum: { auteurs: "Voedingscentrum", jaar: "geraadpleegd 1 december 2026", titel: "Vezels", uitgave: "Encyclopedie Voedingscentrum", url: "https://www.voedingscentrum.nl/encyclopedie/vezels.aspx" },
  gezondheidsraad2026: { auteurs: "Gezondheidsraad", jaar: 2026, titel: "Voedingsnormen voor vetten, vetzuren, verteerbare koolhydraten en voedingsvezels", uitgave: "Gezondheidsraad, publicatienr. 2026/14", url: "https://www.gezondheidsraad.nl/documenten/2026/07/07/advies-voedingsnormen-voor-vetten-vetzuren-verteerbare-koolhydraten-en-voedingsvezels" },
  meng2017: { auteurs: "Meng H, Matthan NR, Ausman LM, Lichtenstein AH", jaar: 2017, titel: "Effect of macronutrients and fiber on postprandial glycemic responses and meal glycemic index and glycemic load value determinations", uitgave: "American Journal of Clinical Nutrition 105(4):842-853", url: "https://doi.org/10.3945/ajcn.116.144162" },
  buffey2022: { auteurs: "Buffey AJ, Herring MP, Langley CK, Donnelly AE, Carson BP", jaar: 2022, titel: "The acute effects of interrupting prolonged sitting time in adults with standing and light-intensity walking on biomarkers of cardiometabolic health in adults: a systematic review and meta-analysis", uitgave: "Sports Medicine 52(8):1765-1787", url: "https://doi.org/10.1007/s40279-022-01649-4" },
  dunstan2012: { auteurs: "Dunstan DW, Kingwell BA, Larsen R, et al.", jaar: 2012, titel: "Breaking up prolonged sitting reduces postprandial glucose and insulin responses", uitgave: "Diabetes Care 35(5):976-983", url: "https://doi.org/10.2337/dc11-1931" },
  engeroff2023: { auteurs: "Engeroff T, Groneberg DA, Wilke J", jaar: 2023, titel: "After dinner rest a while, after supper walk a mile? A systematic review with meta-analysis on the acute postprandial glycemic response to exercise before and after meal ingestion in healthy subjects and patients with impaired glucose tolerance", uitgave: "Sports Medicine 53(4):849-869", url: "https://doi.org/10.1007/s40279-022-01808-7" },
  dipietro2013: { auteurs: "DiPietro L, Gribok A, Stevens MS, Hamm LF, Rumpler W", jaar: 2013, titel: "Three 15-min bouts of moderate postmeal walking significantly improves 24-h glycemic control in older people at risk for impaired glucose tolerance", uitgave: "Diabetes Care 36(10):3262-3268", url: "https://doi.org/10.2337/dc13-0084" },
  euring2026: { auteurs: "Euring M, Niederer D, Groneberg D, Engeroff T", jaar: 2026, titel: "Immediate, delayed, or intermittent workload-matched postprandial cycling and cardiometabolic and cognitive responses during sedentary behavior: a randomized controlled crossover study", uitgave: "Frontiers in Sports and Active Living 8:1979309", url: "https://doi.org/10.3389/fspor.2026.1979309" },
  wennberg2016: { auteurs: "Wennberg P, Boraxbekk CJ, Wheeler M, et al.", jaar: 2016, titel: "Acute effects of breaking up prolonged sitting on fatigue and cognition: a pilot study", uitgave: "BMJ Open 6(2):e009630", url: "https://doi.org/10.1136/bmjopen-2015-009630" },
  zhuang2026: { auteurs: "Zhuang M, Yin M, Liu Z, et al.", jaar: 2026, titel: "Acute cognitive effects of interruptions to prolonged sitting with brief standing or physical activity breaks: a systematic review and three-level meta-analysis", uitgave: "International Journal of Behavioral Nutrition and Physical Activity 23(1):79", url: "https://doi.org/10.1186/s12966-026-01953-6" },
  slama2015: { auteurs: "Slama H, Deliens G, Schmitz R, Peigneux P, Leproult R", jaar: 2015, titel: "Afternoon nap and bright light exposure improve cognitive flexibility post lunch", uitgave: "PLoS One 10(5):e0125359", url: "https://doi.org/10.1371/journal.pone.0125359" },
  shukla2017: { auteurs: "Shukla AP, Andono J, Touhamy SH, et al.", jaar: 2017, titel: "Carbohydrate-last meal pattern lowers postprandial glucose and insulin excursions in type 2 diabetes", uitgave: "BMJ Open Diabetes Research & Care 5(1):e000440", url: "https://doi.org/10.1136/bmjdrc-2017-000440" },
  kampmann2026: { auteurs: "Kampmann-Gongoll K, Schlesinger S, Noreik M, Kuss O, Lang A", jaar: 2026, titel: "Effect of eating vegetables before carbohydrates on glucose, insulin and glycemic control: a systematic review and meta-analysis of randomized controlled trials", uitgave: "Clinical Nutrition 66:106775", url: "https://doi.org/10.1016/j.clnu.2026.106775" },
  dower2026: { auteurs: "Dower JA, Johansson M, Camp AW, Montori VM, Lipska KJ", jaar: 2026, titel: "Continuous glucose monitoring in type 2 diabetes and beyond: a review", uitgave: "JAMA Internal Medicine 186(9):1166-1173", url: "https://doi.org/10.1001/jamainternmed.2026.2772" },
  prakash2026: { auteurs: "Prakash N, Barrows AH, Stults-Kolehmainen M, Loza AJ, Kilpatrick MW, Ash GI", jaar: 2026, titel: "Agreement of over-the-counter continuous glucose monitors with capillary-meter glucose in young adults without diabetes", uitgave: "Journal of Diabetes Science and Technology (online vooruit op druk)", url: "https://doi.org/10.1177/19322968261482150" },
  cbs2025: { auteurs: "CBS", jaar: 2025, titel: "Werknemers zitten gemiddeld bijna 9 uur per werkdag", uitgave: "Centraal Bureau voor de Statistiek, 20 augustus 2025", url: "https://www.cbs.nl/nl-nl/nieuws/2025/34/werknemers-zitten-gemiddeld-bijna-9-uur-per-werkdag" },
  shrestha2018: { auteurs: "Shrestha N, Kukkonen-Harjula KT, Verbeek JH, Ijaz S, Hermans V, Pedisic Z", jaar: 2018, titel: "Workplace interventions for reducing sitting at work", uitgave: "Cochrane Database of Systematic Reviews 12:CD010912", url: "https://doi.org/10.1002/14651858.CD010912.pub5" },
  edwardson2022: { auteurs: "Edwardson CL, Biddle SJH, Clemes SA, et al.", jaar: 2022, titel: "Effectiveness of an intervention for reducing sitting time and improving health in office workers: three arm cluster randomised controlled trial", uitgave: "BMJ 378:e069288", url: "https://doi.org/10.1136/bmj-2021-069288" },
  thogersen2015: { auteurs: "Thøgersen-Ntoumani C, Loughren EA, Kinnafick FE, Taylor IM, Duda JL, Fox KR", jaar: 2015, titel: "Changes in work affect in response to lunchtime walking in previously physically inactive employees: a randomized trial", uitgave: "Scandinavian Journal of Medicine & Science in Sports 25(6):778-787", url: "https://doi.org/10.1111/sms.12398" },
});

function Inhoud() {
  return (
    <>
      <InHetKort
        punten={[
          "De middagdip komt deels uit je biologische klok en is erger na een korte nacht. Je lunch is maar een deel van het verhaal.",
          "Een zware lunch maakt de dip erger, en vet telt daarbij minstens zo zwaar als koolhydraten.",
          "Bij gezonde mensen is de bloedsuiker het grootste deel van de dag stabiel. Korte pieken na het eten zijn normaal.",
          "Regelmatig even lopen als je lang zit, of een korte wandeling direct na het eten, verlaagt de stijging van je bloedsuiker. Of je er ook scherper van wordt, is minder zeker.",
          "Vezels zijn vooral goed voor je gezondheid op de lange termijn, en de meeste Nederlanders eten er te weinig van.",
        ]}
      />

      <h2>Wat er om half twee gebeurt</h2>
      <p>
        Je kent het vast. De lunch is op, je zit weer achter je scherm en een halfuur later lees je dezelfde zin voor de derde keer. De uitleg die je daar vaak bij
        hoort: je lunch zat vol snelle koolhydraten, je bloedsuiker schoot omhoog, daarna zakte hij in, en nu ben je moe.
      </p>
      <p>
        Dat verhaal is te simpel. Begin jaren negentig lieten Amerikaanse slaaponderzoekers zestien proefpersonen in het lab verblijven, met elk uur een klein hapje en
        geen echte lunch. Bij de tieners en de zestigplussers nam de slaapneiging midden op de dag toch toe
        <Ref id="carskadon1992" />. Onderzoekers denken dat je biologische klok naast het bekende dag-en-nachtritme een kleiner ritme van ongeveer twaalf uur heeft,
        met een dal aan het begin van de middag
        <Ref id="monk2005" />. Na een slechte nacht is dat dal dieper
        <Ref id="reyner2012" />.
      </p>
      <p>
        Je lunch doet wel mee. In een Brits experiment kregen twaalf jonge mannen na een nacht van vijf uur slaap een zware lunch (922 kilocalorieën) of een lichte
        (305 kilocalorieën). Daarna reden ze in een rijsimulator lang over een saaie weg. Na de zware lunch slingerden ze vaker over de rijstrook en lieten hun
        hersengolven meer slaperigheid zien, vanaf ongeveer een halfuur rijden
        <Ref id="reyner2012" />. Die zware lunch had drie keer zoveel vet en twee keer zoveel koolhydraten. En in een ander klein experiment verlaagde juist een vette
        lunch de alertheid
        <Ref id="wells1995" />. Hoeveel je eet, lijkt dus minstens zo belangrijk als wat je bloedsuiker doet.
      </p>
      <p>
        Hoe het op de werkvloer zit, weet eigenlijk niemand precies. Een overzichtsstudie uit 2025 vond negen bruikbare onderzoeken naar eten, slaperigheid en
        productiviteit op het werk. Maar één daarvan mat bloedsuiker en slaperigheid tegelijk
        <Ref id="kaneda2025" />.
      </p>

      <h2>Hoe stabiel is je bloedsuiker eigenlijk?</h2>
      <p>
        Op sociale media zie je grafieken van glucosesensoren met steile pieken na een boterham. Dat ziet er dramatisch uit. Maar wat is normaal?
      </p>
      <p>
        In een Amerikaanse studie droegen 153 gezonde mensen van 7 tot 80 jaar een sensor. De helft van hen zat minstens 96 procent van de dag tussen 3,9 en 7,8
        mmol/l, het bereik dat als normaal geldt. Boven de 7,8 kwamen ze doorgaans zo'n half uur per dag
        <Ref id="shah2019" />. Korte pieken na het eten horen gewoon bij een gezond lichaam.
      </p>
      <div className="kb-cijfer">
        <strong>96%</strong>
        <span>van de dag zat de bloedsuiker van de middelste deelnemer tussen 3,9 en 7,8 mmol/l, in een studie onder 153 mensen zonder diabetes.</span>
      </div>
      <p>
        Bij sommige mensen vallen de pieken hoger uit, terwijl hun gewone bloedtest goed is. In een andere Amerikaanse studie gaf een kom cornflakes met melk bij 24
        van de 30 deelnemers een piek boven 7,8 mmol/l
        <Ref id="hall2018" />. Daar zaten wel mensen met diabetes en prediabetes tussen. En andere onderzoekers vinden de indeling in &quot;glucotypes&quot; uit
        die studie weinig bruikbaar
        <Ref id="hulman2021" />.
      </p>
      <p>
        Dan de meting zelf. Onderzoekers van het Amerikaanse NIH gaven dertig mensen zonder diabetes twee keer dezelfde maaltijd, onder strak gecontroleerde
        omstandigheden. Bij dezelfde persoon liep de sensorcurve van die ene maaltijd net zo sterk uiteen als de curves van verschillende maaltijden uit hetzelfde dieet
        <Ref id="hengist2025" />. Wie na één meting denkt te weten hoe zijn lichaam op brood of pasta reageert, kijkt vooral naar ruis.
      </p>

      <h2>Suiker als oppepper werkt averechts</h2>
      <p>
        De snelle oplossing voor een dip is vaak een koek of een snoepje uit de la. Een meta-analyse van 31 studies met samen 1.259 deelnemers vond geen enkel
        moment waarop suiker of koolhydraten de stemming verbeterden. In het eerste uur voelden mensen zich juist vermoeider en minder alert dan na een nepmiddel
        <Ref id="mantantzis2019" />. Die suikerkick bestaat dus niet.
      </p>
      <p>
        Of de glykemische index van een maaltijd je concentratie beïnvloedt, is onduidelijk. De studies daarnaar spreken elkaar tegen
        <Ref id="philippou2014" />. Eén gecontroleerde studie keek naar een langere periode en liet 82 gezonde volwassenen vier weken eten met veel of weinig snel opneembare koolhydraten, terwijl de
        rest gelijk bleef. Met het snelle dieet scoorden ze hoger op somberheid en vermoeidheid, vooral de deelnemers met overgewicht
        <Ref id="breymeyer2016" />. Interessant. Maar het is één studie.
      </p>

      <h2>Waar bloedsuiker wel echt toe doet</h2>
      <p>Bloedsuiker is daarmee geen onzinonderwerp. Het gaat alleen over iets anders dan de pieken op je telefoon.</p>
      <p>
        Bij een glucosetolerantietest drink je een suikeroplossing en meet een arts twee uur later je bloedsuiker. Die tweeuurswaarde zegt veel. In een Europese
        analyse van ruim 22.500 mensen, die bijna negen jaar werden gevolgd, voorspelde hij sterfte beter dan de nuchtere bloedsuiker. Het grootste aantal extra
        sterfgevallen viel bij mensen met een verminderde glucosetolerantie en een normale nuchtere waarde
        <Ref id="decode2001" />.
      </p>
      <p>
        In Nederland zijn bij de huisarts ruim een miljoen mensen bekend met diabetes type 2
        <Ref id="nivel2024" />. Daarnaast hebben naar schatting zo'n 400.000 volwassenen diabetes type 2 zonder het te weten
        <Ref id="diabetesfonds2026" />. Ruwweg een op de drie à vier mensen met de ziekte weet het dus niet. Heb je risicofactoren, zoals overgewicht of diabetes in de familie? Vraag je huisarts dan of een controle zinvol is. Dat
        zegt meer dan een sensor op je arm.
      </p>

      <h2>Vezels: minder spectaculair, wel bewezen</h2>
      <p>
        Als er één voedingsadvies is met stevig bewijs, dan is het: eet meer vezels. Een serie overzichtsstudies in opdracht van de Wereldgezondheidsorganisatie
        bundelde 185 langlopende bevolkingsonderzoeken en 58 gecontroleerde trials. Wie het meeste vezel at, had 15 tot 30 procent minder kans om te overlijden en om
        hart- en vaatziekten, een beroerte, diabetes type 2 of darmkanker te krijgen dan wie het minst at. De grootste winst zat rond 25 tot 29 gram per dag, en
        meer was mogelijk nog beter. In de trials daalden gewicht, bloeddruk en cholesterol
        <Ref id="reynolds2019" />.
      </p>
      <p>
        Opvallend in dezelfde analyses: voor de glykemische index, het getal dat zegt hoe snel een product je bloedsuiker laat stijgen, was het bewijs laag tot zeer
        laag
        <Ref id="reynolds2019" />. Hoeveel vezel en volkoren je eet, hing duidelijker samen met je gezondheid dan de glykemische index van wat je eet.
      </p>
      <p>
        Nederlandse volwassenen eten gemiddeld 21 gram vezel per dag: mannen 23 gram, vrouwen 19 gram
        <Ref id="rivm2024" />. Het Voedingscentrum adviseert volwassenen tot 50 jaar minstens 30 gram (mannen) en 24 gram (vrouwen)
        <Ref id="voedingscentrum" />. De Gezondheidsraad stelde zijn aanbeveling in juli 2026 opnieuw vast, op 3,0 tot 3,5 gram per megajoule energie. Ruim
        driekwart van de volwassenen onder de 50 haalt zelfs de ondergrens daarvan niet
        <Ref id="gezondheidsraad2026" />.
      </p>
      <p>
        De meeste vezel komt bij ons uit brood, graanproducten, rijst en pasta (41 procent), daarna uit fruit en noten, en uit groente
        <Ref id="rivm2024" />. Daar zit dus ook de makkelijkste winst: kies volkorenbrood en volkorenpasta, gooi een blik bonen of linzen door je soep of salade, en
        neem fruit of een handje ongezouten noten als tussendoortje.
      </p>
      <p>
        Verwacht van vezels geen knop waarmee je een glucosepiek wegdrukt. In een Amerikaanse maaltijdproef kregen volwassenen witbrood met extra vet of extra
        havervezel. De bloedsuikerstijging veranderde daardoor niet duidelijk. Alleen een flinke portie eiwit, 50 gram, dempte de stijging wel
        <Ref id="meng2017" />. De winst van vezels bouw je op over jaren.
      </p>

      <h2>Even lopen na het eten</h2>
      <p>
        Hier is het bewijs overtuigend, in elk geval voor je bloedsuiker. Een meta-analyse van gecontroleerde studies liet zien dat lang zitten onderbreken met licht
        wandelen de bloedsuiker na het eten duidelijk verlaagt. Staan hielp ook, maar minder. De meeste schema's waren eenvoudig, zoals twee minuten lopen elke
        twintig minuten of vijf minuten elk halfuur, in een rustig wandeltempo
        <Ref id="buffey2022" />. In een ander experiment met 19 volwassenen met overgewicht was de bloedsuikerstijging na een testdrank met suiker en vet ongeveer een
        kwart kleiner als ze elke twintig minuten twee minuten liepen
        <Ref id="dunstan2012" />.
      </p>
      <p>
        Het moment maakt uit. Bewegen na de maaltijd werkte beter dan bewegen ervoor, en hoe eerder na het eten, hoe beter
        <Ref id="engeroff2023" />. Bij oudere mensen met een licht verhoogde nuchtere bloedsuiker gaf drie keer een kwartier wandelen na de maaltijden een lagere
        bloedsuiker over de hele dag
        <Ref id="dipietro2013" />.
      </p>
      <p>
        Bij gezonde jonge mensen is het effect bescheiden. Twintig gezonde volwassenen van gemiddeld 27 jaar fietsten een kwartier direct na de maaltijd. Hun
        gemiddelde bloedsuiker lag 7 procent lager, en hun concentratie, focus en welbevinden waren niet beter dan zonder fietsen
        <Ref id="euring2026" />.
      </p>
      <p>
        Word je er dan helemaal niet fitter van? Toch wel een beetje. Mensen met overgewicht die elk halfuur drie minuten wandelden, voelden zich aan het eind van de
        dag minder moe. Hun bloedsuiker verschilde in die studie niet meetbaar
        <Ref id="wennberg2016" />. Een recente meta-analyse vond na zitpauzes een kleine winst voor het geheugen en voor plannen en schakelen, al is de zekerheid laag
        <Ref id="zhuang2026" />. In één klein experiment verbeterden een halfuur fel blauw lamplicht of een kort dutje na de lunch het schakelen tussen taken
        <Ref id="slama2015" />. Of daglicht tijdens een wandeling hetzelfde doet, is niet onderzocht.
      </p>

      <h2>En je lunch zelf?</h2>
      <p>
        Uit het onderzoek naar de middagdip volgt een nuchter advies: maak je lunch niet te zwaar
        <Ref id="reyner2012" />. Combineer brood of pasta met eiwit en groente. Dat is sowieso een goed samengestelde maaltijd, ook al is het effect op je energie
        onzeker.
      </p>
      <p>
        Misschien heb je gelezen dat je eerst je groente moet eten en je koolhydraten als laatste. In een kleine studie bij zestien mensen met diabetes type 2 lag de
        bloedsuikerpiek dan ruim de helft lager dan wanneer ze met de koolhydraten begonnen, en 40 procent lager dan wanneer ze alles door elkaar aten
        <Ref id="shukla2017" />. Een meta-analyse van achttien trials uit 2026 is een stuk voorzichtiger. De bloedsuiker lag het eerste uur lager, na twee uur juist
        iets hoger, en de zekerheid van het bewijs is zeer laag
        <Ref id="kampmann2026" />. Het kan geen kwaad. Verwacht er alleen geen wonderen van.
      </p>

      <h2>Heb je een glucosesensor nodig?</h2>
      <p>
        Glucosesensoren zijn inmiddels zonder recept te koop, vaak met een app die je pieken rood kleurt. Een overzichtsartikel in JAMA Internal Medicine uit 2026
        vond geen bewijs dat zo'n sensor de gezondheid van mensen zonder diabetes verbetert
        <Ref id="dower2026" />. De metingen zijn ook minder precies dan ze lijken. Bij jonge volwassenen zonder diabetes weken vrij verkrijgbare sensoren gemiddeld 13
        procent af van een vingerprik, en na een suikerdrank nog meer
        <Ref id="prakash2026" />. Tel daar de grote verschillen bij dezelfde maaltijd bij op
        <Ref id="hengist2025" />, en het is duidelijk waarom je er beter geen dieet op bouwt.
      </p>

      <ZekerOnzeker
        zeker={[
          "Wandelen kort na het eten verlaagt de stijging van je bloedsuiker.",
          "Wie meer vezels eet, heeft minder kans op hart- en vaatziekten, diabetes type 2 en darmkanker.",
          "Suiker geeft geen energieboost. Het eerste uur voel je je er eerder vermoeider door.",
          "Korte pieken boven 7,8 mmol/l na het eten komen bij gezonde mensen gewoon voor.",
        ]}
        onzeker={[
          "Of korte glucosepieken bij gezonde mensen op termijn schade doen.",
          "Of een stabielere bloedsuiker je concentratie in de middag verbetert.",
          "Of de volgorde waarin je eet iets uitmaakt als je geen diabetes hebt.",
          "Hoeveel van de dip van je klok komt, en hoeveel van je lunch.",
        ]}
      />

      <ProbeerDezeWeek>
        <p>
          <strong>Loop na de lunch tien minuten.</strong> Begin binnen een kwartier na het eten en ga naar buiten als het kan, dan pak je ook daglicht mee. Doe het
          vijf werkdagen en let erop hoe je je om half drie voelt.
        </p>
        <p>
          Lukt dat niet? Sta dan elk halfuur een paar minuten op: koffie halen, de trap nemen, even bij een collega langs met je vraag. Of maak je lunch wat lichter
          en bewaar een deel voor later in de middag.
        </p>
      </ProbeerDezeWeek>

      <VoorWerkgevers>
        <p>
          Werknemers in Nederland zitten gemiddeld 8,9 uur per werkdag, waarvan 4,5 uur op het werk zelf. In ICT-beroepen is dat 7,1 uur op het werk
          <Ref id="cbs2025" />. Dat lange aaneengesloten zitten kunt u goed doorbreken.
        </p>
        <ul>
          <li>
            Zit-sta-bureaus verminderen het zitten op het werk op korte termijn met ruim anderhalf uur per werkdag, al is de zekerheid van dat bewijs laag
            <Ref id="shrestha2018" />. In een grote Britse trial onder 756 kantoormedewerkers zaten mensen met een zit-sta-bureau en een begeleidend programma na een
            jaar ongeveer een uur per dag minder. Hun bloedsuiker veranderde niet. Stress, welzijn en vitaliteit verbeterden wel een beetje
            <Ref id="edwardson2022" />.
          </li>
          <li>
            Gezamenlijke lunchwandelingen kosten bijna niets. Inactieve medewerkers die tien weken lang drie keer per week een halfuur liepen, voelden zich op het
            werk enthousiaster en meer ontspannen, en minder nerveus
            <Ref id="thogersen2015" />.
          </li>
          <li>
            Plan geen overleg direct na de lunch, zodat er ruimte is om even te lopen. Naar het effect van wandeloverleg op zitten vond een Cochrane-overzicht uit
            2018 geen onderzoek
            <Ref id="shrestha2018" />. Als manier om de lunchwandeling normaal te maken, is het toch het proberen waard.
          </li>
          <li>Zorg dat volkorenbrood, peulvruchten, groente en fruit in de kantine de makkelijke keuze zijn.</li>
          <li>
            Deel geen glucosesensoren uit als vitaliteitsinstrument. Bij medewerkers zonder diabetes is er geen bewijs voor nut, en normale schommelingen worden
            makkelijk verkeerd uitgelegd
            <Ref id="dower2026" />.
          </li>
        </ul>
      </VoorWerkgevers>
    </>
  );
}

export const stabieleBloedsuiker: Artikel = {
  meta: {
    slug: "stabiele-bloedsuiker",
    reeks: "Voeding",
    deel: 3,
    titel: "Bloedsuiker en de middagdip: wat er echt gebeurt na je lunch",
    beschrijving:
      "Is de middagdip een bloedsuikerprobleem? Deels. Wat onderzoek zegt over je lunch, vezels en een korte wandeling, en waarom je geen glucosesensor nodig hebt.",
    intro:
      "Om half twee zakt je energie weg en grijp je naar koffie of iets zoets. Meestal krijgt je bloedsuiker de schuld. Dat klopt maar voor een deel, en wie weet wat er nog meer speelt, kan er gerichter iets aan doen.",
    leestijd: 10,
    bijgewerkt: "2026-12-01",
  },
  bronnen: lijst,
  Inhoud,
};
