"use strict";

const catalogoProdutos = [
  {
	codigoReduzido: "414757",
	codigoBarras: "7892509113410",
	nome: "TV 43P SAMSUNG UN43T5300 SMART FHD",
	
  },
  {
	codigoReduzido: "414759",
	codigoBarras: "7892509113403",
	nome: "TV 32P SAMSUNG UN32T4300 SMART HD",
	
  },
  {
	codigoReduzido: "501421",
	codigoBarras: "7899882315912",
	nome: "TV 32P AIWA BL02 ANDROID SMART HD",
	
  },
  {
	codigoReduzido: "509463",
	codigoBarras: "7899882315936",
	nome: "TV 50P AIWA BL02 ANDROID SMART UHD 4K",
	
  },
  {
	codigoReduzido: "509465",
	codigoBarras: "7899882315929",
	nome: "TV 43P AIWA BL02 ANDROID SMART FHD",
	
  },
  {
	codigoReduzido: "533346",
	codigoBarras: "7898620271794",
	nome: "TV 50P PHILIPS 50PUG7408/78 GOOGL UHD 4K",
	
  },
  {
	codigoReduzido: "543059",
	codigoBarras: "7892509133821",
	nome: "TV 70P SAMSUNG UN70DU7700 UHD 4K",
	
  },
  {
	codigoReduzido: "548683",
	codigoBarras: "7898620272357",
	nome: "TV 40P AOC 40S5045/78G SMART FHD",
	
  },
  {
	codigoReduzido: "578891",
	codigoBarras: "7892509138291",
	nome: "TV 32P SAMSUNG UN32H500F SMART HD",
	
  },
  {
	codigoReduzido: "585436",
	codigoBarras: "7892509140737",
	nome: "TV 50P SAMSUNG UN50U8600 UHD 4K",
	
  },
  {
	codigoReduzido: "585439",
	codigoBarras: "7892509140881",
	nome: "TV 65P SAMSUNG UN65U8100 UHD 4K",
	
  },
  {
	codigoReduzido: "585442",
	codigoBarras: "7892509140799",
	nome: "TV 70P SAMSUNG UN70U8500 UHD 4K",
	
  },
  {
	codigoReduzido: "585446",
	codigoBarras: "7892509140904",
	nome: "TV 75P SAMSUNG UN75U8100 UHD 4K",
	
  },
  {
	codigoReduzido: "585450",
	codigoBarras: "7892509140690",
	nome: "TV 85P SAMSUNG UN85U8600 UHD 4K",
	
  },
  {
	codigoReduzido: "585702",
	codigoBarras: "7891356123825",
	nome: "TV 43P PHILCO P43EAA ANDROID SMART FHD",
	
  },
  {
	codigoReduzido: "585713",
	codigoBarras: "7899968301815",
	nome: "TV 65P TCL 65P7K GOOGLE TV QLED UHD 4K",
	
  },
  {
	codigoReduzido: "585715",
	codigoBarras: "7899968301822",
	nome: "TV 75P TCL 75P7K GOOGLE TV QLED UHD 4K",
	
  },
  {
	codigoReduzido: "585815",
	codigoBarras: "7891356123832",
	nome: "TV 50P PHILCO P50EAA ANDROID UHD 4K",
	
  },
  {
	codigoReduzido: "586333",
	codigoBarras: "7898620272371",
	nome: "TV 50P PHILIPS 50PUG7019/78 GOOGL UHD 4K",
	
  },
  {
	codigoReduzido: "592815",
	codigoBarras: "7893299000164",
	nome: "TV 65P LG 65UA8550PSA SMART UHD 4K",
	
  },
  {
	codigoReduzido: "592817",
	codigoBarras: "7893299000140",
	nome: "TV 75P LG 75UA8550PSA SMART UHD 4K",
	
  },
  {
	codigoReduzido: "604851",
	codigoBarras: "7893299962998",
	nome: "TV 86P LG 86UA8550PSA SMART UHD 4K",
	
  },
  {
	codigoReduzido: "604862",
	codigoBarras: "7893299966149",
	nome: "TV 60P LG 60UA8550PSA SMART UHD 4K",
	
  },
  {
	codigoReduzido: "607219",
	codigoBarras: "7892509138819",
	nome: "TV 55P SAMSUNG QN55QN70F NEO QLED UHD 4K",
	
  },
  {
	codigoReduzido: "611825",
	codigoBarras: "7898620272838",
	nome: "TV 32P AOC 32S5155/78G ROKU SMART HD",
	
  },
  {
	codigoReduzido: "611826",
	codigoBarras: "7898620272845",
	nome: "TV 43P AOC 43S5155/78G SMART FHD",
	
  },
  {
	codigoReduzido: "611982",
	codigoBarras: "7892509146432",
	nome: "TV 43P SAMSUNG QN43Q5FA QLED FHD",
	
  },
  {
	codigoReduzido: "613212",
	codigoBarras: "7892509140775",
	nome: "TV 65P SAMSUNG UN65U8600F UHD 4K",
	
  },
  {
	codigoReduzido: "613887",
	codigoBarras: "7891356125447",
	nome: "TV 43P PHILCO P43KRA ROKU SMART TV FHD",
	
  },
  {
	codigoReduzido: "617923",
	codigoBarras: "7892509140812",
	nome: "TV 75P SAMSUNG UN75U8600 UHD 4K",
	
  },
  {
	codigoReduzido: "625732",
	codigoBarras: "7898620272135",
	nome: "TV 65P PHILIPS 65PUG7419/78 GOOGL UHD 4K",
	
  },
  {
	codigoReduzido: "625995",
	codigoBarras: "7891356127991",
	nome: "TV 32P PHILCO P32CRB ROKU TV SMART HD",
	
  },
  {
	codigoReduzido: "625997",
	codigoBarras: "7891356125393",
	nome: "TV 50P PHILCO P50CRB ROKU TV UHD 4K",
	
  },
  {
	codigoReduzido: "629405",
	codigoBarras: "7898620272784",
	nome: "TV 50P PHILIPS 50PUG7300/78 TITAN UHD 4K",
	
  },
  {
	codigoReduzido: "630425",
	codigoBarras: "7891356125508",
	nome: "TV 58P PHILCO P58CRA ROKU TV UHD 4K",
	
  },
  {
	codigoReduzido: "635860",
	codigoBarras: "7891356128059",
	nome: "TV 43P PHILCO P43CRA ROKU SMART TV FHD",
	
  },
  {
	codigoReduzido: "62321",
	codigoBarras: "7896525011101",
	nome: "FERRO BLACK DECKER VFA-1110 XM6",
	
  },
  {
	codigoReduzido: "187295",
	codigoBarras: "7898221455494",
	nome: "FERRO CADENCE IRO101 A SECO BG",
	
  },
  {
	codigoReduzido: "292967",
	codigoBarras: "7897643817569",
	nome: "SUP P/TV INDUSAT SU-450I BI 10-55P",
	
  },
  {
	codigoReduzido: "299798",
	codigoBarras: "7896347149136",
	nome: "LAVA JATO ELECTROLUX EWS30 1800PSI 220V",
	
  },
  {
	codigoReduzido: "320429",
	codigoBarras: "7897643815664",
	nome: "SUP P/TV INDUSAT SU-50I FIX 19-70P",
	
  },
  {
	codigoReduzido: "327118",
	codigoBarras: "7897643818054",
	nome: "ANTENA INDUSAT INT AI-960I 4X1 1,5M",
	
  },
  {
	codigoReduzido: "327755",
	codigoBarras: "7891356002670",
	nome: "PIPOQUEIRA BRITANIA POPTIME BR",
   
  },
  {
	codigoReduzido: "426653",
	codigoBarras: "7891356069031",
	nome: "PANELA ELET BRITANIA BPA10PI PT/IN",
	
  },
  {
	codigoReduzido: "429726",
	codigoBarras: "7891356078620",
	nome: "PANELA ELET PHILCO PPP02PI PRESSAO 5L PT",
	
  },
  {
	codigoReduzido: "443008",
	codigoBarras: "7898615982315",
	nome: "CHURRASQ ELET CADENCE GRL805",
	
  },
  {
	codigoReduzido: "450951",
	codigoBarras: "7897013589614",
	nome: "PANELA ELET ELGIN PPR100 PRESSAO4L PT/IN",
	
  },
  {
	codigoReduzido: "463366",
	codigoBarras: "7898700211795",
	nome: "SANDUICH CADENCE SAN260 PT 220V",
	
  },
  {
	codigoReduzido: "465875",
	codigoBarras: "7891356087493",
	nome: "MIXER BRITANIA 3 EM 1 BMX400P 220V",
	
  },
  {
	codigoReduzido: "468360",
	codigoBarras: "7896347148399",
	nome: "ASPIRAD PO ELECTROLUX AWD01 1400W AG/PO",
	
  },
  {
	codigoReduzido: "482417",
	codigoBarras: "7896443138362",
	nome: "MIXER MALLORY ROBOT 300 BR",
	
  },
  {
	codigoReduzido: "490473",
	codigoBarras: "7899882314359",
	nome: "MULTIPROC MONDIAL MPN-01 BE 1000W 7X1 PT",
	
  },
  {
	codigoReduzido: "493143",
	codigoBarras: "7898700210934",
	nome: "CAFET OSTER OCAF650 30X INOX",
	
  },
  {
	codigoReduzido: "507586",
	codigoBarras: "7898578150066",
	nome: "SANDUICH MONDIAL S-12 PT 220V",
	
  },
  {
	codigoReduzido: "508415",
	codigoBarras: "7908412551901",
	nome: "PANELA ELET ELGIN PAR300 10XC PT/IN",
	
  },
  {
	codigoReduzido: "508646",
	codigoBarras: "7896347181730",
	nome: "CAFET ELETROLUX ECM10 15XC INOX",
	
  },
  {
	codigoReduzido: "509517",
	codigoBarras: "7908412510762",
	nome: "FERRO ELGIN IRON FORCE A SECO AZ",
	
  },
  {
	codigoReduzido: "511906",
	codigoBarras: "7896443139024",
	nome: "SANDUICH MALLORY CLASSIC GRILL PT",
	
  },
  {
	codigoReduzido: "518369",
	codigoBarras: "8720389025068",
	nome: "MULTPROC WALITA RI7300 600W 2X1 PT",
	
  },
  {
	codigoReduzido: "519783",
	codigoBarras: "7898700214994",
	nome: "CAFET CADENCE CAF338 18X PT",
	
  },
  {
	codigoReduzido: "531279",
	codigoBarras: "7891356070570",
	nome: "SANDUICH BRITANIA FAMA FGR01 220V",
	
  },
  {
	codigoReduzido: "538469",
	codigoBarras: "7898700218619",
	nome: "BATED PLANETARIA OSTER OBAT640 220V PT",
	
  },
  {
	codigoReduzido: "539597",
	codigoBarras: "7898578152855",
	nome: "GRILL MONDIAL G-04 REDONDO PT",
	
  },
  {
	codigoReduzido: "539657",
	codigoBarras: "7898578150257",
	nome: "PANELA ELET MONDIAL PE-49 QUADRADA PT-2",
	
  },
  {
	codigoReduzido: "543354",
	codigoBarras: "7899963914256",
	nome: "CHURRASQ ELET BRITANIA BCQ40 220V",
	
  },
  {
	codigoReduzido: "545222",
	codigoBarras: "7908412510908",
	nome: "FERRO ELGIN EASY PASS A VAPOR ROXO",
	
  },
  {
	codigoReduzido: "545587",
	codigoBarras: "7899831312337",
	nome: "LAVA JATO WAP WL1820 DESENTUP 1500PSI",
	
  },
  {
	codigoReduzido: "547163",
	codigoBarras: "7898742840564",
	nome: "FERRO CADENCE IRO210 A VAPOR LJ 220V",
	
  },
  {
	codigoReduzido: "547347",
	codigoBarras: "3016661158858",
	nome: "CAFET ARNO DOLCE GUSTO DGS1 BR",
	
  },
  {
	codigoReduzido: "547543",
	codigoBarras: "7898578152183",
	nome: "CAFET MONDIAL C-30 DOLCE AROME 18X PT",
	
  },
  {
	codigoReduzido: "547546",
	codigoBarras: "7898578152206",
	nome: "CAFET MONDIAL C-37 DOLCE AROME 30X IN",
	
  },
  {
	codigoReduzido: "557180",
	codigoBarras: "7898578154149",
	nome: "PANELA ELET MONDIAL PE60-6L-I PRESSAO IN",
	
  },
  {
	codigoReduzido: "564555",
	codigoBarras: "7909569462904",
	nome: "LAVA JATO ELECTROLUXEWS1800 1800PSI",
	
  },
  {
	codigoReduzido: "564557",
	codigoBarras: "7909569462881",
	nome: "LAVA JATO ELECTROLUX QWS1650 1650PSI",
	
  },
  {
	codigoReduzido: "564989",
	codigoBarras: "7908412518836",
	nome: "SANDUICHEIRA ELGIN SAN40 800W PT",
	
  },
  {
	codigoReduzido: "565110",
	codigoBarras: "7891356119804",
	nome: "CAFET BRITANIA BCF19B 18XC PT/INOX 220V",
	
  },
  {
	codigoReduzido: "565111",
	codigoBarras: "7899963909481",
	nome: "BATED BRITANIA PEROLA 550P TURBO 2 TIG",
	
  },
  {
	codigoReduzido: "566992",
	codigoBarras: "7898700218824",
	nome: "SANDUICH GRILL CADENCE CLICK SAN400 PT",
	
  },
  {
	codigoReduzido: "567016",
	codigoBarras: "3121040093054",
	nome: "VAPORIZADOR ARNO HS11 STEAM DOBRAVEL BR",
	
  },
  {
	codigoReduzido: "568810",
	codigoBarras: "8720389031861",
	nome: "MULTIPROC WALITA HR7304/90 1000W 6X1 PT",
	
  },
  {
	codigoReduzido: "571262",
	codigoBarras: "7908412515514",
	nome: "FOGAO ELET ELGIN FOG02 PORTATIL",
	
  },
  {
	codigoReduzido: "573600",
	codigoBarras: "7891356122798",
	nome: "MULTIPROC PHILCO PMP10A 5X1 1000W PT",
	
  },
  {
	codigoReduzido: "574682",
	codigoBarras: "7898508271595",
	nome: "CHALEIRA ELET SUMAY CH220PR 1.8L INOX",
	
  },
  {
	codigoReduzido: "580815",
	codigoBarras: "7899831311552",
	nome: "EXTRATORA WAP SPOT W2 1600W PORTATIL PT",
	
  },
  {
	codigoReduzido: "585700",
	codigoBarras: "7908412525612",
	nome: "PANELA ELET ELGIN PARX00 10XC PT 220V",
	
  },
  {
	codigoReduzido: "585701",
	codigoBarras: "7898508271588",
	nome: "SANDUICH SUMAY SM SP02 PT 220V",
	
  },
  {
	codigoReduzido: "587401",
	codigoBarras: "7896443140242",
	nome: "PIPOQUEIRA MALLORY STITCH AZUL 220V",
	
  },
  {
	codigoReduzido: "594373",
	codigoBarras: "7908412523755",
	nome: "CHALEIRA ELET ELGIN CHA1B 2L PT 220V",
	
  },
  {
	codigoReduzido: "599719",
	codigoBarras: "7891356119828",
	nome: "CAFET BRITANIA BCF32B 32XC PT/INOX 220V",
	
  },
  {
	codigoReduzido: "603659",
	codigoBarras: "7898742843411",
	nome: "SANDUICH OSTER OSAN500 INOX 220V",
	
  },
  {
	codigoReduzido: "603663",
	codigoBarras: "7899831343645",
	nome: "LAVA JATO WAP WL1800 1400W 1500PSI",
	
  },
  {
	codigoReduzido: "603664",
	codigoBarras: "7908412505645",
	nome: "MIXER ELGIN MIX20 TURBO CHEF 3X1 PT",
	
  },
  {
	codigoReduzido: "609572",
	codigoBarras: "7891356102585",
	nome: "BATED PLANET PHILCO PBP90A 12V 900W PT",
	
  },
  {
	codigoReduzido: "609580",
	codigoBarras: "7891356042171",
	nome: "MINI PROCESSADOR BRITANIA 160W 2P PT",
	
  },
  {
	codigoReduzido: "611717",
	codigoBarras: "7898508273629",
	nome: "SUP P/TV SUMAY SM-SUFS FIX 13-80P 90KG",
	
  },
  {
	codigoReduzido: "611719",
	codigoBarras: "7898508271120",
	nome: "SUP P/TV SUMAY ST06 ESTANTE 32-75P",
	
  },
  {
	codigoReduzido: "612333",
	codigoBarras: "7898508272103",
	nome: "GRILL SUMAY SM-SGP02 4 SANDUICH PT 220V",
	
  },
  {
	codigoReduzido: "614914",
	codigoBarras: "7898578153722",
	nome: "CHURRASQ ELET MONDIAL CH-07 PT 220V",
	
  },
  {
	codigoReduzido: "617895",
	codigoBarras: "7892946463369",
	nome: "FERRO ITATIAIA FSITA2ESSA A SECO 220V",
	
  },
  {
	codigoReduzido: "617898",
	codigoBarras: "7892946461815",
	nome: "PANELA ELET ITATIAIA MIDI10 1,8L 220V IN",
	
  },
  {
	codigoReduzido: "625191",
	codigoBarras: "7896347162104",
	nome: "ASPIRAD PO ELECTROLUX STK12 PT",
	
  },
  {
	codigoReduzido: "626041",
	codigoBarras: "7898508262852",
	nome: "SUP P/TV SUMAY SPMA2 ART 23-55P 20KG",
	
  },
  {
	codigoReduzido: "626283",
	codigoBarras: "7891356127540",
	nome: "GRILL BRITANIA BGR28A 180 CERAM 220V",
	
  },
  {
	codigoReduzido: "626285",
	codigoBarras: "7891356125874",
	nome: "SANDUICHE BRITANIA FAMA FGR03A",
	
  },
  {
	codigoReduzido: "626815",
	codigoBarras: "7891356123634",
	nome: "MIXER PHILCO PMX40A BLENDER 2V 400W 220V",
	
  },
  {
	codigoReduzido: "626943",
	codigoBarras: "7891356113680",
	nome: "FERRO BRITANIA BFS30 A SECO BR 220V",
	
  },
  {
	codigoReduzido: "628091",
	codigoBarras: "7908412553172",
	nome: "PANELA ELET ELGIN PA10B 10XC PT 220V",
	
  },
  {
	codigoReduzido: "628093",
	codigoBarras: "7908412545740",
	nome: "SANDUICH ELGIN SAN21 LIG/DESL PT 220V",
	
  },
  {
	codigoReduzido: "628672",
	codigoBarras: "8720389081927",
	nome: "MULTIPROC WALITA HR7304/92 1000W 220V",
	
  },
  {
	codigoReduzido: "442643",
	codigoBarras: "6925281975615",
	nome: "CAIXA SOM JBL GO 3 BLK",
	
  },
  {
	codigoReduzido: "482774",
	codigoBarras: "6925281998157",
	nome: "CAIXA SOM JBL PARTYBOX ENCORE ESSENTIAL",
	
  },
  {
	codigoReduzido: "526863",
	codigoBarras: "7898508271151",
	nome: "CAIXA AMPLIF SUMAY CAP39 LIGHT BOX 800W",
	
  },
  {
	codigoReduzido: "533763",
	codigoBarras: "7898678590472",
	nome: "CAIXA SOM JBL BOOMBOX 3 BLK BR",
	
  },
  {
	codigoReduzido: "540509",
	codigoBarras: "1200130011146",
	nome: "FONE OUV JBL TUNE 310C BLK",
	
  },
  {
	codigoReduzido: "540523",
	codigoBarras: "1200130009457",
	nome: "CAIXA SOM JBL GO 4 BLUE",
	
  },
  {
	codigoReduzido: "563980",
	codigoBarras: "7899882316513",
	nome: "CAIXA SOM AIWA BOOMBOX AWS-BBS01 PT",
	
  },
  {
	codigoReduzido: "563988",
	codigoBarras: "7891356114229",
	nome: "CAIXA AMPLIF PHILCO PCX4800 380W PT",
	
  },
  {
	codigoReduzido: "587533",
	codigoBarras: "7898508273377",
	nome: "CAIXA SOM SUMAY SM-CAP50 RAVENA 400W",
	
  },
  {
	codigoReduzido: "592856",
	codigoBarras: "1200130024146",
	nome: "CAIXA SOM JBL BOOMBOX 4 BLK",
	
  },
  {
	codigoReduzido: "593566",
	codigoBarras: "7891356124259",
	nome: "CAIXA SOM PHILCO BOOMBOX PBX01 300W",
	
  },
  {
	codigoReduzido: "597657",
	codigoBarras: "1200130022562",
	nome: "CAIXA SOM JBL PARTYBOX ENCORE ESSENTIAL2",
	
  },
  {
	codigoReduzido: "603921",
	codigoBarras: "7898678590625",
	nome: "CAIXA SOM JBL PARTYBOX 320 STAGE PT",
	
  },
  {
	codigoReduzido: "603926",
	codigoBarras: "7898678590618",
	nome: "CAIXA SOM JBL PARTYBOX CLUB 120 PT",
	
  },
  {
	codigoReduzido: "603927",
	codigoBarras: "7898678590601",
	nome: "HOME SOUNDBAR JBL CINEMA SB180 PT",
	
  },
  {
	codigoReduzido: "605593",
	codigoBarras: "7898508273384",
	nome: "CAIXA SOM SUMAY SM-CSP1317 S BLACK 80W",
	
  },
  {
	codigoReduzido: "611235",
	codigoBarras: "7899882316858",
	nome: "CAIXA SOM AIWA BOOMBOX AWS-BBS-01-LBL PT",
	
  },
  {
	codigoReduzido: "612183",
	codigoBarras: "1200130032042",
	nome: "CAIXA SOM JBL BOOMBOX 4 LJ",
	
  },
  {
	codigoReduzido: "614228",
	codigoBarras: "7908842868785",
	nome: "CAIXA SOM PULSE SP517 TORRE DOUBLE 2500W",
	
  },
  {
	codigoReduzido: "625307",
	codigoBarras: "7898678590731",
	nome: "CAIXA SOM JBL PARTYBOX ENCORE2 2MIC BLK",
	
  },
  {
	codigoReduzido: "625650",
	codigoBarras: "1200130026317",
	nome: "CAIXA SOM JBL PARTYBOX ON-THE-GO 2",
	
  },
  {
	codigoReduzido: "627235",
	codigoBarras: "7898678590786",
	nome: "CAIXA SOM JBL BOOMBOX 4 BLK",
	
  },
  {
	codigoReduzido: "628109",
	codigoBarras: "7898508273209",
	nome: "CAIXA SOM SUMAY CAP49 ENERGY BOX 1600W",
	
  },
  {
	codigoReduzido: "628112",
	codigoBarras: "7898508273759",
	nome: "CAIXA SOM SUMAY SMCSP1319 BLACK BOX 380W",
	
  },
  {
	codigoReduzido: "635859",
	codigoBarras: "7891356123535",
	nome: "CAIXA SOM PHILCO FLASH LIGH PCX4801 480W",
	
  },
  {
	codigoReduzido: "167130",
	codigoBarras: "7896584055917",
	nome: "REFRIGERAD ELECTROLUX RE31 240L BR",
	
  },
  {
	codigoReduzido: "533809",
	codigoBarras: "7909569417065",
	nome: "REFRIGERAD ELECTR IS4S 435L INV IN",
	
  },
  {
	codigoReduzido: "535924",
	codigoBarras: "7909569441367",
	nome: "REFRIGERAD ELECTR IB7S 490L IN INV",
	
  },
  {
	codigoReduzido: "542639",
	codigoBarras: "7908198004776",
	nome: "REFRIGERAD MIDEA MDRS598 442L INOX",
	
  },
  {
	codigoReduzido: "580098",
	codigoBarras: "7909569471760",
	nome: "REFRIGERAD ELECTR TF70 431L BR",
	
  },
  {
	codigoReduzido: "591254",
	codigoBarras: "7891129589063",
	nome: "REFRIGERAD CONSUL CRM44MB 377L BR 220V",
	
  },
  {
	codigoReduzido: "593585",
	codigoBarras: "7909569462560",
	nome: "REFRIGERAD CONTINENTAL TC42 380L BR 220V",
	
  },
  {
	codigoReduzido: "593587",
	codigoBarras: "7909569472309",
	nome: "REFRIGERAD ELECTROLUX TF41 380L BR 220V",
	
  },
  {
	codigoReduzido: "593592",
	codigoBarras: "7891129587892",
	nome: "REFRIGERAD CONSUL CRM53MB 455L BR 220V",
	
  },
  {
	codigoReduzido: "593595",
	codigoBarras: "7891129589117",
	nome: "REFRIGERAD CONSUL CRM53MK 455L IN 220V",
	
  },
  {
	codigoReduzido: "606118",
	codigoBarras: "7898761370400",
	nome: "REFRIGERAD MIDEA MDRT533 394L INV BR",
	
  },
  {
	codigoReduzido: "609450",
	codigoBarras: "7891129588912",
	nome: "REFRIGERAD CONSUL CRM40MBBNA 333L BR",
	
  },
  {
	codigoReduzido: "611699",
	codigoBarras: "7891129598652",
	nome: "REFRIGERAD BRAST BRO85MK 559L IN 220V",
	
  },
  {
	codigoReduzido: "611812",
	codigoBarras: "7891129594449",
	nome: "REFRIGERAD BRASTEMP BRM62AB 512L BR BIV",
	
  },
  {
	codigoReduzido: "611814",
	codigoBarras: "7891129594470",
	nome: "REFRIGERAD BRASTEMP BRE66AB 500L BR BIV",
	
  },
  {
	codigoReduzido: "612182",
	codigoBarras: "7898578154804",
	nome: "FRIGOBAR MONDIAL FGB01W120 117L BR 220V",
	
  },
  {
	codigoReduzido: "612824",
	codigoBarras: "7891129598775",
	nome: "REFRIGERAD BRASTEMP BRM46MB 385L BR 220V",
	
  },
  {
	codigoReduzido: "625138",
	codigoBarras: "7909569522561",
	nome: "REFRIGERAD ELECTROLUX IF41S 380L IN",
	
  },
  {
    codigoReduzido: "625140",
	codigoBarras: "7891129588851",
	nome: "REFRIGERAD CONSUL CRD37MB 332L BR",
	
  },
  {
	codigoReduzido: "625144",
	codigoBarras: "7909569522547",
	nome: "REFRIGERAD ELECTROLUX IF41 380L BR",
    
  },
  {
	codigoReduzido: "636512",
	codigoBarras: "7908198022534",
	nome: "REFRIGERAD MIDEA MDRS761 570L IN",
	
  },
  {
	codigoReduzido: "253608",
	codigoBarras: "7891129238404",
	nome: "FOGAO CONSUL CFO4NABUNA 4B BR",
	
  },
  {
	codigoReduzido: "327651",
	codigoBarras: "7891129264373",
	nome: "FOGAO BRASTEMP BFS5NC 5B BIV IN",
	
  },
  {
	codigoReduzido: "442497",
	codigoBarras: "7897180505448",
	nome: "FOGAO DAKO MAGISTER 5BC PT",
	
  },
  {
	codigoReduzido: "454645",
	codigoBarras: "7897180505349",
	nome: "FOGAO ATLAS MONACO PLUS 5BC BR",
	
  },
  {
	codigoReduzido: "486644",
	codigoBarras: "7897180505387",
	nome: "FOGAO ATLAS COLISEUM 4BC BR",
	
  },
  {
	codigoReduzido: "495623",
	codigoBarras: "7898385061135",
	nome: "FOGAO BRASLAR 4B ASIATICO JR PT",
	
  },
  {
	codigoReduzido: "508491",
	codigoBarras: "7897180509439",
	nome: "FOGAO COOKTOP DAKO SUPREME 5B TC PT",
	
  },
  {
	codigoReduzido: "509447",
	codigoBarras: "7897180509392",
	nome: "FOGAO COOKTOP ATLAS UTOP 4BC PRETO",
	
  },
  {
	codigoReduzido: "512654",
	codigoBarras: "7897180509095",
	nome: "FOGAO DAKO IND 2B S/FORNO",
	
  },
  {
	codigoReduzido: "512729",
	codigoBarras: "7897180509538",
	nome: "FOGAO COOKTOP DAKO INDUCAO 4BC",
	
  },
  {
	codigoReduzido: "519271",
	codigoBarras: "7909569420768",
	nome: "FOGAO ELECTR FE5IC 5BC CZ",
	
  },
  {
	codigoReduzido: "522538",
	codigoBarras: "7897180510138",
	nome: "FOGAO ATLAS AGILE UP GLASS 4BC PT",
	
  },
  {
	codigoReduzido: "529847",
	codigoBarras: "7892946442920",
	nome: "FOGAO ITATIAIA STAR NEW 4BC PT BIV",
	
  },
  {
	codigoReduzido: "529848",
	codigoBarras: "7892946442951",
	nome: "FOGAO ITATIAIA STAR NEW 5BC PT BIV",
	
  },
  {
	codigoReduzido: "531564",
	codigoBarras: "7898385062835",
	nome: "FOGAO 4BC NEW SIRIUS BLACK",
	
  },
  {
	codigoReduzido: "531680",
	codigoBarras: "7898385062828",
	nome: "FOGAO BRASLAR NEW SIRIUS 4BC BR",
	
  },
  {
	codigoReduzido: "541745",
	codigoBarras: "7908156905787",
	nome: "FOGAO MUELLER MFV5BF 5B PT",
	
  },
  {
	codigoReduzido: "557115",
	codigoBarras: "7898385060640",
	nome: "FOGAO BRASLAR 4B ASIATICO JB BR",
	
  },
  {
	codigoReduzido: "561387",
	codigoBarras: "7899081701462",
	nome: "FOGAO ESMALTEC IDEAL POP F4ISB 4BC BR",
	
  },
  {
	codigoReduzido: "561389",
	codigoBarras: "7899081701479",
	nome: "FOGAO ESMALTEC IDEAL SUPER F4IAB 4BC BR",
	
  },
  {
	codigoReduzido: "575592",
	codigoBarras: "7897180599225",
	nome: "FOGAO DAKO SUPREME 5BC BR",
    
  },
  {
	codigoReduzido: "576805",
	codigoBarras: "7897180599195",
	nome: "FOGAO DAKO SUPREME TIME GLASS SBC TI",
	
  },
  {
	codigoReduzido: "577928",
	codigoBarras: "7899639748628",
	nome: "FOGAO REALCE SMART GLASS 5BC PT",
	
  },
  {
	codigoReduzido: "581715",
	codigoBarras: "7899081754369",
	nome: "FOGAO ESMALTEC IDEAL TOP GLASS 4B PT",
	
  },
  {
	codigoReduzido: "586490",
	codigoBarras: "7891129596603",
	nome: "FOGAO CONSUL CFO4ZAE 4BC PT",
	
  },
  {
	codigoReduzido: "602424",
	codigoBarras: "7899639755480",
	nome: "FOGAO REALCE SMART GLASS 4BC PT",
	
  },
  {
	codigoReduzido: "602427",
	codigoBarras: "7897180513436",
	nome: "FOGAO DAKO MAGISTER INOX STYLE 4BC IN",
	
  },
  {
	codigoReduzido: "602431",
	codigoBarras: "7897180513443",
	nome: "FOGAO DAKO MAGISTER INOX STYLE 5BC IN",
	
  },
  {
	codigoReduzido: "617212",
	codigoBarras: "7897180512545",
	nome: "FOGAO ATLAS AGILE UP GLASS 4BC PT",
	
  },
  {
	codigoReduzido: "617215",
	codigoBarras: "7897180512682",
	nome: "FOGAO ATLAS AGILE UP GLASS 5BC PT",
	
  },
  {
	codigoReduzido: "617216",
	codigoBarras: "7897180512507",
	nome: "FOGAO ATLAS AGILE 4BC PT",
	
  },
  {
	codigoReduzido: "617217",
	codigoBarras: "7897180512651",
	nome: "FOGAO ATLAS AGILE 5BC PT",
	
  },
  {
	codigoReduzido: "617218",
	codigoBarras: "7897180512446",
	nome: "FOGAO ATLAS COLISEUM PLUS 4BC BR",
	
  },
  {
	codigoReduzido: "617219",
	codigoBarras: "7897180512392",
	nome: "FOGAO ATLAS MONACO TOP GLASS 4BC PT",
	
  },
  {
	codigoReduzido: "617221",
	codigoBarras: "7897180512576",
	nome: "FOGAO ATLAS MONACO TOP GLASS 5BC PT",
	
  },
  {
	codigoReduzido: "617222",
	codigoBarras: "7897180512415",
	nome: "FOGAO ATLAS MONACO PLUS 4BC BR",
	
  },
  {
	codigoReduzido: "617225",
	codigoBarras: "7897180512590",
	nome: "FOGAO ATLAS MONACO PLUS 5BC BR",
	
  },
  {
	codigoReduzido: "618512",
	codigoBarras: "7899081755441",
	nome: "FOGAO ESMALTEC SUPER GLASS 4BC TI",
	
  },
  {
	codigoReduzido: "626401",
	codigoBarras: "7908156903240",
	nome: "FOGAO MUELLER DECORATO G3 5BC INOX PRETO",
	
  },
  {
	codigoReduzido: "420862",
	codigoBarras: "7899639700831",
	nome: "- FOGAO REALCE ARES 4BC PT",
	
  },
  {
	codigoReduzido: "302970",
	codigoBarras: "7898922921564",
	nome: "BIC CAIRU A26 BELLA 21M ACO C/CESTA RS",
	
  },
  {
	codigoReduzido: "454722",
	codigoBarras: "7908342712984",
	nome: "BIC CAIRU A20 STAR GIRL C/CT RS",
	
  },
  {
	codigoReduzido: "470974",
	codigoBarras: "7898570093040",
	nome: "BIC COLLI A26 CB 500 ACO PT",
	
  },
  {
	codigoReduzido: "489123",
	codigoBarras: "7898322522699",
	nome: "BIC CAIRU A12 MASC VERM/AZUL",
	
  },
  {
	codigoReduzido: "509371",
	codigoBarras: "7908342721504",
	nome: "BIC CAIRU A12 MASC PLAY KIDS PT/VD",
	
  },
  {
	codigoReduzido: "522737",
	codigoBarras: "7908342729074",
	nome: "BIC CAIRU A20 MASC SUPER BOY VM",
	
  },
  {
	codigoReduzido: "542085",
	codigoBarras: "7908342737079",
	nome: "BIC CAIRU A29 LOTUS NITRO 21V ALUM PT/VM",
	
  },
  {
	codigoReduzido: "542089",
	codigoBarras: "7908342737062",
	nome: "BIC CAIRU A29 LOTUS NITRO 21V ALUM PT/RS",
	
  },
  {
	codigoReduzido: "546081",
	codigoBarras: "7908342741113",
	nome: "BIC CAIRU A29 LOTUS NITRO 21V ALUM PT/VD",
	
  },
  {
	codigoReduzido: "556943",
	codigoBarras: "7908342734085",
	nome: "BIC CAIRU A26 FLASH 21V ACO PT/VM",
	
  },
  {
	codigoReduzido: "560322",
	codigoBarras: "7908342728497",
	nome: "BIC CAIRU A16 MASC RACER KIDS PT/AZ",
	
  },
  {
	codigoReduzido: "560323",
	codigoBarras: "7908342728459",
	nome: "BIC CAIRU A16 MASC RACER KIDS PT/VD",
	
  },
  {
	codigoReduzido: "561246",
	codigoBarras: "7908342729142",
	nome: "BIC CAIRU A26 JUMPER 21M C/SUSP PT/VD",
	
  },
  {
	codigoReduzido: "574272",
	codigoBarras: "7908319029350",
	nome: "BIC COLLI A20 MAX BOY CROSS ACO PT",
	
  },
  {
	codigoReduzido: "598041",
	codigoBarras: "7908342721481",
	nome: "BIC CAIRU A12 FEM MINI SEREIA BC/RX",
	
  },
  {
	codigoReduzido: "598044",
	codigoBarras: "7908342728343",
	nome: "BIC CAIRU A16 FEM FADINHA BC/RS",
	
  },
  {
	codigoReduzido: "625647",
	codigoBarras: "7908319029855",
	nome: "BIC COLLI A26 GPS 21M ACO PT/AZ",
	
  },
  {
	codigoReduzido: "625648",
	codigoBarras: "7908319029831",
	nome: "BIC COLLI A20 MAX BOY CROSS ACO AZ",
	
  },
  {
	codigoReduzido: "462868",
	codigoBarras: "10343958111",
	nome: "IMPRESSORA EPSON ECOTANK L3250",
	
  },
  {
	codigoReduzido: "566116",
	codigoBarras: "1200130015373",
	nome: "FONE OUV JBL WAVE BUDS 2 PT",
	
  },
  {
	codigoReduzido: "611405",
	codigoBarras: "1200130025877",
	nome: "CAIXA SOM JBL PARTYBOX 720 BLK",
	
  },
  {
	codigoReduzido: "612980",
	codigoBarras: "1200130012952",
	nome: "PROJETOR LUZ JBL PARTY LIGHT BEAM PT",
	
  },
  {
	codigoReduzido: "612982",
	codigoBarras: "1200130013997",
	nome: "BARRA ILUMINACAO JBL PARTY LIGHT STICK",
	
  },
  {
	codigoReduzido: "612983",
	codigoBarras: "1200130033377",
	nome: "HOME SOUNDBAR JBL CINEMA SB595 PT",
	
  },
  {
	codigoReduzido: "614192",
	codigoBarras: "1200130033223",
	nome: "FONE OUV JBL T530BT PT",
	
  },
  {
	codigoReduzido: "293941",
	codigoBarras: "7896584072150",
	nome: "LAVAD ELECTROLUX LAC12 12KG BR",
	
  },
  {
	codigoReduzido: "380093",
	codigoBarras: "7897016830140",
	nome: "LAVAD COLORMAQ LCS10 10KG BR",
	
  },
  {
	codigoReduzido: "419763",
	codigoBarras: "7896584099980",
	nome: "LAVAD ELECTROLUX LES11 11KG BR",
	
  },
  {
	codigoReduzido: "446932",
	codigoBarras: "7909569358436",
	nome: "LAVAD ELECTROLUX LED14 14KG BR",
	
  },
  {
	codigoReduzido: "480465",
	codigoBarras: "7897016837545",
	nome: "LAVAD COLORMAQ LCS20 20KG BR",
	
  },
  {
	codigoReduzido: "513885",
	codigoBarras: "7897016838610",
	nome: "LAVAD COLORMAQ LCS15 15KG BR",
	
  },
  {
	codigoReduzido: "522517",
	codigoBarras: "7891129570627",
	nome: "LAVAD BRAST BWK13AB BR",
	
  },
  {
	codigoReduzido: "541744",
	codigoBarras: "7896664698140",
	nome: "LAVAD MUELLER MLA13 13KG BR",
	
  },
  {
	codigoReduzido: "547886",
	codigoBarras: "7898350363226",
	nome: "LAVAD NEWMAQ 10KG PT 220V",
	
  },
  {
	codigoReduzido: "547888",
	codigoBarras: "7898350363240",
	nome: "LAVAD NEWMAQ 10KG BR 220V",
	
  },
  {
	codigoReduzido: "547890",
	codigoBarras: "7898350363547",
	nome: "LAVAD NEWMAQ 20,5KG BR 220V",
	
  },
  {
	codigoReduzido: "547892",
	codigoBarras: "7898350363523",
	nome: "LAVAD NEWMAQ 20,5KG PT 220V",
	
  },
  {
	codigoReduzido: "561729",
	codigoBarras: "7891129576247",
	nome: "LAVAD CONSUL CWN15ABBNA 15KG BR",
	
  },
  {
	codigoReduzido: "570130",
	codigoBarras: "7899963914904",
	nome: "LAVAD PHILCO PLR14A 14KB BR",
	
  },
  {
	codigoReduzido: "577919",
	codigoBarras: "7891129597716",
	nome: "LAVAD BRAST BWF18AB 18KG BR",
	
  },
  {
	codigoReduzido: "577922",
	codigoBarras: "7898761370097",
	nome: "LAVAD MIDEA MAS512W15 15KG BR",
	
  },
  {
	codigoReduzido: "581718",
	codigoBarras: "7891356115479",
	nome: "LAVADORA PHILCO PLR14B 14KG TT",
	
  },
  {
	codigoReduzido: "585466",
	codigoBarras: "7896664698447",
	nome: "LAVAD MUELLER MLT14B 14KG BR",
	
  },
  {
	codigoReduzido: "585470",
	codigoBarras: "7909569483138",
	nome: "LAVAND ELECTROLUX LDA13 13KG BR",
	
  },
  {
	codigoReduzido: "593576",
	codigoBarras: "7909569483961",
	nome: "LAVAD ELECTROLUX LEE15 BR 220V",
	
  },
  {
	codigoReduzido: "593584",
	codigoBarras: "7909569484005",
	nome: "LAVAD ELECTROLUX LEE18 BR 220V",
	
  },
  {
	codigoReduzido: "598432",
	codigoBarras: "7891129582071",
	nome: "LAVA LOUCA BRASTEMP BLF61ARB 15S IN",
	
  },
  {
	codigoReduzido: "611228",
	codigoBarras: "7891129600935",
	nome: "LAVAD BRAST BWJ14AB 14KB BR",
	
  },
  {
	codigoReduzido: "614902",
	codigoBarras: "7896664698188",
	nome: "LAVADO MULLER MLA17 17KG BR",
	
  },
  {
	codigoReduzido: "629082",
	codigoBarras: "7891129600973",
	nome: "LAVAD CONSUL CWN14AB 14KG BR 220V",
	
  },
  {
	codigoReduzido: "149155",
	codigoBarras: "7899081722696",
	nome: "BEBED ESMALTEC EGC35B COL BR",
	
  },
  {
	codigoReduzido: "151016",
	codigoBarras: "7899081722726",
	nome: "BEBED ESMALTEC EGC35B COL IN",
	
  },
  {
	codigoReduzido: "193239",
	codigoBarras: "7899081726496",
	nome: "BEBED ESMALTEC EGM30 BR",
	
  },
  {
	codigoReduzido: "222457",
	codigoBarras: "7899081727615",
	nome: "BEBED ESMALTEC EGM30 PT",
	
  },
  {
	codigoReduzido: "548540",
	codigoBarras: "7909569454596",
	nome: "PURIFIC AGUA ELECTROLUX PC01X PR",
	
  },
  {
	codigoReduzido: "239337",
	codigoBarras: "7896651421256",
	nome: "VENT L SID PAR TUFAOMAX 50CM PT BIV",
	
  },
  {
	codigoReduzido: "266196",
	codigoBarras: "7896651421959",
	nome: "VENT L SID PAR TUFAOMAX 60CM PT BIV",
	
  },
  {
	codigoReduzido: "448958",
	codigoBarras: "7899121813445",
	nome: "VENT VENTDELTA PAREDE VENTURA 50CM BIV",
	
  },
  {
	codigoReduzido: "448961",
	codigoBarras: "7899121811519",
	nome: "VENT VENTDELTA PAREDE VENTURA 60CM BIV",
	
  },
  {
	codigoReduzido: "460047",
	codigoBarras: "7899882313611",
	nome: "VENT MONDIAL MESA VSP-40-W 6P 40CM BR",
	
  },
  {
	codigoReduzido: "471033",
	codigoBarras: "7899882313864",
	nome: "VENT MONDIAL MESA VSP-30-W 6P 30CM BR",
	
  },
  {
	codigoReduzido: "478474",
	codigoBarras: "7899882313840",
	nome: "VENT MONDIAL MESA VSP-30-B 6P 30CM PT",
	
  },
  {
	codigoReduzido: "482017",
	codigoBarras: "7908414434844",
	nome: "VENT MULTILASER MESA VL402 40CM 6P 220V",
	
  },
  {
	codigoReduzido: "490059",
	codigoBarras: "7895500761147",
	nome: "VENT ARNO MESA VF42 40CM 6P 2X1 PT",
	
  },
  {
	codigoReduzido: "504924",
	codigoBarras: "7896443138591",
	nome: "VENT MALLORY COL CHRONOS C/CONTR 40CM G",
	
  },
  {
	codigoReduzido: "504937",
	codigoBarras: "7896443138614",
	nome: "VENT MALLORY COL CHRONOS C/CONTR 40CM DR",
	
  },
  {
	codigoReduzido: "511905",
	codigoBarras: "7896443138324",
	nome: "VENT MALLORY COL EOLO 40CM 6P PT/GF",
	
  },
  {
	codigoReduzido: "517828",
	codigoBarras: "7899963915406",
	nome: "VENT BRITANIA MESA BVT400 6P 40CM PT",
	
  },
  {
	codigoReduzido: "518050",
	codigoBarras: "7896443139161",
	nome: "VENT MALLORY MESA TURBO 30CM PT 220V",
	
  },
  {
	codigoReduzido: "518051",
	codigoBarras: "7896443139765",
	nome: "VENT MALLORY MESA FRESH 40CM 6P 220V",
	
  },
  {
	codigoReduzido: "518962",
	codigoBarras: "7899963915604",
	nome: "VENT BRITANIA COL BVT450 6P 40CM PT",
	
  },
  {
	codigoReduzido: "522608",
	codigoBarras: "7899882316735",
	nome: "VENT MONDIAL COL VSP-40-C-NB 6P 40CM PT",
	
  },
  {
	codigoReduzido: "523161",
	codigoBarras: "7899963915369",
	nome: "VENT BRITANIA MESA BVT301 6P 30CM PT",
	
  },
  {
	codigoReduzido: "544843",
	codigoBarras: "7898742840588",
	nome: "VENT CADENCE MESA VTR410 6P 40CM 220V",
	
  },
  {
	codigoReduzido: "547162",
	codigoBarras: "7898742840892",
	nome: "VENT CADENCE COL VTR830 40CM 6P PT 220V",
	
  },
  {
	codigoReduzido: "547356",
	codigoBarras: "7895500764438",
	nome: "VENT ARNO MESA VE60 X-TREME6 40CM 6P PT",
	
  },
  {
	codigoReduzido: "547405",
	codigoBarras: "7895500764452",
	nome: "VENT ARNO COL VE6C X-TREME6 40CM PT 220V",
	
  },
  {
	codigoReduzido: "562676",
	codigoBarras: "7891356122330",
	nome: "VENT BRITANIA MESA BVT405 6P 40CM PT",
	
  },
  {
	codigoReduzido: "565103",
	codigoBarras: "7899882317664",
	nome: "VENT MONDIAL COL NVT-40C-8P-B 40CM 220V",
	
  },
  {
	codigoReduzido: "565106",
	codigoBarras: "7899882317640",
	nome: "VENT MONDIAL MESA NVT-40-8P-B 40CM 220V",
	
  },
  {
	codigoReduzido: "579395",
	codigoBarras: "7898742840403",
	nome: "VENT CADENCE MESA VTR310 30CM 6P PT 220V",
	
  },
  {
	codigoReduzido: "616458",
	codigoBarras: "7899963920554",
	nome: "VENT BRITANIA COL BVC41A 40CM 6P PT 220V",
	
  },
  {
	codigoReduzido: "616470",
	codigoBarras: "7899963920592",
	nome: "VENT BRITANIA COL BVC42A 8P 40CM 220V",
	
  },
  {
	codigoReduzido: "628670",
	codigoBarras: "7896443139901",
	nome: "VENT MALLORY PAR SMART CONTROL 40CM",
	
  },
  {
	codigoReduzido: "626493",
	codigoBarras: "7891529296288",
	nome: "RELOG PULSO LINCE FEM LRGM070L30 C2KX",
	
  },
  {
	codigoReduzido: "635037",
	codigoBarras: "7891356117862",
	nome: "CJ PANELAS PHILCO REDSTONE PKT407 4PC",
	
  },
  {
	codigoReduzido: "598049",
	codigoBarras: "195949645686",
	nome: "RELOG APPLE WATCH SE 2 44MM CXPTA PBC",
	
  },
  {
	codigoReduzido: "598052",
	codigoBarras: "195949644870",
	nome: "RELOG APPLE WATCH SE 2 44MM CXPTA PAZ",
	
  },
  {
	codigoReduzido: "598065",
	codigoBarras: "195949819049",
	nome: "RELOG APPLE WATCH 10 42MM CXPT PPT",
	
  },
  {
	codigoReduzido: "324644",
	codigoBarras: "7899403635857",
	nome: "CHIP P/CEL TIM PLANO NAKED 4G",
	
  },
  {
	codigoReduzido: "357385",
	codigoBarras: "7894537020739",
	nome: "CHIP P/CEL CLARO",
	
  },
  {
	codigoReduzido: "503976",
	codigoBarras: "7908068805236",
	nome: "NOTEB POSIT C4128G CELE W11 4GB 128GB CZ",
	
  },
  {
	codigoReduzido: "520609",
	codigoBarras: "4711121473586",
	nome: "NOTEB ACER A315-510P-34XC CI3 8GB 256SSD",
	
  },
  {
	codigoReduzido: "522347",
	codigoBarras: "7908068807629",
	nome: "NOTEB POSIT C4128A-14 CELE W11 4GB 128GB",
	
  },
  {
	codigoReduzido: "536273",
	codigoBarras: "7892509123594",
	nome: "NOTEB SAMS NP550 CI3 1215 W11 4GB 256SSD",
	
  },
  {
	codigoReduzido: "611363",
	codigoBarras: "7908068817857",
	nome: "NOTEB POSITIVO C4128B-15 W11 4GB 128GB",
	
  },
  {
	codigoReduzido: "26697",
	codigoBarras: "7898303862325",
	nome: "UNID EVAP GREE D6DNA1A/I G-TOP 24000 INV",
	
  },
  {
	codigoReduzido: "55783",
	codigoBarras: "7898303862363",
	nome: "UNID EVAP GREE S6DNA1A/I G-TOP 30000 INV",
	
  },
  {
	codigoReduzido: "67259",
	codigoBarras: "7898303862257",
	nome: "UNID COND GREE D6DNA1A/O G-TOP 12000 INV",
	
  },
  {
	codigoReduzido: "523709",
	codigoBarras: "7898303861991",
	nome: "UNID EVAP GREE GULD57 57000BTU PI/TE INV",
	
  },
  {
	codigoReduzido: "523710",
	codigoBarras: "7898303862004",
	nome: "UNID COND GREE GULD56 57000BTU PI/TE INV",
	
  },
  {
	codigoReduzido: "526914",
	codigoBarras: "7898303861984",
	nome: "UNID COND GREE GULD36 36000BTU PI/TE INV",
	
  },
  {
	codigoReduzido: "534965",
    codigoBarras: "7898303862288",
	nome: "UNID EVAP GREE D6DNA1A/I G-TOP 18000 INV",
	
  },
  {
	codigoReduzido: "534966",
	codigoBarras: "7898303862295",
	nome: "UNID COND GREE D6DNA1A/O G-TOP 18000 INV",
	
  },
  {
    codigoReduzido: "534968",
	codigoBarras: "7898303862240",
	nome: "UNID EVAP GREE D6DNA1A/I G-TOP 12000 INV",
	
  },
  {
	codigoReduzido: "535012",
	codigoBarras: "7898303861977",
	nome: "UNID EVAP GREE GULD36 36000BTU PI/TE INV",
	
  },
  {
	codigoReduzido: "538074",
	codigoBarras: "7908412505850",
	nome: "UNID COND ELGIN 45PDFE60 56000 PI/TE INV",
	
  },
  {
	codigoReduzido: "538078",
	codigoBarras: "7908412505843",
	nome: "UNID EVAP ELGIN 45PDFI60 56000 PI/TE INV",
	
  },
  {
	codigoReduzido: "540284",
	codigoBarras: "7908412512179",
	nome: "UNID EVAP ELGIN 45HIFI12 12000BTU INV",
	
  },
  {
	codigoReduzido: "545974",
	codigoBarras: "7898303862370",
	nome: "UNID COND GREE S6DNA1A/O G-TOP 30000 INV",
	
  },
  {
	codigoReduzido: "548610",
	codigoBarras: "7898303862844",
	nome: "UNID EVAP GREE D6DNA1A/I G-TOP 9000 INV",
	
  },
  {
	codigoReduzido: "548612",
	codigoBarras: "7898303862851",
	nome: "UNID COND GREE D6DNA1A/O G-TOP 9000 INV",
	
  },
  {
	codigoReduzido: "549199",
	codigoBarras: "7898303862332",
	nome: "UNID COND GREE D6DNA1A/O G-TOP 24000 INV",
	
  },
  {
	codigoReduzido: "556001",
	codigoBarras: "7908412521515",
	nome: "UNID COND ELGIN 45HJFE18 18000BTUS INV",
	
  },
  {
	codigoReduzido: "556031",
	codigoBarras: "7908412512315",
	nome: "UNID EVAP ELGIN 45HIFI24 24000BTUS INV",
	
  },
  {
	codigoReduzido: "556041",
	codigoBarras: "7908412512322",
	nome: "UNID COND ELGIN 45HIFE24 24000BTUS INV",
	
  },
  {
	codigoReduzido: "561095",
	codigoBarras: "7908412521713",
	nome: "UNID COND ELGIN 45HJFE24 24000BTUS INV",
	
  },
  {
    codigoReduzido: "561102",
	codigoBarras: "7908412521706",
	nome: "UNID EVAP ELGIN 45HJFI24 24000BTUS INV",
	
  },
  {
	codigoReduzido: "568875",
	codigoBarras: "6941783834250",
	nome: "UNID COND GREE D6DNA1A/O G-SID 18000 INV",
	
  },
  {
	codigoReduzido: "575764",
	codigoBarras: "7908412534379",
	nome: "UNID EVAP ELGIN 45HJFI12 12000BTUS INV",
	
  },
  {
	codigoReduzido: "575774",
	codigoBarras: "7908412534386",
	nome: "UNID COND ELGIN 45HJFE12 12000BTUS INV",
	
  },
  {
	codigoReduzido: "582036",
	codigoBarras: "7891356119569",
	nome: "UNID COND PHILCO PAC9FC 9000BTUS INV",
	
  },
  {
	codigoReduzido: "582039",
	codigoBarras: "7891356120077",
	nome: "UNID EVAP PHILCO PAC12FC 12000BTUS INV",
	
  },
  {
	codigoReduzido: "582042",
	codigoBarras: "7891356120084",
	nome: "UNID COND PHILCO PAC12FC 12000BTUS INV",
	
  },
  {
	codigoReduzido: "582045",
	codigoBarras: "7891356120138",
	nome: "UNID EVAP PHILCO PAC18FC 18000BTUS INV",
	
  },
  {
	codigoReduzido: "582051",
	codigoBarras: "7891356120145",
	nome: "UNID COND PHILCO PAC18FC 18000BTUS INV",
	
  },
  {
	codigoReduzido: "582056",
	codigoBarras: "7891356120206",
	nome: "UNID EVAP PHILCO PAC24FC 24000BTUS INV",
	
  },
  {
	codigoReduzido: "582059",
	codigoBarras: "7891356120213",
	nome: "UNID COND PHILCO PAC24FC 24000BTUS INV",
	
  },
  {
	codigoReduzido: "582061",
	codigoBarras: "7891356119552",
	nome: "UNID EVAP PHILCO PAC9FC 9000BTUS INV",
	
  },
  {
	codigoReduzido: "586485",
	codigoBarras: "7899963915888",
	nome: "UNID COND PHILCO PAC60 55000BT PI/TE INV",
	
  },
  {
	codigoReduzido: "586491",
	codigoBarras: "7899963915871",
	nome: "UNID EVAP PHILCO PAC60 55000BT PI/TE INV",
	
  },
  {
	codigoReduzido: "586497",
	codigoBarras: "7899963915857",
	nome: "UNID COND PHILCO PAC36 36000BT PI/TE INV",
	
  },
  {
	codigoReduzido: "586501",
	codigoBarras: "7899963915840",
	nome: "UNID EVAP PHILCO PAC36 36000BT PI/TE INV",
	
  },
  {
	codigoReduzido: "605675",
	codigoBarras: "7899963917547",
	nome: "UNID COND PHILCO PAC12FB 12000BTUS INV",
	
  },
  {
	codigoReduzido: "605677",
	codigoBarras: "7899963917530",
	nome: "UNID EVAP PHILCO PAC12FB 12000BTUS INV",
	
  },
  {
	codigoReduzido: "611651",
	codigoBarras: "7899882318241",
	nome: "UNID EVAP AIWA AWS-AC-18F 18000BTUS INV",
	
  },
  {
	codigoReduzido: "611652",
	codigoBarras: "7899882318234",
	nome: "UNID COND AIWA AWS-AC-18F 18000BTUS INV",
	
  },
  {
	codigoReduzido: "611659",
	codigoBarras: "7899882318203",
	nome: "UNID EVAP AIWA AWS-AC-12F 12000BTUS INV",
	
  },
  {
	codigoReduzido: "611660",
	codigoBarras: "7899882318197",
	nome: "UNID COND AIWA AWS-AC-12F 12000BTUS INV",
	
  },
  {
	codigoReduzido: "618122",
	codigoBarras: "7908412553943",
	nome: "UNID EVAP ELGIN 45HJFI12 12000BTUS INV",
	
  },
  {
	codigoReduzido: "628901",
	codigoBarras: "7898303863636",
	nome: "UNID EVAP GREE D6DNA3C/I G-SID 12000 INV",
	
  },
  {
	codigoReduzido: "628902",
	codigoBarras: "7898303863643",
	nome: "UNID COND GREE D6DNA4C/O G-SID 12000 INV",
	
  },
  {
	codigoReduzido: "628903",
	codigoBarras: "7908412547454",
	nome: "UNID EVAP ELGIN 45HJFI18 18000BTUS INV",
	
  },
  {
	codigoReduzido: "628909",
	codigoBarras: "7908412547492",
	nome: "UNID COND ELGIN 45HJFE18 18000BTUS INV",
	
  },
  {
	codigoReduzido: "629407",
	codigoBarras: "7891356132292",
	nome: "UNID EVAP PHILCO PAC9FT 9000BTUS INV",
	
  },
  {
	codigoReduzido: "629409",
	codigoBarras: "7891356132308",
	nome: "UNID COND PHILCO PAC9FT 9000BTUS INV",
	
  },
  {
	codigoReduzido: "630468",
	codigoBarras: "7891356132414",
	nome: "UNID EVAP PHILCO PAC18FT 18000BTUS INV",
	
  },
  {
	codigoReduzido: "630471",
	codigoBarras: "7891356132421",
	nome: "UNID COND PHILCO PAC18FT 18000BTUS INV",
	
  },
  {
	codigoReduzido: "630473",
	codigoBarras: "7891356132353",
	nome: "UNID EVAP PHILCO PAC12FT 12000BTUS INV",
	
  },
  {
	codigoReduzido: "630476",
	codigoBarras: "7891356132360",
	nome: "UNID COND PHILCO PAC12FT 12000BTUS INV",
	
  },
  {
	codigoReduzido: "630848",
	codigoBarras: "7908412552649",
	nome: "UNID EVAP ELGIN 45HJFI12 12000BTUS INV",
	
  },
  {
    codigoReduzido: "630856",
	codigoBarras: "7908412552656",
	nome: "UNID COND ELGIN 45HJFE12 12000BTUS INV",
	
  },
  {
	codigoReduzido: "378307",
	codigoBarras: "7896584073515",
	nome: "FORNO MIC ELECTROLUX MS37R 27L PR",
	
  },
  {
	codigoReduzido: "476202",
	codigoBarras: "7891129543782",
	nome: "FORNO MIC CONSUL CMS46ABB 32L BR",
	
  },
  {
	codigoReduzido: "490285",
	codigoBarras: "7899882313345",
	nome: "FORNO MIC MONDIAL MO-01-21-B 21L PT",
	
  },
  {
	codigoReduzido: "498936",
	codigoBarras: "7909569410219",
	nome: "FORNO MIC ELECTROLUX ME36S 36L PR",
	
  },
  {
	codigoReduzido: "577738",
	codigoBarras: "7891356118869",
	nome: "FORNO ELET PHILCO PFE65 65L PT",
	
  },
  {
	codigoReduzido: "627694",
	codigoBarras: "7899882319286",
	nome: "FORNO ELET MONDIAL FRN-52-BI 52L PT",
	
  },
  {
	codigoReduzido: "635262",
	codigoBarras: "7897180512972",
	nome: "FORNO ELET DAKO PRATIKO 50L PT",
	
  },
  {
	codigoReduzido: "421297",
	codigoBarras: "7896584068948",
	nome: "- FORNO MIC ELECTROLUX MTO30 20L BR",
	
  },
  {
	codigoReduzido: "523283",
	codigoBarras: "7908198003113",
	nome: "FREEZER MIDEA CFA10B2 HOR 100L BR",
	
  },
  {
	codigoReduzido: "558202",
	codigoBarras: "7891129579422",
	nome: "FREEZER CONSUL CHA14ABB HOR 142L BR",
	
  },
  {
	codigoReduzido: "562154",
	codigoBarras: "7909569448847",
	nome: "FREEZER ELECTROLUX HI550 HOR 513L BR",
	
  },
  {
	codigoReduzido: "572143",
	codigoBarras: "7899963915222",
	nome: "FREEZER PHILCO PFH205B HOR 199L BR",
	
  },
  {
	codigoReduzido: "593570",
	codigoBarras: "7899963915185",
	nome: "FREEZER PHILCO PFH105B HOR 99L BR",
	
  },
  {
	codigoReduzido: "611653",
	codigoBarras: "7898578154828",
	nome: "FREEZER MONDIAL FHZ-01-W150 HOR 150L BR",
	
  },
  {
	codigoReduzido: "612785",
	codigoBarras: "7891129606326",
	nome: "FREEZER CONSUL CHA14MBB HOR 142L BR",
	
  },
  {
	codigoReduzido: "612792",
	codigoBarras: "7891129596238",
	nome: "FREEZER CONSUL CHB53MBB HOR 528L BR",
	
  },
  {
	codigoReduzido: "556808",
	codigoBarras: "7892509137041",
	nome: "AP CEL SAMSUNG A06 128GB AZ ESC",
	
  },
  {
	codigoReduzido: "567632",
	codigoBarras: "7908426309956",
	nome: "AP CEL XIAOMI REDMI 14C 256GB PT",
	
  },
  {
	codigoReduzido: "567669",
	codigoBarras: "195949824968",
	nome: "AP CEL APPLE IPHONE 16 128GB WHT",
	
  },
  {
	codigoReduzido: "567672",
	codigoBarras: "195949825002",
	nome: "AP CEL APPLE IPHONE 16 256GB BLK",
	
  },
  {
	codigoReduzido: "568085",
	codigoBarras: "7892597354368",
	nome: "AP CEL MOTOROLA G35 5G 256GB CZ",
	
  },
  {
	codigoReduzido: "569118",
	codigoBarras: "7892597354832",
	nome: "AP CEL MOTOROLA G15 256GB GF",
	
  },
  {
	codigoReduzido: "571181",
	codigoBarras: "195949771804",
	nome: "AP CEL APPLE IPHONE 16 PRO 256GB TT",
	
  },
  {
	codigoReduzido: "571185",
	codigoBarras: "195949771996",
	nome: "AP CEL APPLE IPHONE 16 PRO 256GB BC",
	
  },
  {
	codigoReduzido: "571194",
    codigoBarras: "195949771040",
	nome: "AP CEL APPLE IPHONE 16 PRO 128GB TT",
	
  },
  {
	codigoReduzido: "571197",
	codigoBarras: "195949771231",
	nome: "AP CEL APPLE IPHONE 16 PRO 128GB BC",
	
  },
  {
	codigoReduzido: "572134",
	codigoBarras: "7892597355297",
	nome: "AP CEL MOTOROLA G05 128GB CZ",
	
  },
  {
	codigoReduzido: "574685",
	codigoBarras: "7908426311157",
	nome: "AP CEL XIAOMI REDMI 14C 128GB AZ",
	
  },
  {
	codigoReduzido: "574688",
	codigoBarras: "7908426311164",
	nome: "AP CEL XIAOMI REDMI 14C 128GB PT",
	
  },
  {
	codigoReduzido: "577650",
	codigoBarras: "7892509143158",
	nome: "AP CEL SAMSUNG A26 5G 256GB BC",
	
  },
  {
	codigoReduzido: "582547",
	codigoBarras: "195949825019",
	nome: "AP CEL APPLE IPHONE 16 256GB BC",
	
  },
  {
	codigoReduzido: "583027",
	codigoBarras: "7892509143165",
	nome: "AP CEL SAMSUNG A26 5G 256GB PT",
	
  },
  {
	codigoReduzido: "586393",
	codigoBarras: "7892597355471",
	nome: "AP CEL MOTOROLA G56 5G 256GB GF",
	
  },
  {
	codigoReduzido: "587184",
	codigoBarras: "195949723247",
	nome: "AP CEL APPLE IPHONE 16 PLUS 256DB BC",
	
  },
  {
	codigoReduzido: "587185",
    codigoBarras: "195949723056",
	nome: "AP CEL APPLE IPHONE 16 PLUS 256GB PT",
	
  },
  {
	codigoReduzido: "594374",
	codigoBarras: "7892509144810",
	nome: "AP CEL SAMSUNG A07 128GB VLT",
	
  },
  {
	codigoReduzido: "594375",
	codigoBarras: "7892509144797",
	nome: "AP CEL SAMSUNG A07 128GB PT",
	
  },
  {
	codigoReduzido: "594376",
	codigoBarras: "7892509144766",
	nome: "AP CEL SAMSUNG A17 4G 128GB PT",
	
  },
  {
	codigoReduzido: "594378",
	codigoBarras: "7892509144742",
	nome: "AP CEL SAMSUNG A17 4G 256GB CZ",
	
  },
  {
	codigoReduzido: "594379",
	codigoBarras: "7892509144735",
	nome: "AP CEL SAMSUNG A17 4G 256GB PT",
	
  },
  {
	codigoReduzido: "594380",
	codigoBarras: "7892509144827",
	nome: "AP CEL SAMSUNG A17 5G 128GB PT",
	
  },
  {
	codigoReduzido: "594381",
	codigoBarras: "7892509144681",
	nome: "AP CEL SAMSUNG A17 5G 256GB PT",
	
  },
  {
	codigoReduzido: "596195",
	codigoBarras: "7892509144803",
	nome: "AP CEL SAMSUNG A07 128GB VD",
	
  },
  {
	codigoReduzido: "597051",
	codigoBarras: "7892509146555",
	nome: "AP CEL SAMSUNG A07 256GB PT",
	
  },
  {
	codigoReduzido: "598054",
	codigoBarras: "7908842862738",
	nome: "AP CEL OPPO A5 256GB RX",
	
  },
  {
	codigoReduzido: "607221",
	codigoBarras: "7892597355969",
	nome: "AP CEL MOTOROLA G06 128GB AZ",
	
  },
  {
	codigoReduzido: "607225",
	codigoBarras: "7892597355976",
	nome: "AP CEL MOTOROLA G06 128GB LR",
	
  },
  {
	codigoReduzido: "612052",
	codigoBarras: "7892597355983",
	nome: "AP CEL MOTOROLA G06 256GB VD",
	
  },
  {
	codigoReduzido: "612609",
	codigoBarras: "195950623093",
	nome: "AP CEL APPLE IPHONE AIR 256GB AZ",
	
  },
  {
	codigoReduzido: "612963",
	codigoBarras: "7899548514031",
	nome: "AP CEL OPPO A6X 128GB RX",
	
  },
  {
	codigoReduzido: "612964",
	codigoBarras: "7899548514048",
	nome: "AP CEL OPPO A6X 128GB AZ",
	
  },
  {
	codigoReduzido: "613005",
	codigoBarras: "7908426312192",
	nome: "AP CEL XIAOMI REDMI A5 128GB PT",
	
  },
  {
	codigoReduzido: "613008",
	codigoBarras: "7908426312185",
	nome: "AP CEL XIAOMI REDMI A5 128GB DR",
	
  },
  {
	codigoReduzido: "613909",
	codigoBarras: "7892597355631",
	nome: "AP CEL MOTOROLA G86 5G 256GB GF",
	
  },
  {
	codigoReduzido: "617211",
	codigoBarras: "7892597451821",
	nome: "AP CEL MOTOROLA G17 256GB AZ",
	
  },
  {
	codigoReduzido: "617776",
	codigoBarras: "7892597451814",
	nome: "AP CEL MOTOROLA G17 256GB RX",
	
  },
  {
	codigoReduzido: "624849",
	codigoBarras: "7892509144674",
	nome: "AP CEL SAMSUNG S25 FE 5G 128GB PT",
	
  },
  {
	codigoReduzido: "626936",
	codigoBarras: "7892509149235",
	nome: "AP CEL SAMSUNG A37 5G 256GB PT",
	
  },
  {
	codigoReduzido: "626939",
	codigoBarras: "7892509149181",
	nome: "AP CEL SAMSUNG A57 5G 256GB AZ",
	
  },
  {
	codigoReduzido: "629693",
	codigoBarras: "195951030449",
	nome: "AP CEL APPLE IPHONE 17E 256GB PT",
	
  },
  {
	codigoReduzido: "438824",
	codigoBarras: "7899676511674",
	nome: "CADEIRA ELEGANCE LIBERTY PC-071-02 PT",
	
  },
  {
	codigoReduzido: "533631",
	codigoBarras: "7899676514309",
	nome: "CADEIRA VENEZA PC-105 02 PRETA",
	
  },
  {
	codigoReduzido: "533632",
	codigoBarras: "7899676514293",
	nome: "CADEIRA VENEZA PC-105 01 BRANCA",
	
  },
  {
	codigoReduzido: "533635",
	codigoBarras: "7899676514323",
	nome: "CADEIRA VENEZA PC-105 07 NUDE",
	
  },
  {
	codigoReduzido: "533637",
	codigoBarras: "7899676514347",
	nome: "CADEIRA VENEZA PC-105-305 ROSE",
	
  },
  {
	codigoReduzido: "533639",
	codigoBarras: "7899676514354",
	nome: "CADEIRA VENEZA PC-105-4009 VIOLETA",
	
  },
  {
	codigoReduzido: "359751",
	codigoBarras: "7891356068232",
	nome: "KIT PHILCO BELEZA TRAVEL SHIN RSBIV",
	
  },
  {
	codigoReduzido: "466663",
	codigoBarras: "7898496355062",
	nome: "MAQ CORT CAB GAMA GM MASTER AZ",
	
  },
  {
	codigoReduzido: "507190",
	codigoBarras: "7898578150899",
	nome: "MAQ CORT CAB MONDIAL CR-02 PT 220V",
	
  },
  {
	codigoReduzido: "508499",
	codigoBarras: "7891356097836",
	nome: "ESCOVA SEC BRITANIA BES24P COMPACT BIV",
	
  },
  {
	codigoReduzido: "538946",
	codigoBarras: "7898578151445",
	nome: "SECADOR MONDIAL SC-41 2000W PT-2",
	
  },
  {
	codigoReduzido: "538971",
	codigoBarras: "7898578150004",
	nome: "ESCOVA SEC MONDIAL ES-11-BI RS BIV-2",
	
  },
  {
	codigoReduzido: "538973",
	codigoBarras: "7898578150820",
	nome: "PRANCHA MONDIAL P-15 220C PT BIV-2",
	
  },
  {
	codigoReduzido: "562940",
	codigoBarras: "7891356118340",
	nome: "APARADOR PELOS PHILCO PAP16 8X1 BIV",
	
  },
  {
	codigoReduzido: "586726",
	codigoBarras: "7908412525506",
	nome: "ESCOVA SEC ELGIN AGILE GLOSSY PT/AZ",
	
  },
  {
	codigoReduzido: "609574",
	codigoBarras: "7891356123726",
	nome: "SECADOR BRITANIA BSC21A VIIH TUBE RS BIV",
	
  },
  {
	codigoReduzido: "609575",
	codigoBarras: "7891356125744",
	nome: "ESCOVA SEC BRITANIA BES36 VIIH TUBE BIV",
	
  },
  {
	codigoReduzido: "609576",
	codigoBarras: "7891356125751",
	nome: "PRANCHA BRITANIA BPR04 VIIH TUBE BIV",
	
  },
  {
	codigoReduzido: "612283",
	codigoBarras: "7891356083822",
	nome: "KIT BRITANIA TRAVEL C/ DIFUS GOLD BIV",
	
  },
  {
	codigoReduzido: "614502",
	codigoBarras: "7891356104763",
	nome: "MODELADOR CACHOS PHILCO PEC15 BIV",
	
  },
  {
	codigoReduzido: "626006",
	codigoBarras: "7898496357295",
	nome: "SECADOR GAMA KERATION 4D 2500W BIV",
	
  },
  {
	codigoReduzido: "626013",
	codigoBarras: "7898496357660",
	nome: "MODELADOR GAMA DUO SPIRALE LICHIA VM BIV",
	
  },
  {
	codigoReduzido: "626281",
	codigoBarras: "7891356105616",
	nome: "ESCOVA ROTAT BRITANIA BER20PD 1300W BIV",
	
  },
  {
	codigoReduzido: "626289",
	codigoBarras: "7891356116599",
	nome: "SECADOR PHILCO PSA3300 TOURM PROF 2100W",
	
  },
  {
	codigoReduzido: "628086",
	codigoBarras: "7898578155559",
	nome: "SECADOR MONDIAL SC-21-BI 2200W LILAS BIV",
	
  },
  {
	codigoReduzido: "628087",
	codigoBarras: "7908412553233",
	nome: "MODELADOR ROTAT ELGIN CACHO COBRE BIV",
	
  },
  {
	codigoReduzido: "629649",
	codigoBarras: "7898578151704",
	nome: "ESCOVA SEC MONDIAL ES 14 BI BIVOLT NE",
	
  },
  {
	codigoReduzido: "630108",
	codigoBarras: "7898578151476",
	nome: "PRANCHA MONDIAL P-27 PT/ROSE BIV",
	
  },
  {
	codigoReduzido: "630110",
	codigoBarras: "7898578156747",
	nome: "SECADOR MONDIAL MULTI SM-01-BLDC-01 220V",
	
  },
  {
	codigoReduzido: "125061",
	codigoBarras: "7898441947014",
	nome: "BERCO CAROLINA MINI CAMA MEL BC/BETULA",
	
  },
  {
	codigoReduzido: "125107",
	codigoBarras: "7898441945683",
	nome: "COMODA CAROLINA INF ARIEL 4G1P BC/BETULA",
	
  },
  {
	codigoReduzido: "197552",
	codigoBarras: "7898593590021",
	nome: "COLCHAO P/BERCO ATALA PRIME 70X10",
	
  },
  {
	codigoReduzido: "294569",
	codigoBarras: "7898441943467",
	nome: "BERCO CAROLINA MINI CAMA MEL 6221BC",
	
  },
  {
	codigoReduzido: "322622",
	codigoBarras: "7896988315136",
	nome: "BASE P/COL BOX ORTOB LIGT 158X30BG",
	
  },
  {
	codigoReduzido: "364780",
	codigoBarras: "7898441942347",
	nome: "BERCO CAROLINA MIRELLE BRANCO",
	
  },
  {
	codigoReduzido: "364781",
	codigoBarras: "7898441943887",
	nome: "BERCO CAROLINA MIRELLE BC/BETULA",
	
  },
  {
	codigoReduzido: "409379",
	codigoBarras: "7896988311053",
	nome: "COLCHAO CSL ORTOBOM AIRTECH 158X30 BEGE",
	
  },
  {
	codigoReduzido: "409389",
	codigoBarras: "7896988315129",
	nome: "BASE P/COL CSL ORTOB AIRTECH 138X30 BEGE",
	
  },
  {
	codigoReduzido: "412902",
	codigoBarras: "7896630343456",
	nome: "TRAVESSEIRO FIBRASCA FROSTYGEL 50X70 AZU",
	
  },
  {
	codigoReduzido: "478950",
    codigoBarras: "7896988318717",
	nome: "BASE P/COL ORTOBOM AIRTECH 108X23 BG",
	
  },
  {
	codigoReduzido: "491901",
	codigoBarras: "7896630344040",
	nome: "TRAVESSEIRO FIBRASCA NASA PRO 50X70 BR",
	
  },
  {
	codigoReduzido: "505949",
	codigoBarras: "7896988315518",
	nome: "BASE P/COL CSL ORTOB AIRTECH 203X23 MR",
	
  },
  {
	codigoReduzido: "509372",
	codigoBarras: "7899456011370",
	nome: "COLCHAO TOPAZIO OMEGA C/B 1.58X58",
	
  },
  {
	codigoReduzido: "514638",
	codigoBarras: "7795221646412",
	nome: "BELICHE MAXI URUGUAI MOGNO",
	
  },
  {
	codigoReduzido: "525576",
	codigoBarras: "7908567808042",
	nome: "COMODA TCIL CHICAGO CINA/OFF",
	
  },
  {
	codigoReduzido: "533096",
	codigoBarras: "7896988334649",
	nome: "COLCHAO CSL ORTOBOM AIRTECH 203X35 BEGE",
	
  },
  {
	codigoReduzido: "533540",
    codigoBarras: "7899918754517",
	nome: "BASE P/COL CSL PLUM ILHEUS 79X30 BLACK",
	
  },
  {
	codigoReduzido: "536761",
	codigoBarras: "7896988336933",
	nome: "COLCHAO CLS ORTOBOM AIRTECH 138X25 BEGE",
	
  },
  {
	codigoReduzido: "536771",
	codigoBarras: "7896988336926",
	nome: "COLCHAO SOLT ORTOBOM AIRTECH 108X25 BEGE",
	
  },
  {
	codigoReduzido: "537202",
	codigoBarras: "7899546436960",
	nome: "COLCHAO EUROSONO EVIDENCE C/B 138X66",
	
  },
  {
	codigoReduzido: "538451",
	codigoBarras: "7896988314825",
	nome: "BASE P/COL CSL ORTOB STAR BLACK 158X23",
	
  },
  {
	codigoReduzido: "538579",
	codigoBarras: "7899546437004",
	nome: "COLCHAO EUROSONO DOMINIQ C/B 1.58X68",
	
  },
  {
	codigoReduzido: "542761",
	codigoBarras: "7908436605079",
	nome: "BASE P/COL CSL ONIX SINTRA 79X30",
	
  },
  {
	codigoReduzido: "542770",
	codigoBarras: "7908436606748",
	nome: "COLCHAO CSL QUEEN ONIX SINTRA 160X32",
	
  },
  {
	codigoReduzido: "543289",
	codigoBarras: "7899546437035",
	nome: "COLCHAO EUROSONO EVIDENCE C/B 158X66",
	
  },
  {
	codigoReduzido: "544769",
	codigoBarras: "7899486371383",
	nome: "COLCHAO CSL PROBEL NICE SLEEP C/B 158/72",
	
  },
  {
	codigoReduzido: "556942",
	codigoBarras: "7899486372601",
	nome: "COLCHAO CSL PROBEL MADRI C/B 158X60",
	
  },
  {
	codigoReduzido: "562334",
	codigoBarras: "7908100915145",
	nome: "COMODA ATUALLE DELTA 80 CAN/NAT",
	
  },
  {
	codigoReduzido: "567921",
	codigoBarras: "7899546437011",
	nome: "COLCHAO EUROSONO DOMINIQUE C/B 1.98X68",
	
  },
  {
	codigoReduzido: "575081",
	codigoBarras: "7899456013732",
	nome: "COLCHAO TOPAZIO DAKOTA C/B 1.98X58",
	
  },
  {
	codigoReduzido: "575298",
	codigoBarras: "7895183113813",
	nome: "COMODA DEMOBILE GIARDINO 6G NOG/NUDE",
	
  },
  {
	codigoReduzido: "576583",
	codigoBarras: "729208048521",
	nome: "TRAVESSEIRO MASKEL AGARRADINHO 50X140",
	
  },
  {
	codigoReduzido: "576585",
	codigoBarras: "729208048507",
	nome: "TRAVESSEIRO MASKEL OASIS 50X70",
	
  },
  {
	codigoReduzido: "578631",
	codigoBarras: "7908705315937",
	nome: "BICAMA CAROLINA LAIS 3G BRANCO",
	
  },
  {
	codigoReduzido: "580256",
	codigoBarras: "7899456013879",
	nome: "COLCHAO TOPAZIO DIAM NEGRO C/B 1,58X26",
	
  },
  {
	codigoReduzido: "580260",
	codigoBarras: "7899918734090",
	nome: "BASE PLUMATEX ILHEUS BLACK 138X30",
	
  },
  {
	codigoReduzido: "585502",
	codigoBarras: "7898593595712",
	nome: "COLCHAO ATALA KING SONNO C/B 1.93X68",
	
  },
  {
	codigoReduzido: "592009",
	codigoBarras: "7899456013862",
	nome: "COLCHAO TOPAZIO DIAM NEGRO C/B 138X60",
	
  },
  {
	codigoReduzido: "604440",
	codigoBarras: "7898593595736",
	nome: "COLCHAO CSL ATALA MAGNO C/B 138X72",
	
  },
  {
	codigoReduzido: "606121",
	codigoBarras: "7899456014470",
	nome: "COLCHAO TOPAZIO ELEGANCE C/B 1.98X68",
	
  },
  {
	codigoReduzido: "611231",
	codigoBarras: "7909350184602",
	nome: "PENTEADEIRA MOBLER NINA 2G CANELA",
	
  },
  {
	codigoReduzido: "612822",
	codigoBarras: "7891000000052",
	nome: "COLCHAO TOPLIFE KING PAVIA C/B 1.98X74",
	
  },
  {
	codigoReduzido: "635395",
	codigoBarras: "7898593595729",
	nome: "COLCHAO CSL ATALA MAGNO C/B 158X72",
	
  },
  {
	codigoReduzido: "314628",
	codigoBarras: "7890986829169",
	nome: "ARM AC BERTOL MULTIPLA 3P VD BC",
	
  },
  {
	codigoReduzido: "415116",
	codigoBarras: "7890724053764",
	nome: "ARM AC TELASUL KITMIRAGE 6P 3G NEW BC",
	
  },
  {
	codigoReduzido: "415117",
	codigoBarras: "7890724053771",
	nome: "ARM AC TELASUL KITMIRAGE 6P 3G NEW PT",
	
  },
  {
	codigoReduzido: "418057",
	codigoBarras: "7898374004938",
	nome: "FRUTEIRA ACOMIX GENOVA GRANITO BC",
	
  },
  {
	codigoReduzido: "452719",
	codigoBarras: "7908319900925",
	nome: "COZ MAD RONIPA CARMENERE 4P SEV/BR",
	
  },
  {
	codigoReduzido: "459576",
	codigoBarras: "7892946397923",
	nome: "COZ MAD ITATIAIA ACACIA 7P CAST/BR",
	
  },
  {
	codigoReduzido: "479304",
	codigoBarras: "7890724032073",
	nome: "BALC AC TELASUL 3P2G MIRAGE 1,20 C/PIA P",
	
  },
  {
	codigoReduzido: "480171",
	codigoBarras: "7894867946204",
	nome: "COZ MAD POLIMAN BARCELONA C/BALC C/OF",
	
  },
  {
	codigoReduzido: "506106",
	codigoBarras: "7908100911901",
	nome: "COZ MAD ATUALE SALINAS 6P2G CANEL/GRAFIT",
	
  },
  {
	codigoReduzido: "508486",
	codigoBarras: "7899931142582",
	nome: "COZ MAD SALLETO PEROLA 5P2G CIN/OF WHIT",
	
  },
  {
	codigoReduzido: "509435",
	codigoBarras: "7899611241239",
	nome: "KIT COZ VALDEMOVEIS SAO LUIS 6P1G CIN/OF",
	
  },
  {
	codigoReduzido: "522255",
	codigoBarras: "7890724094347",
	nome: "BALC AC TELASUL DIAMANTE 3P1G SMART BC",
	
  },
  {
	codigoReduzido: "522256",
	codigoBarras: "7890724094354",
	nome: "BALC AC TELASUL DIAMANTE 1G3P SMART BC/P",
	
  },
  {
	codigoReduzido: "522260",
	codigoBarras: "7890724159268",
	nome: "COZ AC TELASUL DIAMANTE 7P NEW SMART BCA",
	
  },
  {
	codigoReduzido: "522262",
	codigoBarras: "7890724159275",
	nome: "COZ AC TELASUL DIAMANTE 7P NEWSMART B/PT",
	
  },
  {
	codigoReduzido: "522593",
    codigoBarras: "7894867963966",
	nome: "KIT POLIMAN ALICE 6P1G 3D FREIJ/OFF W",
	
  },
  {
	codigoReduzido: "522596",
	codigoBarras: "7894867964048",
	nome: "COZ MAD POLIMAN MALTA C/BALC FREJ/OF WH",
	
  },
  {
	codigoReduzido: "525509",
	codigoBarras: "7899665061098",
	nome: "KIT MAD NICIOLI SALSA 180 6P2G FJO/OFW",
	
  },
  {
	codigoReduzido: "533303",
	codigoBarras: "7890724162671",
	nome: "COZ AC TELASUL DIAMANTE NEW MICR 3PC/B/P",
	
  },
  {
	codigoReduzido: "533305",
	codigoBarras: "7890724162657",
	nome: "COZ AC TELASUL DIAMANTE NEW P/MIC 3PC/BC",
	
  },
  {
	codigoReduzido: "537305",
    codigoBarras: "7894867967322",
	nome: "COZ POLIMAN OLINDA RIP10P1G C/B FJ/ACET",
	
  },
  {
	codigoReduzido: "537880",
	codigoBarras: "7908100915299",
	nome: "COZ MAD ATUALE VIENA 7P RUST CAN/OFWH",
	
  },
  {
	codigoReduzido: "537882",
	codigoBarras: "7908100916289",
	nome: "BALCAO MAD ATUALE VIENA 3P2G CAN/OFWH",
	
  },
  {
	codigoReduzido: "538685",
	codigoBarras: "7898604859703",
	nome: "BALCAO FRUTEIRA NOTAVEL NT3075 FREIJO/BC",
	
  },
  {
	codigoReduzido: "538687",
	codigoBarras: "7898604859710",
	nome: "FRUTEIRA NOTAVEL 55090 DIVA NEW FREIJ/BC",
	
  },
  {
	codigoReduzido: "539216",
    codigoBarras: "7908319903919",
	nome: "BALC MAD RONIPA CARM 3P2G 100%MDF AM/OFW",
	
  },
  {
	codigoReduzido: "539219",
	codigoBarras: "7908319904091",
	nome: "COZ MAD RONIPA CARM 4P 100%MDF AME/OFW",
	
  },
  {
	codigoReduzido: "540085",
	codigoBarras: "7899665068394",
	nome: "KIT COZINHA NICIOLI ERVA DOCE 120 FJ/OFF",
	
  },
  {
	codigoReduzido: "543293",
	codigoBarras: "7894867967315",
	nome: "COZ POLIMAN SARAH 10P1G C/B FRJ OF/ACETI",
	
  },
  {
	codigoReduzido: "547614",
	codigoBarras: "7898571751109",
	nome: "CANTINHO CAFE LUKALIAM RUBI RIP TAU OFW",
	
  },
  {
	codigoReduzido: "548923",
	codigoBarras: "7890724158919",
	nome: "ARM AC TELASUL DIAMANTE 3PVD1,05X29NEW P",
	
  },
  {
	codigoReduzido: "548929",
	codigoBarras: "7890724158902",
	nome: "ARM AC TELASUL DIAMANTE 3PVD1,05X29NEW B",
	
  },
  {
	codigoReduzido: "559427",
	codigoBarras: "7894867967339",
	nome: "COZ POLIMAN OLINDA 10P1G C/B FRJ GR/ACET",
	
  },
  {
	codigoReduzido: "559430",
	codigoBarras: "7899665077136",
	nome: "KIT COZ NICIOLI INTENZA AMORE 6P2G FJ/OF",
	
  },
  {
	codigoReduzido: "560305",
	codigoBarras: "7899665068400",
	nome: "KIT COZINHA NICIOLI ERVA DOCE 120 FJ/CHB",
	
  },
  {
	codigoReduzido: "565831",
	codigoBarras: "7899307521805",
	nome: "CANTINHO CAFE ARTELY VIENA CEDRO/OF WHT",
	
  },
  {
	codigoReduzido: "565839",
	codigoBarras: "7898713943959",
	nome: "CANTINHO CAFE PATRIMAR AURORA RIP CIN/OF",
	
  },
  {
	codigoReduzido: "570246",
	codigoBarras: "7899665061531",
	nome: "ARM AEREO MAD NICIOLI FIT 3P120 FJ/OF/CR",
	
  },
  {
	codigoReduzido: "570247",
	codigoBarras: "7908319904893",
	nome: "COZ MAD RONIPA CARM 4P 100%MDF AM/CHB",
	
  },
  {
	codigoReduzido: "571756",
	codigoBarras: "7894867973811",
	nome: "COZ POLIMAN SICILIA RIP10P1G C/B FJ/ACET",
	
  },
  {
	codigoReduzido: "571779",
	codigoBarras: "7894867970995",
	nome: "KIT MAD POLIMAN NEW LIVIA RIP 6P1G FJ/OF",
	
  },
  {
	codigoReduzido: "571810",
	codigoBarras: "7899665080327",
	nome: "BALCAO MAD NICIOLI MARIA FLOR 3P2G FJ/OF",
	
  },
  {
	codigoReduzido: "571811",
	codigoBarras: "7899665080310",
	nome: "COZ MAD NICIOLI MARIA FLOR 5P FJO/OFW",
	
  },
  {
	codigoReduzido: "571812",
	codigoBarras: "7899665071639",
	nome: "BALCAO MAD NICIOLI LEMON 2P1G FJ/OFWHITE",
	
  },
  {
	codigoReduzido: "571813",
	codigoBarras: "7899665079956",
	nome: "COZ MAD NICIOLI PAOLLA 8P YPE/OFF WHITE",
	
  },
  {
	codigoReduzido: "571815",
	codigoBarras: "7899665079970",
	nome: "BALCAO MAD NICIOLI PAOLLA 3P1G YPE/OFWHT",
	
  },
  {
	codigoReduzido: "571816",
	codigoBarras: "7899665071622",
	nome: "COZ MAD NICIOLI LEMON 8P FJO/OFF WHITE",
	
  },
  {
	codigoReduzido: "575027",
	codigoBarras: "7908100919983",
	nome: "COZ ATUALE RAVENA 10P1G 3D NAT OFWREF/B",
	
  },
  {
	codigoReduzido: "577338",
	codigoBarras: "7899665079949",
	nome: "KIT COZ NICIOLI TROPICAL FREI/FENDI 1,60",
	
  },
  {
	codigoReduzido: "579818",
	codigoBarras: "7908100922990",
	nome: "COZ MAD ATUALE SALINAS TOP 6P2G ACA/REFL",
	
  },
  {
	codigoReduzido: "579819",
	codigoBarras: "7908100923218",
	nome: "COZ MAD ATUALE FORTALEZA 7P2G ACAC/REFL",
	
  },
  {
	codigoReduzido: "585975",
	codigoBarras: "7899456013930",
	nome: "COZ TOPAZIO ALICE C/BALC 100MDF CIN/OFWT",
	
  },
  {
	codigoReduzido: "603923",
	codigoBarras: "7908273913825",
	nome: "FRUTEIRA ACOMIX JUMBO TAMPO GRANITO BRCO",
	
  },
  {
	codigoReduzido: "611759",
	codigoBarras: "7899665079987",
	nome: "BALCAO MAD NICIOLI PAOLLA 3P1G YPE/FENDY",
	
  },
  {
	codigoReduzido: "611761",
	codigoBarras: "7899665079963",
	nome: "COZ MAD NICIOLI PAOLLA 8P YPE/FENDY",
	
  },
  {
	codigoReduzido: "615652",
	codigoBarras: "7899665077167",
	nome: "COZ MAD NICIOLI LEMON 8P FREIJO/CHUMBO",
	
  },
  {
	codigoReduzido: "615655",
	codigoBarras: "7899665077174",
	nome: "BALC MAD NICIOLI LEMON 2P1G FREIJ/CHUMBO",
	
  },
  {
	codigoReduzido: "615662",
	codigoBarras: "7899665080532",
	nome: "BALC MAD NICIOLI FIT 1P1G P/COKTOP 5B OF",
	
  },
  {
	codigoReduzido: "615667",
	codigoBarras: "7899665079932",
	nome: "KIT COZ NICIOLI TROPICAL 160 7P2G FJO/VD",
	
  },
  {
	codigoReduzido: "615945",
	codigoBarras: "7895183123997",
	nome: "COZ MAD DEMOBILI PLENA 100MDF 10P3G NU",
	
  },
  {
	codigoReduzido: "616175",
	codigoBarras: "7894867802128",
	nome: "COZ MAD POLIMAN BARCELONA 11P2G FJ/OFCET",
	
  },
  {
	codigoReduzido: "616330",
	codigoBarras: "7908100926103",
	nome: "BALC MAD ATUALLE VIENA 3P2G NOG NAT/OFWH",
	
  },
  {
	codigoReduzido: "616339",
	codigoBarras: "7908100925472",
	nome: "COZ MAD ATUALLE VIENA 7P NOG NAT/OFWT",
	
  },
  {
	codigoReduzido: "616340",
	codigoBarras: "7908100924352",
	nome: "COZ ATUALLE RAVENA 10P1G NOG MADNAT OFWT",
	
  },
  {
    codigoReduzido: "616342",
	codigoBarras: "7908100926028",
	nome: "COZ ATUALLE VALENCIA 9P2G NOG MAD/NAT OF",
	
  },
  {
	codigoReduzido: "625814",
	codigoBarras: "7899665080006",
	nome: "COZ MAD NICIOLI MARIA FLOR 5P FRJO/VERDE",
	
  },
  {
	codigoReduzido: "625817",
	codigoBarras: "7899665080020",
	nome: "BALC MAD NICIOLI MARIA FLOR 3P2G FJ/VERD",
	
  },
  {
	codigoReduzido: "625945",
	codigoBarras: "7899456014579",
	nome: "COZ TOPAZIO DEBORA 7P2G C/BALC 100% MDF",
	
  },
  {
	codigoReduzido: "626001",
	codigoBarras: "7894867806256",
	nome: "KIT COZ MAD POLIMAN REBECA 7P2G FJO/GOLD",
	
  },
  {
	codigoReduzido: "629760",
	codigoBarras: "7899766223487",
	nome: "COZ NESHER REALEZA C/B 100MDF 5P3G GRAIG",
	
  },
  {
	codigoReduzido: "428572",
	codigoBarras: "7898148439645",
	nome: "CJ MESA CIPLAFE POEME 1,50X80 GRAN 6C PT",
	
  },
  {
	codigoReduzido: "428574",
	codigoBarras: "7898148432103",
	nome: "CJ MESA CIPLAFE POEME 1,20X75 GRAN 4C PT",
	
  },
  {
	codigoReduzido: "445786",
	codigoBarras: "7898691570178",
	nome: "CJ MESA UAI PARATI 1,40X75 6C GRAN PTA C",
	
  },
  {
	codigoReduzido: "480169",
	codigoBarras: "7908365515265",
	nome: "CJ MESA DJ MOV ARGO 136X90 4C CARV/PTO",
	
  },
  {
	codigoReduzido: "504132",
	codigoBarras: "7908003653212",
	nome: "CJ MESA CEL MOV BELLE 1,70X90 6C YPE/OF",
	
  },
  {
	codigoReduzido: "504562",
	codigoBarras: "7908365513131",
	nome: "CJ MESA DJ MOV ARGO 136X90 4C FRJO/OFWT",
	
  },
  {
	codigoReduzido: "522251",
	codigoBarras: "7908755800582",
	nome: "CJ MESA LJ MOV RIVIERA 1,80X90 6C C/CAP",
	
  },
  {
	codigoReduzido: "525567",
	codigoBarras: "7908042268194",
	nome: "CJ MESA NEWCEVAL VIT 135X135 6C 100%MDA",
	
  },
  {
	codigoReduzido: "537883",
	codigoBarras: "7908042273457",
	nome: "CJ MESA NEWCEVAL LECTUS120X804C 100%MDA",
	
  },
  {
	codigoReduzido: "537884",
	codigoBarras: "7908042273549",
	nome: "CJ MESA NEW CEVAL LECTUS 160X90 6C 100%M",
	
  },
  {
	codigoReduzido: "537968",
	codigoBarras: "7908003668056",
	nome: "CJ MESA CEL MOV PEQUIM 170X90 100%MD 6C",
	
  },
  {
	codigoReduzido: "537971",
	codigoBarras: "7908003668049",
	nome: "CJ MESA CEL MOV 1.20X90 CANCUN 4C P/ C/O",
	
  },
  {
	codigoReduzido: "541860",
	codigoBarras: "7909875751235",
	nome: "CJ MESA KAPPS GRAVIOLA170X90 6C MD FJ/BG",
	
  },
  {
	codigoReduzido: "542440",
	codigoBarras: "7908003670004",
	nome: "CJ MESA CEL MOV 1X0 REDON DUBAI 4C CI/OF",
	
  },
  {
	codigoReduzido: "544494",
	codigoBarras: "7908365535072",
	nome: "CJ MESA DJ MOV CELEST 160X90 6C OF V MAT",
	
  },
  {
	codigoReduzido: "544498",
	codigoBarras: "7908365535065",
	nome: "CJ MESA DJ MOV CELEST 160X90 6C OF/SAARA",
	
  },
  {
	codigoReduzido: "545389",
	codigoBarras: "7898148435319",
	nome: "CJ MESA CIPLAFE GABI 6C CHAMP LINH BEG",
	
  },
  {
	codigoReduzido: "558179",
	codigoBarras: "7898148438396",
	nome: "CJ MESA CIPLAFE ANA GR70X70 4C JC CRQ PT",
	
  },
  {
	codigoReduzido: "559414",
	codigoBarras: "7908365536550",
	nome: "CJ MESA DJ MOV CELESTE 120X90 4C O/SAARA",
	
  },
  {
	codigoReduzido: "571808",
	codigoBarras: "7908673093530",
	nome: "CJ MESA LOPAS ASTRID 160X80 6C RINZ/BG",
	
  },
  {
	codigoReduzido: "571809",
	codigoBarras: "7908673093455",
	nome: "CJ MESA LOPAS MOV CELEBR 90X90 4C MOS/CZ",
	
  },
  {
	codigoReduzido: "572509",
	codigoBarras: "7908042280493",
	nome: "MESA NEWCEVAL AUREA 160X90 100%MDF YPE/D",
	
  },
  {
	codigoReduzido: "575019",
	codigoBarras: "7908365538332",
	nome: "MESA DJ MOV MARINA 160X80 FJO/OFWHIT",
	
  },
  {
	codigoReduzido: "575701",
	codigoBarras: "7898148435913",
	nome: "MESA CIPLAFE FLEX 1,36X80 FJO PTO FOSCO",
	
  },
  {
	codigoReduzido: "579815",
	codigoBarras: "7908874301113",
	nome: "MESA TEXEIRA OMEGA 90X90 PROA PTO FOSCO",
	
  },
  {
	codigoReduzido: "580263",
	codigoBarras: "7908673093639",
	nome: "CJ MESA LOPAS CELEBR 120X80 4C AME/OFF",
	
  },
  {
	codigoReduzido: "582939",
	codigoBarras: "7898148435968",
	nome: "MESA CIPLAF FLEX 110X72 FJO PTO FOSCO",
	
  },
  {
    codigoReduzido: "582946",
	codigoBarras: "7898644078652",
	nome: "MESA ART PANTA IMPERATRIZ 160X90 MDF/NAT",
	
  },
  {
	codigoReduzido: "585972",
	codigoBarras: "7898644078843",
	nome: "MESA ART PANTA MALTA 100%MDF RED PTO/NAT",
	
  },
  {
	codigoReduzido: "587498",
	codigoBarras: "7898644076429",
	nome: "MESA ART PANTA BELLE MDF120X80 PTO/OFWH",
	
  },
  {
	codigoReduzido: "587506",
	codigoBarras: "7898644079529",
	nome: "MESA ART PANTA ESTRELA 120X80 PTO/NATURE",
	
  },
  {
	codigoReduzido: "587508",
	codigoBarras: "7898644079734",
	nome: "MESA ART PANTA BERLIM REDONDA 1X1 NATURE",
	
  },
  {
	codigoReduzido: "598440",
	codigoBarras: "7898643529568",
	nome: "MESA ART PANTA MALTA 1X1MDF RED PTO/OFW",
	
  },
  {
	codigoReduzido: "601914",
	codigoBarras: "7898643529575",
	nome: "MESA ART PANTA IMPERATRIZ 160X90 MDF/OFW",
	
  },
  {
	codigoReduzido: "604141",
	codigoBarras: "7893455122488",
	nome: "MESA CARRARO STELLAR PETRA ROSE",
	
  },
  {
	codigoReduzido: "604142",
	codigoBarras: "7893455111444",
	nome: "CADEIRA CARRARO TB ACO ROSE TEC AREIA",
	
  },
  {
	codigoReduzido: "604439",
	codigoBarras: "7898678480643",
	nome: "CJ MESA ALAMO ALICE 100MD 160X90 6C IB/O",
	
  },
  {
    codigoReduzido: "611756",
	codigoBarras: "7898643529780",
	nome: "MESA ART PANTA BERLIM 1M REDONDO OFF WHT",
	
  },
  {
	codigoReduzido: "611766",
	codigoBarras: "7898935869877",
	nome: "CJ MESA SONETTO ISA120X80 4C MAD MEL/OF",
	
  },
  {
	codigoReduzido: "611767",
	codigoBarras: "7898935869884",
	nome: "CJ MESA SONETTO ISA 160X80 6C MAD MEL/OF",
	
  },
  {
	codigoReduzido: "612962",
	codigoBarras: "7893455116562",
	nome: "CADEIRA CARRARO TB ACO GRAN TEC PTO",
	
  },
  {
	codigoReduzido: "612966",
	codigoBarras: "7893455144688",
	nome: "CADEIRA CARRARO TB ACO COUR TEC BBO DOU",
	
  },
  {
	codigoReduzido: "612967",
	codigoBarras: "7893455035115",
	nome: "MESA CARRARO TX RED 1X1 PETRA FRE/PTO",
	
  },
  {
	codigoReduzido: "616156",
	codigoBarras: "7908089829228",
	nome: "MESA DOBUE SANTIAGO 100%MDF136X136 D CI",
	
  },
  {
	codigoReduzido: "616164",
	codigoBarras: "7908089829150",
	nome: "CADEIRA DOBUE SANTIAGO 100%MDF CIN/PALHA",
	
  },
  {
	codigoReduzido: "616188",
	codigoBarras: "7908042285993",
	nome: "MESA NEW CEVAL SOFIA 2X1 CINAM/OFF WHITE",
	
  },
  {
	codigoReduzido: "617764",
	codigoBarras: "7908365547792",
	nome: "CJ MESA DJ MOV SOFIA 160X90 6C MAD CINZA",
	
  },
  {
	codigoReduzido: "617765",
	codigoBarras: "7908365547785",
	nome: "CJ MESA DJ MOV SOFIA 160X90 6C MAD OFBEG",
	
  },
  {
	codigoReduzido: "625936",
    codigoBarras: "7893455145739",
	nome: "MESA CARRARO EVORA BP 170X90 CARV DOUR",
	
  },
  {
	codigoReduzido: "625943",
	codigoBarras: "7898789570738",
	nome: "CADEIRA LOPAS BONNA AMEND CLEAN/BEGE",
	
  },
  {
	codigoReduzido: "625944",
	codigoBarras: "7908673090843",
	nome: "MESA LOPAS SINTONIA 160X80 AMEN/CLE/OFWT",
	
  },
  {
	codigoReduzido: "625949",
	codigoBarras: "7898776270092",
	nome: "MESA LOPAS TESSERA MAD 120X80 AME/CLE/OF",
	
  },
  {
	codigoReduzido: "625984",
	codigoBarras: "7908089831177",
	nome: "MESA DOBUE SANTIAGO 100%MDF 1X1CIN",
	
  },
  {
	codigoReduzido: "274447",
	codigoBarras: "7898604850564",
	nome: "TABUA PASSAR NOTAVEL CRIATIVA NEW BR",
	
  },
  {
	codigoReduzido: "442557",
	codigoBarras: "7908100903074",
	nome: "LIVREIRO ATUALE SAPIRANGA BRANCO/FOSCO",
	
  },
  {
	codigoReduzido: "453182",
	codigoBarras: "7898940437870",
	nome: "CADEIRA PLAST TOPPLAST S/B BISTRO BC",
	
  },
  {
	codigoReduzido: "453184",
	codigoBarras: "7898940437887",
	nome: "CADEIRA PLAST TOPPLAST S/B BISTRO VD",
	
  },
  {
	codigoReduzido: "453188",
	codigoBarras: "7898605410149",
	nome: "CADEIRA PLAST TOPPLAST S/B BISTRO PT",
	
  },
  {
	codigoReduzido: "453191",
	codigoBarras: "7898940437757",
	nome: "CADEIRA PLAST TOPPLAST C/B BC",
	
  },
  {
	codigoReduzido: "453192",
	codigoBarras: "7898940437849",
	nome: "CADEIRA PLAST TOPPLAST C/B VD",
	
  },
  {
	codigoReduzido: "453193",
	codigoBarras: "7898940437825",
	nome: "CADEIRA PLAST TOPPLAST C/B PT",
	
  },
  {
	codigoReduzido: "453194",
	codigoBarras: "7898940437191",
	nome: "MESA PLAST TOPPLAST BC",
	
  },
  {
	codigoReduzido: "453195",
	codigoBarras: "7898940437412",
	nome: "MESA PLAST TOPPLAST VD",
	
  },
  {
	codigoReduzido: "453196",
	codigoBarras: "7898940437276",
	nome: "MESA PLAST TOPPLAST PT",
	
  },
  {
	codigoReduzido: "460136",
	codigoBarras: "7898940437931",
	nome: "CADEIRA PLAST TOPPLAST S/B BISTRO VH",
	
  },
  {
	codigoReduzido: "460138",
	codigoBarras: "7898940437856",
	nome: "CADEIRA PLAST TOPPLAST C/B LILAS",
	
  },
  {
	codigoReduzido: "460140",
	codigoBarras: "7898940437900",
	nome: "CADEIRA PLAST TOPPLAST S/B BISTRO LILAS",
	
  },
  {
	codigoReduzido: "460141",
	codigoBarras: "7898940437207",
	nome: "MESA PLAST TOPPLAST VINHO",
	
  },
  {
	codigoReduzido: "460142",
	codigoBarras: "7898940437764",
	nome: "CADEIRA PLAST TOPPLAST C/B VH",
	
  },
  {
	codigoReduzido: "460144",
	codigoBarras: "7898940437429",
	nome: "MESA PLAST TOPPLAST LILAS",
	
  },
  {
	codigoReduzido: "476563",
	codigoBarras: "7898604857747",
	nome: "ARM MULT NOTAVEL NT4020 C/P CHAVE BRANCO",
	
  },
  {
	codigoReduzido: "476565",
	codigoBarras: "7898604858065",
	nome: "ARM MULT NOTAVEL NT4020 C/P CHAVE FRE/OF",
	
  },
  {
	codigoReduzido: "507207",
	codigoBarras: "7899250857952",
	nome: "MESA CABEC BECHARA CANCUN OF GAVETA NAT",
	
  },
  {
	codigoReduzido: "523169",
	codigoBarras: "7893779117788",
	nome: "ARM MULT MOVAL NEW IRIS C/P CAS",
	
  },
  {
	codigoReduzido: "523170",
	codigoBarras: "7893779115036",
	nome: "ARM MULT MOVAL NEW IRIS C/P BC",
	
  },
  {
	codigoReduzido: "524797",
	codigoBarras: "7908058110234",
	nome: "ARM MULT JOSAN MAX C/P1G CHAVE 2 EM 1 BC",
	
  },
  {
	codigoReduzido: "534935",
	codigoBarras: "7898605410736",
	nome: "BANQUETA PLAST TOPPLAST RATAN VERDE",
	
  },
  {
	codigoReduzido: "534936",
	codigoBarras: "7898605410705",
	nome: "BANQUETA PLAST TOPPLAST RATAN MARROM",
	
  },
  {
	codigoReduzido: "534937",
	codigoBarras: "7898605411320",
	nome: "BANQUETA PLAST TOPPLAST RATAN BRANCO",
	
  },
  {
	codigoReduzido: "534938",
	codigoBarras: "7898605410712",
	nome: "BANQUETA PLAST TOPPLAST RATAN PRETO",
	
  },
  {
	codigoReduzido: "538824",
	codigoBarras: "7899250857945",
	nome: "MESA CABEC BECHARA CANCUN NAT GAVETA OF",
	
  },
  {
	codigoReduzido: "544487",
	codigoBarras: "7898605411597",
	nome: "MESA PLAST TOPPLAST RETANGULA DEMONT BC",
	
  },
  {
	codigoReduzido: "544489",
	codigoBarras: "7898605411610",
	nome: "MESA PLAST TOPPLAST RETANGULA DEMONT PT",
	
  },
  {
	codigoReduzido: "544490",
	codigoBarras: "7898605411405",
	nome: "MESA PLAST TOPPLAST QUADRADA DESMONTA BC",
	
  },
  {
	codigoReduzido: "544491",
	codigoBarras: "7898605411436",
	nome: "MESA PLAST TOPPLAST QUADRADA DESMONTA PT",
	
  },
  {
	codigoReduzido: "580503",
	codigoBarras: "7896429103155",
	nome: "ESCADA UTIMIL ACO 5D",
	
  },
  {
	codigoReduzido: "580513",
	codigoBarras: "7896429102202",
	nome: "TABUA PASSAR UTIMIL BELLA EP220",
	
  },
  {
	codigoReduzido: "587477",
	codigoBarras: "7896429162244",
	nome: "TABUA PASSAR UTIMIL PASSE BEM PR224 CZ/",
	
  },
  {
	codigoReduzido: "587539",
	codigoBarras: "7898605411047",
	nome: "GAVETEIRO PLAST TOPPLAST RATAN 3G BRANCO",
	
  },
  {
	codigoReduzido: "587542",
	codigoBarras: "7898605410972",
	nome: "GAVETEIRO PLAST TOPPLAST RATAN 3G PRETO",
	
  },
  {
	codigoReduzido: "587544",
	codigoBarras: "7898605410996",
	nome: "GAVETEIRO PLAST TOPPLAST RATAN 3G MARROM",
	
  },
  {
	codigoReduzido: "587547",
	codigoBarras: "7898605411702",
	nome: "PRATELEIRA MODULAR MULT TOPPLAST TOP PT",
	
  },
  {
	codigoReduzido: "587548",
	codigoBarras: "7898605411023",
	nome: "CADEIRA PLAST TOPLAST MILLA INF AZUL",
	
  },
  {
	codigoReduzido: "587551",
	codigoBarras: "7898605410835",
	nome: "CADEIRA PLAST TOPPLAST MILLA INF ROSA",
	
  },
  {
	codigoReduzido: "587554",
	codigoBarras: "7898605410941",
	nome: "MESA PLAST TOPPLAST TOP INF AZUL",
	
  },
  {
	codigoReduzido: "587557",
	codigoBarras: "7898605410958",
	nome: "MESA PLAST TOPPLAST TOP INF ROSA",
	
  },
  {
	codigoReduzido: "592791",
	codigoBarras: "42882441915",
	nome: "CADEIRA AMBIPAR CORAL PRETA",
	
  },
  {
	codigoReduzido: "592796",
	codigoBarras: "42882442004",
	nome: "CADEIRA AMBIPAR ALLEGRA TERRACOTA",
	
  },
  {
	codigoReduzido: "592798",
	codigoBarras: "42882442011",
	nome: "CADEIRA AMBIPAR FOLHA TERRACOTA",
	
  },
  {
	codigoReduzido: "592805",
	codigoBarras: "42882441953",
	nome: "CADEIRA AMBIPAR ALLEGRA BEGE",
	
  },
  {
	codigoReduzido: "592809",
	codigoBarras: "42882441847",
	nome: "CADEIRA AMBIPAR ALLEGRA PRETO",
	
  },
  {
	codigoReduzido: "592812",
	codigoBarras: "42882441878",
	nome: "CADEIRA AMBIPAR FOLHA PRETA",
	
  },
  {
	codigoReduzido: "592816",
	codigoBarras: "42882441960",
	nome: "CADEIRA AMBIPAR CORAL TERRACOTA",
	
  },
  {
	codigoReduzido: "592818",
	codigoBarras: "42882441946",
	nome: "CADEIRA AMBIPAR CORAL BEGE",
	
  },
  {
	codigoReduzido: "599273",
	codigoBarras: "7898508273667",
	nome: "CADEIRA SUMAY BELLA NUDE",
	
  },
  {
	codigoReduzido: "599274",
	codigoBarras: "7898508272295",
	nome: "CADEIRA SUMAY BELLA PRETA",
	
  },
  {
	codigoReduzido: "599288",
	codigoBarras: "7898508273674",
	nome: "CADEIRA SUMAY BELLA TERRACOTA",
	
  },
  {
	codigoReduzido: "599294",
	codigoBarras: "7898508273681",
	nome: "CADEIRA SUMAY BELLA AMADEIRADO",
	
  },
  {
	codigoReduzido: "599333",
	codigoBarras: "631430534959",
	nome: "CADEIRA AMBIPAR FOLHA BEGE",
	
  },
  {
	codigoReduzido: "604429",
	codigoBarras: "7908058113280",
	nome: "ARM MULT JOSAN MAX 2P1G CHAVE 1EM1 C/OFW",
	
  },
  {
	codigoReduzido: "604433",
	codigoBarras: "7908058113273",
	nome: "ARM MULT JOSAN MAX 2P1G CHAVE 1EM1 CINAN",
	
  },
  {
	codigoReduzido: "614866",
	codigoBarras: "42882441885",
	nome: "CADEIRA ALLEGRA AMBIPAR VERDE AGUA",
	
  },
  {
	codigoReduzido: "614867",
	codigoBarras: "42882441892",
	nome: "CADEIRA AMBIPAR ALLEGRA VERMELHA",
	
  },
  {
	codigoReduzido: "627708",
	codigoBarras: "7893779143084",
	nome: "ARM MULT MOVAL NEW IRIS C/P FRE/OFF",
	
  },
  {
	codigoReduzido: "635059",
	codigoBarras: "7898745862754",
	nome: "MESA CABEC SAL KRATO CEDRO BASE OFF",
	
  },
  {
	codigoReduzido: "635065",
	codigoBarras: "7898745862761",
	nome: "MESA CABEC SAL KRATO OFF BASE CEDRO",
	
  },
  {
	codigoReduzido: "319383",
	codigoBarras: "319383",
	nome: "SOFA GLOBO CANTO TURIM+PUF 85 AZMAR",
	
  },
  {
	codigoReduzido: "388638",
	codigoBarras: "7898938609005",
	nome: "SOFA JW MONTE CARLO 3+2L VELUDO GRAF",
	
  },
  {
	codigoReduzido: "388678",
	codigoBarras: "7898938609029",
	nome: "SOFA JW MONTE CARLO 3+2L VELUDO CHOC",
	
  },
  {
	codigoReduzido: "469020",
	codigoBarras: "7898625022179",
	nome: "SOFA LINHARES RETRATIL RECL GRECIA AZUL",
	
  },
  {
	codigoReduzido: "469025",
	codigoBarras: "7898625022001",
	nome: "SOFA LINHARES RETRATIL RECL GRECIA MR",
	
  },
  {
	codigoReduzido: "476310",
	codigoBarras: "8000000345554",
	nome: "SOFA GLOBO LARISSA RETRATIL 3L 85 AZUL",
	
  },
  {
	codigoReduzido: "488444",
	codigoBarras: "8000000346209",
	nome: "SOFA GLOBO CANTO TURIM C/PUF 78 MARROM",
	
  },
  {
	codigoReduzido: "496716",
	codigoBarras: "496716",
	nome: "SOFA CIA ATLANTA CANTO CHOCOLATE",
    
  },
  {
	codigoReduzido: "504941",
	codigoBarras: "8000000357182",
	nome: "SOFA GLOBO CANTO SAFIRA C/PUF CHOCO",
	
  },
  {
	codigoReduzido: "504943",
	codigoBarras: "8000000357151",
	nome: "SOFA GLOBO CANTO SAFIRA C/PUF AZUL",
	
  },
  {
	codigoReduzido: "505129",
	codigoBarras: "7898592602121",
	nome: "SOFA TORONTO CANTO ATLANTICO CINZA",
	
  },
  {
	codigoReduzido: "514596",
	codigoBarras: "7899456011592",
	nome: "SOFA TOPAZIO CANTO TE229 MARROM",
	
  },
  {
	codigoReduzido: "522265",
	codigoBarras: "7899456012032",
	nome: "SOFA TOPAZIO RETRATIL RECL TE-232 MARROM",
	
  },
  {
	codigoReduzido: "524029",
	codigoBarras: "7898592602176",
	nome: "SOFA TORONTO CANTO ATLANTICO MARROM",
	
  },
  {
	codigoReduzido: "532123",
	codigoBarras: "532123",
	nome: "SOFA CIA MIAME 2L RETRATIL CINZA",
	
  },
  {
	codigoReduzido: "532128",
	codigoBarras: "532128",
	nome: "SOFA CIA MIAME 2L RETRATIL AZUL",
	
  },
  {
	codigoReduzido: "532138",
	codigoBarras: "532138",
	nome: "SOFA CIA MIAME 2L RETRATIL CHOCOLATE",
	
  },
  {
	codigoReduzido: "537028",
	codigoBarras: "7899456012353",
	nome: "SOFA TOPAZIO 3+1 PUF TE131 CHUMBO",
	
  },
  {
	codigoReduzido: "537267",
	codigoBarras: "7898592602275",
	nome: "SOFA TORONTO 2L+CHAISE MOSCOU MARROM",
	
  },
  {
	codigoReduzido: "537268",
	codigoBarras: "7898592602268",
	nome: "SOFA TORONTO 2L+CHAISE MOSCOU CINZA",
	
  },
  {
	codigoReduzido: "545578",
	codigoBarras: "40141952769",
	nome: "SOFA SPLUMASTER CANTO PARIS CHOC 5LUG",
	
  },
  {
	codigoReduzido: "545580",
	codigoBarras: "40141952776",
	nome: "SOFA SPLUMASTER CANTO PARIS CINZA 5L",
	
  },
  {
	codigoReduzido: "545583",
	codigoBarras: "40141952790",
	nome: "SOFA SPLUMASTER CANTO S M CHOC 7L",
	
  },
  {
	codigoReduzido: "545588",
	codigoBarras: "40141952806",
	nome: "SOFA SPLUMASTER CANTO S M CINZA 7L",
	
  },
  {
	codigoReduzido: "561383",
	codigoBarras: "8000000332783",
	nome: "SOFA GLOBO TEXAS CANTO C/PUF CINZA 79",
	
  },
  {
	codigoReduzido: "561401",
	codigoBarras: "8000000332790",
	nome: "SOFA GLOBO TEXAS CANTO C/PUF MARROM 80",
	
  },
  {
	codigoReduzido: "563943",
	codigoBarras: "563943",
	nome: "SOFA CIA ITALIA 2L RETRATIL RECLI CARAME",
	
  },
  {
	codigoReduzido: "563950",
	codigoBarras: "563950",
	nome: "SOFA CIA ITALIA 2L RETRATIL RECLI CINZA",
	
  },
  {
	codigoReduzido: "563951",
	codigoBarras: "563951",
	nome: "SOFA CIA ITALIA 2L RETRATIL RECLI MARROM",
	
  },
  {
	codigoReduzido: "586908",
	codigoBarras: "586908",
	nome: "SOFA GLOBO LARISSA 3L RET/REC 85 AZUL",
    
  },
  {
	codigoReduzido: "586917",
	codigoBarras: "586917",
	nome: "SOFA GLOBO LARISSA 3L RET/REC 80 MR",
	
  },
  {
	codigoReduzido: "586919",
	codigoBarras: "586919",
	nome: "SOFA GLOBO TEXAS CANTO C/PUF AZUL 85",
	
  },
  {
	codigoReduzido: "599224",
	codigoBarras: "7898592602619",
	nome: "SOFA TORONTO CANTO PUFF AMSTERDAM COBRE",
	
  },
  {
	codigoReduzido: "603907",
	codigoBarras: "7899456014319",
	nome: "SOFA TOPAZIO BELMONTE 2L+CHA RECLI CARAM",
	
  },
  {
	codigoReduzido: "603913",
	codigoBarras: "7899456014302",
	nome: "SOFA TOPAZIO BELMONTE 2L+CHA RECLI CUMB",
	
  },
  {
	codigoReduzido: "603916",
	codigoBarras: "7899456014296",
	nome: "SOFA TOPAZIO RETRATIL RECL TE-232 GRAFIT",
	
  },
  {
	codigoReduzido: "604331",
	codigoBarras: "7899456014333",
	nome: "SOFA TOPAZIO RIO REAL 3+2 C/CH MARROM",
	
  },
  {
	codigoReduzido: "604335",
	codigoBarras: "7899456014326",
	nome: "SOFA TOPAZIO RIO REAL 3+2 C/CH GRAFITE",
	
  },
  {
	codigoReduzido: "612257",
	codigoBarras: "7898592602671",
	nome: "SOFA TORONTO COLONIA 2L BEGE",
	
  },
  {
	codigoReduzido: "612742",
	codigoBarras: "7899542500658",
	nome: "SOFA TROVATTO TUNISIA CANTO C/PUF CHUMBO",
	
  },
  {
	codigoReduzido: "613202",
	codigoBarras: "7899456014678",
	nome: "SOFA TOPAZIO PALAZZO C/CHAIS+PUFF MARROM",
	
  },
  {
	codigoReduzido: "613250",
    codigoBarras: "7898592602695",
	nome: "SOFA TORONTO CANTO PUFF BOLONHA ROSE",
	
  },
  {
	codigoReduzido: "614186",
	codigoBarras: "7908596620479",
	nome: "SOFA ORTONORTE PARMA RET/REC CHOCOLATE",
	
  },
  {
	codigoReduzido: "614191",
	codigoBarras: "7908596620486",
	nome: "SOFA ORTONORTE DANTE RET/REC GRAFITE",
	
  },
  {
	codigoReduzido: "614268",
	codigoBarras: "7898592602688",
	nome: "SOFA TORONTO CANTO PUFF BOLONHA BEGE",
	
  },
  {
	codigoReduzido: "626947",
	codigoBarras: "7899456015132",
	nome: "SOFA TOPAZIO ATINS RETRATIL RECL LINHO",
	
  },
  {
	codigoReduzido: "628431",
	codigoBarras: "7893530098981",
	nome: "SOFA M ESTRELA RETRATIL RECL ARIEL GRAF",
	
  },
  {
	codigoReduzido: "628438",
	codigoBarras: "7893530098998",
	nome: "SOFA M ESTRELA RETRATIL RECL ARIZONA CAS",
	
  },
  {
	codigoReduzido: "629174",
	codigoBarras: "618231162406",
	nome: "SOFA SPLUMASTER CANTO PARIS VERM 5L",
	
  },
  {
	codigoReduzido: "630684",
	codigoBarras: "8000000358004",
	nome: "SOFA GLOBO CANTO CLASSIC C/PUF CINZA",
	
  },
  {
	codigoReduzido: "630685",
	codigoBarras: "8000000358028",
	nome: "SOFA GLOBO CANTO CLASSIC C/PUF MARROM",
	
  },
  {
	codigoReduzido: "630687",
	codigoBarras: "8000000358035",
	nome: "SOFA GLOBO ITALIA RETRATIL RECLI MARROM",
	
  },
  {
	codigoReduzido: "635466",
	codigoBarras: "7898592602732",
	nome: "SOFA TORONTO 2L+CHAISE CANADA BEGE",
	
  },
  {
	codigoReduzido: "415583",
	codigoBarras: "7898571756531",
	nome: "PAINEL P/TV LUKALIAM INTENSE OFF/DAMASCO",
	
  },
  {
	codigoReduzido: "453970",
	codigoBarras: "7899578816273",
	nome: "BANCADA FRADE MOV PRIME 3P OFFW/MATE",
	
  },
  {
	codigoReduzido: "477685",
	codigoBarras: "7908547700007",
	nome: "PAINEL P/TV PERMOBILI DUNAS 1,35 OFW/NAT",
	
  },
  {
	codigoReduzido: "481113",
	codigoBarras: "7898571759280",
	nome: "PAINEL P/TV LUKALIAM INVICTUS OFW/MADERO",
	
  },
  {
	codigoReduzido: "504266",
	codigoBarras: "7908365520986",
	nome: "BANCADA DJ MOV BRISTOL FREIJO/OFFW",
	
  },
  {
	codigoReduzido: "505135",
	codigoBarras: "7908100913592",
	nome: "BANCADA ATUALE ROMA CANELATO/OFFW",
	
  },
  {
	codigoReduzido: "505136",
	codigoBarras: "7898639239594",
	nome: "BANCADA ATUALE RIO JANEIRO NATURE/OFFW",
	
  },
  {
	codigoReduzido: "505956",
	codigoBarras: "7898571750249",
	nome: "PAINEL P/TV LUKALIAM EUROPA OFFW",
	
  },
  {
	codigoReduzido: "508819",
	codigoBarras: "7899630664880",
	nome: "RACK C/PAINEL CAEMMUN OSCAR 1,80 BUR/OFW",
	
  },
  {
	codigoReduzido: "525530",
	codigoBarras: "7908547703862",
	nome: "PAINEL P/TV PERMOBILI VALENCIA 160 NT/OF",
	
  },
  {
	codigoReduzido: "528720",
	codigoBarras: "7898440666671",
	nome: "BANCADA HB MOV BRIZ 1.8 OFF WHITE/CINA",
	
  },
  {
	codigoReduzido: "534974",
	codigoBarras: "7898440666213",
	nome: "PAINEL TV HB MOV LETS 1,60 OFF/CIN",
	
  },
  {
	codigoReduzido: "535079",
	codigoBarras: "7899578822939",
	nome: "BANCADA FRADE MOV FLORENCA OFF/MATE",
	
  },
  {
	codigoReduzido: "537384",
	codigoBarras: "7899611242915",
	nome: "ESTANTE HOME VALDEMOVEIS SANTIAGO CIN/OF",
	
  },
  {
	codigoReduzido: "537838",
	codigoBarras: "7899630669694",
	nome: "PAINEL P/TV CAEMMUN ARTHUS FREIJO/OFF",
	
  },
  {
	codigoReduzido: "538455",
	codigoBarras: "7908547704821",
	nome: "PAINEL P/TV PERMOBI VALENCIA PLUS OF/NAT",
	
  },
  {
	codigoReduzido: "540045",
	codigoBarras: "7899578825596",
	nome: "BANCADA FRADE MOV FLORENCA 2M OFF/MATE",
	
  },
  {
	codigoReduzido: "540083",
	codigoBarras: "7909350130258",
	nome: "PAINEL P/TV MOBLER TRETON CINA/PEROLA",
	
  },
  {
    codigoReduzido: "540095",
	codigoBarras: "7909350130074",
	nome: "BANCADA MOBLER MONTANA PEROLA/CINA",
	
  },
  {
	codigoReduzido: "540104",
	codigoBarras: "7909350110175",
	nome: "BANCADA MOBLER ORLANDO CINA/OFF",
	
  },
  {
	codigoReduzido: "540106",
	codigoBarras: "7899762749967",
	nome: "APARADOR MADETEC ESTORIL CINA/OFFW",
	
  },
  {
	codigoReduzido: "546050",
	codigoBarras: "7899307521720",
	nome: "PAINEL P/TV ARTELY PRESENCE CINA/OFW",
	
  },
  {
	codigoReduzido: "546052",
	codigoBarras: "7899307522147",
	nome: "BANCADA ARTELY CHARLOTTE CINA/OFW",
	
  },
  {
	codigoReduzido: "548023",
	codigoBarras: "7908365530008",
	nome: "PAINEL DJ MOV MILA CEDRO/BALI",
	
  },
  {
	codigoReduzido: "556000",
	codigoBarras: "7899762749943",
	nome: "CRISTALEIRA MADETEC MARINA CINA/OFFW",
	
  },
  {
	codigoReduzido: "567885",
	codigoBarras: "7908365537373",
	nome: "ESTANTE HOME DJ MOV HENRY BALI/CEDRO",
	
  },
  {
	codigoReduzido: "567886",
	codigoBarras: "7908365534389",
	nome: "PAINEL DJ MOV TOM FREIJO/OFFW",
	
  },
  {
	codigoReduzido: "567934",
	codigoBarras: "7908365529842",
	nome: "RACK C/PAINEL DJ MOV LUME FREIJO/OFFW",
	
  },
  {
	codigoReduzido: "572138",
	codigoBarras: "7909350162150",
	nome: "ESTANTE HOME MOBLER GUAIBA OFW/AMENDOA",
	
  },
  {
	codigoReduzido: "572140",
	codigoBarras: "7909350162105",
	nome: "ESTANTE HOME MOBLER DIAMANTINA AMEND/OFW",
	
  },
  {
	codigoReduzido: "572510",
	codigoBarras: "7899630676975",
	nome: "PAINEL P/TV+RACK CAEMMUN MONDRIAN OF/FRE",
	
  },
  {
	codigoReduzido: "572514",
	codigoBarras: "7899630676265",
	nome: "PAINEL P/TV CAEMMUN VENUS 1.80 OF/FREIJO",
	
  },
  {
	codigoReduzido: "574666",
	codigoBarras: "7899250855699",
	nome: "BANCADA BECHARA FLORENCA OFFW/NATURE",
	
  },
  {
	codigoReduzido: "574667",
	codigoBarras: "7899250862123",
	nome: "PAINEL P/TV BECHARA IPANEMA NATURE/OFF",
	
  },
  {
	codigoReduzido: "585793",
	codigoBarras: "7898440664431",
	nome: "BANCADA HB GRACI 1.80 CIN/OFF W",
	
  },
  {
	codigoReduzido: "603924",
	codigoBarras: "7898440677332",
	nome: "PAINEL P/TV HB MOV GALAX CINA/OFFW",
	
  },
  {
	codigoReduzido: "606120",
	codigoBarras: "7908365533795",
	nome: "PAINEL DJ MOV RAVI CEDRO/BALI",
	
  },
  {
	codigoReduzido: "614171",
	codigoBarras: "7899762752073",
	nome: "PAINEL P/TV MADETEC AURORA CINA/OFFW",
	
  },
  {
	codigoReduzido: "614488",
	codigoBarras: "7909350192836",
	nome: "BANCADA MOBLER FRANCA CANELA/OFFW",
	
  },
  {
	codigoReduzido: "614489",
	codigoBarras: "7909350192867",
	nome: "BANCADA MOBLER DIADEMA OFFW/CANELA",
	
  },
  {
	codigoReduzido: "614492",
	codigoBarras: "7909350191525",
	nome: "BANCADA MOBLER DOURADOS OFFW/CANELA",
	
  },
  {
	codigoReduzido: "614494",
	codigoBarras: "7909350192775",
	nome: "BANCADA MOBLER CAMPINAS OFFW/CANELA",
	
  },
  {
	codigoReduzido: "614896",
	codigoBarras: "7898440678773",
	nome: "BANCADA HB MOV ELARA 2.00 OFFW/CINA",
	
  },
  {
	codigoReduzido: "614897",
	codigoBarras: "7898440678513",
	nome: "PAINEL P/TV HB MOV EVO OFFW/CINA",
	
  },
  {
	codigoReduzido: "615651",
	codigoBarras: "7908042256269",
	nome: "CRISTALEIRA NEW CEVAL VICENZA YPE/OFF",
	
  },
  {
	codigoReduzido: "615654",
	codigoBarras: "7908042279282",
	nome: "APARADOR NEW CEVAL SERENA OFF/YPE",
	
  },
  {
	codigoReduzido: "626603",
	codigoBarras: "7908100925878",
	nome: "RACK C/PAINEL ATUALE NAPOLES NOG/NATURA",
	
  },
  {
	codigoReduzido: "547631",
	codigoBarras: "7909350130081",
	nome: "RACK MOBLER MONTANA 1,88 PRL/CAR",
	
  },
  {
	codigoReduzido: "195856",
	codigoBarras: "7899722039213",
	nome: "G ROUPA ATUALE INF TRENTO 2P2G BC/AZ",
	
  },
  {
	codigoReduzido: "353869",
	codigoBarras: "7899581815027",
	nome: "G ROUPA GELIUS CASA 2P2G BC/PINKPLOC",
	
  },
  {
	codigoReduzido: "364775",
	codigoBarras: "7898441945614",
	nome: "G ROUPA CAROLINA INF ARIEL 3P2G BCO",
	
  },
  {
	codigoReduzido: "442753",
	codigoBarras: "7908100901957",
	nome: "G ROUP ATUALLE INF 2P2G TRENTO MAD ROSA",
	
  },
  {
	codigoReduzido: "454516",
	codigoBarras: "7899585127508",
	nome: "G ROUPA EUROPA ZURIQUE 1P MDF/OF",
	
  },
  {
	codigoReduzido: "465110",
	codigoBarras: "7908100910102",
	nome: "G ROUP ATUALE VITORIA 5P4G E/P CANRU/OF",
	
  },
  {
	codigoReduzido: "476928",
	codigoBarras: "7898574588948",
	nome: "G ROUPA ACP HELOISA PRIME 2PC MDF BRANCO",
	
  },
  {
	codigoReduzido: "479281",
	codigoBarras: "7908256704235",
	nome: "G ROUPA VISAO 4P3G ILHEUS CAP PE/E MA/OF",
	
  },
  {
	codigoReduzido: "479287",
	codigoBarras: "7908256704419",
	nome: "G ROUPA VISAO 6P3G TOLEDO PE/ES MA/OF",
	
  },
  {
	codigoReduzido: "479299",
	codigoBarras: "7908256704136",
	nome: "G ROUPA VISAO BOGOTA 6P2G PES/ES MAR/OF",
	
  },
  {
	codigoReduzido: "505753",
	codigoBarras: "8002200064303",
	nome: "G ROUPA CAEMMUN APOLLO 6P4G ES/PE BUR/OF",
	
  },
  {
	codigoReduzido: "505982",
	codigoBarras: "7908567804259",
	nome: "G ROUPA TCIL AMSTERDAM 4P2G ES/PE CIN/OF",
	
  },
  {
	codigoReduzido: "505985",
	codigoBarras: "7899585144215",
	nome: "G ROUPA EUROPA POTENTE 6P6G MDF P/E P/OF",
	
  },
  {
	codigoReduzido: "522973",
	codigoBarras: "7890022173461",
	nome: "G ROUPA HENN BRIZ353 2P2G P/E FLEX JE/VD",
	
  },
  {
	codigoReduzido: "523152",
	codigoBarras: "7899630667959",
	nome: "G ROUPA CAEMMUN CLAPTON 4P3G PE/ES ME/CA",
	
  },
  {
	codigoReduzido: "523167",
	codigoBarras: "7893779139087",
	nome: "G ROUPA MOVAL ELDORADO 5P3G ES/PE FRE/CZ",
	
  },
  {
	codigoReduzido: "524800",
	codigoBarras: "7894867965939",
	nome: "G ROUPA POLIMAN LONDRES 6P2G P/E RIPA/OF",
	
  },
  {
	codigoReduzido: "525565",
	codigoBarras: "7908567807250",
	nome: "G ROUPA TCIL CHICAGO 3P9G ES/PE CINA/OF",
	
  },
  {
	codigoReduzido: "527553",
	codigoBarras: "7899630665665",
	nome: "G ROUPA CAEMMUN SANTIAGO 3P2G 1,90 FLEX",
	
  },
  {
	codigoReduzido: "537558",
	codigoBarras: "7899630669496",
	nome: "G ROUPA CAEMMUN QUINTUS 6P6G MDF FRE/OFF",
	
  },
  {
	codigoReduzido: "538829",
	codigoBarras: "7898574583486",
	nome: "G ROUPA ACP DEBORA 6P3G MDFPE/ES CINA/OF",
	
  },
  {
	codigoReduzido: "546043",
	codigoBarras: "7908241621325",
	nome: "G ROUPA EUROPA LUGANO 1P4G MDF CPE/E OFW",
	
  },
  {
	codigoReduzido: "546046",
	codigoBarras: "7908241621301",
	nome: "G ROUPA MADEMARCS ATLANTA 2P MDF BRANCO",
	
  },
  {
	codigoReduzido: "546048",
	codigoBarras: "7908241621318",
	nome: "G ROUPA MADEMARCS ATLANTA 2P MDF PEROBA",
	
  },
  {
	codigoReduzido: "546049",
	codigoBarras: "7908241612521",
	nome: "G ROUPA MADEMARCS ALBA 6P4G ES MDF PE/OF",
	
  },
  {
	codigoReduzido: "546051",
	codigoBarras: "7899581830457",
	nome: "G ROUPA GELIUS DIAMANTE 5P3G E/PE NAT/OF",
	
  },
  {
	codigoReduzido: "546061",
	codigoBarras: "7908058109832",
	nome: "G ROUPA JOSAN SAFIRA 6P3G PE/ES CAM/OFWH",
	
  },
  {
	codigoReduzido: "547134",
	codigoBarras: "7898604858164",
	nome: "G ROUPA NOTAVEL ESTRELA NT5170 E/P FR/OF",
	
  },
  {
	codigoReduzido: "547135",
	codigoBarras: "7908687504848",
	nome: "G ROUPA S ANDIRA NAPOLI 8P4G PE/E JAT/AR",
	
  },
  {
	codigoReduzido: "547136",
	codigoBarras: "7895183107874",
	nome: "G ROUPA DEMOBILE MOEMA 3P2G P/ES AM/TOU",
	
  },
  {
	codigoReduzido: "550834",
	codigoBarras: "7908709104063",
	nome: "G ROUPA GENIALFLEX BERNA 7P2G P/E FRE/OF",
	
  },
  {
	codigoReduzido: "561019",
	codigoBarras: "7893779141035",
	nome: "G ROUPA MOVAL FLORIDA 8P4G ES/P FREI/OFW",
	
  },
  {
	codigoReduzido: "561021",
	codigoBarras: "7893779140458",
	nome: "G ROUPA MOVAL VALENCA 6P2G ES/PE FRE/OFW",
	
  },
  {
	codigoReduzido: "561029",
	codigoBarras: "7893779140557",
	nome: "G ROUPA MOVAL ELDORADO 5P3G ES/PE FRE/OF",
	
  },
  {
	codigoReduzido: "569888",
	codigoBarras: "7899456012643",
	nome: "G ROUPA TOPAZ ABDON 6P4G P/E MDF CINA/OF",
	
  },
  {
	codigoReduzido: "569889",
	codigoBarras: "7899456011899",
	nome: "G ROUPA TOPAZ MATEUS 6P4G P/E MDF CIN/OF",
	
  },
  {
	codigoReduzido: "569890",
	codigoBarras: "7899456011738",
	nome: "G ROUPA TOPAZ JOSIAS 6P6G P/E MDF CIN/OF",
	
  },
  {
	codigoReduzido: "573649",
    codigoBarras: "7895183113851",
	nome: "G ROUPA DEMOBILE OPERA 6P4G P/E MDF CI/O",
	
  },
  {
	codigoReduzido: "573650",
	codigoBarras: "7895183108802",
	nome: "G ROUPA DEMOBILE GIARDINO 6P4G P/E AM/NU",
	
  },
  {
    codigoReduzido: "573834",
	codigoBarras: "7899630676555",
	nome: "G ROUPA CAEMMUN EDEN 6P2G ES/PE FRE/OFW",
	
  },
  {
	codigoReduzido: "574679",
	codigoBarras: "7908100922242",
	nome: "G ROUPA ATUALE SAO PAULO 6P3G P/E AC/REF",
	
  },
  {
	codigoReduzido: "574681",
	codigoBarras: "7899001731425",
	nome: "G ROUPA MAXEL HOLANDA MDF 6P2G P/E CI/OF",
	
  },
  {
	codigoReduzido: "577668",
	codigoBarras: "7908100922273",
	nome: "G ROUP ATUALE VITORIA 5P4G E/P ACA/REFL",
	
  },
  {
	codigoReduzido: "579850",
	codigoBarras: "7898604859864",
	nome: "G ROUPA NOTAVEL ESTRELA NT6020 E/P FR/OF",
	
  },
  {
	codigoReduzido: "579851",
	codigoBarras: "7908241624302",
	nome: "G ROUP MADEMARCS ALBA 6P4G P/E MDF PE/OF",
	
  },
  {
	codigoReduzido: "580252",
	codigoBarras: "7908100922167",
	nome: "G ROUPA ATUALE FORTAL 4P2G ACAC/REFL",
	
  },
  {
	codigoReduzido: "580255",
	codigoBarras: "7908100922143",
	nome: "G ROUPA ATUALE FORTAL 6P2G ACAC/REFL",
	
  },
  {
	codigoReduzido: "586420",
	codigoBarras: "7893779142094",
	nome: "G ROUPA MOVAL ALASCA 10P4G ES/PE FRE/OF",
	
  },
  {
	codigoReduzido: "586998",
	codigoBarras: "7908100917330",
	nome: "G ROUPA ATUALE CAPELINHA 4P2G ACAC/REFLE",
	
  },
  {
	codigoReduzido: "586999",
	codigoBarras: "7898776274908",
	nome: "G ROUPA LOPAS MILAO 3P3G E/P AMED/OFFW",
	
  },
  {
	codigoReduzido: "587000",
	codigoBarras: "7898776274977",
	nome: "G ROUPA LOPAS ZURIQUE 8P4G E/P AMED/OFFW",
	
  },
  {
	codigoReduzido: "587002",
	codigoBarras: "7908100923492",
	nome: "G ROUPA ATUALLE MARANHAO 8P4G P/E ACA/RE",
	
  },
  {
	codigoReduzido: "587472",
	codigoBarras: "7908567810717",
	nome: "G ROUPA TCIL LAGOS 6P4G ES/PE CIN/OF",
	
  },
  {
	codigoReduzido: "588574",
	codigoBarras: "7908567812698",
	nome: "G ROUPA TCIL GUARANI 6P4G ES/PE CIN/OF",
	
  },
  {
	codigoReduzido: "599336",
	codigoBarras: "7898776273970",
	nome: "G ROUPA LOPAS SANDIEGO 6P2G E/P AMEN/OFW",
	
  },
  {
	codigoReduzido: "611912",
	codigoBarras: "7908100924765",
	nome: "G ROUPA ATUALE CONDOR 3P2G ESP/PE NOG",
	
  },
  {
	codigoReduzido: "611954",
	codigoBarras: "7895183122259",
	nome: "G ROUPA DEMOBILE DOMO 4P4G PE/ES CIN/OFF",
	
  },
  {
    codigoReduzido: "611959",
	codigoBarras: "7895183121702",
	nome: "G ROUPA DEMOBILE GUARUJA 6P4G CIN/OFF",
	
  },
  {
	codigoReduzido: "616325",
	codigoBarras: "7895183114230",
	nome: "G ROUPA DEMOBILE RIVA 2P4G PES/ESP FLEX",
	
  },
  {
	codigoReduzido: "616328",
	codigoBarras: "7893779142056",
	nome: "G ROUPA MOVAL MALTA 6P2G+SAP E/PE FRE/OF",
	
  },
  {
	codigoReduzido: "616385",
	codigoBarras: "7908100925861",
	nome: "G ROUPA ATUALE DAKOTA 6P4G MDF P/E AC/RE",
	
  },
  {
	codigoReduzido: "625034",
	codigoBarras: "7899001736390",
	nome: "G ROUPA MAXEL 12K 6P4G PES E ESP CIN/OF",
	
  },
  {
	codigoReduzido: "628680",
	codigoBarras: "7908058115154",
	nome: "G ROUPA JOSAN NORONHA 4P2G PE/ES CIN/OFF",
	
  },
  {
	codigoReduzido: "632945",
	codigoBarras: "7898574583721",
	nome: "G ROUPA ACP DEBORA 6P9G MDFPE/ES CINA/OF",
	
  },
  {
	codigoReduzido: "381055",
	codigoBarras: "7898604854135",
	nome: "ARM MULT P/ESC NOTAVEL 2P BC",
	
  },
  {
	codigoReduzido: "415105",
	codigoBarras: "7898604856474",
	nome: "ESCRIV P/COMP NOTAVEL OFFICE NOG/TREND",
	
  },
  {
	codigoReduzido: "415567",
	codigoBarras: "7898639231130",
	nome: "LIVREIRO ATUALE SAPIRANGA AMAR/RUST",
	
  },
  {
	codigoReduzido: "415572",
	codigoBarras: "7898639231147",
	nome: "LIVREIRO ATUALE SAPIRANGA TURQUESA/RUST",
	
  },
  {
	codigoReduzido: "418633",
	codigoBarras: "7899307516672",
	nome: "MESA P/ESC ARTELY COOLER PINHO",
	
  },
  {
	codigoReduzido: "442556",
	codigoBarras: "7908100908666",
	nome: "LIVREIRO ATUALE SAPIRANGA OF WHITE",
	
  },
  {
	codigoReduzido: "444651",
	codigoBarras: "7908100908673",
	nome: "LIVREIRO ATUALE SAPIRANGA ROSA BRILHO",
	
  },
  {
	codigoReduzido: "448501",
	codigoBarras: "7898604856443",
	nome: "ARM MULT P/ESC NOTAVEL 2P NOGAL TREND",
	
  },
  {
	codigoReduzido: "452630",
	codigoBarras: "7898604855958",
	nome: "ESCRIV P/COMP NOTAVEL NT2010BC ROSA FLX",
	
  },
  {
	codigoReduzido: "480513",
	codigoBarras: "7898644073572",
	nome: "ESCRIV P/COMP ARTPANTA PT/CANERUST",
	
  },
  {
	codigoReduzido: "481398",
	codigoBarras: "7898066669902",
	nome: "POLT GIRAT CAVALETTI 38001 PRETO",
	
  },
  {
	codigoReduzido: "505742",
	codigoBarras: "7899307520655",
	nome: "ESCRIV P/COMP ARTELY CANNES CEDRO",
	
  },
  {
	codigoReduzido: "541770",
	codigoBarras: "7899896300492",
	nome: "CADEIRA POL GIR FRATINI TOKYO PRESID PTO",
	
  },
  {
	codigoReduzido: "544500",
	codigoBarras: "7899896316660",
	nome: "CADEIRA POL GIR FRATINI MANCHESTER DR PT",
	
  },
  {
	codigoReduzido: "546057",
	codigoBarras: "7899307520778",
	nome: "ESCRIV P/COMP ARTELY SOFIA OFFWHIT/CEDRO",
	
  },
  {
	codigoReduzido: "548598",
	codigoBarras: "7898713941641",
	nome: "ESCRIV P/COMP PATRIMAR SPACE CINAMOMO",
	
  },
  {
	codigoReduzido: "548601",
	codigoBarras: "7898713941634",
	nome: "ESCRIV P/COMP PATRIMAR SPACE BRANC/CINA",
	
  },
  {
	codigoReduzido: "548602",
	codigoBarras: "7898713941610",
	nome: "ESCRIV P/COMP PATRIMAR MILLION CINAMOMO",
	
  },
  {
	codigoReduzido: "548604",
	codigoBarras: "7898713941603",
	nome: "ESCRIV P/COMP PATRIMAR MILLION BC/CINA",
	
  },
  {
	codigoReduzido: "548605",
	codigoBarras: "7898713944024",
	nome: "ESCRIV P/ COMP PATRIMAR ENCANTO CINA",
	
  },
  {
	codigoReduzido: "548606",
	codigoBarras: "7898713941009",
	nome: "ESCRIV P/COMP PATRIMAR PRISM OF/CINAMOMO",
	
  },
  {
	codigoReduzido: "548607",
	codigoBarras: "7898713944048",
	nome: "ARM MULT P/ESC PATRIMAR ENCANTO 2P CINA",
	
  },
  {
	codigoReduzido: "563051",
	codigoBarras: "7898604859789",
	nome: "ARM MULT P/ESC NOTAVEL 2P C/CHAVE FREIJO",
	
  },
  {
	codigoReduzido: "563052",
	codigoBarras: "7898604859758",
	nome: "ESCRIV P/COMP NOTAVEL OFFICE NT 51015 FR",
	
  },
  {
	codigoReduzido: "626228",
	codigoBarras: "7908100927230",
	nome: "MESA P/ESC ATUALLE STILLUS 1G OF/NOGMAD",
	
  },
  {
	codigoReduzido: "504595",
	codigoBarras: "7908414438521",
	nome: "TABLET MULT NB382 7P KID PAD 3G 32GB AZ",
	
  },
  {
	codigoReduzido: "545566",
	codigoBarras: "7908685679678",
	nome: "TABLET MULT NB418 PRINCESA WIFI 4GB 64GB",
	
  },
  {
	codigoReduzido: "545568",
	codigoBarras: "7908685679623",
	nome: "TABLET MULT NB413 MICKEY WIFI 4GB 64GB",
	
  },
  {
	codigoReduzido: "547363",
	codigoBarras: "7908068807254",
	nome: "TABLET POSIT T780SG SPIDEY + 2GB 64GB PT",
	
  },
  {
	codigoReduzido: "493498",
	codigoBarras: "618341526143",
	nome: "CLIMATIZ AR ZELLOX ZLX-70 MASTER 70L CZ",
	
  },
  {
	codigoReduzido: "606719",
	codigoBarras: "7898508272714",
	nome: "CLIMATIZ AR SUMAY SM-CP70L 70L BR",
	
  },
  {
	codigoReduzido: "614714",
	codigoBarras: "7898508273537",
	nome: "CLIMATIZ AR SUMAY SM-CP55L 55L BR",
	
  },
  {
	codigoReduzido: "325592",
	codigoBarras: "7899882305838",
	nome: "LIQUID MONDIAL L900FR 5V 900W VM",
	
  },
  {
	codigoReduzido: "372747",
	codigoBarras: "7899882305814",
	nome: "LIQUID MONDIAL L-900FB 5V 900W PT",
	
  },
  {
	codigoReduzido: "373739",
	codigoBarras: "7899466421480",
	nome: "LIQUID BRITANIA DIAM 800 4V PT",
	
  },
  {
	codigoReduzido: "377122",
	codigoBarras: "8710103885771",
	nome: "LIQUID WALITA RI2110 2V 550W BR",
	
  },
  {
	codigoReduzido: "377135",
	codigoBarras: "8710103908029",
	nome: "LIQUID WALITA RI2110/40 2V 550W VM",
	
  },
  {
	codigoReduzido: "416267",
	codigoBarras: "7899882308952",
	nome: "LIQUID MONDIAL L-99FB 2,2L 3V 550W PT",
	
  },
  {
	codigoReduzido: "442069",
	codigoBarras: "7899882311891",
	nome: "LIQUID MONDIAL L-550B 2V PT 220V",
	
  },
  {
	codigoReduzido: "457724",
	codigoBarras: "7898615988546",
	nome: "LIQUID OSTER OLIQ610 15V 1400W 3,2L PT",
	
  },
  {
	codigoReduzido: "514970",
	codigoBarras: "7896443139697",
	nome: "LIQUID MALLORY FAST MIX 2V PRETO 220V",
	
  },
  {
    codigoReduzido: "523802",
	codigoBarras: "7899963910456",
	nome: "LIQUID PHILCO PLQ2100PI 1400W 12V 220V",
	
  },
  {
	codigoReduzido: "539879",
	codigoBarras: "7896443136603",
	nome: "LIQUID MALLORY TAURUS1000 900 PT 220V",
	
  },
  {
	codigoReduzido: "545804",
	codigoBarras: "7899882317190",
	nome: "LIQUID MONDIAL L-97 2,2L 2V 550W BR",
	
  },
  {
	codigoReduzido: "547353",
	codigoBarras: "7895500742252",
	nome: "LIQUID ARNO POWER LQ10 2V 550W PT 220V",
	
  },
  {
	codigoReduzido: "547357",
	codigoBarras: "7895500762755",
	nome: "LIQUID ARNO LN78 1200W 3,1L PT 220V",
	
  },
  {
	codigoReduzido: "555545",
	codigoBarras: "7898615982179",
	nome: "LIQUIDIFICADOR OSTER BLSTMG-BR8 220V",
	
  },
  {
	codigoReduzido: "578894",
	codigoBarras: "7899882318654",
	nome: "LIQUID MONDIAL L-550BC 2V 550WPT 220V",
	
  },
  {
	codigoReduzido: "603104",
	codigoBarras: "8710103900399",
	nome: "LIQUID WALITA RI2110/90 2V PT 220V",
	
  },
  {
	codigoReduzido: "612300",
	codigoBarras: "7899963921438",
	nome: "LIQUID BRITANIA 1100 600W PT 2,6L",
	
  },
  {
	codigoReduzido: "627925",
	codigoBarras: "7895500767088",
	nome: "LIQUID ARNO LN66 2200W 15V 3,1L PT 220V",
	
  },
  {
	codigoReduzido: "628092",
	codigoBarras: "7908412545825",
	nome: "LIQUID ELGIN PBL20 BLEND 2V 350W 220V",
	
  },
  {
	codigoReduzido: "537548",
	codigoBarras: "7899882316551",
	nome: "FRITAD MONDIAL AFN-60 6L PT",
    
  },
  {
	codigoReduzido: "538477",
	codigoBarras: "7898700217681",
	nome: "FRITAD OSTER OFRT520 4.6L INOX",
	
  },
  {
	codigoReduzido: "545342",
	codigoBarras: "7896347196048",
	nome: "FRITAD ELECTROLUX EAF15 3,2L PT 220V",
	
  },
  {
	codigoReduzido: "547345",
	codigoBarras: "7891356118210",
	nome: "FRITAD BRITANIA BFR50 5,5L PT/IN 220V",
	
  },
  {
	codigoReduzido: "570889",
	codigoBarras: "7891356121296",
	nome: "FRITAD PHILCO S/OLEOPAF16A OVER 16L 4X1",
	
  },
  {
	codigoReduzido: "583377",
	codigoBarras: "7908412525414",
	nome: "FRITAD ELGIN S/OLEO AFG42 4,2L PT 220V",
	
  },
  {
	codigoReduzido: "603667",
	codigoBarras: "7908412525476",
	nome: "FRITAD ELGIN AFO200 10L OVEN 220V",
	
  },
  {
	codigoReduzido: "614491",
	codigoBarras: "7899963920806",
	nome: "FRITAD BRITANIA BAF11A OVEN PT 220V",
	
  },
  {
	codigoReduzido: "626037",
	codigoBarras: "7898508272134",
	nome: "FRITAD SUMAY SM-FEP6L220 6,5L PT 220V",
	
  },
  {
	codigoReduzido: "626222",
	codigoBarras: "7898578153586",
	nome: "FRITAD MONDIAL AF-36 BI 3,6L PT/IN 220V",
	
  },
  {
	codigoReduzido: "628671",
	codigoBarras: "7909569471272",
	nome: "FRITAD ELECTROLUX EAF40 5,6L PT 220V",
	
  }
]



/*
 * IMPORTANTE:
 * O novo-recebimento.js procura o catálogo
 * através de window.catalogoProdutos.
 */

window.catalogoProdutos = catalogoProdutos;

console.log(
    "CATÁLOGO CARREGADO:",
    window.catalogoProdutos
);

