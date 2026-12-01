import { maakBronnen } from "../bronnen";
import { InHetKort, ProbeerDezeWeek, VoorWerkgevers, ZekerOnzeker } from "../onderdelen";
import type { Artikel } from "../typen";

// Onderbouwing en controle: docs/kennisbank-bronnen/spiermassa-en-eiwitten.md
const { Ref, lijst } = maakBronnen({
  volpi2004: { auteurs: "Volpi E, Nazemi R, Fujita S", jaar: 2004, titel: "Muscle tissue changes with aging", uitgave: "Current Opinion in Clinical Nutrition & Metabolic Care 7(4):405-410", url: "https://doi.org/10.1097/01.mco.0000134362.76653.b2" },
  janssen2000: { auteurs: "Janssen I, Heymsfield SB, Wang ZM, Ross R", jaar: 2000, titel: "Skeletal muscle mass and distribution in 468 men and women aged 18-88 yr", uitgave: "Journal of Applied Physiology 89(1):81-88", url: "https://doi.org/10.1152/jappl.2000.89.1.81" },
  mitchell2012: { auteurs: "Mitchell WK, Williams J, Atherton P, Larvin M, Lund J, Narici M", jaar: 2012, titel: "Sarcopenia, dynapenia, and the impact of advancing age on human skeletal muscle size and strength; a quantitative review", uitgave: "Frontiers in Physiology 3:260", url: "https://doi.org/10.3389/fphys.2012.00260" },
  goodpaster2006: { auteurs: "Goodpaster BH, Park SW, Harris TB, et al.", jaar: 2006, titel: "The loss of skeletal muscle strength, mass, and quality in older adults: the Health, Aging and Body Composition Study", uitgave: "Journals of Gerontology: Series A 61(10):1059-1064", url: "https://doi.org/10.1093/gerona/61.10.1059" },
  leong2015: { auteurs: "Leong DP, Teo KK, Rangarajan S, et al.", jaar: 2015, titel: "Prognostic value of grip strength: findings from the Prospective Urban Rural Epidemiology (PURE) study", uitgave: "The Lancet 386(9990):266-273", url: "https://doi.org/10.1016/S0140-6736(14)62000-6" },
  defronzo1985: { auteurs: "DeFronzo RA, Gunnarsson R, Björkman O, Olsson M, Wahren J", jaar: 1985, titel: "Effects of insulin on peripheral and splanchnic glucose metabolism in noninsulin-dependent (type II) diabetes mellitus", uitgave: "Journal of Clinical Investigation 76(1):149-155", url: "https://doi.org/10.1172/JCI111938" },
  ferrannini1985: { auteurs: "Ferrannini E, Bjorkman O, Reichard GA, et al.", jaar: 1985, titel: "The disposal of an oral glucose load in healthy subjects. A quantitative study", uitgave: "Diabetes 34(6):580-588", url: "https://doi.org/10.2337/diab.34.6.580" },
  wolfe2006: { auteurs: "Wolfe RR", jaar: 2006, titel: "The underappreciated role of muscle in health and disease", uitgave: "American Journal of Clinical Nutrition 84(3):475-482", url: "https://doi.org/10.1093/ajcn/84.3.475" },
  pedersen2012: { auteurs: "Pedersen BK, Febbraio MA", jaar: 2012, titel: "Muscles, exercise and obesity: skeletal muscle as a secretory organ", uitgave: "Nature Reviews Endocrinology 8(8):457-465", url: "https://doi.org/10.1038/nrendo.2012.49" },
  gezondheidsraad2017: { auteurs: "Gezondheidsraad", jaar: 2017, titel: "Beweegrichtlijnen 2017", uitgave: "Gezondheidsraad, publicatienr. 2017/08", url: "https://www.gezondheidsraad.nl/documenten/adviezen/2017/08/22/beweegrichtlijnen-2017" },
  leefstijlmonitor2026: { auteurs: "CBS en RIVM", jaar: 2026, titel: "Gezondheidsenquête/Leefstijlmonitor; persoonskenmerken (tabel 50080NED, cijfers 2025)", uitgave: "CBS, bijgewerkt 12 november 2026", url: "https://dataderden.cbs.nl/ODataApi/odata/50080NED" },
  rivm2019: { auteurs: "Wendel-Vos W, et al.", jaar: 2019, titel: "Beweegrichtlijnen en Wekelijks Sporter: van vragenlijst tot cijfer", uitgave: "RIVM-briefrapport 2019-0237, met erratum maart 2022", url: "https://www.sportenbewegenincijfers.nl/sites/default/files/2022-03/2019-0237%20vragenlijst%20tot%20cijfer%20incl%20Erratum%20maart%202022.pdf" },
  currier2023: { auteurs: "Currier BS, Mcleod JC, Banfield L, et al.", jaar: 2023, titel: "Resistance training prescription for muscle strength and hypertrophy in healthy adults: a systematic review and Bayesian network meta-analysis", uitgave: "British Journal of Sports Medicine 57(18):1211-1220", url: "https://doi.org/10.1136/bjsports-2023-106807" },
  schoenfeld2017: { auteurs: "Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW", jaar: 2017, titel: "Strength and hypertrophy adaptations between low- vs. high-load resistance training: a systematic review and meta-analysis", uitgave: "Journal of Strength and Conditioning Research 31(12):3508-3523", url: "https://doi.org/10.1519/JSC.0000000000002200" },
  lopes2019: { auteurs: "Lopes JSS, Machado AF, Micheletti JK, et al.", jaar: 2019, titel: "Effects of training with elastic resistance versus conventional resistance on muscular strength: a systematic review and meta-analysis", uitgave: "SAGE Open Medicine 7:2050312119831116", url: "https://doi.org/10.1177/2050312119831116" },
  momma2022: { auteurs: "Momma H, Kawakami R, Honda T, Sawada SS", jaar: 2022, titel: "Muscle-strengthening activities are associated with lower risk and mortality in major non-communicable diseases: a systematic review and meta-analysis of cohort studies", uitgave: "British Journal of Sports Medicine 56(13):755-763", url: "https://doi.org/10.1136/bjsports-2021-105061" },
  peterson2011: { auteurs: "Peterson MD, Sen A, Gordon PM", jaar: 2011, titel: "Influence of resistance exercise on lean body mass in aging adults: a meta-analysis", uitgave: "Medicine & Science in Sports & Exercise 43(2):249-258", url: "https://doi.org/10.1249/MSS.0b013e3181eb6265" },
  grgic2020: { auteurs: "Grgic J, Garofolini A, Orazem J, et al.", jaar: 2020, titel: "Effects of resistance training on muscle size and strength in very elderly adults: a systematic review and meta-analysis of randomized controlled trials", uitgave: "Sports Medicine 50(11):1983-1999", url: "https://doi.org/10.1007/s40279-020-01331-7" },
  iversen2021: { auteurs: "Iversen VM, Norum M, Schoenfeld BJ, Fimland MS", jaar: 2021, titel: "No time to lift? Designing time-efficient training programs for strength and hypertrophy: a narrative review", uitgave: "Sports Medicine 51(10):2079-2095", url: "https://doi.org/10.1007/s40279-021-01490-1" },
  fyfe2022: { auteurs: "Fyfe JJ, Hamilton DL, Daly RM", jaar: 2022, titel: "Minimal-dose resistance training for improving muscle mass, strength, and function: a narrative review of current evidence and practical considerations", uitgave: "Sports Medicine 52(3):463-479", url: "https://doi.org/10.1007/s40279-021-01605-8" },
  gezondheidsraad2021: { auteurs: "Gezondheidsraad", jaar: 2021, titel: "Voedingsnormen voor eiwitten: referentiewaarden voor de inname van eiwitten", uitgave: "Gezondheidsraad, publicatienr. 2021/10", url: "https://www.gezondheidsraad.nl/documenten/2021/03/02/voedingsnormen-voor-eiwitten" },
  voedingscentrum: { auteurs: "Voedingscentrum", jaar: "geraadpleegd 1 december 2026", titel: "Eiwitten", uitgave: "Encyclopedie Voedingscentrum", url: "https://www.voedingscentrum.nl/encyclopedie/eiwitten.aspx" },
  wateetnederland: { auteurs: "RIVM", jaar: "geraadpleegd 1 december 2026", titel: "Inname van eiwitten. Resultaten van de Voedselconsumptiepeiling 2019-2021", uitgave: "Wat eet Nederland", url: "https://www.wateetnederland.nl/resultaten/energie-en-macronutrienten/eiwitten" },
  mertz2021: { auteurs: "Mertz KH, Reitelseder S, Bechshoeft R, et al.", jaar: 2021, titel: "The effect of daily protein supplementation, with or without resistance training for 1 year, on muscle size, strength, and function in healthy older adults: a randomized controlled trial", uitgave: "American Journal of Clinical Nutrition 113(4):790-800", url: "https://doi.org/10.1093/ajcn/nqaa372" },
  hengeveld2022: { auteurs: "Hengeveld LM, de Goede J, Afman LA, et al.", jaar: 2022, titel: "Health effects of increasing protein intake above the current population reference intake in older adults: a systematic review of the Health Council of the Netherlands", uitgave: "Advances in Nutrition 13(4):1083-1117", url: "https://doi.org/10.1093/advances/nmab140" },
  morton2018: { auteurs: "Morton RW, Murphy KT, McKellar SR, et al.", jaar: 2018, titel: "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults", uitgave: "British Journal of Sports Medicine 52(6):376-384", url: "https://doi.org/10.1136/bjsports-2017-097608" },
  protage2013: { auteurs: "Bauer J, Biolo G, Cederholm T, et al.", jaar: 2013, titel: "Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group", uitgave: "Journal of the American Medical Directors Association 14(8):542-559", url: "https://doi.org/10.1016/j.jamda.2013.05.021" },
  hudson2020: { auteurs: "Hudson JL, Bergia RE, Campbell WW", jaar: 2020, titel: "Protein distribution and muscle-related outcomes: does the evidence support the concept?", uitgave: "Nutrients 12(5):1441", url: "https://doi.org/10.3390/nu12051441" },
  trommelen2023: { auteurs: "Trommelen J, van Lieshout GAA, Nyakayiru J, et al.", jaar: 2023, titel: "The anabolic response to protein ingestion during recovery from exercise has no upper limit in magnitude and duration in vivo in humans", uitgave: "Cell Reports Medicine 4(12):101324", url: "https://doi.org/10.1016/j.xcrm.2023.101324" },
  gezondheidsraad2023: { auteurs: "Gezondheidsraad", jaar: 2023, titel: "Gezonde eiwittransitie (samenvatting)", uitgave: "Gezondheidsraad, publicatienr. 2023/19", url: "https://www.gezondheidsraad.nl/site/binaries/site-content/collections/documents/2023/12/13/samenvatting-gezonde-eiwittransitie/19_Samenvatting_Gezonde-eiwittransitie.pdf" },
  gezondheidsraad2025: { auteurs: "Gezondheidsraad", jaar: 2025, titel: "Richtlijnen goede voeding: eiwitbronnen en voedingspatronen 2025 (samenvatting)", uitgave: "Gezondheidsraad, publicatienr. 2025/19", url: "https://www.gezondheidsraad.nl/site/binaries/site-content/collections/documents/2025/12/04/samenvatting-advies-richtlijnen-goede-voeding-eiwitbronnen-en-voedingspatronen-2025/19-richtlijnen-goede-voeding-eiwitbronnen-en-voedingspatronen-2025-samenvatting.pdf" },
  andersen2011: { auteurs: "Andersen LL, Saervoll CA, Mortensen OS, et al.", jaar: 2011, titel: "Effectiveness of small daily amounts of progressive resistance training for frequent neck/shoulder pain: randomised controlled trial", uitgave: "Pain 152(2):440-446", url: "https://doi.org/10.1016/j.pain.2010.11.016" },
  jakobsen2015: { auteurs: "Jakobsen MD, Sundstrup E, Brandt M, et al.", jaar: 2015, titel: "Effect of workplace- versus home-based physical exercise on musculoskeletal pain among healthcare workers: a cluster randomized controlled trial", uitgave: "Scandinavian Journal of Work, Environment & Health 41(2):153-163", url: "https://doi.org/10.5271/sjweh.3479" },
  sundstrup2020: { auteurs: "Sundstrup E, Seeberg KGV, Bengtsen E, Andersen LL", jaar: 2020, titel: "A systematic review of workplace interventions to rehabilitate musculoskeletal disorders among employees with physical demanding work", uitgave: "Journal of Occupational Rehabilitation 30(4):588-612", url: "https://doi.org/10.1007/s10926-020-09879-x" },
  frutiger2021: { auteurs: "Frutiger M, Borotkanics R", jaar: 2021, titel: "Systematic review and meta-analysis suggest strength training and workplace modifications may reduce neck pain in office workers", uitgave: "Pain Practice 21(1):100-131", url: "https://doi.org/10.1111/papr.12940" },
  qi2026: { auteurs: "Qi K, Wang Q, Xu D, Kawczyński A, Chen A", jaar: 2026, titel: "The effect of exercise snacks on cardiorespiratory fitness, body composition, metabolic health, and muscle strength in sedentary individuals: a systematic review and meta-analysis", uitgave: "Frontiers in Nutrition 13:1883923", url: "https://doi.org/10.3389/fnut.2026.1883923" },
});

function Inhoud() {
  return (
    <>
      <InHetKort
        punten={[
          "Spiermassa blijft lang vrij stabiel en neemt vanaf je middelbare leeftijd af. Rond je 75e gaat het om ongeveer 0,6 tot 1 procent per jaar.",
          "Spierkracht daalt twee tot vijf keer zo snel als spiermassa, en kracht zegt meer over je gezondheid.",
          "Krachttraining werkt op elke leeftijd, ook boven de tachtig. Elk schema is beter dan niets.",
          "De meeste Nederlanders eten al genoeg eiwit. Bij gezonde ouderen maakte extra eiwit zonder training niemand sterker.",
          "Twee keer per week je spieren flink laten werken is de Nederlandse richtlijn. Dat kan ook thuis, zonder apparaten.",
        ]}
      />

      <h2>Hoe snel verlies je spier?</h2>
      <p>
        Je leest vaak dat je vanaf je dertigste 3 tot 8 procent spiermassa per tien jaar verliest. Dat getal wordt meestal geciteerd uit een overzichtsartikel uit
        2004, dat het zonder eigen berekening overneemt uit eerdere bronnen
        <Ref id="volpi2004" />. Beter onderzoek laat vooral zien dat het verlies later begint en niet gelijkmatig verloopt.
      </p>
      <p>
        Onderzoekers maten met MRI-scans de spieren van 468 mannen en vrouwen tussen 18 en 88 jaar. Als deel van je lichaamsgewicht nam spier al vanaf je twintigste
        af. In kilo's nam de spiermassa pas merkbaar af tegen je vijftigste, vooral in de benen
        <Ref id="janssen2000" />. Een grote kwantitatieve review concludeerde dat oudere meetmethoden het spierverlies overschatten, en dat spiermassa een groot deel
        van het volwassen leven vrij constant blijft. Dat het aandeel spier eerder daalt, komt deels doordat er vet bijkomt. Rond je 75e verlies je jaarlijks zo'n
        0,6 tot 1 procent. Wie boven de zeventig is, heeft gemiddeld nog ongeveer
        80 procent van de spiermassa van een twintiger
        <Ref id="mitchell2012" />.
      </p>
      <p>
        Met spierkracht gaat het een stuk harder. Volgens dezelfde review gaat kracht twee tot vijf keer zo snel achteruit als spiermassa. Rond je 75e is dat 2,5 tot 4
        procent per jaar
        <Ref id="mitchell2012" />. Een Amerikaanse studie volgde 1.880 ouderen drie jaar lang. Hun beenkracht daalde met 2,6 tot 4,1 procent per jaar, hun spiermassa in
        de benen met ongeveer 1 procent. Wie spiermassa won, bleef daardoor nog niet even sterk
        <Ref id="goodpaster2006" />. Kracht hangt dus ook af van de kwaliteit van de spier, zoals hoe goed je zenuwen hem aansturen.
      </p>
      <div className="kb-cijfer">
        <strong>2 tot 5 keer</strong>
        <span>zo snel als je spiermassa daalt je spierkracht als je ouder wordt.</span>
      </div>
      <p>
        Dat verschil doet ertoe, want kracht zegt veel over je gezondheid. In een studie onder bijna 140.000 mensen van 35 tot 70 jaar in 17 landen hing elke 5 kilo
        minder knijpkracht samen met 16 procent meer kans om in de jaren daarna te overlijden. Knijpkracht voorspelde sterfte zelfs beter dan de bovendruk van de
        bloeddruk
        <Ref id="leong2015" />. Dat is een verband. Of sterker worden je leven ook verlengt, moet nog blijken, schrijven de onderzoekers zelf.
      </p>

      <h2>Spieren doen meer dan tillen</h2>
      <p>
        Je spieren zijn ook een groot verwerkingsstation voor suiker. In een klassiek experiment kregen proefpersonen glucose en veel insuline via een infuus. Zo'n
        90 procent van die glucose ging naar weefsels buiten de lever en de darm, vooral spier
        <Ref id="defronzo1985" />. Na een suikerdrank via de mond houden lever en darm een groter deel vast, al gaat ook dan het meeste naar de weefsels daarbuiten
        <Ref id="ferrannini1985" />. Hoe je bloedsuiker verder op eten en bewegen reageert, lees je in{" "}
        <a href="/kennisbank/stabiele-bloedsuiker">het artikel over bloedsuiker en de middagdip</a>.
      </p>
      <p>
        Spier is ook de grootste voorraad aminozuren in je lichaam, de bouwstenen van eiwit. Daarnaast speelt de stofwisseling van spier een rol bij veel chronische
        ziekten, terwijl voedingsadviezen er zelden over gaan
        <Ref id="wolfe2006" />.
      </p>
      <p>
        Spieren geven bovendien honderden stoffen af, zogeheten myokines. Sommige werken in de spier zelf, andere via je bloed op je vetweefsel, lever, botten en
        hersenen
        <Ref id="pedersen2012" />. Dat spieren zo'n uitscheidend orgaan zijn, staat vast. Of die stoffen ook verklaren waarom bewegen gezond is, is grotendeels nog een
        hypothese.
      </p>

      <h2>Hoeveel krachttraining is genoeg?</h2>
      <p>
        De Gezondheidsraad adviseert volwassenen om minstens twee keer per week spier- en botversterkende activiteiten te doen. Voor ouderen horen daar
        balansoefeningen bij
        <Ref id="gezondheidsraad2017" />. Hoeveel krachttraining precies nodig is, kon de raad uit het onderzoek niet opmaken.
      </p>
      <p>
        Volgens de Leefstijlmonitor haalde 79 procent van de volwassenen in 2025 dat onderdeel van de richtlijn
        <Ref id="leefstijlmonitor2026" />. Dat klinkt mooi. Alleen tellen fietsen, zwemmen en wandelen in die meting ook mee
        <Ref id="rivm2019" />. Hoeveel Nederlanders echt hun spieren trainen, weet dus niemand precies.
      </p>
      <p>
        Het goede nieuws: het hoeft niet veel te zijn. Een netwerk-meta-analyse van 178 studies vond dat elk krachtschema beter was dan niets doen, ook één set per
        oefening. Zwaar gewicht gaf de meeste kracht. Voor spiergroei maakte het schema weinig uit
        <Ref id="currier2023" />. Licht gewicht werkt voor spiergroei even goed als zwaar gewicht, als je ver genoeg doorgaat
        <Ref id="schoenfeld2017" />. In die studies trainden mensen door tot ze niet meer konden. Zover hoef je als beginner niet te gaan: zorg dat de laatste
        herhalingen zwaar voelen.
        Elastische banden gaven in vergelijkende studies evenveel krachtwinst als halters of apparaten
        <Ref id="lopes2019" />.
      </p>
      <p>
        Bevolkingsonderzoek wijst dezelfde kant op. Mensen die 30 tot 60 minuten per week aan spierversterkende activiteiten deden, hadden 10 tot 20 procent minder
        kans op overlijden, hart- en vaatziekten en kanker. Meer minuten leverden in die gegevens geen extra winst op. De zekerheid van dat bewijs is wel zeer laag. Het gaat
        om observationele studies, vooral uit de VS, en gezondere mensen trainen ook vaker
        <Ref id="momma2022" />.
      </p>
      <p>
        En het is nooit te laat. Bij 50-plussers leverde krachttraining gemiddeld ongeveer 1,1 kilo vetvrije massa op
        <Ref id="peterson2011" />. Ook mensen van 75 en ouder, en zelfs tachtigplussers, werden er duidelijk sterker van, met weinig gemelde bijwerkingen
        <Ref id="grgic2020" />.
      </p>

      <h2>Een eenvoudig schema</h2>
      <p>
        Hoe ziet zo'n minimum er dan uit? Onderzoekers zetten op een rij wat werkt voor mensen met weinig tijd. Hun advies: kies drie oefeningen die veel spieren
        tegelijk gebruiken. Een beenoefening zoals een squat, een trekoefening en een duwoefening. Doe per spiergroep minstens vier sets per week, met een gewicht
        dat je 6 tot 15 keer kunt tillen
        <Ref id="iversen2021" />. Twee keer per week twee sets van drie oefeningen brengt je dus al aan dat minimum. Reken op een halfuur per keer, inclusief een
        korte warming-up.
      </p>
      <p>
        Het kan nog kleiner. Een overzichtsartikel over zulke minimale doses concludeert dat ook korte blokjes zonder apparatuur kracht en functie kunnen verbeteren,
        bij jong en oud
        <Ref id="fyfe2022" />. Ben je ouder, voeg dan balansoefeningen toe, zoals op één been staan terwijl je je tanden poetst. Een combinatie van kracht-, duur- en
        balanstraining verlaagt bij ouderen het risico op botbreuken
        <Ref id="gezondheidsraad2017" />.
      </p>

      <h2>Hoeveel eiwit heb je nodig?</h2>
      <p>
        De Gezondheidsraad houdt voor alle volwassenen 0,83 gram eiwit per kilo lichaamsgewicht per dag aan. Een hogere norm voor ouderen vond de raad niet nodig,
        omdat het bewijs daarvoor onvoldoende overtuigend was
        <Ref id="gezondheidsraad2021" />. Voor iemand van 70 kilo komt dat neer op ongeveer 58 gram per dag
        <Ref id="voedingscentrum" />. De meeste Nederlanders halen dat ruim: volwassenen eten gemiddeld 80 gram eiwit per dag, ofwel 1,04 gram per kilo
        <Ref id="wateetnederland" />.
      </p>
      <p>
        Helpt extra eiwit dan nog? Een Deense studie verdeelde 208 gezonde 65-plussers over vijf groepen. Twee keer per dag een eiwitdrank van 20 gram maakte hen na
        een jaar niet sterker en gaf geen extra spier, vergeleken met een drank met koolhydraten. Alleen de groep die daarnaast drie keer per week zwaar krachttrainde,
        behield spier en werd sterker
        <Ref id="mertz2021" />. Een systematische review voor de Gezondheidsraad kwam op dezelfde lijn uit: zonder training heeft extra eiwit waarschijnlijk geen
        effect op je kracht
        <Ref id="hengeveld2022" />.
      </p>
      <p>
        Train je wel, dan helpt eiwit een beetje. Een meta-analyse van 49 trials vond met extra eiwit gemiddeld 0,3 kilo meer vetvrije massa en 2,5 kilo meer bij een
        maximale krachttest. Boven ongeveer 1,6 gram per kilo per dag leverde meer eiwit geen extra spier op, al is die grens onzeker. En het effect werd kleiner
        naarmate mensen ouder waren
        <Ref id="morton2018" />. Goed om te weten: een deel van de onderzoekers had banden met de supplementen- of zuivelindustrie.
      </p>
      <p>
        Een internationale expertgroep adviseert 65-plussers wel meer, minstens 1,0 tot 1,2 gram per kilo per dag, en meer bij ziekte
        <Ref id="protage2013" />. Dat is een consensusstandpunt van experts, geen meta-analyse van trials. Waar iedereen het over eens is: kwetsbare en ondervoede ouderen kunnen meer eiwit
        nodig hebben
        <Ref id="voedingscentrum" />. Eet je weinig, val je af zonder dat je dat wilt of herstel je van een ziekte, overleg dan met je huisarts of een diëtist.
      </p>
      <p>
        Moet je je eiwit over de dag verdelen? Het bewijs daarvoor is beperkt en wisselend
        <Ref id="hudson2020" />. In een Maastrichtse studie gaf 100 gram eiwit na een training een grotere en langere aanmaak van spiereiwit dan 25 gram, meer dan twaalf uur lang
        <Ref id="trommelen2023" />. Dat was één experiment met jonge mannen, maar het oude idee dat je per maaltijd maar 20 tot 25 gram kunt benutten, staat daarmee
        wel ter discussie. Een eiwitbron bij je hoofdmaaltijden is vooral een makkelijke manier om genoeg binnen te krijgen.
      </p>

      <h2>Plantaardig eiwit en je spieren</h2>
      <p>
        Volgens de Gezondheidsraad komt nu ongeveer 57 tot 60 procent van ons eiwit uit dierlijke producten. De Gezondheidsraad wil op termijn naar 40 procent dierlijk en 60 procent plantaardig, omdat dat goed
        is voor de gezondheid van de meeste Nederlanders. Voor spier- en botgezondheid levert die verschuiving volgens de raad naar verwachting geen problemen op voor
        de algemene bevolking
        <Ref id="gezondheidsraad2023" />.
      </p>
      <p>
        In de richtlijnen van 2025 staat wat dat op je bord betekent: 250 gram peulvruchten per week, 15 tot 30 gram ongezouten noten per dag, een paar porties
        zuivel per dag, 100 gram vis per week en niet meer dan 200 gram rood vlees per week. Voedingssupplementen zijn voor de meeste mensen niet nodig
        <Ref id="gezondheidsraad2025" />. Een eiwitreep of shake heeft voor zover bekend geen voordeel boven een bak kwark, een gekookt ei of een linzensoep.
      </p>

      <ZekerOnzeker
        zeker={[
          "Krachttraining maakt je sterker, op elke leeftijd, ook boven de tachtig.",
          "Spierkracht neemt met de jaren sneller af dan spiermassa.",
          "Extra eiwit zonder training maakt gezonde ouderen niet sterker.",
          "Elastieken en halters werken allebei voor je kracht.",
        ]}
        onzeker={[
          "Hoeveel eiwit gezonde ouderen nodig hebben: 0,83 of 1,0 tot 1,2 gram per kilo.",
          "Of krachttraining je ook langer laat leven. Dat bewijs is observationeel.",
          "Hoeveel van de gezondheidswinst via stoffen uit je spieren loopt.",
          "Of het uitmaakt hoe je je eiwit over de dag verdeelt.",
        ]}
      />

      <ProbeerDezeWeek>
        <p>
          <strong>Doe deze week twee keer drie oefeningen.</strong> Sta op uit een stoel en ga weer zitten zonder je handen te gebruiken. Doe push-ups tegen een muur of
          het aanrecht. En trek een elastiek naar je toe, alsof je roeit. Eén set per oefening, zo vaak dat de laatste herhalingen zwaar voelen. Samen kost dat een
          kwartier.
        </p>
        <p>
          Wil je kleiner beginnen? Sta bij elk telefoongesprek tien keer op uit je stoel. Of zoek een collega met wie je twee keer per week tien minuten oefent: samen
          hou je het makkelijker vol.
        </p>
      </ProbeerDezeWeek>

      <VoorWerkgevers>
        <p>Krachttraining op het werk is goed onderzocht, vooral bij fysiek zwaar werk.</p>
        <ul>
          <li>
            In een Deense trial onder 198 werknemers met nek- en schouderklachten verminderde al 2 minuten per dag met een elastiek, vijf dagen per week, na tien weken
            de pijn met 1,4 punt meer dan in de controlegroep, op een schaal van 0 tot 10. Met 12 minuten per dag was dat 1,9 punt
            <Ref id="andersen2011" />.
          </li>
          <li>
            Zorgmedewerkers die in werktijd in een groep trainden, deden dat 2,2 keer per week. Wie thuis in eigen tijd trainde, kwam op 1 keer. Op het werk daalden pijn
            en pijnstillergebruik meer en nam de rugkracht meer toe dan bij thuis trainen, al was het verschil klein
            <Ref id="jakobsen2015" />.
          </li>
          <li>
            Een systematische review van 54 studies vond sterk bewijs dat krachttraining op de werkplek spier- en gewrichtsklachten vermindert bij fysiek zwaar werk
            <Ref id="sundstrup2020" />. Voor kantoorwerk is het bewijs zwakker: nekoefeningen lijken nekpijn te verminderen, maar de kwaliteit van dat bewijs is laag
            <Ref id="frutiger2021" />.
          </li>
          <li>
            Korte beweegmomenten, zoals traplopen of een minuut stevig bewegen, onderbreken het zitten. Op spiermassa en kracht hadden ze in een meta-analyse geen
            meetbaar effect
            <Ref id="qi2026" />. Zie ze als aanvulling op krachttraining.
          </li>
          <li>
            Deel geen eiwitrepen of shakes uit als vitaliteitsmaatregel. Bij gezonde ouderen maakte extra eiwit zonder training niemand sterker
            <Ref id="mertz2021" />, en voor jongere medewerkers is er geen reden om iets anders te verwachten. Peulvruchten, noten, zuivel en vis in de kantine passen beter bij de richtlijnen.
          </li>
        </ul>
        <p>Een kanttekening: de meeste werkplektrials duren tien tot twintig weken. Hoe het na een jaar uitpakt, is grotendeels onbekend.</p>
      </VoorWerkgevers>
    </>
  );
}

export const spiermassaEnEiwitten: Artikel = {
  meta: {
    slug: "spiermassa-en-eiwitten",
    reeks: "Voeding",
    deel: 4,
    titel: "Sterk ouder worden: spierkracht, krachttraining en eiwit",
    beschrijving:
      "Je verliest kracht sneller dan spiermassa, en extra eiwit helpt vooral als je ook traint. Wat onderzoek zegt over spieren, eiwit en hoeveel krachttraining genoeg is.",
    intro:
      "Spieren lijken iets voor sporters. Toch bepalen ze mee hoe het gaat als je zestig, zeventig of tachtig bent: of je de trap op komt, je boodschappen draagt en hoe je lichaam met suiker omgaat. Je kunt er op elke leeftijd iets aan doen.",
    leestijd: 9,
    bijgewerkt: "2026-12-01",
  },
  bronnen: lijst,
  Inhoud,
};
