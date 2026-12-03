/** New Survivor Additions Checklist
 * User Preference
 * loadPref()
 * selectAllSurv()
 * deselectAllSurv()
 * selectAllPerk()
 * deselectAllPerk()
 * fixedChar()
 * fixedPerks()
 */
//Characters
let dwigFaiRem = localStorage.getItem("dwigFai");
let megThoRem = localStorage.getItem("megTho");
let clauMorRem = localStorage.getItem("clauMor");
let jakeParRem = localStorage.getItem("jakePar");
let neaKarRem = localStorage.getItem("neaKar");
let laurStrRem = localStorage.getItem("laurStr");
let aceVisRem = localStorage.getItem("aceVis");
let billOveRem = localStorage.getItem("billOve");
let fengMinRem = localStorage.getItem("fengMin");
let daviKinRem = localStorage.getItem("daviKin");
let quenSmiRem = localStorage.getItem("quenSmi");
let daviTapRem = localStorage.getItem("daviTap");
let kateDenRem = localStorage.getItem("kateDen");
let adamFraRem = localStorage.getItem("adamFra");
let jeffJohRem = localStorage.getItem("jeffJoh");
let janeRomRem = localStorage.getItem("janeRom");
let ashWilRem = localStorage.getItem("ashWil");
let nancWheRem = localStorage.getItem("nancWhe");
let stevHarRem = localStorage.getItem("stevHar");
let yuiKimRem = localStorage.getItem("yuiKim");
let zariKasRem = localStorage.getItem("zariKas");
let cherMasRem = localStorage.getItem("cherMas");
let feliRicRem = localStorage.getItem("feliRic");
let elodRakRem = localStorage.getItem("elodRak");
let yunjLeeRem = localStorage.getItem("yunjLee");
let jillValRem = localStorage.getItem("jillVal");
let leonKenRem = localStorage.getItem("leonKen");
let mikaReiRem = localStorage.getItem("mikaRei");
let jonaVasRem = localStorage.getItem("jonaVas");
let yoicAsaRem = localStorage.getItem("yoicAsa");
let haddKauRem = localStorage.getItem("haddKau");
let adaWonRem = localStorage.getItem("adaWon");
let rebeChaRem = localStorage.getItem("rebeCha");
let vittTosRem = localStorage.getItem("vittTos");
let thalLyrRem = localStorage.getItem("thalLyr");
let renaLyrRem = localStorage.getItem("renaLyr");
let gabrSomRem = localStorage.getItem("gabrSom");
let nicoCagRem = localStorage.getItem("nicoCag");
let elleRipRem = localStorage.getItem("elleRip");
let alanWakRem = localStorage.getItem("alanWak");
let sablWarRem = localStorage.getItem("sablWar");
let theTroRem = localStorage.getItem("theTro");
let laraCroRem = localStorage.getItem("laraCro");
let trevBelRem = localStorage.getItem("trevBel");
let taurCaiRem = localStorage.getItem("taurCai");
let orelRosRem = localStorage.getItem("orelRos");
let rickGriRem = localStorage.getItem("rickGri");
let michGriRem = localStorage.getItem("michGri");
let veeBooRem = localStorage.getItem("veeBoo");
let dustHenRem = localStorage.getItem("dustHen");
let elevRem = localStorage.getItem("elev");
let kwonTaeRem = localStorage.getItem("kwonTae");
let shanWiiRem = localStorage.getItem("shanWii");
let auroStaRem = localStorage.getItem("auroSta");
let sienShaRem = localStorage.getItem("sienSha");
//Perks
let univPerksRem = localStorage.getItem("univPerks");
let anyChoRem = localStorage.getItem("anyCho");
let noChoRem = localStorage.getItem("noCho");
//Dwight Fairfield Perks
let bonRem = localStorage.getItem("bon");
let leaRem = localStorage.getItem("lea");
let proThyRem = localStorage.getItem("proThy");
//Meg Thomas Perks
let adrRem = localStorage.getItem("adr");
let quiQuiRem = localStorage.getItem("quiQui");
let sprBurRem = localStorage.getItem("sprBur");
//Claudette Morel Perks
let botKnoRem = localStorage.getItem("botKno");
let empRem = localStorage.getItem("emp");
let selCarRem = localStorage.getItem("selCar");
//Jake Park Perks
let calSpiRem = localStorage.getItem("calSpi");
let iroWilRem = localStorage.getItem("iroWil");
let sabRem = localStorage.getItem("sab");
//Nea Karlsson Perks
let balLanRem = localStorage.getItem("balLan");
let strRem = localStorage.getItem("str");
let urbEvaRem = localStorage.getItem("urbEva");
//Laurie Strode Perks
let decStrRem = localStorage.getItem("decStr");
let objOfObsRem = localStorage.getItem("objOfObs");
let solSurRem = localStorage.getItem("solSur");
//Ace Visconti Perks
let aceInTheHolRem = localStorage.getItem("aceInTheHol");
let opeHanRem = localStorage.getItem("opeHan");
let upTheAntRem = localStorage.getItem("upTheAnt");
//William "Bill" Overbeck Perks
let borTimRem = localStorage.getItem("borTim");
let lefBehRem = localStorage.getItem("lefBeh");
let unbRem = localStorage.getItem("unb");
//Feng Min Perks
let aleRem = localStorage.getItem("ale");
let litRem = localStorage.getItem("lit");
let tecRem = localStorage.getItem("tec");
//David King Perks
let deaHarRem = localStorage.getItem("deaHar");
let noMitRem = localStorage.getItem("noMit");
let weGonLivForRem = localStorage.getItem("weGonLivFor");
//Quentin Smith Perks
let phaRem = localStorage.getItem("pha");
let vigRem = localStorage.getItem("vig");
let wakUpRem = localStorage.getItem("wakUp");
//David Tapp Perks
let detHunRem = localStorage.getItem("detHun");
let staOutRem = localStorage.getItem("staOut");
let tenRem = localStorage.getItem("ten");
//Kate Denson Perks
let boiOveRem = localStorage.getItem("boiOve");
let danWitMeRem = localStorage.getItem("danWitMe");
let winOfOppRem = localStorage.getItem("winOfOpp");
//Adam Francis Perks
let autRem = localStorage.getItem("aut");
let delRem = localStorage.getItem("del");
let divRem = localStorage.getItem("div");
//Jeff Johansen Perks
let aftRem = localStorage.getItem("aft");
let breRem = localStorage.getItem("bre");
let disRem = localStorage.getItem("dis");
//Jane Romero Perks
let heaOnRem = localStorage.getItem("heaOn");
let poiRem = localStorage.getItem("poi");
let solRem = localStorage.getItem("sol");
//Ash Willaims Perks
let bucUpRem = localStorage.getItem("bucUp");
let fliFloRem = localStorage.getItem("fliFlo");
let metOfManRem = localStorage.getItem("metOfMan");
//Nancy Wheeler Perks
let betTogRem = localStorage.getItem("betTog");
let fixRem = localStorage.getItem("fix");
let innStrRem = localStorage.getItem("innStr");
//Steve Harrington Perks
let babRem = localStorage.getItem("bab");
let camRem = localStorage.getItem("cam");
let secWinRem = localStorage.getItem("secWin");
//Yui Kimura Perks
let anyMeaNecRem = localStorage.getItem("anyMeaNec");
let breaRem = localStorage.getItem("brea");
let lucBreRem = localStorage.getItem("lucBre");
//Zarina Kassir Perks
let forThePeoRem = localStorage.getItem("forThePeo");
let offTheRecRem = localStorage.getItem("offTheRec");
let redHerRem = localStorage.getItem("redHer");
//Cheryl Mason Perks
let bloPacRem = localStorage.getItem("bloPac");
let repAllRem = localStorage.getItem("repAll");
let souGuaRem = localStorage.getItem("souGua");
//Felix Richter Perks
let buiToLasRem = localStorage.getItem("buiToLas");
let desMeaRem = localStorage.getItem("desMea");
let visRem = localStorage.getItem("vis");
//Élodie Rakoto Perks
let appRem = localStorage.getItem("app");
let decRem = localStorage.getItem("dec");
let powStrRem = localStorage.getItem("powStr");
//Yun-Jin Lee Perks
let fasTraRem = localStorage.getItem("fasTra");
let selPreRem = localStorage.getItem("selPre");
let smaHitRem = localStorage.getItem("smaHit");
//Jill Valentine Perks
let blaMinRem = localStorage.getItem("blaMin");
let couRem = localStorage.getItem("cou");
let resRem = localStorage.getItem("res");
//Leon S. Kennedy Perks
let bitTheBulRem = localStorage.getItem("bitTheBul");
let flaRem = localStorage.getItem("fla");
let rooSpiRem = localStorage.getItem("rooSpi");
//Mikaela Reid Perks
let booCirOfHeaRem = localStorage.getItem("booCirOfHea");
let booShaSteRem = localStorage.getItem("booShaSte");
let claRem = localStorage.getItem("cla");
//Jonah Vasquez Perks
let booExpRem = localStorage.getItem("booExp");
let corActRem = localStorage.getItem("corAct");
let oveRem = localStorage.getItem("ove");
//Yoichi Asakawa Perks
let booDarTheRem = localStorage.getItem("booDarThe");
let empConRem = localStorage.getItem("empCon");
let parGuiRem = localStorage.getItem("parGui");
//Haddie Kaur Perks
let innFocRem = localStorage.getItem("innFoc");
let overRem = localStorage.getItem("over");
let resManRem = localStorage.getItem("resMan");
//Ada Wong Perks
let lowProRem = localStorage.getItem("lowPro");
let reaHeaRem = localStorage.getItem("reaHea");
let wirRem = localStorage.getItem("wir");
//Rebecca Chambers Perks
let betThanNewRem = localStorage.getItem("betThanNew");
let hypRem = localStorage.getItem("hyp");
let reaRem = localStorage.getItem("rea");
//Vittorio Toscano Perks
let fogRem = localStorage.getItem("fog");
let potEneRem = localStorage.getItem("potEne");
let quiGamRem = localStorage.getItem("quiGam");
//Thalita Lyra Perks
let cutLooRem = localStorage.getItem("cutLoo");
let friComRem = localStorage.getItem("friCom");
let teaPowOfTwoRem = localStorage.getItem("teaPowOfTwo");
//Renato Lyra Perks
let bacPlaRem = localStorage.getItem("bacPla");
let bloRusRem = localStorage.getItem("bloRus");
let teaColSteRem = localStorage.getItem("teaColSte");
//Gabriel Soma Perks
let madForThiRem = localStorage.getItem("madForThi");
let scaRem = localStorage.getItem("sca");
let troRem = localStorage.getItem("tro");
//Nicolas Cage Perks
let draRem = localStorage.getItem("dra");
let ploTwiRem = localStorage.getItem("ploTwi");
let sceParRem = localStorage.getItem("scePar");
//Ellen Ripley Perks
let cheTraRem = localStorage.getItem("cheTra");
let ligFooRem = localStorage.getItem("ligFoo");
let lucStaRem = localStorage.getItem("lucSta");
//Alan Wake Perks
let booIllRem = localStorage.getItem("booIll");
let chaOfLigRem = localStorage.getItem("chaOfLig");
let deaRem = localStorage.getItem("dea");
//Sable Ward Perks
let invWeaSpiRem = localStorage.getItem("invWeaSpi");
let strInShaRem = localStorage.getItem("strInSha");
let wicRem = localStorage.getItem("wic");
//The Troupe Perks
let barInsRem = localStorage.getItem("barIns");
let mirIllRem = localStorage.getItem("mirIll");
let stiSigRem = localStorage.getItem("stiSig");
//Lara Croft Perks
let finRem = localStorage.getItem("fin");
let harRem = localStorage.getItem("har");
let speRem = localStorage.getItem("spe");
//Trevor Belmont Perks
let exuRem = localStorage.getItem("exu");
let eyeOfBelRem = localStorage.getItem("eyeOfBel");
let momOfGloRem = localStorage.getItem("momOfGlo");
//Taurie Cain Perks
let cleBreRem = localStorage.getItem("cleBre");
let invTreCroRem = localStorage.getItem("invTreCro");
let shoTheBurRem = localStorage.getItem("shoTheBur");
//Orela Rose Perks  
let doNoHarRem = localStorage.getItem("doNoHar");
let dutOfCarRem = localStorage.getItem("dutOfCar");
let rapResRem = localStorage.getItem("rapRes");
//Rick Grimes Perks
let apoIngRem = localStorage.getItem("apoIng");
let comAndGetMeRem = localStorage.getItem("comAndGetMe");
let teaTouUpRem = localStorage.getItem("teaTouUp");
//Michonne Grimes Perks
let conRem = localStorage.getItem("con");
let lasStaRem = localStorage.getItem("lasSta");
let teaThrDowRem = localStorage.getItem("teaThrDow");
//Vee Boonyasak Perks
let ghoNotRem = localStorage.getItem("ghoNot");
let oneTwoThrFouRem = localStorage.getItem("oneTwoThrFou");
let roaLifRem = localStorage.getItem("roaLif");
//Dustin Henderson Perks
let badBadBooRem = localStorage.getItem("badBadBoo");
let chaPlaRem = localStorage.getItem("chaPla");
let teaFulCirRem = localStorage.getItem("teaFulCir");
//Eleven Perks
let extPerRem = localStorage.getItem("extPer");
let teaSofSpoRem = localStorage.getItem("teaSofSpo");
let weSeeYouRem = localStorage.getItem("weSeeYou");
//Kwon Tae-young Perks
let aPlaForUsRem = localStorage.getItem("aPlaForUs");
let fivMovAheRem = localStorage.getItem("fivMovAhe");
let floStaRem = localStorage.getItem("floSta");
//Shane Wiigwaas Perks
let croExaRem = localStorage.getItem("croExa");
let lenAHanRem = localStorage.getItem("lenAHan");
let widOpeThrRem = localStorage.getItem("widOpeThr");
//Aurora Stardotter Perks
let booSteRem = localStorage.getItem("booSte");
let fruYouLabRem = localStorage.getItem("fruYouLab");
let salCryRem = localStorage.getItem("salCry");
//Sienna Shaw Perks
let besGifEveRem = localStorage.getItem("besGifEve");
let shaTraRem = localStorage.getItem("shaTra");
let valRagRem = localStorage.getItem("valRag");

//Fog Vials
let fogVialRem = localStorage.getItem("fogVial");
let fogVialAnyAddonRem = localStorage.getItem("fogVialAnyAddon");
let fogVialCommonsRem = localStorage.getItem("fogVialCommons");
let fogVialUncommonsRem = localStorage.getItem("fogVialUncommons");
let fogVialRaresRem = localStorage.getItem("fogVialRares");
let fogVialVeryRaresRem = localStorage.getItem("fogVialVeryRares");
let fogVialUltraRaresRem = localStorage.getItem("fogVialUltraRares");
//Flashlights
let flashlightRem = localStorage.getItem("flashlight");
let flashlightAnyAddonRem = localStorage.getItem("flashlightAnyAddon");
let flashlightCommonsRem = localStorage.getItem("flashlightCommons");
let flashlightUncommonsRem = localStorage.getItem("flashlightUncommons");
let flashlightRaresRem = localStorage.getItem("flashlightRares");
let flashlightVeryRaresRem = localStorage.getItem("flashlightVeryRares");
let flashlightUltraRaresRem = localStorage.getItem("flashlightUltraRares");
//Keys
let keyRem = localStorage.getItem("key");
let keyAnyAddonRem = localStorage.getItem("keyAnyAddon");
let keyCommonsRem = localStorage.getItem("keyCommons");
let keyUncommonsRem = localStorage.getItem("keyUncommons");
let keyRaresRem = localStorage.getItem("keyRares");
let keyVeryRaresRem = localStorage.getItem("keyVeryRares");
let keyUltraRaresRem = localStorage.getItem("keyUltraRares");
//Maps
let mapRem = localStorage.getItem("map");
let mapAnyAddonRem = localStorage.getItem("mapAnyAddon");
let mapCommonsRem = localStorage.getItem("mapCommons");
let mapUncommonsRem = localStorage.getItem("mapUncommons");
let mapRaresRem = localStorage.getItem("mapRares");
let mapVeryRaresRem = localStorage.getItem("mapVeryRares");
let mapUltraRaresRem = localStorage.getItem("mapUltraRares");
//Medkits
let medkitRem = localStorage.getItem("medkit");
let medkitAnyAddonRem = localStorage.getItem("medkitAnyAddon");
let medkitCommonsRem = localStorage.getItem("medkitCommons");
let medkitUncommonsRem = localStorage.getItem("medkitUncommons");
let medkitRaresRem = localStorage.getItem("medkitRares");
let medkitVeryRaresRem = localStorage.getItem("medkitVeryRares");
let medkitUltraRaresRem = localStorage.getItem("medkitUltraRares");
//Toolboxes
let toolboxRem = localStorage.getItem("toolbox");
let toolboxAnyAddonRem = localStorage.getItem("toolboxAnyAddon");
let toolboxCommonsRem = localStorage.getItem("toolboxCommons");
let toolboxUncommonsRem = localStorage.getItem("toolboxUncommons");
let toolboxRaresRem = localStorage.getItem("toolboxRares");
let toolboxUltraRaresRem = localStorage.getItem("toolboxUltraRares");

//Offerings
//Bloodpoints
let bloodpointsRem = localStorage.getItem("bloodpoints");
let allCategoriesRem = localStorage.getItem("allCategories");
let altruismRem = localStorage.getItem("altruism");
let boldnessRem = localStorage.getItem("boldness");
let objectivesRem = localStorage.getItem("objectives");
let survivalRem = localStorage.getItem("survival");
//Luck/Wards
let luckRem = localStorage.getItem("luck");
let singleLuckRem = localStorage.getItem("singleLuck");
let allLuckRem = localStorage.getItem("allLuck");
let wardsRem = localStorage.getItem("wards");
//Map Mods
let mapModsRem = localStorage.getItem("mapMods");
let basementRem = localStorage.getItem("basement");
let chestsRem = localStorage.getItem("chests");
let fogThickRem = localStorage.getItem("fogThick");
let hatchRem = localStorage.getItem("hatch");
let hookRem = localStorage.getItem("hook");
//Realms 
let realmRem = localStorage.getItem("realm");
let azaKeyRem = localStorage.getItem("azaKey");
let grandmaCookRem = localStorage.getItem("grandmaCook");
let heartLockRem = localStorage.getItem("heartLock");
let charWedPhotoRem = localStorage.getItem("charWedPhoto");
let beefTallowRem = localStorage.getItem("beefTallow");
let airlockDoorsRem = localStorage.getItem("airlockDoors");
let alienFloraRem = localStorage.getItem("alienFlora");
let crowEyeRem = localStorage.getItem("crowEye");
let jigsawPieceRem = localStorage.getItem("jigsawPiece");
let shatteredBottleRem = localStorage.getItem("shatteredBottle");
let strodeKeyRem = localStorage.getItem("strodeKey");
let hawkinsIDRem = localStorage.getItem("hawkinsID");
let shatteredGlassesRem = localStorage.getItem("shatteredGlasses");
let macmillanBoneRem = localStorage.getItem("macmillanBone");
let damagedPhotoRem = localStorage.getItem("damagedPhoto");
let rpdBadgeRem = localStorage.getItem("rpdBadge");
let lastMaskRem = localStorage.getItem("lastMask");
let marysLetterRem = localStorage.getItem("marysLetter");
let piedPiperRem = localStorage.getItem("piedPiper");
let ichorousLoamRem = localStorage.getItem("ichorousLoam");
let yamaokaCrestRem = localStorage.getItem("yamaokaCrest");
//Shrouds  
let shroudRem = localStorage.getItem("shroud");
let unionShroudRem = localStorage.getItem("unionShroud");
let vigoShroudRem = localStorage.getItem("vigoShroud");
let bindShroudRem = localStorage.getItem("bindShroud");

function loadPref(){
//Characters
    if(dwigFaiRem=="true"){checking("dwigFai",true);}
    if(megThoRem=="true"){checking("megTho",true);}
    if(clauMorRem=="true"){checking("clauMor",true);}
    if(jakeParRem=="true"){checking("jakePar",true);}
    if(neaKarRem=="true"){checking("neaKar",true);}
    if(laurStrRem=="true"){checking("laurStr",true);}
    if(aceVisRem=="true"){checking("aceVis",true);}
    if(billOveRem=="true"){checking("billOve",true);}
    if(fengMinRem=="true"){checking("fengMin",true);}
    if(daviKinRem=="true"){checking("daviKin",true);}
    if(quenSmiRem=="true"){checking("quenSmi",true);}
    if(daviTapRem=="true"){checking("daviTap",true);}   
    if(kateDenRem=="true"){checking("kateDen",true);}
    if(adamFraRem=="true"){checking("adamFra",true);}
    if(jeffJohRem=="true"){checking("jeffJoh",true);}
    if(janeRomRem=="true"){checking("janeRom",true);}
    if(ashWilRem=="true"){checking("ashWil",true);}
    if(nancWheRem=="true"){checking("nancWhe",true);}
    if(stevHarRem=="true"){checking("stevHar",true);}
    if(yuiKimRem=="true"){checking("yuiKim",true);}
    if(zariKasRem=="true"){checking("zariKas",true);}
    if(cherMasRem=="true"){checking("cherMas",true);}
    if(feliRicRem=="true"){checking("feliRic",true);}
    if(elodRakRem=="true"){checking("elodRak",true);}
    if(yunjLeeRem=="true"){checking("yunjLee",true);}
    if(jillValRem=="true"){checking("jillVal",true);}
    if(leonKenRem=="true"){checking("leonKen",true);}
    if(mikaReiRem=="true"){checking("mikaRei",true);}
    if(jonaVasRem=="true"){checking("jonaVas",true);}
    if(yoicAsaRem=="true"){checking("yoicAsa",true);}
    if(haddKauRem=="true"){checking("haddKau",true);}
    if(adaWonRem=="true"){checking("adaWon",true);}
    if(rebeChaRem=="true"){checking("rebeCha",true);}
    if(vittTosRem=="true"){checking("vittTos",true);}
    if(thalLyrRem=="true"){checking("thalLyr",true);}
    if(renaLyrRem=="true"){checking("renaLyr",true);}
    if(gabrSomRem=="true"){checking("gabrSom",true);}
    if(nicoCagRem=="true"){checking("nicoCag",true);}
    if(elleRipRem=="true"){checking("elleRip",true);}
    if(alanWakRem=="true"){checking("alanWak",true);}
    if(sablWarRem=="true"){checking("sablWar",true);}
    if(theTroRem=="true"){checking("theTro",true);}
    if(laraCroRem=="true"){checking("laraCro",true);}
    if(trevBelRem=="true"){checking("trevBel",true);}
    if(taurCaiRem=="true"){checking("taurCai",true);}
    if(orelRosRem=="true"){checking("orelRos",true);}
    if(rickGriRem=="true"){checking("rickGri",true);}
    if(michGriRem=="true"){checking("michGri",true);}
    if(veeBooRem=="true"){checking("veeBoo",true);}
    if(dustHenRem=="true"){checking("dustHen",true);}
    if(elevRem=="true"){checking("elev",true);}
    if(kwonTaeRem=="true"){checking("kwonTae",true);}
    if(shanWiiRem=="true"){checking("shanWii",true);}
    if(auroStaRem=="true"){checking("auroSta",true);}
    if(sienShaRem=="true"){checking("sienSha",true);}

//Perks
    if(univPerksRem=="true"){checking("univPerks",true);}
    if(anyChoRem=="true"){checking("anyCho",true);}
    if(noChoRem=="true"){checking("noCho",true);}
//Dwight Fairfield Perks
    if(bonRem=="true"){checking("bon",true);}  
    if(leaRem=="true"){checking("lea",true);}  
    if(proThyRem=="true"){checking("proThy",true);} 
//Meg Thomas Perks
    if(adrRem=="true"){checking("adr",true);}  
    if(quiQuiRem=="true"){checking("quiQui",true);}  
    if(sprBurRem=="true"){checking("sprBur",true);} 
//Claudette Morel Perks
    if(botKnoRem=="true"){checking("botKno",true);}  
    if(empRem=="true"){checking("emp",true);}  
    if(selCarRem=="true"){checking("selCar",true);}  
//Jake Park Perks
    if(calSpiRem=="true"){checking("calSpi",true);}  
    if(iroWilRem=="true"){checking("iroWil",true);}  
    if(sabRem=="true"){checking("sab",true);}  
//Nea Karlsson Perks
    if(balLanRem=="true"){checking("balLan",true);}  
    if(strRem=="true"){checking("str",true);}  
    if(urbEvaRem=="true"){checking("urbEva",true);}  
//Laurie Strode Perks
    if(decStrRem=="true"){checking("decStr",true);}  
    if(objOfObsRem=="true"){checking("objOfObs",true);}  
    if(solSurRem=="true"){checking("solSur",true);}  
//Ace Visconti Perks
    if(aceInTheHolRem=="true"){checking("aceInTheHol",true);}  
    if(opeHanRem=="true"){checking("opeHan",true);}  
    if(upTheAntRem=="true"){checking("upTheAnt",true);}  
//William "Bill" Overbeck Perks
    if(borTimRem=="true"){checking("borTim",true);}  
    if(lefBehRem=="true"){checking("lefBeh",true);}  
    if(unbRem=="true"){checking("unb",true);}  
//Feng Min Perks
    if(aleRem=="true"){checking("ale",true);}  
    if(litRem=="true"){checking("lit",true);}  
    if(tecRem=="true"){checking("tec",true);}  
//David King Perks
    if(deaHarRem=="true"){checking("deaHar",true);}  
    if(noMitRem=="true"){checking("noMit",true);}  
    if(weGonLivForRem=="true"){checking("weGonLivFor",true);}  
//Quentin Smith Perks
    if(phaRem=="true"){checking("pha",true);}  
    if(vigRem=="true"){checking("vig",true);}  
    if(wakUpRem=="true"){checking("wakUp",true);}  
//David Tapp Perks
    if(detHunRem=="true"){checking("detHun",true);}  
    if(staOutRem=="true"){checking("staOut",true);}  
    if(tenRem=="true"){checking("ten",true);}  
//Kate Denson Perks
    if(boiOveRem=="true"){checking("boiOve",true);}  
    if(danWitMeRem=="true"){checking("danWitMe",true);}  
    if(winOfOppRem=="true"){checking("winOfOpp",true);}  
//Adam Francis Perks
    if(autRem=="true"){checking("aut",true);}  
    if(delRem=="true"){checking("del",true);}  
    if(divRem=="true"){checking("div",true);}  
//Jeff Johansen Perks
    if(aftRem=="true"){checking("aft",true);}  
    if(breRem=="true"){checking("bre",true);}  
    if(disRem=="true"){checking("dis",true);}  
//Jane Romero Perks
    if(heaOnRem=="true"){checking("heaOn",true);}  
    if(poiRem=="true"){checking("poi",true);}  
    if(solRem=="true"){checking("sol",true);}  
//Ash Willaims Perks
    if(bucUpRem=="true"){checking("bucUp",true);}  
    if(fliFloRem=="true"){checking("fliFlo",true);}  
    if(metOfManRem=="true"){checking("metOfMan",true);}  
//Nancy Wheeler Perks
    if(betTogRem=="true"){checking("betTog",true);}  
    if(fixRem=="true"){checking("fix",true);}  
    if(innStrRem=="true"){checking("innStr",true);}  
//Steve Harrington Perks
    if(babRem=="true"){checking("bab",true);}  
    if(camRem=="true"){checking("cam",true);}  
    if(secWinRem=="true"){checking("secWin",true);}  
//Yui Kimura Perks
    if(anyMeaNecRem=="true"){checking("anyMeaNec",true);}  
    if(breaRem=="true"){checking("brea",true);}  
    if(lucBreRem=="true"){checking("lucBre",true);}  
//Zarina Kassir Perks
    if(forThePeoRem=="true"){checking("forThePeo",true);}  
    if(offTheRecRem=="true"){checking("offTheRec",true);}  
    if(redHerRem=="true"){checking("redHer",true);}  
//Cheryl Mason Perks
    if(bloPacRem=="true"){checking("bloPac",true);}  
    if(repAllRem=="true"){checking("repAll",true);}  
    if(souGuaRem=="true"){checking("souGua",true);}  
//Felix Richter Perks
    if(buiToLasRem=="true"){checking("buiToLas",true);}  
    if(desMeaRem=="true"){checking("desMea",true);}  
    if(visRem=="true"){checking("vis",true);}  
//Élodie Rakoto Perks
    if(appRem=="true"){checking("app",true);}  
    if(decRem=="true"){checking("dec",true);}  
    if(powStrRem=="true"){checking("powStr",true);}  
//Yun-Jin Lee Perks
    if(fasTraRem=="true"){checking("fasTra",true);}  
    if(selPreRem=="true"){checking("selPre",true);}  
    if(smaHitRem=="true"){checking("smaHit",true);}  
//Jill Valentine Perks
    if(blaMinRem=="true"){checking("blaMin",true);}  
    if(couRem=="true"){checking("cou",true);}  
    if(resRem=="true"){checking("res",true);}  
//Leon S. Kennedy Perks
    if(bitTheBulRem=="true"){checking("bitTheBul",true);}  
    if(flaRem=="true"){checking("fla",true);}  
    if(rooSpiRem=="true"){checking("rooSpi",true);}  
//Mikaela Reid Perks
    if(booCirOfHeaRem=="true"){checking("booCirOfHea",true);}  
    if(booShaSteRem=="true"){checking("booShaSte",true);}  
    if(claRem=="true"){checking("cla",true);}  
//Jonah Vasquez Perks
    if(booExpRem=="true"){checking("booExp",true);}  
    if(corActRem=="true"){checking("corAct",true);}  
    if(oveRem=="true"){checking("ove",true);}  
//Yoichi Asakawa Perks
    if(booDarTheRem=="true"){checking("booDarThe",true);}  
    if(empConRem=="true"){checking("empCon",true);}  
    if(parGuiRem=="true"){checking("parGui",true);}  
//Haddie Kaur Perks
    if(innFocRem=="true"){checking("innFoc",true);}  
    if(overRem=="true"){checking("over",true);}  
    if(resManRem=="true"){checking("resMan",true);}  
//Ada Wong Perks
    if(lowProRem=="true"){checking("lowPro",true);}  
    if(reaHeaRem=="true"){checking("reaHea",true);}  
    if(wirRem=="true"){checking("wir",true);}  
//Rebecca Chambers Perks
    if(betThanNewRem=="true"){checking("betThanNew",true);}  
    if(hypRem=="true"){checking("hyp",true);}  
    if(reaRem=="true"){checking("rea",true);}  
//Vittorio Toscano Perks
    if(fogRem=="true"){checking("fog",true);}  
    if(potEneRem=="true"){checking("potEne",true);} 
    if(quiGamRem=="true"){checking("quiGam",true);}  
//Thalita Lyra Perks
    if(cutLooRem=="true"){checking("cutLoo",true);}  
    if(friComRem=="true"){checking("friCom",true);} 
    if(teaPowOfTwoRem=="true"){checking("teaPowOfTwo",true);}  
//Renato Lyra Perks
    if(bacPlaRem=="true"){checking("bacPla",true);}  
    if(bloRusRem=="true"){checking("bloRus",true);}  
    if(teaColSteRem=="true"){checking("teaColSte",true);} 
//Gabriel Soma Perks
    if(madForThiRem=="true"){checking("madForThi",true);}  
    if(scaRem=="true"){checking("sca",true);}  
    if(troRem=="true"){checking("tro",true);}  
//Nicolas Cage Perks
    if(draRem=="true"){checking("dra",true);}  
    if(ploTwiRem=="true"){checking("ploTwi",true);}  
    if(sceParRem=="true"){checking("scePar",true);}  
//Ellen Ripley Perks
    if(cheTraRem=="true"){checking("cheTra",true);}  
    if(ligFooRem=="true"){checking("ligFoo",true);}  
    if(lucStaRem=="true"){checking("lucSta",true);}  
//Alan Wake Perks
    if(booIllRem=="true"){checking("booIll",true);}  
    if(chaOfLigRem=="true"){checking("chaOfLig",true);}  
    if(deaRem=="true"){checking("dea",true);}  
//Sable Ward Perks
    if(invWeaSpiRem=="true"){checking("invWeaSpi",true);}  
    if(strInShaRem=="true"){checking("strInSha",true);}  
    if(wicRem=="true"){checking("wic",true);}  
//The Troupe Perks
    if(barInsRem=="true"){checking("barIns",true);}  
    if(mirIllRem=="true"){checking("mirIll",true);}  
    if(stiSigRem=="true"){checking("stiSig",true);}  
//Lara Croft Perks
    if(finRem=="true"){checking("fin",true);}  
    if(harRem=="true"){checking("har",true);}  
    if(speRem=="true"){checking("spe",true);}  
//Trevor Belmont Perks
    if(exuRem=="true"){checking("exu",true);}  
    if(eyeOfBelRem=="true"){checking("eyeOfBel",true);}  
    if(momOfGloRem=="true"){checking("momOfGlo",true);}  
//Taurie Cain Perks
    if(cleBreRem=="true"){checking("cleBre",true);}  
    if(invTreCroRem=="true"){checking("invTreCro",true);}  
    if(shoTheBurRem=="true"){checking("shoTheBur",true);} 
//Orela Rose Perks
    if(doNoHarRem=="true"){checking("doNoHar",true);}  
    if(dutOfCarRem=="true"){checking("dutOfCar",true);}  
    if(rapResRem=="true"){checking("rapRes",true);}
//Rick Grimes Perks
    if(apoIngRem=="true"){checking("apoIng",true);}  
    if(comAndGetMeRem=="true"){checking("comAndGetMe",true);}  
    if(teaTouUpRem=="true"){checking("teaTouUp",true);}
//Michonne Grimes Perks
    if(conRem=="true"){checking("con",true);}  
    if(lasStaRem=="true"){checking("lasSta",true);}  
    if(teaThrDowRem=="true"){checking("teaThrDow",true);}
//Vee Boonyasak Perks
    if(ghoNotRem=="true"){checking("ghoNot",true);}  
    if(oneTwoThrFouRem=="true"){checking("oneTwoThrFou",true);}  
    if(roaLifRem=="true"){checking("roaLif",true);}
//Dustin Henderson Perks
    if(badBadBooRem=="true"){checking("badBadBoo",true);}  
    if(chaPlaRem=="true"){checking("chaPla",true);}  
    if(teaFulCirRem=="true"){checking("teaFulCir",true);}
//Eleven Perks
    if(extPerRem=="true"){checking("extPer",true);}  
    if(teaSofSpoRem=="true"){checking("teaSofSpo",true);}  
    if(weSeeYouRem=="true"){checking("weSeeYou",true);}
//Kwon Tae-young Perks
    if(aPlaForUsRem=="true"){checking("aPlaForUs",true);}
    if(fivMovAheRem=="true"){checking("fivMovAhe",true);}
    if(floStaRem=="true"){checking("floSta",true);}
//Shane Wiigwaas Perks
    if(croExaRem=="true"){checking("croExa",true);}
    if(lenAHanRem=="true"){checking("lenAHan",true);}
    if(widOpeThrRem=="true"){checking("widOpeThr",true);}
//Aurora Stardotter Perks
    if(booSteRem=="true"){checking("booSte",true);}
    if(fruYouLabRem=="true"){checking("fruYouLab",true);}
    if(salCryRem=="true"){checking("salCry",true);}
//Sienna Shaw Perks
    if(besGifEveRem=="true"){checking("besGifEve",true);}
    if(shaTraRem=="true"){checking("shaTra",true);}
    if(valRagRem=="true"){checking("valRag",true);}

//Fog Vials
    if(fogVialRem=="true"){checking("fogVial",true);}
    if(fogVialAnyAddonRem=="true"){checking("fogVialAnyAddon",true);}
    if(fogVialCommonsRem=="true"){checking("fogVialCommons",true);}
    if(fogVialUncommonsRem=="true"){checking("fogVialUncommons",true);}
    if(fogVialRaresRem=="true"){checking("fogVialRares",true);}
    if(fogVialVeryRaresRem=="true"){checking("fogVialVeryRares",true);}
    if(fogVialUltraRaresRem=="true"){checking("fogVialUltraRares",true);}
//Flashlights
    if(flashlightRem=="true"){checking("flashlight",true);}
    if(flashlightAnyAddonRem=="true"){checking("flashlightAnyAddon",true);}
    if(flashlightCommonsRem=="true"){checking("flashlightCommons",true);}
    if(flashlightUncommonsRem=="true"){checking("flashlightUncommons",true);}
    if(flashlightRaresRem=="true"){checking("flashlightRares",true);}
    if(flashlightVeryRaresRem=="true"){checking("flashlightVeryRares",true);}
    if(flashlightUltraRaresRem=="true"){checking("flashlightUltraRares",true);}
//Keys
    if(keyRem=="true"){checking("key",true);}
    if(keyAnyAddonRem=="true"){checking("keyAnyAddon",true);}
    if(keyCommonsRem=="true"){checking("keyCommons",true);}
    if(keyUncommonsRem=="true"){checking("keyUncommons",true);}
    if(keyRaresRem=="true"){checking("keyRares",true);}
    if(keyVeryRaresRem=="true"){checking("keyVeryRares",true);}
    if(keyUltraRaresRem=="true"){checking("keyUltraRares",true);}
//Maps
    if(mapRem=="true"){checking("map",true);}
    if(mapAnyAddonRem=="true"){checking("mapAnyAddon",true);}
    if(mapCommonsRem=="true"){checking("mapCommons",true);}
    if(mapUncommonsRem=="true"){checking("mapUncommons",true);}
    if(mapRaresRem=="true"){checking("mapRares",true);}
    if(mapVeryRaresRem=="true"){checking("mapVeryRares",true);}
    if(mapUltraRaresRem=="true"){checking("mapUltraRares",true);}
//Medkits
    if(medkitRem=="true"){checking("medkit",true);}
    if(medkitAnyAddonRem=="true"){checking("medkitAnyAddon",true);}
    if(medkitCommonsRem=="true"){checking("medkitCommons",true);}
    if(medkitUncommonsRem=="true"){checking("medkitUncommons",true);}
    if(medkitRaresRem=="true"){checking("medkitRares",true);}
    if(medkitVeryRaresRem=="true"){checking("medkitVeryRares",true);}
    if(medkitUltraRaresRem=="true"){checking("medkitUltraRares",true);}
//Toolboxes
    if(toolboxRem=="true"){checking("toolbox",true);}
    if(toolboxAnyAddonRem=="true"){checking("toolboxAnyAddon",true);}
    if(toolboxCommonsRem=="true"){checking("toolboxCommons",true);}
    if(toolboxUncommonsRem=="true"){checking("toolboxUncommons",true);}
    if(toolboxRaresRem=="true"){checking("toolboxRares",true);}
    if(toolboxUltraRaresRem=="true"){checking("toolboxUltraRares",true);}

//Offerings

//Bloodpoints
    if (bloodpointsRem=="true"){checking("bloodpoints",true);}
    if (allCategoriesRem=="true"){checking("allCategories",true);}
    if (altruismRem=="true"){checking("altruism",true);}
    if (boldnessRem=="true"){checking("boldness",true);}
    if (objectivesRem=="true"){checking("objectives",true);}
    if (survivalRem=="true"){checking("survival",true);}
//Luck/Wards
    if(luckRem=="true"){checking("luck",true);}
    if (singleLuckRem=="true"){checking("singleLuck",true);}
    if (allLuckRem=="true"){checking("allLuck",true);}
    if (wardsRem=="true"){checking("wards",true);}
//Map Mods
    if (mapModsRem=="true"){checking("mapMods",true);}
    if (basementRem=="true"){checking("basement",true);}
    if (chestsRem=="true"){checking("chests",true);}
    if (fogThickRem=="true"){checking("fogThick",true);}
    if (hatchRem=="true"){checking("hatch",true);}
    if (hookRem=="true"){checking("hook",true);}
//Realms 
    if (realmRem=="true"){checking("realm",true);}
    if (azaKeyRem=="true"){checking("azaKey",true);}
    if (grandmaCookRem=="true"){checking("grandmaCook",true);}
    if (heartLockRem=="true"){checking("heartLock",true);}
    if (charWedPhotoRem=="true"){checking("charWedPhoto",true);}
    if (beefTallowRem=="true"){checking("beefTallow",true);}
    if (airlockDoorsRem=="true"){checking("airlockDoors",true);}
    if (alienFloraRem=="true"){checking("alienFlora",true);}
    if (crowEyeRem=="true"){checking("crowEye",true);}
    if (jigsawPieceRem=="true"){checking("jigsawPiece",true);}
    if (shatteredBottleRem=="true"){checking("shatteredBottle",true);}
    if (strodeKeyRem=="true"){checking("strodeKey",true);}
    if (hawkinsIDRem=="true"){checking("hawkinsID",true);}
    if (shatteredGlassesRem=="true"){checking("shatteredGlasses",true);}
    if (macmillanBoneRem=="true"){checking("macmillanBone",true);}
    if (damagedPhotoRem=="true"){checking("damagedPhoto",true);}
    if (rpdBadgeRem=="true"){checking("rpdBadge",true);}
    if (lastMaskRem=="true"){checking("lastMask",true);}
    if (marysLetterRem=="true"){checking("marysLetter",true);}
    if (piedPiperRem=="true"){checking("piedPiper",true);}
    if (ichorousLoamRem=="true"){checking("ichorousLoam",true);}
    if (yamaokaCrestRem=="true"){checking("yamaokaCrest",true);}
//Shrouds  
    if (shroudRem=="true"){checking("shroud",true);}
    if (unionShroudRem=="true"){checking("unionShroud",true);}
    if (vigoShroudRem=="true"){checking("vigoShroud",true);}
    if (bindShroudRem=="true"){checking("bindShroud",true);}
}

//Dropdown Button Functions
function dropdownSelections(){
    $("#selectionsSurv").slideToggle("slow");
    $("#selectionsPerks").slideToggle("slow");
    $("#selectionsItems").slideToggle("slow");
    $("#selectionsOffer").slideToggle("slow");

    $("#dropSurvsBtn").slideUp("slow");
    $("#dropSurvs1").slideUp("slow");
    $("#dropSurvs2").slideUp("slow");
    $("#dropSurvs3").slideUp("slow");
    $("#dropSurvs4").slideUp("slow");
    $("#dropSurvs5").slideUp("slow");

    $("#dropPerksBtn").slideUp("slow");
    $("#dropPerks1").slideUp("slow");
    $("#dropPerks2").slideUp("slow");
    $("#dropPerks3").slideUp("slow");
    $("#dropPerks4").slideUp("slow");
    $("#dropPerks5").slideUp("slow");

    $("#dropItemsBtn").slideUp("slow");
    $("#dropFogVial").slideUp("slow");
    $("#dropFlashlight").slideUp("slow");
    $("#dropKey").slideUp("slow");
    $("#dropMap").slideUp("slow");
    $("#dropMedkit").slideUp("slow");
    $("#dropToolbox").slideUp("slow");

    $("#dropOfferingsBtn").slideUp("slow");
    $("#dropBloodpoints").slideUp("slow");
    $("#dropLuck").slideUp("slow");
    $("#dropMapMods").slideUp("slow");
    $("#dropRealms").slideUp("slow");
    $("#dropShrouds").slideUp("slow");
}
function dropdownSurvs(){
    $("#dropSurvsBtn").slideToggle("slow");
    $("#dropSurvs1").slideToggle("slow");
    $("#dropSurvs2").slideToggle("slow");
    $("#dropSurvs3").slideToggle("slow");
    $("#dropSurvs4").slideToggle("slow");
    $("#dropSurvs5").slideToggle("slow");
}
function dropdownPerks(){
    $("#dropPerksBtn").slideToggle("slow");
    $("#dropPerks1").slideToggle("slow");
    $("#dropPerks2").slideToggle("slow");
    $("#dropPerks3").slideToggle("slow");
    $("#dropPerks4").slideToggle("slow");
    $("#dropPerks5").slideToggle("slow");
}
function dropdownItems(){
    $("#dropItemsBtn").slideToggle("slow");
    $("#dropFogVial").slideToggle("slow");
    $("#dropFlashlight").slideToggle("slow");
    $("#dropKey").slideToggle("slow");
    $("#dropMap").slideToggle("slow");
    $("#dropMedkit").slideToggle("slow");
    $("#dropToolbox").slideToggle("slow");
}
function dropdownOfferings(){
    $("#dropOfferingsBtn").slideToggle("slow");
    $("#dropBloodpoints").slideToggle("slow");
    $("#dropLuck").slideToggle("slow");
    $("#dropMapMods").slideToggle("slow");
    $("#dropRealms").slideToggle("slow");
    $("#dropShrouds").slideToggle("slow");
}
//Initialized Random Array Pools
const perkPool = [];
const charPool = ["anyChar"];
const itemPool = ["any","none"];
const fogVialAddonPool = ["none", "none"];
const flashlightAddonPool = ["none", "none"];
const keyAddonPool = ["none", "none"];
const mapAddonPool = ["none", "none"];
const medkitAddonPool = ["none", "none"];
const toolboxAddonPool = ["none", "none"];
const offeringPool = ["none", "anyOffering"];

//document.getElementById("viewPool").innerHTML = perkPool;
//Perk Functions
function namedPerkPooled(name){
    if($('#' + name).is(":checked") && !(perkPool.includes(name))){
        perkPool.push(name);
        localStorage.setItem(name,"true");
    } if (!$('#' + name).is(":checked")) {
        perkPool.splice(perkPool.indexOf(name),1);
        localStorage.setItem(name,"false");
    } else {
        
    }
}
function revealPerkOptions(className){
    $('.' + className).toggle();
}
function multiPerkPooled(className, name,displayID){
    
    if($('#' + name).is(":checked") && !(perkPool.includes(name))){
        for(let i = 0; i < parseInt(document.getElementById(displayID).innerText);i++){
            perkPool.push(name);
        }
        revealPerkOptions(className);
    } if (!$('#' + name).is(":checked") && perkPool.includes(name)){
        let p = perkPool.indexOf(name);
        while (p > -1){
            perkPool.splice(p ,1);
            p = perkPool.indexOf(name);
        }
        revealPerkOptions(className);
    }
}           
function increase(id,name){
    let count = parseInt(document.getElementById(id).innerText);
    if(count < 4){
        count++;
        document.getElementById(id).innerHTML = count;
        perkPool.push(name);
    }
}
function decrease(id,name){
    let count = parseInt(document.getElementById(id).innerText);
    if(count > 1){
        count--;
        document.getElementById(id).innerHTML = count;
        if (perkPool.indexOf(name) > -1){
            perkPool.splice(perkPool.indexOf(name),1);
        } 
    }
}
function universalPerkPooled(name){
    if($('#' + name).is(":checked")){
        perkPool.push("darSen");
        perkPool.push("dejVu");
        perkPool.push("hope");
        perkPool.push("kindred");
        perkPool.push("lightweight");
        perkPool.push("noOneLefBeh");
        perkPool.push("pluIns");
        perkPool.push("premonition");
        perkPool.push("resilience");
        perkPool.push("sliMea");
        perkPool.push("smaGam");
        perkPool.push("spiChi");
        perkPool.push("thiIsNotHap");
        perkPool.push("weMakIt");
        localStorage.setItem(name,"true");
    } if (!$('#' + name).is(":checked")){
        perkPool.splice((perkPool.indexOf("darSen")),1);
        perkPool.splice((perkPool.indexOf("dejVu")),1);
        perkPool.splice((perkPool.indexOf("hope")),1);
        perkPool.splice((perkPool.indexOf("kindred")),1);
        perkPool.splice((perkPool.indexOf("lightweight")),1);
        perkPool.splice((perkPool.indexOf("noOneLefBeh")),1);
        perkPool.splice((perkPool.indexOf("pluIns")),1);
        perkPool.splice((perkPool.indexOf("premonition")),1);
        perkPool.splice((perkPool.indexOf("resilience")),1);
        perkPool.splice((perkPool.indexOf("sliMea")),1);
        perkPool.splice((perkPool.indexOf("smaGam")),1);
        perkPool.splice((perkPool.indexOf("spiChi")),1);
        perkPool.splice((perkPool.indexOf("thiIsNotHap")),1);
        perkPool.splice((perkPool.indexOf("weMakIt")),1);
        localStorage.setItem(name,"false");
    }
}
function randomPerks(){
    for(let l = perkPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = perkPool[l];
        perkPool[l] = perkPool[j];
        perkPool[j] = k;
    }

    let perk1 = perkPool[perkPool.length - 1];
    let perk2 = perkPool[perkPool.length - 2];
    let perk3 = perkPool[perkPool.length - 3];
    let perk4 = perkPool[perkPool.length - 4];

    fixedPerks(perk1,perk2,perk3,perk4);
}
function showTooltip(id){
    switch (id){
        case "perk1Img":
            $("#perkTooltip1").fadeToggle();
            if(document.getElementById(id).style.opacity==1.0){
                $("#perk1Img").fadeTo("fast",0.15);
                break;
            } else if(document.getElementById(id).style.opacity==0.15){
                $("#perk1Img").fadeTo("fast",1);
                break;
            }
        case "perk2Img":
            $("#perkTooltip2").fadeToggle();
            if(document.getElementById(id).style.opacity==1.0){
                $("#perk2Img").fadeTo("fast",0.15);
                break;
            } else if(document.getElementById(id).style.opacity==0.15){
                $("#perk2Img").fadeTo("fast",1);
                break;
            }
        case "perk3Img":
            $("#perkTooltip3").fadeToggle();
            if(document.getElementById(id).style.opacity==1.0){
                $("#perk3Img").fadeTo("fast",0.15);
                break;
            } else if(document.getElementById(id).style.opacity==0.15){
                $("#perk3Img").fadeTo("fast",1);
                break;
            }
        case "perk4Img":
            $("#perkTooltip4").fadeToggle();
            if(document.getElementById(id).style.opacity==1.0){
                $("#perk4Img").fadeTo("fast",0.15);
                break;
            } else if(document.getElementById(id).style.opacity==0.15){
                $("#perk4Img").fadeTo("fast",1);
                break;
            }
        default:
            break;
    }
}
//Character Functions
function namedCharPooled(name){
    if($('#' + name).is(":checked") && !(charPool.includes(name))){
        charPool.push(name);
        localStorage.setItem(name,"true");
    } if (!$('#' + name).is(":checked")) {
        charPool.splice(charPool.indexOf(name),1);
        localStorage.setItem(name,"false");
    } else {
        
    }
}
function randomChar(){
    for(let l = charPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = charPool[l];
        charPool[l] = charPool[j];
        charPool[j] = k;
    }

    let char = charPool[charPool.length - 1];

    fixedChar(char);
}
//Item Functions
function namedItemPooled(name){
    if($('#' + name).is(":checked")){
        itemAdditions(name);
        $('#' + name + "Addons").slideToggle("slow");
    } if (!$('#' + name).is(":checked")) {
        itemRemovals(name);
        $('#' + name + "Addons").slideToggle("slow");
    } else {
        
    }
}
function itemAdditions(name){
    switch (name){
    //Fog Vials
        case "fogVial":
            itemPool.push("appFogVial");
            itemPool.push("artFogVial");
            itemPool.push("vigoFogVial");
            localStorage.setItem(name,"true");
            break;
    //Flashlights
        case "flashlight":
            itemPool.push("basicFlash");
            itemPool.push("sportFlash");
            itemPool.push("utilFlash");
            localStorage.setItem(name,"true");
            break;
    //Keys
        case "key": 
            itemPool.push("brokeKey");
            itemPool.push("dullKey");
            itemPool.push("skelKey");
            localStorage.setItem(name,"true");
            break;
    //Maps
        case "map": 
            itemPool.push("cryptMap");
            itemPool.push("scribMap");
            itemPool.push("annoMap");
            localStorage.setItem(name,"true");
            break;
    //Medkits
        case "medkit": 
            itemPool.push("campMedkit");
            itemPool.push("firstMedkit");
            itemPool.push("emergMedkit");
            itemPool.push("rangerMedkit");
            localStorage.setItem(name,"true");
            break;
    //Toolboxes
        case "toolbox": 
            itemPool.push("wornToolbox");
            itemPool.push("basicToolbox");
            itemPool.push("commodToolbox");
            itemPool.push("mechToolbox");
            itemPool.push("alexToolbox");
            itemPool.push("engineToolbox");
            localStorage.setItem(name,"true");
            break;
        default: 

    }
}
function itemRemovals(name){
    switch (name){
    //Fog Vials
        case "fogVial":
            itemPool.splice(itemPool.indexOf("appFogVial"),1);
            itemPool.splice(itemPool.indexOf("artFogVial"),1);
            itemPool.splice(itemPool.indexOf("vigoFogVial"),1);
            localStorage.setItem(name,"false");
            break;
    //Flashlights
        case "flashlight":
            itemPool.splice(itemPool.indexOf("basicFlash"),1);
            itemPool.splice(itemPool.indexOf("sportFlash"),1);
            itemPool.splice(itemPool.indexOf("utilFlash"),1);
            localStorage.setItem(name,"false");
            break;
    //Keys
        case "key": 
            itemPool.splice(itemPool.indexOf("brokeKey"),1);
            itemPool.splice(itemPool.indexOf("dullKey"),1);
            itemPool.splice(itemPool.indexOf("skelKey"),1);
            localStorage.setItem(name,"false");
            break;
    //Maps
        case "map": 
            itemPool.splice(itemPool.indexOf("cryptMap"),1);
            itemPool.splice(itemPool.indexOf("scribMap"),1);
            itemPool.splice(itemPool.indexOf("annoMap"),1);
            localStorage.setItem(name,"false");
            break;
    //Medkits
        case "medkit": 
            itemPool.splice(itemPool.indexOf("campMedkit"),1);
            itemPool.splice(itemPool.indexOf("firstMedkit"),1);
            itemPool.splice(itemPool.indexOf("emergMedkit"),1);
            itemPool.splice(itemPool.indexOf("rangerMedkit"),1);
            localStorage.setItem(name,"false");
            break;
    //Toolboxes
        case "toolbox": 
            itemPool.splice(itemPool.indexOf("wornToolbox"),1);
            itemPool.splice(itemPool.indexOf("basicToolbox"),1);
            itemPool.splice(itemPool.indexOf("commodToolbox"),1);
            itemPool.splice(itemPool.indexOf("mechToolbox"),1);
            itemPool.splice(itemPool.indexOf("alexToolbox"),1);
            itemPool.splice(itemPool.indexOf("engineToolbox"),1);
            localStorage.setItem(name,"false");
            break;
        default: 
            
    }
}
function fogVialAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "fogVialAnyAddon"){
            fogVialAddonPool.push(name);
            fogVialAddonPool.push(name);
            localStorage.setItem("fogVialAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "fogVialAnyAddon"){
            fogVialAddonPool.splice(fogVialAddonPool.indexOf(name),1);
            fogVialAddonPool.splice(fogVialAddonPool.indexOf(name),1);
            localStorage.setItem("fogVialAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function flashlightAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "flashlightAnyAddon"){
            flashlightAddonPool.push(name);
            flashlightAddonPool.push(name);
            localStorage.setItem("flashlightAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "flashlightAnyAddon"){
            flashlightAddonPool.splice(flashlightAddonPool.indexOf(name),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf(name),1);
            localStorage.setItem("flashlightAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function keyAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "keyAnyAddon"){
            keyAddonPool.push(name);
            keyAddonPool.push(name);
            localStorage.setItem("keyAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "keyAnyAddon"){
            keyAddonPool.splice(keyAddonPool.indexOf(name),1);
            keyAddonPool.splice(keyAddonPool.indexOf(name),1);
            localStorage.setItem("keyAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function mapAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "mapAnyAddon"){
            mapAddonPool.push(name);
            mapAddonPool.push(name);
            localStorage.setItem("mapAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "mapAnyAddon"){
            mapAddonPool.splice(mapAddonPool.indexOf(name),1);
            mapAddonPool.splice(mapAddonPool.indexOf(name),1);
            localStorage.setItem("mapAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function medkitAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "medkitAnyAddon"){
            medkitAddonPool.push(name);
            medkitAddonPool.push(name);
            localStorage.setItem("medkitAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "medkitAnyAddon"){
            medkitAddonPool.splice(medkitAddonPool.indexOf(name),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf(name),1);
            localStorage.setItem("medkitAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function toolboxAddonsPooled(name){
    if($('#' + name).is(":checked")){
        if(name == "toolboxAnyAddon"){
            toolboxAddonPool.push(name);
            toolboxAddonPool.push(name);
            localStorage.setItem("toolboxAnyAddon","true");
        } else{
            addonAdditions(name);
        }
        
    } if (!$('#' + name).is(":checked")) {
        if(name == "toolboxAnyAddon"){
            toolboxAddonPool.splice(toolboxAddonPool.indexOf(name),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf(name),1);
            localStorage.setItem("toolboxAnyAddon","false");
        } else{
            addonRemovals(name);
        }
        
    } else {
        
    }
}
function addonAdditions(name){
    switch (name){
    //Fog Vials
        case "fogVialCommons":
            fogVialAddonPool.push("volcanicStone");
            localStorage.setItem(name,"true");
            break;
        case "fogVialUncommons":
            fogVialAddonPool.push("reactiveCompound");
            localStorage.setItem(name,"true");
            break;
        case "fogVialRares": 
            fogVialAddonPool.push("oilySap");
            localStorage.setItem(name,"true");
            break;
        case "fogVialVeryRares": 
            fogVialAddonPool.push("mushroomFormula");
            localStorage.setItem(name,"true");
            break;
        case "fogVialUltraRares": 
            fogVialAddonPool.push("potentExtract");
            localStorage.setItem(name,"true");
            break;
    //Flashlights
        case "flashlightCommons":
            flashlightAddonPool.push("battery");
            flashlightAddonPool.push("leatherGrip");
            flashlightAddonPool.push("powerBulb");
            flashlightAddonPool.push("wideLens");
            localStorage.setItem(name,"true");
            break;
        case "flashlightUncommons":
            flashlightAddonPool.push("focusLens");
            flashlightAddonPool.push("heavyBattery");
            flashlightAddonPool.push("lowFilament");
            flashlightAddonPool.push("rubberGrip");
            flashlightAddonPool.push("tirOptic");
            localStorage.setItem(name,"true");
            break;
        case "flashlightRares": 
            flashlightAddonPool.push("intHalogen");
            flashlightAddonPool.push("longBattery");
            localStorage.setItem(name,"true");
            break;
        case "flashlightVeryRares": 
            flashlightAddonPool.push("highLens");
            localStorage.setItem(name,"true");
            break;
        case "flashlightUltraRares": 
            flashlightAddonPool.push("oddBulb");
            localStorage.setItem(name,"true");
            break;
    //Keys
        case "keyCommons": 
            keyAddonPool.push("friendCharm");
            localStorage.setItem(name,"true");
            break;
        case "keyUncommons": 
            keyAddonPool.push("shrillWhis");
            localStorage.setItem(name,"true");
            break;
        case "keyRares": 
            keyAddonPool.push("braidBauble");
            localStorage.setItem(name,"true");
            break;
        case "keyVeryRares": 
            keyAddonPool.push("uniqueRing");
            localStorage.setItem(name,"true");
            break;
        case "keyUltraRares":
            keyAddonPool.push("bloodAmber");
            localStorage.setItem(name,"true");
            break;
    //Maps
        case "mapCommons":
            mapAddonPool.push("glowInk");
            localStorage.setItem(name,"true");
            break;
        case "mapUncommons": 
            mapAddonPool.push("gnarlCompass");
            localStorage.setItem(name,"true");
            break;
        case "mapRares": 
            mapAddonPool.push("batterTape");
            localStorage.setItem(name,"true");
            break;
        case "mapVeryRares": 
            mapAddonPool.push("sharpFlint");
            localStorage.setItem(name,"true");
            break;
        case "mapUltraRares": 
            mapAddonPool.push("crimStamp");
            localStorage.setItem(name,"true");
            break;
    //Medkits
        case "medkitCommons": 
            medkitAddonPool.push("bandages");
            medkitAddonPool.push("butterflyTape");
            medkitAddonPool.push("rubberGloves");
            localStorage.setItem(name,"true");
            break;
        case "medkitUncommons": 
            medkitAddonPool.push("medScissors");
            medkitAddonPool.push("needleThread");
            medkitAddonPool.push("selfWrap");
            medkitAddonPool.push("sponge");
            localStorage.setItem(name,"true");
            break;
        case "medkitRares":
            medkitAddonPool.push("gauzeRoll");
            medkitAddonPool.push("surgSuture");
            localStorage.setItem(name,"true");
            break;
        case "medkitVeryRares": 
            medkitAddonPool.push("abdomDressing");
            medkitAddonPool.push("stypticAgent");
            localStorage.setItem(name,"true");
            break;
        case "medkitUltraRares": 
            medkitAddonPool.push("antiSyringe");
            medkitAddonPool.push("gelDressings");
            localStorage.setItem(name,"true");
            break;
    //Toolboxes
        case "toolboxCommons": 
            toolboxAddonPool.push("cleanRag");
            toolboxAddonPool.push("instructions");
            toolboxAddonPool.push("scraps");
            localStorage.setItem(name,"true");
            break;
        case "toolboxUncommons":
            toolboxAddonPool.push("cuttingWire");
            toolboxAddonPool.push("protectiveGloves");
            toolboxAddonPool.push("socketSwivels");
            toolboxAddonPool.push("springClamps");
            toolboxAddonPool.push("wireSpool");
            localStorage.setItem(name,"true");
            break;
        case "toolboxRares": 
            toolboxAddonPool.push("gripWrench");
            toolboxAddonPool.push("hacksaw");
            localStorage.setItem(name,"true");
            break;
        case "toolboxUltraRares": 
            toolboxAddonPool.push("brandNewPart");
            localStorage.setItem(name,"true");
            break;
        default:

    }
}
function addonRemovals(name){
    switch (name){
    //Fog Vials
        case "fogVialCommons":
            fogVialAddonPool.splice(fogVialAddonPool.indexOf("volcanicStone"),1);
            localStorage.setItem(name,"false");
            break;
        case "fogVialUncommons":
            fogVialAddonPool.splice(fogVialAddonPool.indexOf("reactiveCompound"),1);
            localStorage.setItem(name,"false");
            break;
        case "fogVialRares": 
            fogVialAddonPool.splice(fogVialAddonPool.indexOf("oilySap"),1);
            localStorage.setItem(name,"false");
            break;
        case "fogVialVeryRares": 
            fogVialAddonPool.splice(fogVialAddonPool.indexOf("mushroomFormula"),1);
            localStorage.setItem(name,"false");
            break;
        case "fogVialUltraRares": 
            fogVialAddonPool.splice(fogVialAddonPool.indexOf("potentExtract"),1);
            localStorage.setItem(name,"false");
            break;
    //Flashlights
        case "flashlightCommons":
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("battery"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("leatherGrip"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("powerBulb"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("wideLens"),1);
            localStorage.setItem(name,"false");
            break;
        case "flashlightUncommons":
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("focusLens"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("heavyBattery"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("lowFilament"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("rubberGrip"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("tirOptic"),1);
            localStorage.setItem(name,"false");
            break;
        case "flashlightRares": 
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("intHalogen"),1);
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("longBattery"),1);
            localStorage.setItem(name,"false");
            break;
        case "flashlightVeryRares": 
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("highLens"),1);
            localStorage.setItem(name,"false");
            break;
        case "flashlightUltraRares": 
            flashlightAddonPool.splice(flashlightAddonPool.indexOf("oddBulb"),1);
            localStorage.setItem(name,"false");
            break;
    //Keys
        case "keyCommons": 
            keyAddonPool.splice(keyAddonPool.indexOf("friendCharm"),1);
            localStorage.setItem(name,"false");
            break;
        case "keyUncommons": 
            keyAddonPool.splice(keyAddonPool.indexOf("shrillWhis"),1);
            localStorage.setItem(name,"false");
            break;
        case "keyRares": 
            keyAddonPool.splice(keyAddonPool.indexOf("braidBauble"),1);
            localStorage.setItem(name,"false");
            break;
        case "keyVeryRares": 
            keyAddonPool.splice(keyAddonPool.indexOf("uniqueRing"),1);
            localStorage.setItem(name,"false");
            break;
        case "keyUltraRares": 
            keyAddonPool.splice(keyAddonPool.indexOf("bloodAmber"),1);
            localStorage.setItem(name,"false");
            break;
    //Maps
        case "mapCommons":
            mapAddonPool.splice(mapAddonPool.indexOf("glowInk"),1);
            localStorage.setItem(name,"false");
            break;
        case "mapUncommons": 
            mapAddonPool.splice(mapAddonPool.indexOf("gnarlCompass"),1);
            localStorage.setItem(name,"false");
            break;
        case "mapRares": 
            mapAddonPool.splice(mapAddonPool.indexOf("batterTape"),1);
            localStorage.setItem(name,"false");
            break;
        case "mapVeryRares": 
            mapAddonPool.splice(mapAddonPool.indexOf("sharpFlint"),1);
            localStorage.setItem(name,"false");
            break;
        case "mapUltraRares": 
            mapAddonPool.splice(mapAddonPool.indexOf("crimStamp"),1);
            localStorage.setItem(name,"false");
            break;
    //Medkits
        case "medkitCommons": 
            medkitAddonPool.splice(medkitAddonPool.indexOf("bandages"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("butterflyTape"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("rubberGloves"),1);
            localStorage.setItem(name,"false");
            break;
        case "medkitUncommons": 
            medkitAddonPool.splice(medkitAddonPool.indexOf("medScissors"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("needleThread"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("selfWrap"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("sponge"),1);
            localStorage.setItem(name,"false");
            break;
        case "medkitRares":
            medkitAddonPool.splice(medkitAddonPool.indexOf("gauzeRoll"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("surgSuture"),1);
            localStorage.setItem(name,"false");
            break;
        case "medkitVeryRares": 
            medkitAddonPool.splice(medkitAddonPool.indexOf("abdomDressing"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("stypticAgent"),1);
            localStorage.setItem(name,"false");
            break;
        case "medkitUltraRares": 
            medkitAddonPool.splice(medkitAddonPool.indexOf("antiSyringe"),1);
            medkitAddonPool.splice(medkitAddonPool.indexOf("gelDressings"),1);
            localStorage.setItem(name,"false");
            break;
    //Toolboxes
        case "toolboxCommons": 
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("cleanRag"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("instructions"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("scraps"),1);
            localStorage.setItem(name,"false");
            break;
        case "toolboxUncommons":
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("cuttingWire"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("protectiveGloves"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("socketSwivels"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("springClamps"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("wireSpool"),1);
            localStorage.setItem(name,"false");
            break;
        case "toolboxRares": 
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("gripWrench"),1);
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("hacksaw"),1);
            localStorage.setItem(name,"false");
            break;
        case "toolboxUltraRares": 
            toolboxAddonPool.splice(toolboxAddonPool.indexOf("brandNewPart"),1);
            localStorage.setItem(name,"false");
            break;
        default:

    }
}
function randomItem(){
    for(let l = itemPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = itemPool[l];
        itemPool[l] = itemPool[j];
        itemPool[j] = k;
    }
    
    let item = itemPool[itemPool.length - 1];
    //document.getElementById("viewPool").innerHTML = item;
    fixedItem(item);
}
function randomFogVials(){
    for(let l = fogVialAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = fogVialAddonPool[l];
        fogVialAddonPool[l] = fogVialAddonPool[j];
        fogVialAddonPool[j] = k;
    }

    let addon1 = fogVialAddonPool[fogVialAddonPool.length - 1];
    let addon2 = fogVialAddonPool[fogVialAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
function randomFlashlights(){
    for(let l = flashlightAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = flashlightAddonPool[l];
        flashlightAddonPool[l] = flashlightAddonPool[j];
        flashlightAddonPool[j] = k;
    }

    let addon1 = flashlightAddonPool[flashlightAddonPool.length - 1];
    let addon2 = flashlightAddonPool[flashlightAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
function randomKeys(){
    for(let l = keyAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = keyAddonPool[l];
        keyAddonPool[l] = keyAddonPool[j];
        keyAddonPool[j] = k;
    }

    let addon1 = keyAddonPool[keyAddonPool.length - 1];
    let addon2 = keyAddonPool[keyAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
function randomMaps(){
    for(let l = mapAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = mapAddonPool[l];
        mapAddonPool[l] = mapAddonPool[j];
        mapAddonPool[j] = k;
    }

    let addon1 = mapAddonPool[mapAddonPool.length - 1];
    let addon2 = mapAddonPool[mapAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
function randomMedkits(){
    for(let l = medkitAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = medkitAddonPool[l];
        medkitAddonPool[l] = medkitAddonPool[j];
        medkitAddonPool[j] = k;
    }

    let addon1 = medkitAddonPool[medkitAddonPool.length - 1];
    let addon2 = medkitAddonPool[medkitAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
function randomToolboxes(){
    for(let l = toolboxAddonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = toolboxAddonPool[l];
        toolboxAddonPool[l] = toolboxAddonPool[j];
        toolboxAddonPool[j] = k;
    }

    let addon1 = toolboxAddonPool[toolboxAddonPool.length - 1];
    let addon2 = toolboxAddonPool[toolboxAddonPool.length - 2];

    fixedAddons(addon1,addon2);
}
//Offering Functions
function namedOfferingSelected(name){
    if ($('#' + name).is(":checked")){
        selectOfferingOptions(name);
        $('#' + name + "Options").slideToggle("slow");
        localStorage.setItem(name,"true");
    } if (!$('#' + name).is(":checked")){
        deselectOfferingOptions(name);
        $('#' + name + "Options").slideToggle("slow");
        localStorage.setItem(name,"false");
    }
}
function selectOfferingOptions(name){
    switch (name){
    //Bloodpoints
        case "bloodpoints": 
        //All Categories
            if (!$("#allCategories").is(":checked")){
                offeringPool.push("escCake");
                offeringPool.push("seaEnve");
                offeringPool.push("bloPartStre");
                offeringPool.push("bouEnve");
            }
        //Altruism
            if (!$("#altruism").is(":checked")){
                offeringPool.push("primrose");
                offeringPool.push("freshPrim");
                offeringPool.push("fragPrim");
            }
        //Boldness
            if (!$("#boldness").is(":checked")){
                offeringPool.push("william");
                offeringPool.push("freshWill");
                offeringPool.push("fragWill");
            }
        //Objectives
            if (!$("#objectives").is(":checked")){
                offeringPool.push("bog");
                offeringPool.push("freshBog");
                offeringPool.push("fragBog");
            }
        //Survival
            if (!$("#survival").is(":checked")){
                offeringPool.push("amaranth");
                offeringPool.push("freshAma");
                offeringPool.push("fragAma");
            }
            break;
    //Luck
        case "luck": 
        //Single Luck
            if (!$("#singleLuck").is(":checked")){
                offeringPool.push("chalk");
                offeringPool.push("creamChalk");
                offeringPool.push("ivoryChalk");
            }
        //All Luck
            if (!$("#allLuck").is(":checked")){
                offeringPool.push("salt");
                offeringPool.push("blackSalt");
                offeringPool.push("lipsSalt");
            }
        //Wards
            if (!$("#wards").is(":checked")){
                offeringPool.push("sacWard");
                offeringPool.push("whiteWard");
            }
            break;
    //Map Modifications
        case "mapMods": 
        //Basement
            if (!$("#basement").is(":checked")){
                offeringPool.push("bloodBlue");
                offeringPool.push("tornBlue");
            }
        //Chests
            if (!$("#chests").is(":checked")){
                offeringPool.push("tarnCoin");
                offeringPool.push("shinyCoin");
            }
        //Fog Thickness
            if (!$("#fogThick").is(":checked")){
                offeringPool.push("clearRea");
                offeringPool.push("faintRea");
                offeringPool.push("hazyRea");
                offeringPool.push("murkyRea");
            }
        //Hatch
            if (!$("#hatch").is(":checked")){
                offeringPool.push("annoBlue");
                offeringPool.push("vigoBlue");
            }
        //Hook
            if (!$("#hook").is(":checked")){
                offeringPool.push("petrOak");
            }
            break;
    //Realm Selection
        case "realm": 
        //Azarov's Key (Autohaven)
            if (!$("#azaKey").is(":checked")){
                offeringPool.push("azaKey");
            }
        //Grandma's Cookbook (Swamp)
            if (!$("#grandmaCook").is(":checked")){
                offeringPool.push("grandmaCook");
            }
        //Heart Locket (Coldwind Farm)
            if (!$("#heartLock").is(":checked")){
                offeringPool.push("heartLock");
            }
        //Charred Wedding Photo (Crotus Prenn Asylum)
            if (!$("#charWedPhoto").is(":checked")){
                offeringPool.push("charWedPhoto");
            }
        //Beef Tallow Mixture (Decimated Borgo)
            if (!$("#beefTallow").is(":checked")){
                offeringPool.push("beefTallow");
            }
        //Airlock Doors (Nostromo)
            if (!$("#airlockDoors").is(":checked")){
                offeringPool.push("airlockDoors");
            }
        //Alien Flora (Toba Landing)
            if (!$("#alienFlora").is(":checked")){
                offeringPool.push("alienFlora");
            }
        //Crow's Eye (Forsaken Boneyard)
            if (!$("#crowEye").is(":checked")){
                offeringPool.push("crowEye");
            }
        //Jigsaw Piece (Gideon Meat Plant)
            if (!$("#jigsawPiece").is(":checked")){
                offeringPool.push("jigsawPiece");
            }
        //Shattered Bottle (Glenvale)
            if (!$("#shatteredBottle").is(":checked")){
                offeringPool.push("shatteredBottle");
            }
        //Strode Realty Key (Haddonfield)
            if (!$("#strodeKey").is(":checked")){
                offeringPool.push("strodeKey");
            }
        //Hawkins National Labatory ID
            if (!$("#hawkinsID").is(":checked")){
                offeringPool.push("hawkinsID");
            }
        //Shattered Glasses (Lery's)
            if (!$("#shatteredGlasses").is(":checked")){
                offeringPool.push("shatteredGlasses");
            }
        //MacMillan's Phalanx Bone (Macmillan Estate)
            if (!$("#macmillanBone").is(":checked")){
                offeringPool.push("macmillanBone");
            }
        //Damaged Photo (Ormond)
            if (!$("#damagedPhoto").is(":checked")){
                offeringPool.push("damagedPhoto");
            }
        //RPD Badge (Raccoon City)
            if (!$("#rpdBadge").is(":checked")){
                offeringPool.push("rpdBadge");
            }
        //The Last Mask (Red Forest)
            if (!$("#lastMask").is(":checked")){
                offeringPool.push("lastMask");
            }
        //Mary's Letter (Silent Hill)
            if (!$("#marysLetter").is(":checked")){
                offeringPool.push("marysLetter");
            }
        //The Pied Piper (Springwood)
            if (!$("#piedPiper").is(":checked")){
                offeringPool.push("piedPiper");
            }
        //Ichorous Loam (Withered Isle)
            if (!$("#ichorousLoam").is(":checked")){
                offeringPool.push("ichorousLoam");
            }
        //Yamaoka Family Crest
            if (!$("#yamaokaCrest").is(":checked")){
                offeringPool.push("yamaokaCrest");
            }
            break;
    //Shrouds
        case "shroud": 
        //Shroud of Union
            if (!$("#unionShroud").is(":checked")){
                offeringPool.push("unionShroud");
            }
        //Vigo's Shroud
            if (!$("#vigoShroud").is(":checked")){
                offeringPool.push("vigoShroud");
            }
        //Shroud of Binding
            if (!$("#bindShroud").is(":checked")){
                offeringPool.push("bindShroud");
            }
            break;
        default: 

    }
}
function deselectOfferingOptions(name){
    switch (name){
    //Bloodpoints
        case "bloodpoints": 
        //All Categories
            if (!$("#allCategories").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("escCake")),1);
                offeringPool.splice((offeringPool.indexOf("seaEnve")),1);
                offeringPool.splice((offeringPool.indexOf("bloPartStre")),1);
                offeringPool.splice((offeringPool.indexOf("bouEnve")),1);
            }
        //Altruism
            if (!$("#altruism").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("primrose")),1);
                offeringPool.splice((offeringPool.indexOf("freshPrim")),1);
                offeringPool.splice((offeringPool.indexOf("fragPrim")),1);
            }
        //Boldness
            if (!$("#boldness").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("william")),1);
                offeringPool.splice((offeringPool.indexOf("freshWill")),1);
                offeringPool.splice((offeringPool.indexOf("fragWill")),1);
            }
        //Objectives
            if (!$("#objectives").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("bog")),1);
                offeringPool.splice((offeringPool.indexOf("freshBog")),1);
                offeringPool.splice((offeringPool.indexOf("fragBog")),1);
            }
        //Survival
            if (!$("#survival").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("amaranth")),1);
                offeringPool.splice((offeringPool.indexOf("freshAma")),1);
                offeringPool.splice((offeringPool.indexOf("fragAma")),1);
            }
            break;
    //Luck
        case "luck": 
        //Single Luck
            if (!$("#singleLuck").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("chalk")),1);
                offeringPool.splice((offeringPool.indexOf("creamChalk")),1);
                offeringPool.splice((offeringPool.indexOf("ivoryChalk")),1);
            }
        //All Luck
            if (!$("#allLuck").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("salt")),1);
                offeringPool.splice((offeringPool.indexOf("blackSalt")),1);
                offeringPool.splice((offeringPool.indexOf("lipsSalt")),1);
            }
        //Wards
            if (!$("#wards").is(":checked")){
                offeringPool.splice(offeringPool.indexOf("sacWard"),1);
                offeringPool.splice(offeringPool.indexOf("whiteWard"),1);
            }
            break;
    //Map Modifications
        case "mapMods": 
        //Basement
            if (!$("#basement").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("bloodBlue")),1);
                offeringPool.splice((offeringPool.indexOf("tornBlue")),1);
            }
        //Chests
            if (!$("#chests").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("tarnCoin")),1);
                offeringPool.splice((offeringPool.indexOf("shinyCoin")),1);
            }
        //Fog Thickness
            if (!$("#fogThick").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("clearRea")),1);
                offeringPool.splice((offeringPool.indexOf("faintRea")),1);
                offeringPool.splice((offeringPool.indexOf("hazyRea")),1);
                offeringPool.splice((offeringPool.indexOf("murkyRea")),1);
            }
        //Hatch
            if (!$("#hatch").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("annoBlue")),1);
                offeringPool.splice((offeringPool.indexOf("vigoBlue")),1);
            }
        //Hook
            if (!$("#hook").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("petrOak")),1);
            }
            break;
    //Realm Selection
        case "realm": 
        //Azarov's Key (Autohaven)
            if (!$("#azaKey").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("azaKey")),1);
            }
        //Grandma's Cookbook (Swamp)
            if (!$("#grandmaCook").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("grandmaCook")),1);
            }
        //Heart Locket (Coldwind Farm)
            if (!$("#heartLock").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("heartLock")),1);
            }
        //Charred Wedding Photo (Crotus Prenn Asylum)
            if (!$("#charWedPhoto").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("charWedPhoto")),1);
            }
        //Beef Tallow Mixture (Decimated Borgo)
            if (!$("#beefTallow").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("beefTallow")),1);
            }
        //Airlock Doors (Nostromo)
            if (!$("#airlockDoors").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("airlockDoors")),1);
            }
        //Alien Flora (Toba Landing)
            if (!$("#alienFlora").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("alienFlora")),1);
            }
        //Crow's Eye (Forsaken Boneyard)
            if (!$("#crowEye").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("crowEye")),1);
            }
        //Jigsaw Piece (Gideon Meat Plant)
            if (!$("#jigsawPiece").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("jigsawPiece")),1);
            }
        //Shattered Bottle (Glenvale)
            if (!$("#shatteredBottle").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("shatteredBottle")),1);
            }
        //Strode Realty Key (Haddonfield)
            if (!$("#strodeKey").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("strodeKey")),1);
            }
        //Hawkins National Labatory ID
            if (!$("#hawkinsID").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("hawkinsID")),1);
            }
        //Shattered Glasses (Lery's)
            if (!$("#shatteredGlasses").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("shatteredGlasses")),1);
            }
        //MacMillan's Phalanx Bone (Macmillan Estate)
            if (!$("#macmillanBone").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("macmillanBone")),1);
            }
        //Damaged Photo (Ormond)
            if (!$("#damagedPhoto").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("damagedPhoto")),1);
            }
        //RPD Badge (Raccoon City)
            if (!$("#rpdBadge").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("rpdBadge")),1);
            }
        //The Last Mask (Red Forest)
            if (!$("#lastMask").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("lastMask")),1);
            }
        //Mary's Letter (Silent Hill)
            if (!$("#marysLetter").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("marysLetter")),1);
            }
        //The Pied Piper (Springwood)
            if (!$("#piedPiper").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("piedPiper")),1);
            }
        //Ichorous Loam (Withered Isle)
            if (!$("#ichorousLoam").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("ichorousLoam")),1);
            }
        //Yamaoka Family Crest
            if (!$("#yamaokaCrest").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("yamaokaCrest")),1);
            }
            break;
    //Shrouds
        case "shroud": 
        //Shroud of Union
            if (!$("#unionShroud").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("unionShroud")),1);
            }
        //Vigo's Shroud
            if (!$("#vigoShroud").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("vigoShroud")),1);
            }
        //Shroud of Binding
            if (!$("#bindShroud").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("bindShroud")),1);
            }
            break;
        default: 

    }
}
function namedOfferingPooled(name){
    if ($('#' + name).is(":checked")){
        switch (name){
            case "allCategories": 
                offeringPool.push("escCake");
                offeringPool.push("seaEnve");
                offeringPool.push("bloPartStre");
                offeringPool.push("bouEnve");
                localStorage.setItem(name,"true");
                break;
            case "altruism": 
                offeringPool.push("primrose");
                offeringPool.push("freshPrim");
                offeringPool.push("fragPrim");
                localStorage.setItem(name,"true");
                break;
            case "boldness": 
                offeringPool.push("william");
                offeringPool.push("freshWill");
                offeringPool.push("fragWill");
                localStorage.setItem(name,"true");
                break;
            case "objectives": 
                offeringPool.push("bog");
                offeringPool.push("freshBog");
                offeringPool.push("fragBog");
                localStorage.setItem(name,"true");
                break;
            case "survival": 
                offeringPool.push("amaranth");
                offeringPool.push("freshAma");
                offeringPool.push("fragAma");
                localStorage.setItem(name,"true");
                break;
            case "singleLuck": 
                offeringPool.push("chalk");
                offeringPool.push("creamChalk");
                offeringPool.push("ivoryChalk");
                localStorage.setItem(name,"true");
                break;
            case "allLuck": 
                offeringPool.push("salt");
                offeringPool.push("blackSalt");
                offeringPool.push("lipsSalt");
                localStorage.setItem(name,"true");
                break;
            case "wards": 
                offeringPool.push("sacWard");
                offeringPool.push("whiteWard");
                localStorage.setItem(name,"true");
                break;
            case "basement": 
                offeringPool.push("bloodBlue");
                offeringPool.push("tornBlue");
                localStorage.setItem(name,"true");
                break;
            case "chests":
                offeringPool.push("tarnCoin");
                offeringPool.push("shinyCoin");
                localStorage.setItem(name,"true");
                break;
            case "fogThick": 
                offeringPool.push("clearRea");
                offeringPool.push("faintRea");
                offeringPool.push("hazyRea");
                offeringPool.push("murkyRea");
                localStorage.setItem(name,"true");
                break;
            case "hatch": 
                offeringPool.push("annoBlue");
                offeringPool.push("vigoBlue");
                localStorage.setItem(name,"true");
                break;
            case "hook": 
                offeringPool.push("petrOak");
                localStorage.setItem(name,"true");
                break;
            case "azaKey": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "grandmaCook": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "heartLock": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "charWedPhoto": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "beefTallow": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "airlockDoors": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "alienFlora": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "crowEye": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "jigsawPiece":
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "shatteredBottle": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "strodeKey": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "hawkinsID": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "shatteredGlasses": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "macmillanBone": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "damagedPhoto": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "rpdBadge": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "lastMask": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "marysLetter": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "piedPiper": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "ichorousLoam": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "yamaokaCrest": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "unionShroud": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "vigoShroud": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            case "bindShroud": 
                offeringPool.push(name);
                localStorage.setItem(name,"true");
                break;
            default: 

        } 
    }if (!$('#' + name).is(":checked")){
        switch (name){
            case "allCategories": 
                offeringPool.splice((offeringPool.indexOf("escCake")),1);
                offeringPool.splice((offeringPool.indexOf("seaEnve")),1);
                offeringPool.splice((offeringPool.indexOf("bloPartStre")),1);
                offeringPool.splice((offeringPool.indexOf("bouEnve")),1);
                localStorage.setItem(name,"false");
                break;
            case "altruism": 
                offeringPool.splice((offeringPool.indexOf("primrose")),1);
                offeringPool.splice((offeringPool.indexOf("freshPrim")),1);
                offeringPool.splice((offeringPool.indexOf("fragPrim")),1);
                localStorage.setItem(name,"false");
                break;
            case "boldness": 
                offeringPool.splice((offeringPool.indexOf("william")),1);
                offeringPool.splice((offeringPool.indexOf("freshWill")),1);
                offeringPool.splice((offeringPool.indexOf("fragWill")),1);
                localStorage.setItem(name,"false");
                break;
            case "objectives": 
                offeringPool.splice((offeringPool.indexOf("bog")),1);
                offeringPool.splice((offeringPool.indexOf("freshBog")),1);
                offeringPool.splice((offeringPool.indexOf("fragBog")),1);
                localStorage.setItem(name,"false");
                break;
            case "survival": 
                offeringPool.splice((offeringPool.indexOf("amaranth")),1);
                offeringPool.splice((offeringPool.indexOf("freshAma")),1);
                offeringPool.splice((offeringPool.indexOf("fragAma")),1);
                localStorage.setItem(name,"false");
                break;
            case "singleLuck": 
                offeringPool.splice((offeringPool.indexOf("chalk")),1);
                offeringPool.splice((offeringPool.indexOf("creamChalk")),1);
                offeringPool.splice((offeringPool.indexOf("ivoryChalk")),1);
                localStorage.setItem(name,"false");
                break;
            case "allLuck": 
                offeringPool.splice((offeringPool.indexOf("salt")),1);
                offeringPool.splice((offeringPool.indexOf("blackSalt")),1);
                offeringPool.splice((offeringPool.indexOf("lipsSalt")),1);
                localStorage.setItem(name,"false");
                break;
            case "wards": 
                offeringPool.splice((offeringPool.indexOf("sacWard")),1);
                offeringPool.splice((offeringPool.indexOf("whiteWard")),1);
                localStorage.setItem(name,"false");
                break;
            case "basement": 
                offeringPool.splice((offeringPool.indexOf("bloodBlue")),1);
                offeringPool.splice((offeringPool.indexOf("tornBlue")),1);
                localStorage.setItem(name,"false");
                break;
            case "chests":
                offeringPool.splice((offeringPool.indexOf("tarnCoin")),1);
                offeringPool.splice((offeringPool.indexOf("shinyCoin")),1);
                localStorage.setItem(name,"false");
                break;
            case "fogThick": 
                offeringPool.splice((offeringPool.indexOf("clearRea")),1);
                offeringPool.splice((offeringPool.indexOf("faintRea")),1);
                offeringPool.splice((offeringPool.indexOf("hazyRea")),1);
                offeringPool.splice((offeringPool.indexOf("murkyRea")),1);
                localStorage.setItem(name,"false");
                break;
            case "hatch": 
                offeringPool.splice((offeringPool.indexOf("annoBlue")),1);
                offeringPool.splice((offeringPool.indexOf("vigoBlue")),1);
                localStorage.setItem(name,"false");
                break;
            case "hook": 
                offeringPool.splice((offeringPool.indexOf("petrOak")),1);
                localStorage.setItem(name,"false");
                break;
            case "azaKey": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "grandmaCook": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "heartLock": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "charWedPhoto": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "beefTallow": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "airlockDoors": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "alienFlora": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "crowEye": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "jigsawPiece":
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "shatteredBottle": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "strodeKey": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "hawkinsID": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "shatteredGlasses": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "macmillanBone": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "damagedPhoto": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "rpdBadge": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "lastMask": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "marysLetter": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "piedPiper": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "ichorousLoam": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "yamaokaCrest": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "unionShroud": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "vigoShroud": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "bindShroud": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            default: 
            
        }
    }
}
function randomOffering(){
    for(let l = offeringPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = offeringPool[l];
        offeringPool[l] = offeringPool[j];
        offeringPool[j] = k;
    }

    //document.getElementById("viewPool").innerHTML = offeringPool;


    let offering = offeringPool[offeringPool.length - 1];

    fixedOffering(offering);
}

function randomize(){
    randomPerks();
    randomChar();
    randomItem();
    randomOffering();
}
//Select/Deselect All Functions
function checking(id,boolean){
    $('#' + id).prop('checked',boolean);
    $('#' + id).trigger("onchange");
}
//Characters
function selectAllSurv(){
    if(!$("#dwigFai").is(":checked")){checking("dwigFai",true);}
    if(!$("#megTho").is(":checked")){checking("megTho",true);}
    if(!$("#clauMor").is(":checked")){checking("clauMor",true);}
    if(!$("#jakePar").is(":checked")){checking("jakePar",true);}
    if(!$("#neaKar").is(":checked")){checking("neaKar",true);}
    if(!$("#laurStr").is(":checked")){checking("laurStr",true);}
    if(!$("#aceVis").is(":checked")){checking("aceVis",true);}
    if(!$("#billOve").is(":checked")){checking("billOve",true);}
    if(!$("#fengMin").is(":checked")){checking("fengMin",true);}
    if(!$("#daviKin").is(":checked")){checking("daviKin",true);}
    if(!$("#quenSmi").is(":checked")){checking("quenSmi",true);}
    if(!$("#daviTap").is(":checked")){checking("daviTap",true);}   
    if(!$("#kateDen").is(":checked")){checking("kateDen",true);}
    if(!$("#adamFra").is(":checked")){checking("adamFra",true);}
    if(!$("#jeffJoh").is(":checked")){checking("jeffJoh",true);}
    if(!$("#janeRom").is(":checked")){checking("janeRom",true);}
    if(!$("#ashWil").is(":checked")){checking("ashWil",true);}
    if(!$("#nancWhe").is(":checked")){checking("nancWhe",true);}
    if(!$("#stevHar").is(":checked")){checking("stevHar",true);}
    if(!$("#yuiKim").is(":checked")){checking("yuiKim",true);}
    if(!$("#zariKas").is(":checked")){checking("zariKas",true);}
    if(!$("#cherMas").is(":checked")){checking("cherMas",true);}
    if(!$("#feliRic").is(":checked")){checking("feliRic",true);}
    if(!$("#elodRak").is(":checked")){checking("elodRak",true);}
    if(!$("#yunjLee").is(":checked")){checking("yunjLee",true);}
    if(!$("#jillVal").is(":checked")){checking("jillVal",true);}
    if(!$("#leonKen").is(":checked")){checking("leonKen",true);}
    if(!$("#mikaRei").is(":checked")){checking("mikaRei",true);}
    if(!$("#jonaVas").is(":checked")){checking("jonaVas",true);}
    if(!$("#yoicAsa").is(":checked")){checking("yoicAsa",true);}
    if(!$("#haddKau").is(":checked")){checking("haddKau",true);}
    if(!$("#adaWon").is(":checked")){checking("adaWon",true);}
    if(!$("#rebeCha").is(":checked")){checking("rebeCha",true);}
    if(!$("#vittTos").is(":checked")){checking("vittTos",true);}
    if(!$("#thalLyr").is(":checked")){checking("thalLyr",true);}
    if(!$("#renaLyr").is(":checked")){checking("renaLyr",true);}
    if(!$("#gabrSom").is(":checked")){checking("gabrSom",true);}
    if(!$("#nicoCag").is(":checked")){checking("nicoCag",true);}
    if(!$("#elleRip").is(":checked")){checking("elleRip",true);}
    if(!$("#alanWak").is(":checked")){checking("alanWak",true);}
    if(!$("#sablWar").is(":checked")){checking("sablWar",true);}
    if(!$("#theTro").is(":checked")){checking("theTro",true);}
    if(!$("#laraCro").is(":checked")){checking("laraCro",true);}
    if(!$("#trevBel").is(":checked")){checking("trevBel",true);}
    if(!$("#taurCai").is(":checked")){checking("taurCai",true);}
    if(!$("#orelRos").is(":checked")){checking("orelRos",true);}
    if(!$("#rickGri").is(":checked")){checking("rickGri",true);}
    if(!$("#michGri").is(":checked")){checking("michGri",true);}
    if(!$("#veeBoo").is(":checked")){checking("veeBoo",true);}
    if(!$("#dustHen").is(":checked")){checking("dustHen",true);}
    if(!$("#elev").is(":checked")){checking("elev",true);}
    if(!$("#kwonTae").is(":checked")){checking("kwonTae",true);}
    if(!$("#shanWii").is(":checked")){checking("shanWii",true);}
    if(!$("#auroSta").is(":checked")){checking("auroSta",true);}
    if(!$("#sienSha").is(":checked")){checking("sienSha",true);}
}
function deselectAllSurv(){
    if($("#dwigFai").is(":checked")){checking("dwigFai",false);}
    if($("#megTho").is(":checked")){checking("megTho",false);}
    if($("#clauMor").is(":checked")){checking("clauMor",false);}
    if($("#jakePar").is(":checked")){checking("jakePar",false);}
    if($("#neaKar").is(":checked")){checking("neaKar",false);}
    if($("#laurStr").is(":checked")){checking("laurStr",false);}
    if($("#aceVis").is(":checked")){checking("aceVis",false);}
    if($("#billOve").is(":checked")){checking("billOve",false);}
    if($("#fengMin").is(":checked")){checking("fengMin",false);}
    if($("#daviKin").is(":checked")){checking("daviKin",false);}
    if($("#quenSmi").is(":checked")){checking("quenSmi",false);}
    if($("#daviTap").is(":checked")){checking("daviTap",false);}   
    if($("#kateDen").is(":checked")){checking("kateDen",false);}
    if($("#adamFra").is(":checked")){checking("adamFra",false);}
    if($("#jeffJoh").is(":checked")){checking("jeffJoh",false);}
    if($("#janeRom").is(":checked")){checking("janeRom",false);}
    if($("#ashWil").is(":checked")){checking("ashWil",false);}
    if($("#nancWhe").is(":checked")){checking("nancWhe",false);}
    if($("#stevHar").is(":checked")){checking("stevHar",false);}
    if($("#yuiKim").is(":checked")){checking("yuiKim",false);}
    if($("#zariKas").is(":checked")){checking("zariKas",false);}
    if($("#cherMas").is(":checked")){checking("cherMas",false);}
    if($("#feliRic").is(":checked")){checking("feliRic",false);}
    if($("#elodRak").is(":checked")){checking("elodRak",false);}
    if($("#yunjLee").is(":checked")){checking("yunjLee",false);}
    if($("#jillVal").is(":checked")){checking("jillVal",false);}
    if($("#leonKen").is(":checked")){checking("leonKen",false);}
    if($("#mikaRei").is(":checked")){checking("mikaRei",false);}
    if($("#jonaVas").is(":checked")){checking("jonaVas",false);}
    if($("#yoicAsa").is(":checked")){checking("yoicAsa",false);}
    if($("#haddKau").is(":checked")){checking("haddKau",false);}
    if($("#adaWon").is(":checked")){checking("adaWon",false);}
    if($("#rebeCha").is(":checked")){checking("rebeCha",false);}
    if($("#vittTos").is(":checked")){checking("vittTos",false);}
    if($("#thalLyr").is(":checked")){checking("thalLyr",false);}
    if($("#renaLyr").is(":checked")){checking("renaLyr",false);}
    if($("#gabrSom").is(":checked")){checking("gabrSom",false);}
    if($("#nicoCag").is(":checked")){checking("nicoCag",false);}
    if($("#elleRip").is(":checked")){checking("elleRip",false);}
    if($("#alanWak").is(":checked")){checking("alanWak",false);}
    if($("#sablWar").is(":checked")){checking("sablWar",false);}
    if($("#theTro").is(":checked")){checking("theTro",false);}
    if($("#laraCro").is(":checked")){checking("laraCro",false);}
    if($("#trevBel").is(":checked")){checking("trevBel",false);}
    if($("#taurCai").is(":checked")){checking("taurCai",false);}
    if($("#orelRos").is(":checked")){checking("orelRos",false);}
    if($("#rickGri").is(":checked")){checking("rickGri",false);}
    if($("#michGri").is(":checked")){checking("michGri",false);}
    if($("#veeBoo").is(":checked")){checking("veeBoo",false);}
    if($("#dustHen").is(":checked")){checking("dustHen",false);}
    if($("#elev").is(":checked")){checking("elev",false);}
    if($("#kwonTae").is(":checked")){checking("kwonTae",false);}
    if($("#shanWii").is(":checked")){checking("shanWii",false);}
    if($("#auroSta").is(":checked")){checking("auroSta",false);}
    if($("#sienSha").is(":checked")){checking("sienSha",false);}
}
//Perks
function selectAllPerk(){
    if(!$("#univPerks").is(":checked")){checking("univPerks",true);}
    if(!$("#anyCho").is(":checked")){checking("anyCho",true);}
    if(!$("#noCho").is(":checked")){checking("noCho",true);}
    //Dwight Fairfield Perks
    if(!$("#bon").is(":checked")){checking("bon",true);}  
    if(!$("#lea").is(":checked")){checking("lea",true);}  
    if(!$("#proThy").is(":checked")){checking("proThy",true);} 
    //Meg Thomas Perks
    if(!$("#adr").is(":checked")){checking("adr",true);}  
    if(!$("#quiQui").is(":checked")){checking("quiQui",true);}  
    if(!$("#sprBur").is(":checked")){checking("sprBur",true);} 
    //Claudette Morel Perks
    if(!$("#botKno").is(":checked")){checking("botKno",true);}  
    if(!$("#emp").is(":checked")){checking("emp",true);}  
    if(!$("#selCar").is(":checked")){checking("selCar",true);}  
    //Jake Park Perks
    if(!$("#calSpi").is(":checked")){checking("calSpi",true);}  
    if(!$("#iroWil").is(":checked")){checking("iroWil",true);}  
    if(!$("#sab").is(":checked")){checking("sab",true);}  
    //Nea Karlsson Perks
    if(!$("#balLan").is(":checked")){checking("balLan",true);}  
    if(!$("#str").is(":checked")){checking("str",true);}  
    if(!$("#urbEva").is(":checked")){checking("urbEva",true);}  
    //Laurie Strode Perks
    if(!$("#decStr").is(":checked")){checking("decStr",true);}  
    if(!$("#objOfObs").is(":checked")){checking("objOfObs",true);}  
    if(!$("#solSur").is(":checked")){checking("solSur",true);}  
    //Ace Visconti Perks
    if(!$("#aceInTheHol").is(":checked")){checking("aceInTheHol",true);}  
    if(!$("#opeHan").is(":checked")){checking("opeHan",true);}  
    if(!$("#upTheAnt").is(":checked")){checking("upTheAnt",true);}  
    //William "Bill" Overbeck Perks
    if(!$("#borTim").is(":checked")){checking("borTim",true);}  
    if(!$("#lefBeh").is(":checked")){checking("lefBeh",true);}  
    if(!$("#unb").is(":checked")){checking("unb",true);}  
    //Feng Min Perks
    if(!$("#ale").is(":checked")){checking("ale",true);}  
    if(!$("#lit").is(":checked")){checking("lit",true);}  
    if(!$("#tec").is(":checked")){checking("tec",true);}  
    //David King Perks
    if(!$("#deaHar").is(":checked")){checking("deaHar",true);}  
    if(!$("#noMit").is(":checked")){checking("noMit",true);}  
    if(!$("#weGonLivFor").is(":checked")){checking("weGonLivFor",true);}  
    //Quentin Smith Perks
    if(!$("#pha").is(":checked")){checking("pha",true);}  
    if(!$("#vig").is(":checked")){checking("vig",true);}  
    if(!$("#wakUp").is(":checked")){checking("wakUp",true);}  
    //David Tapp Perks
    if(!$("#detHun").is(":checked")){checking("detHun",true);}  
    if(!$("#staOut").is(":checked")){checking("staOut",true);}  
    if(!$("#ten").is(":checked")){checking("ten",true);}  
    //Kate Denson Perks
    if(!$("#boiOve").is(":checked")){checking("boiOve",true);}  
    if(!$("#danWitMe").is(":checked")){checking("danWitMe",true);}  
    if(!$("#winOfOpp").is(":checked")){checking("winOfOpp",true);}  
    //Adam Francis Perks
    if(!$("#aut").is(":checked")){checking("aut",true);}  
    if(!$("#del").is(":checked")){checking("del",true);}  
    if(!$("#div").is(":checked")){checking("div",true);}  
    //Jeff Johansen Perks
    if(!$("#aft").is(":checked")){checking("aft",true);}  
    if(!$("#bre").is(":checked")){checking("bre",true);}  
    if(!$("#dis").is(":checked")){checking("dis",true);}  
    //Jane Romero Perks
    if(!$("#heaOn").is(":checked")){checking("heaOn",true);}  
    if(!$("#poi").is(":checked")){checking("poi",true);}  
    if(!$("#sol").is(":checked")){checking("sol",true);}  
    //Ash Willaims Perks
    if(!$("#bucUp").is(":checked")){checking("bucUp",true);}  
    if(!$("#fliFlo").is(":checked")){checking("fliFlo",true);}  
    if(!$("#metOfMan").is(":checked")){checking("metOfMan",true);}  
    //Nancy Wheeler Perks
    if(!$("#betTog").is(":checked")){checking("betTog",true);}  
    if(!$("#fix").is(":checked")){checking("fix",true);}  
    if(!$("#innStr").is(":checked")){checking("innStr",true);}  
    //Steve Harrington Perks
    if(!$("#bab").is(":checked")){checking("bab",true);}  
    if(!$("#cam").is(":checked")){checking("cam",true);}  
    if(!$("#secWin").is(":checked")){checking("secWin",true);}  
    //Yui Kimura Perks
    if(!$("#anyMeaNec").is(":checked")){checking("anyMeaNec",true);}  
    if(!$("#brea").is(":checked")){checking("brea",true);}  
    if(!$("#lucBre").is(":checked")){checking("lucBre",true);}  
    //Zarina Kassir Perks
    if(!$("#forThePeo").is(":checked")){checking("forThePeo",true);}  
    if(!$("#offTheRec").is(":checked")){checking("offTheRec",true);}  
    if(!$("#redHer").is(":checked")){checking("redHer",true);}  
    //Cheryl Mason Perks
    if(!$("#bloPac").is(":checked")){checking("bloPac",true);}  
    if(!$("#repAll").is(":checked")){checking("repAll",true);}  
    if(!$("#souGua").is(":checked")){checking("souGua",true);}  
    //Felix Richter Perks
    if(!$("#buiToLas").is(":checked")){checking("buiToLas",true);}  
    if(!$("#desMea").is(":checked")){checking("desMea",true);}  
    if(!$("#vis").is(":checked")){checking("vis",true);}  
    //Élodie Rakoto Perks
    if(!$("#app").is(":checked")){checking("app",true);}  
    if(!$("#dec").is(":checked")){checking("dec",true);}  
    if(!$("#powStr").is(":checked")){checking("powStr",true);}  
    //Yun-Jin Lee Perks
    if(!$("#fasTra").is(":checked")){checking("fasTra",true);}  
    if(!$("#selPre").is(":checked")){checking("selPre",true);}  
    if(!$("#smaHit").is(":checked")){checking("smaHit",true);}  
    //Jill Valentine Perks
    if(!$("#blaMin").is(":checked")){checking("blaMin",true);}  
    if(!$("#cou").is(":checked")){checking("cou",true);}  
    if(!$("#res").is(":checked")){checking("res",true);}  
    //Leon S. Kennedy Perks
    if(!$("#bitTheBul").is(":checked")){checking("bitTheBul",true);}  
    if(!$("#fla").is(":checked")){checking("fla",true);}  
    if(!$("#rooSpi").is(":checked")){checking("rooSpi",true);}  
    //Mikaela Reid Perks
    if(!$("#booCirOfHea").is(":checked")){checking("booCirOfHea",true);}  
    if(!$("#booShaSte").is(":checked")){checking("booShaSte",true);}  
    if(!$("#cla").is(":checked")){checking("cla",true);}  
    //Jonah Vasquez Perks
    if(!$("#booExp").is(":checked")){checking("booExp",true);}  
    if(!$("#corAct").is(":checked")){checking("corAct",true);}  
    if(!$("#ove").is(":checked")){checking("ove",true);}  
    //Yoichi Asakawa Perks
    if(!$("#booDarThe").is(":checked")){checking("booDarThe",true);}  
    if(!$("#empCon").is(":checked")){checking("empCon",true);}  
    if(!$("#parGui").is(":checked")){checking("parGui",true);}  
    //Haddie Kaur Perks
    if(!$("#innFoc").is(":checked")){checking("innFoc",true);}  
    if(!$("#over").is(":checked")){checking("over",true);}  
    if(!$("#resMan").is(":checked")){checking("resMan",true);}  
    //Ada Wong Perks
    if(!$("#lowPro").is(":checked")){checking("lowPro",true);}  
    if(!$("#reaHea").is(":checked")){checking("reaHea",true);}  
    if(!$("#wir").is(":checked")){checking("wir",true);}  
    //Rebecca Chambers Perks
    if(!$("#betThanNew").is(":checked")){checking("betThanNew",true);}  
    if(!$("#hyp").is(":checked")){checking("hyp",true);}  
    if(!$("#rea").is(":checked")){checking("rea",true);}  
    //Vittorio Toscano Perks
    if(!$("#fog").is(":checked")){checking("fog",true);}  
    if(!$("#potEne").is(":checked")){checking("potEne",true);} 
    if(!$("#quiGam").is(":checked")){checking("quiGam",true);}  
    //Thalita Lyra Perks
    if(!$("#cutLoo").is(":checked")){checking("cutLoo",true);}  
    if(!$("#friCom").is(":checked")){checking("friCom",true);} 
    if(!$("#teaPowOfTwo").is(":checked")){checking("teaPowOfTwo",true);}  
    //Renato Lyra Perks
    if(!$("#bacPla").is(":checked")){checking("bacPla",true);}  
    if(!$("#bloRus").is(":checked")){checking("bloRus",true);}  
    if(!$("#teaColSte").is(":checked")){checking("teaColSte",true);} 
    //Gabriel Soma Perks
    if(!$("#madForThi").is(":checked")){checking("madForThi",true);}  
    if(!$("#sca").is(":checked")){checking("sca",true);}  
    if(!$("#tro").is(":checked")){checking("tro",true);}  
    //Nicolas Cage Perks
    if(!$("#dra").is(":checked")){checking("dra",true);}  
    if(!$("#ploTwi").is(":checked")){checking("ploTwi",true);}  
    if(!$("#scePar").is(":checked")){checking("scePar",true);}  
    //Ellen Ripley Perks
    if(!$("#cheTra").is(":checked")){checking("cheTra",true);}  
    if(!$("#ligFoo").is(":checked")){checking("ligFoo",true);}  
    if(!$("#lucSta").is(":checked")){checking("lucSta",true);}  
    //Alan Wake Perks
    if(!$("#booIll").is(":checked")){checking("booIll",true);}  
    if(!$("#chaOfLig").is(":checked")){checking("chaOfLig",true);}  
    if(!$("#dea").is(":checked")){checking("dea",true);}  
    //Sable Ward Perks
    if(!$("#invWeaSpi").is(":checked")){checking("invWeaSpi",true);}  
    if(!$("#strInSha").is(":checked")){checking("strInSha",true);}  
    if(!$("#wic").is(":checked")){checking("wic",true);}  
    //The Troupe Perks
    if(!$("#barIns").is(":checked")){checking("barIns",true);}  
    if(!$("#mirIll").is(":checked")){checking("mirIll",true);}  
    if(!$("#stiSig").is(":checked")){checking("stiSig",true);}  
    //Lara Croft Perks
    if(!$("#fin").is(":checked")){checking("fin",true);}  
    if(!$("#har").is(":checked")){checking("har",true);}  
    if(!$("#spe").is(":checked")){checking("spe",true);}  
    //Trevor Belmont Perks
    if(!$("#exu").is(":checked")){checking("exu",true);}  
    if(!$("#eyeOfBel").is(":checked")){checking("eyeOfBel",true);}  
    if(!$("#momOfGlo").is(":checked")){checking("momOfGlo",true);}  
    //Taurie Cain Perks
    if(!$("#cleBre").is(":checked")){checking("cleBre",true);}  
    if(!$("#invTreCro").is(":checked")){checking("invTreCro",true);}  
    if(!$("#shoTheBur").is(":checked")){checking("shoTheBur",true);} 
    //Orela Rose Perks
    if(!$("#doNoHar").is(":checked")){checking("doNoHar",true);}  
    if(!$("#dutOfCar").is(":checked")){checking("dutOfCar",true);}  
    if(!$("#rapRes").is(":checked")){checking("rapRes",true);}
    //Rick Grimes Perks
    if(!$("#apoIng").is(":checked")){checking("apoIng",true);}  
    if(!$("#comAndGetMe").is(":checked")){checking("comAndGetMe",true);}  
    if(!$("#teaTouUp").is(":checked")){checking("teaTouUp",true);}
    //Michonne Grimes Perks
    if(!$("#con").is(":checked")){checking("con",true);}  
    if(!$("#lasSta").is(":checked")){checking("lasSta",true);}  
    if(!$("#teaThrDow").is(":checked")){checking("teaThrDow",true);}
    //Vee Boonyasak Perks
    if(!$("#ghoNot").is(":checked")){checking("ghoNot",true);}  
    if(!$("#oneTwoThrFou").is(":checked")){checking("oneTwoThrFou",true);}  
    if(!$("#roaLif").is(":checked")){checking("roaLif",true);}
    //Dustin Henderson Perks
    if(!$("#badBadBoo").is(":checked")){checking("badBadBoo",true);}  
    if(!$("#chaPla").is(":checked")){checking("chaPla",true);}  
    if(!$("#teaFulCir").is(":checked")){checking("teaFulCir",true);}
    //Eleven Perks
    if(!$("#extPer").is(":checked")){checking("extPer",true);}  
    if(!$("#teaSofSpo").is(":checked")){checking("teaSofSpo",true);}  
    if(!$("#weSeeYou").is(":checked")){checking("weSeeYou",true);}
    //Kwon Tae-young Perks
    if(!$("#aPlaForUs").is(":checked")){checking("aPlaForUs",true);}
    if(!$("#fivMovAhe").is(":checked")){checking("fivMovAhe",true);}
    if(!$("#floSta").is(":checked")){checking("floSta",true);}
    //Shane Wiigwaas Perks
    if(!$("#croExa").is(":checked")){checking("croExa",true);}
    if(!$("#lenAHan").is(":checked")){checking("lenAHan",true);}
    if(!$("#widOpeThr").is(":checked")){checking("widOpeThr",true);}
    //Aurora Stardotter Perks
    if(!$("#booSte").is(":checked")){checking("booSte",true);}
    if(!$("#fruYouLab").is(":checked")){checking("fruYouLab",true);}
    if(!$("#salCry").is(":checked")){checking("salCry",true);}
    //Sienna Shaw Perks
    if(!$("#besGifEve").is(":checked")){checking("besGifEve",true);}
    if(!$("#shaTra").is(":checked")){checking("shaTra",true);}
    if(!$("#valRag").is(":checked")){checking("valRag",true);}
}
function deselectAllPerk(){
    if($("#univPerks").is(":checked")){checking("univPerks",false);}
    if($("#anyCho").is(":checked")){checking("anyCho",false);}
    if($("#noCho").is(":checked")){checking("noCho",false);}
    //Dwight Fairfield Perks
    if($("#bon").is(":checked")){checking("bon",false);}  
    if($("#lea").is(":checked")){checking("lea",false);}  
    if($("#proThy").is(":checked")){checking("proThy",false);} 
    //Meg Thomas Perks
    if($("#adr").is(":checked")){checking("adr",false);}  
    if($("#quiQui").is(":checked")){checking("quiQui",false);}  
    if($("#sprBur").is(":checked")){checking("sprBur",false);} 
    //Claudette Morel Perks
    if($("#botKno").is(":checked")){checking("botKno",false);}  
    if($("#emp").is(":checked")){checking("emp",false);}  
    if($("#selCar").is(":checked")){checking("selCar",false);}  
    //Jake Park Perks
    if($("#calSpi").is(":checked")){checking("calSpi",false);}  
    if($("#iroWil").is(":checked")){checking("iroWil",false);}  
    if($("#sab").is(":checked")){checking("sab",false);}  
    //Nea Karlsson Perks
    if($("#balLan").is(":checked")){checking("balLan",false);}  
    if($("#str").is(":checked")){checking("str",false);}  
    if($("#urbEva").is(":checked")){checking("urbEva",false);}  
    //Laurie Strode Perks
    if($("#decStr").is(":checked")){checking("decStr",false);}  
    if($("#objOfObs").is(":checked")){checking("objOfObs",false);}  
    if($("#solSur").is(":checked")){checking("solSur",false);}  
    //Ace Visconti Perks
    if($("#aceInTheHol").is(":checked")){checking("aceInTheHol",false);}  
    if($("#opeHan").is(":checked")){checking("opeHan",false);}  
    if($("#upTheAnt").is(":checked")){checking("upTheAnt",false);}  
    //William "Bill" Overbeck Perks
    if($("#borTim").is(":checked")){checking("borTim",false);}  
    if($("#lefBeh").is(":checked")){checking("lefBeh",false);}  
    if($("#unb").is(":checked")){checking("unb",false);}  
    //Feng Min Perks
    if($("#ale").is(":checked")){checking("ale",false);}  
    if($("#lit").is(":checked")){checking("lit",false);}  
    if($("#tec").is(":checked")){checking("tec",false);}  
    //David King Perks
    if($("#deaHar").is(":checked")){checking("deaHar",false);}  
    if($("#noMit").is(":checked")){checking("noMit",false);}  
    if($("#weGonLivFor").is(":checked")){checking("weGonLivFor",false);}  
    //Quentin Smith Perks
    if($("#pha").is(":checked")){checking("pha",false);}  
    if($("#vig").is(":checked")){checking("vig",false);}  
    if($("#wakUp").is(":checked")){checking("wakUp",false);}  
    //David Tapp Perks
    if($("#detHun").is(":checked")){checking("detHun",false);}  
    if($("#staOut").is(":checked")){checking("staOut",false);}  
    if($("#ten").is(":checked")){checking("ten",false);}  
    //Kate Denson Perks
    if($("#boiOve").is(":checked")){checking("boiOve",false);}  
    if($("#danWitMe").is(":checked")){checking("danWitMe",false);}  
    if($("#winOfOpp").is(":checked")){checking("winOfOpp",false);}  
    //Adam Francis Perks
    if($("#aut").is(":checked")){checking("aut",false);}  
    if($("#del").is(":checked")){checking("del",false);}  
    if($("#div").is(":checked")){checking("div",false);}  
    //Jeff Johansen Perks
    if($("#aft").is(":checked")){checking("aft",false);}  
    if($("#bre").is(":checked")){checking("bre",false);}  
    if($("#dis").is(":checked")){checking("dis",false);}  
    //Jane Romero Perks
    if($("#heaOn").is(":checked")){checking("heaOn",false);}  
    if($("#poi").is(":checked")){checking("poi",false);}  
    if($("#sol").is(":checked")){checking("sol",false);}  
    //Ash Willaims Perks
    if($("#bucUp").is(":checked")){checking("bucUp",false);}  
    if($("#fliFlo").is(":checked")){checking("fliFlo",false);}  
    if($("#metOfMan").is(":checked")){checking("metOfMan",false);}  
    //Nancy Wheeler Perks
    if($("#betTog").is(":checked")){checking("betTog",false);}  
    if($("#fix").is(":checked")){checking("fix",false);}  
    if($("#innStr").is(":checked")){checking("innStr",false);}  
    //Steve Harrington Perks
    if($("#bab").is(":checked")){checking("bab",false);}  
    if($("#cam").is(":checked")){checking("cam",false);}  
    if($("#secWin").is(":checked")){checking("secWin",false);}  
    //Yui Kimura Perks
    if($("#anyMeaNec").is(":checked")){checking("anyMeaNec",false);}  
    if($("#brea").is(":checked")){checking("brea",false);}  
    if($("#lucBre").is(":checked")){checking("lucBre",false);}  
    //Zarina Kassir Perks
    if($("#forThePeo").is(":checked")){checking("forThePeo",false);}  
    if($("#offTheRec").is(":checked")){checking("offTheRec",false);}  
    if($("#redHer").is(":checked")){checking("redHer",false);}  
    //Cheryl Mason Perks
    if($("#bloPac").is(":checked")){checking("bloPac",false);}  
    if($("#repAll").is(":checked")){checking("repAll",false);}  
    if($("#souGua").is(":checked")){checking("souGua",false);}  
    //Felix Richter Perks
    if($("#buiToLas").is(":checked")){checking("buiToLas",false);}  
    if($("#desMea").is(":checked")){checking("desMea",false);}  
    if($("#vis").is(":checked")){checking("vis",false);}  
    //Élodie Rakoto Perks
    if($("#app").is(":checked")){checking("app",false);}  
    if($("#dec").is(":checked")){checking("dec",false);}  
    if($("#powStr").is(":checked")){checking("powStr",false);}  
    //Yun-Jin Lee Perks
    if($("#fasTra").is(":checked")){checking("fasTra",false);}  
    if($("#selPre").is(":checked")){checking("selPre",false);}  
    if($("#smaHit").is(":checked")){checking("smaHit",false);}  
    //Jill Valentine Perks
    if($("#blaMin").is(":checked")){checking("blaMin",false);}  
    if($("#cou").is(":checked")){checking("cou",false);}  
    if($("#res").is(":checked")){checking("res",false);}  
    //Leon S. Kennedy Perks
    if($("#bitTheBul").is(":checked")){checking("bitTheBul",false);}  
    if($("#fla").is(":checked")){checking("fla",false);}  
    if($("#rooSpi").is(":checked")){checking("rooSpi",false);}  
    //Mikaela Reid Perks
    if($("#booCirOfHea").is(":checked")){checking("booCirOfHea",false);}  
    if($("#booShaSte").is(":checked")){checking("booShaSte",false);}  
    if($("#cla").is(":checked")){checking("cla",false);}  
    //Jonah Vasquez Perks
    if($("#booExp").is(":checked")){checking("booExp",false);}  
    if($("#corAct").is(":checked")){checking("corAct",false);}  
    if($("#ove").is(":checked")){checking("ove",false);}  
    //Yoichi Asakawa Perks
    if($("#booDarThe").is(":checked")){checking("booDarThe",false);}  
    if($("#empCon").is(":checked")){checking("empCon",false);}  
    if($("#parGui").is(":checked")){checking("parGui",false);}  
    //Haddie Kaur Perks
    if($("#innFoc").is(":checked")){checking("innFoc",false);}  
    if($("#over").is(":checked")){checking("over",false);}  
    if($("#resMan").is(":checked")){checking("resMan",false);}  
    //Ada Wong Perks
    if($("#lowPro").is(":checked")){checking("lowPro",false);}  
    if($("#reaHea").is(":checked")){checking("reaHea",false);}  
    if($("#wir").is(":checked")){checking("wir",false);}  
    //Rebecca Chambers Perks
    if($("#betThanNew").is(":checked")){checking("betThanNew",false);}  
    if($("#hyp").is(":checked")){checking("hyp",false);}  
    if($("#rea").is(":checked")){checking("rea",false);}  
    //Vittorio Toscano Perks
    if($("#fog").is(":checked")){checking("fog",false);}  
    if($("#potEne").is(":checked")){checking("potEne",false);} 
    if($("#quiGam").is(":checked")){checking("quiGam",false);}  
    //Thalita Lyra Perks
    if($("#cutLoo").is(":checked")){checking("cutLoo",false);}  
    if($("#friCom").is(":checked")){checking("friCom",false);} 
    if($("#teaPowOfTwo").is(":checked")){checking("teaPowOfTwo",false);}  
    //Renato Lyra Perks
    if($("#bacPla").is(":checked")){checking("bacPla",false);}  
    if($("#bloRus").is(":checked")){checking("bloRus",false);}  
    if($("#teaColSte").is(":checked")){checking("teaColSte",false);} 
    //Gabriel Soma Perks
    if($("#madForThi").is(":checked")){checking("madForThi",false);}  
    if($("#sca").is(":checked")){checking("sca",false);}  
    if($("#tro").is(":checked")){checking("tro",false);}  
    //Nicolas Cage Perks
    if($("#dra").is(":checked")){checking("dra",false);}  
    if($("#ploTwi").is(":checked")){checking("ploTwi",false);}  
    if($("#scePar").is(":checked")){checking("scePar",false);}  
    //Ellen Ripley Perks
    if($("#cheTra").is(":checked")){checking("cheTra",false);}  
    if($("#ligFoo").is(":checked")){checking("ligFoo",false);}  
    if($("#lucSta").is(":checked")){checking("lucSta",false);}  
    //Alan Wake Perks
    if($("#booIll").is(":checked")){checking("booIll",false);}  
    if($("#chaOfLig").is(":checked")){checking("chaOfLig",false);}  
    if($("#dea").is(":checked")){checking("dea",false);}  
    //Sable Ward Perks
    if($("#invWeaSpi").is(":checked")){checking("invWeaSpi",false);}  
    if($("#strInSha").is(":checked")){checking("strInSha",false);}  
    if($("#wic").is(":checked")){checking("wic",false);}  
    //The Troupe Perks
    if($("#barIns").is(":checked")){checking("barIns",false);}  
    if($("#mirIll").is(":checked")){checking("mirIll",false);}  
    if($("#stiSig").is(":checked")){checking("stiSig",false);}  
    //Lara Croft Perks
    if($("#fin").is(":checked")){checking("fin",false);}  
    if($("#har").is(":checked")){checking("har",false);}  
    if($("#spe").is(":checked")){checking("spe",false);}  
    //Trevor Belmont Perks
    if($("#exu").is(":checked")){checking("exu",false);}  
    if($("#eyeOfBel").is(":checked")){checking("eyeOfBel",false);}  
    if($("#momOfGlo").is(":checked")){checking("momOfGlo",false);}  
    //Taurie Cain Perks
    if($("#cleBre").is(":checked")){checking("cleBre",false);}  
    if($("#invTreCro").is(":checked")){checking("invTreCro",false);}  
    if($("#shoTheBur").is(":checked")){checking("shoTheBur",false);} 
    //Orela Rose Perks
    if($("#doNoHar").is(":checked")){checking("doNoHar",false);}  
    if($("#dutOfCar").is(":checked")){checking("dutOfCar",false);}  
    if($("#rapRes").is(":checked")){checking("rapRes",false);} 
    //Rick Grimes Perks
    if($("#apoIng").is(":checked")){checking("apoIng",false);}  
    if($("#comAndGetMe").is(":checked")){checking("comAndGetMe",false);}  
    if($("#teaTouUp").is(":checked")){checking("teaTouUp",false);} 
    //Michonne Grimes Perks
    if($("#con").is(":checked")){checking("con",false);}  
    if($("#lasSta").is(":checked")){checking("lasSta",false);}  
    if($("#teaThrDow").is(":checked")){checking("teaThrDow",false);} 
    //Vee Boonyasak Perks
    if($("#ghoNot").is(":checked")){checking("ghoNot",false);}  
    if($("#oneTwoThrFou").is(":checked")){checking("oneTwoThrFou",false);}  
    if($("#roaLif").is(":checked")){checking("roaLif",false);}
    //Dustin Henderson Perks
    if($("#badBadBoo").is(":checked")){checking("badBadBoo",false);}  
    if($("#chaPla").is(":checked")){checking("chaPla",false);}  
    if($("#teaFulCir").is(":checked")){checking("teaFulCir",false);}
    //Eleven Perks
    if($("#extPer").is(":checked")){checking("extPer",false);}  
    if($("#teaSofSpo").is(":checked")){checking("teaSofSpo",false);}  
    if($("#weSeeYou").is(":checked")){checking("weSeeYou",false);}
    //Kwon Tae-young Perks
    if($("#aPlaForUs").is(":checked")){checking("aPlaForUs",false);}
    if($("#fivMovAhe").is(":checked")){checking("fivMovAhe",false);}
    if($("#floSta").is(":checked")){checking("floSta",false);}
    //Shane Wiigwaas Perks
    if($("#croExa").is(":checked")){checking("croExa",false);}
    if($("#lenAHan").is(":checked")){checking("lenAHan",false);}
    if($("#widOpeThr").is(":checked")){checking("widOpeThr",false);}
    //Aurora Stardotter Perks
    if($("#booSte").is(":checked")){checking("booSte",false);}
    if($("#fruYouLab").is(":checked")){checking("fruYouLab",false);}
    if($("#salCry").is(":checked")){checking("salCry",false);}
    //Sienna Shaw Perks
    if($("#besGifEve").is(":checked")){checking("besGifEve",false);}
    if($("#shaTra").is(":checked")){checking("shaTra",false);}
    if($("#valRag").is(":checked")){checking("valRag",false);}
}
//Items
function selectAllItem(){
//Fog Vials
    if(!$("#fogVial").is(":checked")){checking("fogVial",true);}
    if(!$("#fogVialAnyAddon").is(":checked")){checking("fogVialAnyAddon",true);}
    if(!$("#fogVialCommons").is(":checked")){checking("fogVialCommons",true);}
    if(!$("#fogVialUncommons").is(":checked")){checking("fogVialUncommons",true);}
    if(!$("#fogVialRares").is(":checked")){checking("fogVialRares",true);}
    if(!$("#fogVialVeryRares").is(":checked")){checking("fogVialVeryRares",true);}
    if(!$("#fogVialUltraRares").is(":checked")){checking("fogVialUltraRares",true);}
//Flashlights
    if(!$("#flashlight").is(":checked")){checking("flashlight",true);}
    if(!$("#flashlightAnyAddon").is(":checked")){checking("flashlightAnyAddon",true);}
    if(!$("#flashlightCommons").is(":checked")){checking("flashlightCommons",true);}
    if(!$("#flashlightUncommons").is(":checked")){checking("flashlightUncommons",true);}
    if(!$("#flashlightRares").is(":checked")){checking("flashlightRares",true);}
    if(!$("#flashlightVeryRares").is(":checked")){checking("flashlightVeryRares",true);}
    if(!$("#flashlightUltraRares").is(":checked")){checking("flashlightUltraRares",true);}
//Keys
    if(!$("#key").is(":checked")){checking("key",true);}
    if(!$("#keyAnyAddon").is(":checked")){checking("keyAnyAddon",true);}
    if(!$("#keyCommons").is(":checked")){checking("keyCommons",true);}
    if(!$("#keyUncommons").is(":checked")){checking("keyUncommons",true);}
    if(!$("#keyRares").is(":checked")){checking("keyRares",true);}
    if(!$("#keyVeryRares").is(":checked")){checking("keyVeryRares",true);}
//Maps
    if(!$("#map").is(":checked")){checking("map",true);}
    if(!$("#mapAnyAddon").is(":checked")){checking("mapAnyAddon",true);}
    if(!$("#mapCommons").is(":checked")){checking("mapCommons",true);}
    if(!$("#mapUncommons").is(":checked")){checking("mapUncommons",true);}
    if(!$("#mapRares").is(":checked")){checking("mapRares",true);}
    if(!$("#mapVeryRares").is(":checked")){checking("mapVeryRares",true);}
//Medkits
    if(!$("#medkit").is(":checked")){checking("medkit",true);}
    if(!$("#medkitAnyAddon").is(":checked")){checking("medkitAnyAddon",true);}
    if(!$("#medkitCommons").is(":checked")){checking("medkitCommons",true);}
    if(!$("#medkitUncommons").is(":checked")){checking("medkitUncommons",true);}
    if(!$("#medkitRares").is(":checked")){checking("medkitRares",true);}
    if(!$("#medkitVeryRares").is(":checked")){checking("medkitVeryRares",true);}
    if(!$("#medkitUltraRares").is(":checked")){checking("medkitUltraRares",true);}
//Toolboxes
    if(!$("#toolbox").is(":checked")){checking("toolbox",true);}
    if(!$("#toolboxAnyAddon").is(":checked")){checking("toolboxAnyAddon",true);}
    if(!$("#toolboxCommons").is(":checked")){checking("toolboxCommons",true);}
    if(!$("#toolboxUncommons").is(":checked")){checking("toolboxUncommons",true);}
    if(!$("#toolboxRares").is(":checked")){checking("toolboxRares",true);}
    if(!$("#toolboxUltraRares").is(":checked")){checking("toolboxUltraRares",true);}
}
function deselectAllItem(){
//Fog Vials
    if($("#fogVial").is(":checked")){checking("fogVial",false);}
    if($("#fogVialAnyAddon").is(":checked")){checking("fogVialAnyAddon",false);}
    if($("#fogVialCommons").is(":checked")){checking("fogVialCommons",false);}
    if($("#fogVialUncommons").is(":checked")){checking("fogVialUncommons",false);}
    if($("#fogVialRares").is(":checked")){checking("fogVialRares",false);}
    if($("#fogVialVeryRares").is(":checked")){checking("fogVialVeryRares",false);}
    if($("#fogVialUltraRares").is(":checked")){checking("fogVialUltraRares",false);}
//Flashlights
    if($("#flashlight").is(":checked")){checking("flashlight",false);}
    if($("#flashlightAnyAddon").is(":checked")){checking("flashlightAnyAddon",false);}
    if($("#flashlightCommons").is(":checked")){checking("flashlightCommons",false);}
    if($("#flashlightUncommons").is(":checked")){checking("flashlightUncommons",false);}
    if($("#flashlightRares").is(":checked")){checking("flashlightRares",false);}
    if($("#flashlightVeryRares").is(":checked")){checking("flashlightVeryRares",false);}
    if($("#flashlightUltraRares").is(":checked")){checking("flashlightUltraRares",false);}
//Keys
    if($("#key").is(":checked")){checking("key",false);}
    if($("#keyAnyAddon").is(":checked")){checking("keyAnyAddon",false);}
    if($("#keyCommons").is(":checked")){checking("keyCommons",false);}
    if($("#keyUncommons").is(":checked")){checking("keyUncommons",false);}
    if($("#keyRares").is(":checked")){checking("keyRares",false);}
    if($("#keyVeryRares").is(":checked")){checking("keyVeryRares",false);}
//Maps
    if($("#map").is(":checked")){checking("map",false);}
    if($("#mapAnyAddon").is(":checked")){checking("mapAnyAddon",false);}
    if($("#mapCommons").is(":checked")){checking("mapCommons",false);}
    if($("#mapUncommons").is(":checked")){checking("mapUncommons",false);}
    if($("#mapRares").is(":checked")){checking("mapRares",false);}
    if($("#mapVeryRares").is(":checked")){checking("mapVeryRares",false);}
//Medkits
    if($("#medkit").is(":checked")){checking("medkit",false);}
    if($("#medkitAnyAddon").is(":checked")){checking("medkitAnyAddon",false);}
    if($("#medkitCommons").is(":checked")){checking("medkitCommons",false);}
    if($("#medkitUncommons").is(":checked")){checking("medkitUncommons",false);}
    if($("#medkitRares").is(":checked")){checking("medkitRares",false);}
    if($("#medkitVeryRares").is(":checked")){checking("medkitVeryRares",false);}
    if($("#medkitUltraRares").is(":checked")){checking("medkitUltraRares",false);}
//Toolboxes
    if($("#toolbox").is(":checked")){checking("toolbox",false);}
    if($("#toolboxAnyAddon").is(":checked")){checking("toolboxAnyAddon",false);}
    if($("#toolboxCommons").is(":checked")){checking("toolboxCommons",false);}
    if($("#toolboxUncommons").is(":checked")){checking("toolboxUncommons",false);}
    if($("#toolboxRares").is(":checked")){checking("toolboxRares",false);}
    if($("#toolboxUltraRares").is(":checked")){checking("toolboxUltraRares",false);}
}
//Offerings
function selectAllOffering(){
    if(!$("#bloodpoints").is(":checked")){checking("bloodpoints",true);}
    if(!$("#luck").is(":checked")){checking("luck",true);}
    if(!$("#mapMods").is(":checked")){checking("mapMods",true);}
    if(!$("#realm").is(":checked")){checking("realm",true);}
    if(!$("#shroud").is(":checked")){checking("shroud",true);}
}
function deselectAllOffering(){
    if ($("#bloodpoints").is(":checked")){checking("bloodpoints",false);}
    if ($("#luck").is(":checked")){checking("luck",false);}
    if ($("#mapMods").is(":checked")){checking("mapMods",false);}
    if ($("#realm").is(":checked")){checking("realm",false);}
    if ($("#shroud").is(":checked")){checking("shroud",false);}
    if ($("#allCategories").is(":checked")){checking("allCategories",false);}
    if ($("#altruism").is(":checked")){checking("altruism",false);}
    if ($("#boldness").is(":checked")){checking("boldness",false);}
    if ($("#objectives").is(":checked")){checking("objectives",false);}
    if ($("#survival").is(":checked")){checking("survival",false);}
    if ($("#singleLuck").is(":checked")){checking("singleLuck",false);}
    if ($("#allLuck").is(":checked")){checking("allLuck",false);}
    if ($("#wards").is(":checked")){checking("wards",false);}
    if ($("#basement").is(":checked")){checking("basement",false);}
    if ($("#chests").is(":checked")){checking("chests",false);}
    if ($("#fogThick").is(":checked")){checking("fogThick",false);}
    if ($("#hatch").is(":checked")){checking("hatch",false);}
    if ($("#hook").is(":checked")){checking("hook",false);}
    if ($("#azaKey").is(":checked")){checking("azaKey",false);}
    if ($("#grandmaCook").is(":checked")){checking("grandmaCook",false);}
    if ($("#heartLock").is(":checked")){checking("heartLock",false);}
    if ($("#charWedPhoto").is(":checked")){checking("charWedPhoto",false);}
    if ($("#beefTallow").is(":checked")){checking("beefTallow",false);}
    if ($("#airlockDoors").is(":checked")){checking("airlockDoors",false);}
    if ($("#alienFlora").is(":checked")){checking("alienFlora",false);}
    if ($("#crowEye").is(":checked")){checking("crowEye",false);}
    if ($("#jigsawPiece").is(":checked")){checking("jigsawPiece",false);}
    if ($("#shatteredBottle").is(":checked")){checking("shatteredBottle",false);}
    if ($("#strodeKey").is(":checked")){checking("strodeKey",false);}
    if ($("#hawkinsID").is(":checked")){checking("hawkinsID",false);}
    if ($("#shatteredGlasses").is(":checked")){checking("shatteredGlasses",false);}
    if ($("#macmillanBone").is(":checked")){checking("macmillanBone",false);}
    if ($("#damagedPhoto").is(":checked")){checking("damagedPhoto",false);}
    if ($("#rpdBadge").is(":checked")){checking("rpdBadge",false);}
    if ($("#lastMask").is(":checked")){checking("lastMask",false);}
    if ($("#marysLetter").is(":checked")){checking("marysLetter",false);}
    if ($("#piedPiper").is(":checked")){checking("piedPiper",false);}
    if ($("#ichorousLoam").is(":checked")){checking("ichorousLoam",false);}
    if ($("#yamaokaCrest").is(":checked")){checking("yamaokaCrest",false);}
    if ($("#unionShroud").is(":checked")){checking("unionShroud",false);}
    if ($("#vigoShroud").is(":checked")){checking("vigoShroud",false);}
    if ($("#bindShroud").is(":checked")){checking("bindShroud",false);}
    
}
//After Randomize Display Fixes
//Perks
/**For adding a new Perk info
  document.getElementById("perk" + (i + 1) + "Img").src="";
  document.getElementById("perk" + (i + 1)).innerHTML = "";
  document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
  document.getElementById("perkTooltip" + (i + 1)).innerHTML = `
  <b style="color: #e8c252;">Tier1</b>/
  <b style="color: #199b1e;">Tier2</b>/
  <b style="color: #ac3ee3;">Tier3</b>`;
  break;
*/
function fixedPerks(perk1,perk2,perk3,perk4){
    const perks = [perk1,perk2,perk3,perk4];
    for (let i = 0; i < 4; i++){
        switch (perks[i]){
        //Any Choice Perks Start 
            case "anyCho":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Random Choice Survivor Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Any Choice";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = "Choose any Perk that you want in this slot";
                break;
        //No Choice Perks Start
            case "noCho":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/No Choice Survivor Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No Choice";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = "Lose any Perk from this slot";
                break;
        //Universal Perks Start
            case "darSen":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Dark Sense.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dark Sense";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When the <b>Trial starts</b> and after a <b>Generator is completed</b>, you gain <b>1 Token</b>, up to <b>5 Tokens</b>.<br>
                <i>Dark Sense</i> activates when the Killer gets within <b>20 metres</b> of your location, spend <b>1 Token</b> and for the next <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b> seconds:
                <ul><li>The <b>Aura of the Killer</b> is revealed to you</li>
                <li>The <b>Aura of other Survivors</b> is revealed to you</li>
                <li>The <b>Aura of Pallets and Windows</b> within <b>32</b> meters is revealed to you</li></ul>
                <i>Dark Sense</i> deactivates after use`;
                break;
            case "dejVu":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Deja Vu.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Déjà Vu";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of whichever <b>3 Generators are currently in closest proximity to one another</b> are revealed to you.<br><br>
                Increases your Repair speed on <b>those Generators</b> by 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> %`;
                break;
            case "hope":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Hope.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hope";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once the Exit Gates are <b>powered</b>, <i>Hope</i> activates:
                <ul><li>Grants a <b>permanent</b> 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> % <b>Haste</b> Status Effect</li></ul>`;
                break;
            case "kindred":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Kindred.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Kindred";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever any Survivor is hooked, <i>Kindred</i> activates and applies the following effects:
                <ul><li>The <b>Aura of the Killer</b> is revealed to all Survivors whenever the Killer comes within 
                <b style="color: #e8c252;">14</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">16</b> metres of the Hook</li>
                <li>If you <b>are the Hooked Survivor</b>, the <b>Auras</b> of all Survivors are revealed to each other</li>
                <li>If you <b>are not the Hooked Survivor</b>, the <b>Auras</b> of all other Survivors are only revealed to you</li></ul>`;
                break;
            case "lightweight":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Lightweight.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lightweight";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Reduces the Lifetime of your <b>Scratch Marks</b> by 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds<br><br>
                Reduces the Spawn chance of patches of <b>Scratch Marks</b> by <b>-60%</b>, making their spacing inconsistent`;
                break;
            case "noOneLefBeh":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/No One Left Behind.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No One Left Behind";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once the Exit Gates are <b>powered</b>, <i>No One Left Behind</i> activates and applies the following effects:
                <dl><li>The <b>Auras</b> of all other Survivors are revealed to you</li>
                <li>Increases the Action speeds for Healing and Unhooking by 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">90</b>/
                <b style="color: #ac3ee3;">100</b> %</li>
                <li>Increases the strength of the <b>Haste</b> Status Effect of Survivors unhooked by you by <b>+10%</b></li></dl>`;
                break;
            case "pluIns":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Plunderers Instinct.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Plunder's Instinct";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of <b>Chests and Items</b> are revealed to you<br><br>
                You unlock <b>Chests</b> <b style="color: #e8c252;">150</b>/
                <b style="color: #199b1e;">175</b>/
                <b style="color: #ac3ee3;">200</b> % faster<br><br>
                Increases the Odds of finding <b>Items of higher Rarities</b> in Chests by <b>+50%</b>`;
                break;
            case "premonition":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Premonition.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Premonition";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>not chased by the Killer</b>, whenever you <b>look in the Killer's direction</b> within <b>32</b> meters:
                <ul><li>You are notified with an <b>audio cue</b></li>
                <li>You see the <b>Killer's Aura</b> for <b>3</b> seconds</li></ul>
                <i>Premonition</i> has a cooldown of 
                <b style="color: #e8c252;">55</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">45</b> seconds`;
                break;
            case "resilience":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Resilience.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Resilience";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>injured</b>, increases the Action speeds for the following interactions by 
                <b style="color: #e8c252;">7</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">9</b> %:
                <ul><li>Blessing or Cleansing Totems</li>
                <li>Healing yourself or other Survivors</li>
                <li>Opening Exit Gates</li>
                <li>Repairing Generators</li>
                <li>Sabotaging Hooks</li>
                <li>Searching Chests</li>
                <li>Unhooking other Survivors</li>
                <li>Vaulting Windows</li></ul>`;
                break;
            case "sliMea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Slippery Meat.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Slippery Meat";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Other Survivors unhook you <b style="color: #e8c252;">65</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">75</b> % faster<br><br>
                Whenever you are unhooked, you gain <b>7%</b> more <b>Haste</b> Status Effect`;
                break;
            case "smaGam":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Small Game.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Small Game";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Within 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">11</b>/
                <b style="color: #ac3ee3;">12</b> metres of a <b>Totem</b>, you see it's <b>Aura</b>`;
                break;
            case "spiChi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Spine Chill.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Spine Chill";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the Killer is within <b>40 metres</b> of your location <b>and looking at you with a clear Line of Sight</b>, <i>Spine Chill</i> activates:
                <dl><li>You are notified with an <b>audio cue</b></li>
                <li>You cannot scream for <b>12</b> seconds</li>
                <li>You vault <b>10</b>% faster for <b>12</b> seconds</li></dl>
                <i>Spine Chill</i> has a cooldown of <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "thiIsNotHap":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/This Is Not Happening.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "This is Not Happening";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the Success zone of Good Skill Checks while Repairing and Healing by 
                <b style="color: #e8c252;">150</b>/
                <b style="color: #199b1e;">175</b>/
                <b style="color: #ac3ee3;">200</b> %`;
                break;
            case "weMakIt":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/Well Make It.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "We'll Make It";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After unhooking another Survivor, <i>We'll Make It</i> activates:
                <ul><li>Increases your Healing speed to <b>other Survivors</b> by <b>+100%</b> for 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">80</b>/
                <b style="color: #ac3ee3;">90</b> seconds</li></ul>`;
                break;
    //Unique Survivor Perks Start

        //Dwight Fairfield Perks
            case "bon":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dwight Fairfield/Bond.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bond";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of all other Survivors are revealed to you within 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">36</b> metres`;
                break;
            case "lea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dwight Fairfield/Leader.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Leader";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Other Survivors within <b>10 metres</b> of your location benefit from the following effect:
                <dl><li>Increases the Action speeds for <b>Cleansing, Gate-Opening, Healing, Sabotaging, Unhooking, and Unlocking</b> by 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> %</li>
                <dd>- This effect lingers for <b>15 seconds</b> after leaving the Area of Effect</dd></dl>
                Survivors can only be affected by <b>one</b> instance of <i>Leader</i> at a time`;
                break;
            case "proThy":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dwight Fairfield/Prove Thyself.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Prove Thyself";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the Repair speed by a stackable 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> % <b>per other Survivor</b> within <b>4 metres</b> of your location, up to a maximum of
                <b style="color: #e8c252;">18</b>/
                <b style="color: #199b1e;">24</b>/
                <b style="color: #ac3ee3;">30</b> %<br><br>
                <i>Prove Thyself</i> extends its effect to all Survivors within its range.<br><br>
                Survivors can only be affected by <b>one</b> instance of <i>Prove Thyself</i> at a time`;
                break;
        //Meg Thomas Perks
            case "adr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Meg Thomas/Adrenaline.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Adrenaline";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once the Exit Gates are <b>powered</b>, <i>Adrenaline</i> activates:
                <ul><li>Instantly heal the equivalent of <b>1 Health State</b></li>
                <li>Grants a <b>+50% Haste</b> Status Effect for <b>4 seconds</b></li></ul>
                <i>Adrenaline</i> ignores an existing <b>Exhausted</b> Status Effect , but causes it for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds`;
                break;
            case "quiQui":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Meg Thomas/Quick and Quiet.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Quick & Quiet";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When performing a <b>Rushed action</b> to vault across <b>Pallets or Windows</b>, or to enter or exit <b>Lockers</b>, <i>Quick & Quiet</i> triggers its effect:
                <ul><li>Suppresses all noises related to those interactions and the accompanying <b>Loud Noise Notification</b></li></ul>
                <i>Quick & Quiet</i> has a cooldown of 
                <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">15</b> seconds`;
                break;
            case "sprBur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Meg Thomas/Sprint Burst.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Sprint Burst";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Starting to run triggers <i>Sprint Burst</i>:
                <ul><li>Grants a <b>+50% Haste</b> Status Effect for <b>2 seconds</b></li></ul>
                <i>Sprint Burst</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds<br><br>
                <i>Sprint Burst</i> cannot be used when <b>Exhausted</b>`;
                break;
        //Claudette Morel Perks
            case "botKno":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Claudette Morel/Botany Knowledge.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Botany Knowledge";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases your Healing speed by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">50</b> %<br>`;
                break;
            case "emp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Claudette Morel/Empathy.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Empathy";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras of injured or dying Survivors</b> are revealed to you within 
                <b style="color: #e8c252;">64</b>/
                <b style="color: #199b1e;">96</b>/
                <b style="color: #ac3ee3;">128</b> metres`;
                break;
            case "selCar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Claudette Morel/Self-Care.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Self-Care";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Unlocks the Self-Care ability:
                <ul><li>Grants the ability to <b>self-heal without needing a Med-Kit</b> at 
                <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">35</b> % of the regular Healing speed</li></ul>`;
                break;
        //Jake Park Perks
            case "calSpi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jake Park/Calm Spirit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Calm Spirit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Prevents Crows from being alerted by your proximity and flying off, unless they are being stepped on<br><br>
                Suppresses the <b>urge to scream from any cause</b> at all times<br><br>
                Suppresses all noises related to <b>unlocking Chests</b>, and <b>cleansing or blessing Totems</b><br><br>
                Speeds up the Interaction speeds with <b>Chests</b> and <b>Totems</b> by 
                <b style="color: #e8c252;">23</b>/
                <b style="color: #199b1e;">24</b>/
                <b style="color: #ac3ee3;">25</b> %`;
                break;
            case "iroWil":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jake Park/Iron Will.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Iron Will";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Reduces the <b>volume of Grunts of Pain</b> while in the <b>Injured State</b> by 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">90</b>/
                <b style="color: #ac3ee3;">100</b> %<br><br>
                <i>Iron Will</i> cannot be used when suffering from <b>Exhaustion</b>, but does not cause the <b>Exhausted</b> Status Effect`;
                break;
            case "sab":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jake Park/Saboteur.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Saboteur";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While the Killer is <b>carrying another Survivor</b>, the <b>Auras</b> of all Hooks within <b>56 metres</b> of their original <b>Pick-up location</b> are revealed to you:
                <ul><li>The <b>Auras</b> of normal Hooks are <b>white</b></li>
                <li>The <b>Auras of Scourge Hooks</b> are <b>yellow</b></li></ul>
                Unlocks the ability to <b>sabotage Hooks without Toolboxes</b>:
                <dl><li>Increases the Sabotage speed without a Toolbox by <b>+30%</b></li>
                <dd>- This effect has a cooldown of 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">65</b>/
                <b style="color: #ac3ee3;">60</b> seconds after use</dd></dl>`;
                break;
        //Nea Karlsson Perks
            case "balLan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nea Karlsson/Balanced Landing.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Balanced Landing";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>falling from a height</b>, you benefit from the following effects:
                <ul><li>Reduces the duration of the Stagger upon landing by <b>-75%</b></li>
                <li>Suppresses all noises related to falling from height</li>
                <li>Grants a <b>+50% Haste</b> Status Effect for <b>3 seconds</b> upon landing</li></ul>
                <i>Balanced Landing</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds<br><br>
                <i>Balanced Landing</i> cannot be used when <b>Exhausted</b>`;
                break;
            case "str":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nea Karlsson/Streetwise.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Streetwise";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Any Items with Charges <b>you retrieve from Chests</b> benefit from the following primary effect:
                <li>Increases their Charges permanently by 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">80</b> %.</li>
                Whenever your <b>currently equipped Item is depleted for the first time</b>, <i>Streetwise</i> triggers its secondary effect:
                <li>The <b>Aura of the Killer</b> is revealed to you for <b>8 seconds</b>.</li>`;
                break;
            case "urbEva":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nea Karlsson/Urban Evasion.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Urban Evasion";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases your <b>Crouching</b> Movement speed by 
                <b style="color: #e8c252;">90</b>/
                <b style="color: #199b1e;">95</b>/
                <b style="color: #ac3ee3;">100</b> %`;
                break;
        //Laurie Strode Perks
            case "decStr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Laurie Strode/Decisive Strike.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Decisive Strike";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After being unhooked or unhooking yourself, <i>Decisive Strike</i> activates for the next 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds:
                <dl><li>When grabbed or picked up by the Killer, succeed a Skill Check to stab the Killer and escape from their grasp</li>
                <dd>- Stuns the Killer for 4 seconds</dd>
                <li>Causes you to become the next <b>Obsession</b></li></dl>
                <i>Decisive Strike</i> is deactivated once the Exit Gates are <b>powered</b><br><br>
                <i>Decisive Strike</i> is disabled for the remainder of the Trial after use<br><br>
                <i>Decisive Strike</i> is deactivated prematurely when performing a <b>Conspicuous Action</b> and remains disabled for the remainder of the Trial<br><br>
                Increases your chance of becoming the <b>initial Obsession</b> by increasing the default value by <b>+100%</b>`;
                break;
            case "objOfObs":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Laurie Strode/Object of Obsession.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Object of Obsession";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the <b>Killer reads your Aura</b>, <i>Object of Obsession</i> activates for the same duration as their Aura-reading action:
                <ul><li>The <b>Aura of the Killer</b> is revealed to you</li>
                <li>Increases your Action speeds for Cleansing, Blessing, Healing, and Repairing actions by 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> %</li></ul>
                If you are the Killer's current <b>Obsession</b>, the following effect triggers automatically every <b>30 seconds</b>:
                <ul><li><b>Your Aura</b> is revealed to the Killer for <b>4 seconds</b></li></ul>
                Increases your chance of becoming the <b>initial Obsession</b> by increasing the default value by <b>+100%</b>`;
                break;
            case "solSur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Laurie Strode/Sole Survivor.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Sole Survivor";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever <b>you are hooked</b> or <b>complete a generator</b>, you earn <b>1 Token</b>, up to <b>6</b>.<br><br>
                For each <b>Token</b>, <b>other Survivors</b> open Exit Gates <b>10</b> % faster.<br><br>
                When you are the <b>last Survivor</b>, if you have at least <b>3 Tokens</b>:
                <ul><li>You can <b>unlock the Hatch</b></li>
                <li>For each <b>Token</b>, the <b>Killer cannot see your Aura</b> for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li></ul>`;
                break;
        //Ace Visconti Perks
            case "aceInTheHol":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ace Visconti/Ace In The Hole.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Ace in the Hole";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When retrieving an <b>Item from a Chest</b>, there is a chance an <b>Add-on</b> will be attached to it:
                <ul><li><b>100%</b> chance for an <b>Add-on of Ultra Rare Rarity</b> or lower</li>
                <li>
                <b style="color: #e8c252;">50</b>/
                <b style="color: #199b1e;">75</b>/
                <b style="color: #ac3ee3;">100</b> % chance for a second <b>Add-on of Uncommon Rarity</b> or lower</li></ul>
                <i>Ace in the Hole</i> allows you to <b>keep any Add-ons your Item has attached</b> to it upon escaping`;
                break;
            case "opeHan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ace Visconti/Open Handed.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Open-Handed";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the radius of <b>all Aura-reading abilities</b> emanating from yourself or other Survivors by 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">16</b> metres<br><br>
                Survivors can only be affected by one instance of <i>Open-Handed</i> at a time`;
                break;
            case "upTheAnt":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ace Visconti/Up The Ante.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Up the Ante";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For <b>every other Survivor</b> still in the Trial, <i>Up the Ante</i> is granted <b>+1 Token</b>:
                <ul><li>Increases the Odds of every Survivor succeeding a <b>Self-Unhook attempt</b> by a stackable 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> <b>% per Token</b>, up to a maximum of 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">9</b> %</li></ul>`;
                break;
        //William "Bill" Overbeck Perks
            case "borTim":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Bill Overbeck/Borrowed Time.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Borrowed Time";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The Survivors you unhook benefit from the following effects:
                <ul><li>Extends the duration of their <b>Endurance</b> Status Effect by 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li>
                <li>Extends the duration of their <b>Haste</b> Status Effect by <b>10 seconds</b></li></ul>`;
                break;
            case "lefBeh":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Bill Overbeck/Left Behind.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Left Behind";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once you are the <b>Last Survivor Standing</b>, <i>Left Behind</i> activates:
                <ul><li>The <b>Aura of the Hatch</b> is revealed to you within 
                <b style="color: #e8c252;">24</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">32</b> metres</li></ul>`;
                break;
            case "unb":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Bill Overbeck/Unbreakable.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Unbreakable";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once per Trial, while <b>downed by the Killer</b>, you can <b>completely recover from the Dying State</b>
                <ul><li>While downed, your Recovery speed is increased by 
                <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">35</b> %</li></ul>`;
                break;
        //Feng Min Perks
            case "ale":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Feng Min/Alert.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Alert";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the Killer performs the <b>Break or Damage Action</b>, <i>Alert</i> triggers:
                <ul><li>Their <b>Aura</b> is revealed to you for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>`;
                break;
            case "lit":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Feng Min/Lithe.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lithe";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you perform a <b>Rushed Vault</b> action, <i>Lithe</i> triggers its effect:
                <ul><li>Grants a <b>+50% Haste</b> Status Effect for <b>3 seconds</b></li></ul>
                <i>Lithe</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds<br><br>
                <i>Lithe</i> cannot be used when <b>Exhausted</b>`;
                break;
            case "tec":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Feng Min/Technician.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Technician";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While repairing a Generator, the following effects apply:
                <ul><li>Reduces the audible range of all noises related to the Repair interaction by <b>-16 metres</b></li>
                <li>Increases the Progression penalty incurred when failing a Skill Check by 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">2</b> %</li>
                <li>Suppresses the <b>explosion of the Generator and the Loud Noise Notification</b> usually triggered by that</li></ul>`;
                break;
        //David King Perks
            case "deaHar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David King/Dead Hard.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dead Hard";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After being unhooked or unhooking yourself, <i>Dead Hard</i> activates whenever you are <b>injured and running</b>, and allows you to tap into your adrenaline bank to avoid taking further damage:
                <ul><li>Press the <b>Active Ability button</b> to trigger the <b>Endurance</b> Status Effect for <b>0.5 seconds</b></li></ul>
                <i>Dead Hard</i> deactivates after use<br><br>
                <i>Dead Hard</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds<br><br>
                <i>Dead Hard</i> cannot be used when <b>Exhausted</b>`;
                break;
            case "noMit":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David King/No Mither.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No Mither";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Causes the following <b>permanent</b> effects in the Trial:
                <dl><li>Inflicts the <b>Broken</b> Status Effect</li>
                <li>Suppresses the creation of Pools of Blood</li>
                <li>Reduces the <b>volume of Grunts of Pain</b> by <b>100%</b> while in the <b>Injured State</b> or the <b>Dying State</b></li>
                <li>Unlocks the <b>Self-Recovery ability</b>, allowing you to <b>fully recover</b> from the <b>Dying State</b>:</li>
                <dd>- Increases the Recovery speed by 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> %</dd></dl>`;
                break;
            case "weGonLivFor":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David King/Were Gonna Live Forever.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "We're Gonna Live Forever";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You benefit from the following effect when <b>healing a dying Survivor</b>:
                <ul><li>Increases your Healing speed by <b>+100%</b></li></ul>
                Any dying Survivor you heal back to the <b>Injured State</b> benefits from the following effect:
                <dl><li>Grants the <b>Endurance</b> Status Effect for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li>
                <dd>- This effect can only be triggered once every <b>30 seconds</b></dd></dl>`;
                break;
        //Quentin Smith Perks
            case "pha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ouentin Smith/Pharmacy.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Pharmacy";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>unlock a Chest</b>, it will contain a <b>rare Med-Kit</b>.<br><br>
                You <b>unlock and rummage Chests</b> 
                <b style="color: #e8c252;">75</b>/
                <b style="color: #199b1e;">100</b>/
                <b style="color: #ac3ee3;">125</b> % faster<br><br>
                You can <b>rummage each Chest 1</b> time.<br><br>
                The range at which the <b>Killer hears you unlocking Chests</b> is <b>12</b> meters shorter.`;
                break;
            case "vig":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ouentin Smith/Vigil.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Vigil";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the Recovery rate from the following Status Effects by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> %
                <ul><li>The <b>Blindness</b>, <b>Broken</b>, <b>Exhausted</b>, <b>Exposed</b>, <b>Hemorrhage</b>, <b>Hindered</b>, <b>Mangled</b>, and <b>Oblivious</b> Status Effects</li></ul>
                <i>Vigil</i> extends its effect to all Survivors within <b>16 metres</b> of your location and lingers for <b>15 seconds</b><br>
                Survivors can only be affected by one instance of <i>Vigil</i> at a time`;
                break;
            case "wakUp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ouentin Smith/Wake Up.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Wake Up!";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once all Generators are completed, <i>Wake Up!</i> activates:
                <ul><li>The <b>Auras of the Exit Gate Switches</b> are revealed to you permanently while within <b>128 metres</b></li>
                <li><b>Your Aura</b> is revealed to all other Survivors within <b>128 metres while you are opening an Exit Gate</b></li>
                <li>You open Exit Gates 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> % faster, and an additional <b>20% for each Survivor still alive</b> in the Trial</li></ul>`;
                break;
        //David Tapp Perks
            case "detHun":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David Tapp/Detectives Hunch.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dectective's Hunch";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time a Generator is completed, <i>Detective's Hunch</i> triggers its effect:
                <dl><li>The <b>Auras</b> of the following objects within 
                <b style="color: #e8c252;">32</b>/
                <b style="color: #199b1e;">48</b>/
                <b style="color: #ac3ee3;">64</b> metres of your location are revealed to you for <b>20 seconds</b>:</li>
                <dd>- Chests</dd>
                <dd>- Generators</dd>
                <dd>- Totems</dd></dl>`;
                break;
            case "staOut":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David Tapp/Stake Out.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Stake Out";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Staying in the <b>Terror Radius without being chased</b> grants <b>+1 Token every 15 seconds</b>, up to a maximum of 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> Tokens<br><br>
                While performing a skillful interaction that can trigger Skill Checks, you benefit from the following effects:
                <dl><li>Converts any Skill Check into a <b>special Skill Check</b></li>
                <dd>- Whenever you miss or hit this <b>special Skill Check</b>, consume <b>-1 Token</b></dd>
                <li>Increases the Progression bonus of those Skill Checks by <b>+4 %</b></li></dl>`;
                break;
            case "ten":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/David Tapp/Tenacity.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Tenacity";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Your ferocious tenacity in dire situations allows you to benefit from the following effects while in the <b>Dying State</b>:
                <ul><li>Grants the ability to recover and crawl at the same time</li>
                <li>Increases the Crawling Movement speed by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">50</b> %</li>
                <li>Reduces the <b>volume of Grunts of Pain</b> by <b>-75%</b></li>
                <li><b>Blocks your Aura from being read</b></li></ul>`;
                break;
        //Kate Denson Perks
            case "boiOve":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kate Denson/Boil Over.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boil Over";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While being <b>carried by the Killer</b>, the following effects apply:
                <ul><li>Increases the strength of the Struggle Effects on the Killer from your Wiggling by 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">80</b> %</li>
                <li>Suppresses the ability of the Killer to <b>read the Auras of all Hooks</b> within <b>16 metres</b></li>
                <li>Grants <b>+33% of your current</b> Wiggle progression upon landing, if the Killer drops from height</li></ul>`;
                break;
            case "danWitMe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kate Denson/Dance With Me.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dance With Me";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When performing a <b>Rushed action</b> to vault a Window or exit a Locker, <i>Dance With Me</i> triggers its effect:
                <ul><li>Suppresses the <b>creation of your Scratch Marks</b> for <b>5 seconds</b></li></ul>
                <i>Dance With Me</i> has a cooldown of 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">15</b> seconds`;
                break;
            case "winOfOpp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kate Denson/Windows of Opportunity.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Windows of Opportunity";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras of Windows</b> are revealed to you within <b>24</b> meters.<br><br>
                You <b>vault Windows 10</b>% faster.<br><br>
                Whenever you <b>vault a Window</b>, <i>Windows of Opportunity</i> goes on cooldown for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
        //Adam Francis Perks
            case "aut":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Adam Francis/Autodidact.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Autodidact";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Succeeding a Skill Check while healing another Survivor grants <b>+1 Token</b>, up to a maximum of 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> Tokens:
                <dl><li>Suppresses Great Healing Skill Checks</li>
                <li>Causes Good Healing Skill Checks to grant Healing progress based on the number of <b>accumulated Tokens</b>:</li>
                <dd>- <b>0 Tokens: -15%</b></dd>
                <dd>- <b>1 Token: 0%</b></dd>
                <dd>- <b>2 Tokens: +15%</b></dd>
                <dd>- <b>3 Tokens: +30%</b> (limit of <b style="color: #e8c252;">Tier I</b>)</dd>
                <dd>- <b>4 Tokens: +45%</b> (limit of <b style="color: #199b1e;">Tier II</b>)</dd>
                <dd>- <b>5 Tokens: +60%</b> (limit of <b style="color: #ac3ee3;">Tier III</b>)</dd></dl>
                <i>Autodidact</i> is inactive when <b>healing using a Med-Kit</b>`;
                break;
            case "del":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Adam Francis/Deliverance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deliverance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>safely unhooking</b> another Survivor, <i>Deliverance</i> activates:
                <ul><li>Grants the ability to <b>perform a successful Self-Unhook</b> at any point during the <b>first Hook Stage</b></li>
                <li>Causes the <b>Broken</b> Status Effect for 
                <b style="color: #e8c252;">160</b>/
                <b style="color: #199b1e;">140</b>/
                <b style="color: #ac3ee3;">120</b> seconds after unhooking yourself</li></ul>
                <i>Deliverance</i> cannot be used during the <b>second Hook Stage</b> or if you are hooked as the <b>Last Survivor Standing</b><br><br>
                <i>Deliverance</i> is disabled for the remainder of the Trial after use`;
                break;
            case "div":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Adam Francis/Diversion.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Diversion";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>staying in the Terror Radius without being chased</b> for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds, <i>Diversion</i> activates<br><br>
                When <i>Diversion</i> is active, press the <b>Active Ability button while crouched and motionless</b> to throw a pebble in the direction you are facing:
                <dl><li>Creates a distraction for the Killer at its landing location <b>20 metres</b> away:</li>
                <dd>- Triggers a <b>Loud Noise Notification</b></dd>
                <dd>- Creates <b>fake Scratch Marks</b></dd>
                <i>Diversion</i> deactivates after use`;
                break;
        //Jeff Johansen Perks
            case "aft":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jeff Johansen/Aftercare.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Aftercare";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of the last 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> Survivor(s) are <b>permanently</b> revealed to you, once any of the following conditions have been met:
                <ul><li>You have unhooked them</li>
                <li>They have unhooked you</li>
                <li>You have completed a Healing action on them</li>
                <li>They have completed a Healing action on you</li></ul>
                Those Survivors also have <b>your Aura</b> revealed to them.<br><br>
                <i>Aftercare</i> resets its effect once you are hooked`;
                break;
            case "bre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jeff Johansen/Breakdown.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Breakdown";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are unhooked by another Survivor or unhook yourself, the following effects apply:
                <ul><li>The <b>Aura of the Killer</b> is revealed to you for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds</li>
                <li>Causes the Hook to break instantly</li></ul>
                Hooks broken by <i>Breakdown</i> take <b>180 seconds</b> to respawn`;
                break;
            case "dis":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jeff Johansen/Distortion.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Distortion";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Start the Trial with <b>1 Token</b>.<br><br>
                Whenever the Killer attempts to read <b>your Aura</b>, <i>Distortion</i> activates and consumes <b>-1 Token</b>, applying the following effects for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">10</b>/
                <b style="color: #ac3ee3;">12</b> seconds:
                <ul><li>Blocks <b>your Aura</b> from being read</li>
                <li>Suppresses the <b>creation of your Scratch Marks</b></li></ul>
                For <b>every 15 seconds spent in a Chase</b>, <i>Distortion</i> recharges <b>+1 Token</b>, up to a maximum of <b>2 Tokens</b>.<br><br>
                <i>Distortion</i> does not activate when you are in the <b>Dying State</b>`;
                break;
        //Jane Romero Perks
            case "heaOn":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jane Romero/Head On.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Head On";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After hiding in a Locker for <b>3 seconds</b>, <i>Head On</i> activates:
                <ul><li>Performing a <b>Rush Exit</b> out of the Locker <b>stuns</b> a nearby Killer for <b>3 seconds</b></li></ul>
                <i>Head On</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds.<br><br>
                <i>Head On</i> cannot be used while <b>Exhausted</b> or when having accrued <b>Idle Crows</b>`;
                break;
            case "poi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jane Romero/Poised.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Poised";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is completed, you benefit from the following effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <ul><li>Suppresses the <b>creation of your Scratch Marks</b></li></ul>
                <b>First starting to repair a given Generator</b> reveals the <b>Aura of the Killer</b> to you for <b>8 seconds</b>`;
                break;
            case "sol":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jane Romero/Solidarity.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Solidarity";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>injured and healing another Survivor</b>, you benefit from the following effect:
                <ul><li>Passively heal yourself at a rate of 
                <b style="color: #e8c252;">65</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">75</b> % of your Healing speed to the other Survivor</li></ul>`;
                break;
        //Ash Williams Perks
            case "bucUp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ash Williams/Buckle Up.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Buckle Up";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When healing a Survivor in the <b>Dying State</b>, <i>Buckle Up</i> activates:
                <ul><li>The <b>Aura of the Killer</b> is revealed to the both of you</li>
                <li>Completing a Healing Action on the <b>dying</b> Survivor suppresses <b>their Scratch Marks</b> and grants them a <b>+50% Haste</b> Status Effect for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>
                <i>Buckle Up</i> does not cause the <b>Exhausted</b> Status Effect`;
                break;
            case "fliFlo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ash Williams/Flip-Flop.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Flip-Flop";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Recovering in the <b>Dying State</b> also charges the Wiggle Meter at <b>50%</b> of the Recovery rate and up to a maximum of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">50</b> % of Wiggle Progression`;
                break;
            case "metOfMan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ash Williams/Mettle of Man.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Mettle of Man";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After triggering a third Protection Hit by any means, Mettle of Man activates:
                <ul><li>While in the <b>Injured State</b>, <i>Mettle of Man</i> shields you from the next attack that would put you into the <b>Dying State</b></li>
                <li>After healing back to <b>full health</b> by any means, <i>Mettle of Man</i> reveals <b>your Aura</b> to the Killer whenever you are farther than 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">16</b> metres from their location</li></ul>
                <i>Mettle of Man</i> deactivates after entering the <b>Dying State</b> by any means<br><br>
                Increases your chance of becoming the <b>initial Obsession</b> by increasing the default value by <b>+100%</b>`;
                break;
        //Nancy Wheeler Perks
            case "betTog":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nancy Wheeler/Better Together.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Better Together";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While repairing a Generator, its <b>Aura</b> is highlighted in <b>yellow to all other Survivors</b>.<br><br>
                Whenever the Killer downs a Survivor while you are repairing a Generator, the <b>Auras of all other Survivors</b> are revealed to you for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "fix":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nancy Wheeler/Fixated.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Fixated";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases your Walking speed by 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">20</b> %<br><br>
                Unlocks the ability to <b>see your own Scratch Marks</b>`;
                break;
            case "innStr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nancy Wheeler/Inner Strength.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Inner Strength";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time you cleanse a Totem, <i>Inner Strength</i> activates:
                <ul><li>You are automatically healed <b>1 Health State</b> while hiding inside a Locker for 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">8</b> seconds when injured or suffering from the <b>Deep Wound</b> Status Effect</li></ul>
                <i>Inner Strength</i> does not activate if you currently suffer from the <b>Broken</b> Status Effect`;
                break;
        //Steve Harrington Perks
            case "bab":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Steve Harrington/Babysitter.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Babysitter";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you unhook a Survivor, the <b>Aura of the Killer</b> is revealed to you for <b>8 seconds</b>, while the unhooked Survivor benefits from the following effects for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds instead:
                <ul><li>Suppresses the <b>creation of their Scratch Marks and Pools of Blood</b></li>
                <li>Increases the strength of their <b>Haste</b> Status Effect by <b>+10%</b></li></ul>`;
                break;
            case "cam":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Steve Harrington/Camaraderie.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Camaradeire";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `If you are hooked and enter the Struggle Phase, <i>Camaraderie</i> activates:
                <ul><li>Pauses the Struggle Phase timer for 
                <b style="color: #e8c252;">26</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">34</b> seconds as soon as any Survivor comes within <b>16 metres</b> of your Hook</li></ul>`;
                break;
            case "secWin":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Steve Harrington/Second Wind.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Second Wind";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you heal another Survivor for the equivalent of <b>1 Health State</b>, <i>Second Wind</i> activates:
                <ul><li>The next time you are unhooked or unhook yourself, you suffer from the <b>Broken</b> Status Effect until <i>Second Wind</i> deactivates</li>
                <li>You are automatically healed <b>1 Health State</b> after 
                <b style="color: #e8c252;">28</b>/
                <b style="color: #199b1e;">24</b>/
                <b style="color: #ac3ee3;">20</b> seconds</li></ul>
                While <i>Second Wind</i> is active, the following conditions will deactivate it:
                <ul><li>Successfully being healed by <i>Second Wind</i></li>
                <li>Being put into the <b>Dying State</b> before the timer elapses</li></ul>
                <i>Second Wind</i> does not activate if you already suffer from the <b>Broken</b> Status Effect`;
                break;
        //Yui Kimura Perks
            case "anyMeaNec":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yui Kimura/Any Means Necessary.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Any Means Necessary";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> for 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">3</b> seconds while standing beside a <b>dropped Pallet</b> to reset it to its upright position
                <ul><li>Grants the ability to see the <b>Auras of all dropped but not yet destroyed Pallets</b> in the environment</li></ul>`;
                break;
            case "brea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yui Kimura/Breakout.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Breakout";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While within <b>5 metres</b> of the Killer <b>carrying another Survivor</b>, the following effects apply:
                <ul><li>Grants you a 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> % Haste Status Effect</li>
                <li>Increases the Wiggling speed of the <b>carried Survivor</b> by <b>+25%</b></li></ul>`;
                break;
            case "lucBre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yui Kimura/Lucky Break.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lucky Break";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are in the <b>Injured State</b>, <i>Lucky Break</i> activates:
                <ul><li>Suppresses the <b>creation of Pools of Blood and Scratch Marks</b> for up to 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li></ul>
                Whenever you are healing another Survivor, <i>Lucky Break</i> recharges by the same amount of time spent performing the Healing action, up to its initial maximum<br><br>
                <i>Lucky Break</i> deactivates once its timer runs out or whenever your <b>Health State</b> updates to any other but the <b>Injured State</b>`;
                break;
        //Zarina Kassir Perks
            case "forThePeo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Zarina Kassir/For the People.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "For the People";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>healthy and healing another Survivor without using a Med-Kit</b>, press the <b>Active Ability button</b> to trigger the following effects:
                <dl><li>Trade <b>1 Health State</b> with the other Survivor:</li>
                <dd>- Instantly heals them to the <b>Injured State</b>, if they were <b>dying</b> or suffering from the <b>Deep Wound</b> Status Effect</dd>
                <dd>- Instantly heals them to <b>full health</b>, if they were <b>injured</b></dd>
                <li>You yourself become <b>injured</b> and suffer from the <b>Broken</b> Status Effect for the next 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <li>You become the Killer's <b>Obsession</b>, if not already</li></ul>
                Reduces your chance of becoming the <b>initial Obsession</b> by reducing the default value by <b>-100%</b>`;
                break;
            case "offTheRec":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Zarina Kassir/Off the Record.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Off the Record";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After being unhooked or unhooking yourself, <i>Off the Record</i> activates for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> seconds:
                <dl><li>Blocks <b>your Aura</b> from being revealed</li>
                <li>Suppresses <b>Grunts of Pain when injured</b></li>
                <li>Suppresses the <b>creation of Scratch Marks</b></li>
                <li>Grants the <b>Endurance Status Effect</b></li>
                <dd>- <b>Endurance</b> is cancelled prematurely when performing a <b>Conspicuous Action</b></dd></dl>
                <i>Off the Record</i> deactivates prematurely and is <b>disabled for the remainder of the Trial</b> upon <b>powering the Exit Gates</b>`;
                break;
            case "redHer":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Zarina Kassir/Red Herring.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Red Herring";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing a Generator for at least <b>1 second</b>, <i>Red Herring</i> triggers its primary effect:
                <dl><li>The <b>Aura of that Generator</b> is highlighted to you in <b>yellow</b></li>
                <li>The highlight persists until either of the following occurs:</li>
                <dd>- The Generator is completed</dd>
                <dd>- You start repairing a different Generator</dd>
                <dd>- You enter a Locker</dd></dl>
                When entering a Locker, <i>Red Herring</i> triggers its secondary effect:
                <ul><li>Triggers a <b>Loud Noise Notification</b> for the Killer on the <b>highlighted Generator</b></li></ul>
                <i>Red Herring</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds`;
                break;
        //Cheryl Mason Perks
            case "bloPac":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Cheryl Mason/Blood Pact.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Blood Pact";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When either you or the <b>Obsession</b> become <b>injured</b> by any means, <i>Blood Pact</i> activates:
                <dl><li>Your <b>Auras</b> are constantly revealed to one another</li>
                <li>Completing a Healing Action on the <b>Obsession</b> or having them complete one on yourself, grants both of you a 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">7</b> % <b>Haste</b> Status Effect</li>
                <dd>- This effect lasts for as long as you both remain within <b>16 metres</b> of one another</dd></dl>
                While <b>you are the Obsession</b> if you are hooked <b>another Survivor becomes the Obsession</b>.<br><br>
                Reduces your chance of becoming the <b>initial Obsession</b> by reducing the default value by <b>-100%</b>`;
                break;
            case "repAll":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Cheryl Mason/Repressed Alliance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Repressed Alliance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of 
                <b style="color: #e8c252;">55</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">45</b> seconds, <i>Repressed Alliance</i> activates:
                <ul><li>Press the <b>Active Ability button</b> to call upon The Entity to <b>block the Generator</b> you are currently repairing for <b>15 seconds</b>, after which <i>Repressed Alliance</i> deactivates</li>
                <li>The <b>Aura of the blocked Generator</b> is revealed to all Survivors in <b>white</b></li></ul>
                <i>Repressed Alliance</i> can only be triggered when <b>no other Survivors</b> are repairing your Generator`;
                break;
            case "souGua":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Cheryl Mason/Soul Guard.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Soul Guard";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After being healed from or having recovered from the <b>Dying State</b>, you benefit from the following effect:
                <dl><li>Grants the <b>Endurance</b> Status Effect for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">8</b> seconds</li>
                <dd>- <b>Endurance</b> is cancelled prematurely when performing a <b>Conspicuous Action</b></dd></dl>
                While suffering from the <b>Cursed</b> Status Effect, you benefit from the following effects:
                <ul><li>Grants the ability to <b>fully recover</b> yourself from the <b>Dying State</b></li></ul>
                <i>Soul Guard</i> has a cooldown of <b>30 seconds</b>`;
                break;
        //Felix Richter Perks
            case "buiToLas":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Felix Richter/Built to Last.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Built to Last";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Hiding inside a Locker for 
                <b style="color: #e8c252;">14</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">10</b> seconds while carrying a <b>depleted Item</b> has the following effect:
                <ul><li><b>First use</b>: Recharges the Item to <b>99%</b></li>
                <li><b>Second use</b>: Recharges the Item to <b>66%</b></li>
                <li><b>Third use</b>: Recharges the Item to <b>33%</b></li></ul>
                <i>Built to Last</i> is disabled for the remainder of the Trial after the third use`;
                break;
            case "desMea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Felix Richter/Desperate Measures.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Desperate Measures";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases your Action speeds for Healing and Unhooking by 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> % <b>for each injured, hooked, or dying Survivor</b>, up to a maximum of 
                <b style="color: #e8c252;">64</b>/
                <b style="color: #199b1e;">72</b>/
                <b style="color: #ac3ee3;">80</b> %`;
                break;
            case "vis":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Felix Richter/Visionary.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Visionary";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras of Generators</b> are revealed to you within <b>32 metres</b>.<br><br>
                Each time a Generator is completed, <i>Visionary</i> is deactivated for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">16</b> seconds`;
                break;
        //Élodie Rakoto Perks
            case "app":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Elodie Rakoto/Appraisal.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Appraisal";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Appraisal</i> has <b>4 Tokens</b> at the start of the Trial:
                <ul><li>Consume <b>-1 Token</b> to perform the <b>Rummage</b> action on an already unlocked Chest in order to retrieve <b>another Item</b> from it</li>
                <li>Increases Rummaging speed by 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">60</b>/
                <b style="color: #ac3ee3;">80</b> %</li></ul>
                <b>Rummaging</b> is only available <b>twice per Chest</b>`;
                break;
            case "dec":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Elodie Rakoto/Deception.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deception";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Sprint button while interacting with a Locker</b> for the following effects:
                <ul><li>Suppresses the <b>creation of your Scratch Marks and Pools of Blood</b> for <b>5 seconds</b></li>
                <li>Causes you to <b>run past the targeted Locker</b>, instead of entering it</li>
                <li>Causes its <b>doors to swiftly open and close again</b>, feining you having entered it in a rush</li>
                <li>Triggers a <b>Loud Noise Notification for the Killer</b> at its location</li></ul>
                <i>Deception</i> has a cooldown of 
                <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">15</b> seconds`;
                break;
            case "powStr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Elodie Rakoto/Power Struggle.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Power Struggle";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Reveals the <b>Auras of available Pallets</b> whenever you are in the <b>Dying State</b>.<br><br>
                While being <b>carried by The Killer</b>, reaching 
                <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">15</b> % Wiggling progression activates <i>Power Struggle</i>:
                <ul><li>You can drop a nearby, <b>standing Pallet</b> to <b>stun</b> the Killer and escape their grasp</li></ul>
                <i>Power Struggle</i> deactivates after triggering successfully`;
                break;
        //Yun-Jin Lee Perks
            case "fasTra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/YunJin Lee/Fast Track.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Fast Track";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever <b>you unhook another Survivor</b>, <i>Fast Track</i> earns <b>1</b> Token, up to a maximum of 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> Token(s).
                <ul><li>While repairing, whenever you hit a <b>Great Repair Skill Check</b>, consume <b>all accumulated Tokens</b></li>
                <li>For each <b>Token</b> spent, that <b>Generator</b> gains <b>5% permanent progress</b></li></ul>`;
                break;
            case "selPre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/YunJin Lee/Self-Preservation.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Self-Preservation";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever another Survivor is hooked, <i>Self-Preservation</i> activates:
                <ul><li>Grants the <b>Elusive</b> Status Effect for 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b> seconds</li></ul>`;
                break;
            case "smaHit":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/YunJin Lee/Smash Hit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Smash Hit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Stunning the Killer with a Pallet</b> triggers <i>Smash Hit</i>:
                <ul><li>Grants a <b>+50% Haste</b> Status Effect for <b>4 seconds</b></li></ul>
                <i>Smash Hit</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds.<br><br>
                <i>Smash Hit</i> cannot be used when <b>Exhausted</b>`;
                break;
        //Jill Valentine Perks
            case "blaMin":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jill Valentine/Blast Mine.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Blast Mine";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of <b>40%</b>, <i>Blast Mine</i> activates:
                <dl><li>Press the <b>Active Ability button</b> while near a <b>partially progressed Generator</b> to install a <b>Trap</b>, which stays active for 
                <b style="color: #e8c252;">100</b>/
                <b style="color: #199b1e;">110</b>/
                <b style="color: #ac3ee3;">120</b> seconds</li>
                <li>When the Killer <b>damages the Trapped Generator</b>, its <b>Trap</b> explodes half-way through:</li>
                <dd>- <b>Stuns</b> the Killer for <b>4 seconds</b></dd>
                <dd>- <b>Blinds all Players</b> within <b>12.5 metres</b> of the <b>Trapped Generator</b></dd></dl>
                <i>Blast Mine</i> deactivates after triggering successfully or once the timer runs out.<br><br>
                The <b>Auras of Trapped Generators</b> are revealed to all Survivors in <b>yellow</b>`;
                break;
            case "cou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jill Valentine/Counterforce.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Counterforce";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You cleanse Totems <b>25%</b> faster
                <ul><li>Gain another, stackable <b>25%</b> Cleansing Speed bonus <b>per cleansed Totem</b></li>
                <li>After cleansing a Totem, the <b>Aura of the Totem farthest from you</b> is revealed to you for 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">14</b> seconds</li></ul>`;
                break;
            case "res":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jill Valentine/Resurgence.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Resurgence";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Being unhooked or unhooking yourself grants you 
                <b style="color: #e8c252;">50</b>/
                <b style="color: #199b1e;">60</b>/
                <b style="color: #ac3ee3;">70</b> % Healing progress`;
                break;
        //Leon S. Kennedy Perks
            case "bitTheBul":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Leon S Kennedy/Bite the Bullet.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bite the Bullet";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When healing yourself or another Survivor, you benefit from the following effects:
                <dl><li>Suppresses <b>all noises related to Healing and Grunts of Pain</b></li>
                <li>Failed Healing Skill Checks do not trigger a <b>Loud Noise Notification</b></li>
                <dd>- Reduces the Penalty to 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">1</b> % of the total Progression</dd></dl>`;
                break;
            case "fla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Leon S Kennedy/Flashbang.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Flashbang";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of 
                <b style="color: #e8c252;">50</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">40</b> %, <i>Flashbang</i> activates:
                <ul><li>Press the <b>Active Ability button while hiding inside a Locker</b> to craft a <b>Flash Grenade</b></li></ul>
                <i>Flashbang</i> deactivates after use`;
                break;
            case "rooSpi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Leon S Kennedy/Rookie Spirit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Rookie Spirit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While repairing Generators, succeed 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">3</b> Good or Great Skill Checks to activate <i>Rookie Spirit</i> for the remainder of the Trial:
                <ul><li>The <b>Auras of any regressing Generators</b> are revealed to you until they stop regressing by any means</li></ul>`;
                break;
        //Mikaela Reid Perks
            case "booCirOfHea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Mikaela Reid/Boon_Circle of Healing.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Circle of Healing";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Survivors benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <ul><li>Increases the Healing speeds to other Survivors by 
                <b style="color: #e8c252;">50</b>/
                <b style="color: #199b1e;">75</b>/
                <b style="color: #ac3ee3;">100</b> % when not using a Med-Kit</li>
                <li>If a Survivor is injured, <b>their Aura</b> is revealed to all other Survivors</li></ul>
                Survivors can only be affected by <b>one instance</b> of <i>Boon: Circle of Healing</i> at a time.<br><br>
                Only <b>one Totem</b> can be blessed by your <b>Boon Perks</b> at a time and all of their effects are active on the <b>same Boon Totem</b>`;
                break;
            case "booShaSte":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Mikaela Reid/Boon_Shadow Step.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Shadow Step";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Survivors benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <dl><li><b>Scratch Marks</b> are suppressed</li>
                <li><b>Auras</b> are hidden from The Killer</li>
                <dd>- Both effects linger for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds after leaving the <b>Boon Totem's range</b></dd></dl>
                Only <b>one Totem</b> can be blessed by your <b>Boon Perks</b> at a time and all of their effects are active on the <b>same Boon Totem</b>`;
                break;
            case "cla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Mikaela Reid/Clairvoyance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Clairvoyance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After cleansing or blessing a Totem, <i>Clairvoyance</i> activates:
                <dl><li>While <b>empty-handed</b>, press and hold the <b>Use Item button</b> to unlock your full Aura-reading potential for up to 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">11</b>/
                <b style="color: #ac3ee3;">12</b> seconds, allowing you to see the <b>Auras</b> of the following environmental objects within <b>64 metres</b>:</li>
                <dd>- Chests</dd>
                <dd>- Exit Gate Switches</dd>
                <dd>- Generators</dd>
                <dd>- Hatch</dd>
                <dd>- Hooks</dd></dl>`;
                break;
        //Jonah Vasquez Perks
            case "booExp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jonah Vasquez/Boon_Exponential.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Exponential";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Survivors benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <ul><li><b style="color: #e8c252;">90</b>/
                <b style="color: #199b1e;">95</b>/
                <b style="color: #ac3ee3;">100</b> % bonus to the Recovery speed</li>
                <li>Unlocks the <b>Self-Recovery ability</b>, allowing you to <b>fully recover</b> from the <b>Dying State</b></li></ul>
                Only <b>one Totem</b> can be blessed by your <b>Boon Perks</b> at a time and all of their effects are active on the <b>same Boon Totem</b>`;
                break;
            case "corAct":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jonah Vasquez/Corrective Action.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Corrective Action";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You start the Trial with 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> Token(s) and succeeding a <b>Great Skill Check</b> grants <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b>.<br><br>
                While any other Survivor performs a skilful interaction that can trigger Skill Checks, they benefit from the following effects:
                <dl><li>Converts any <b>Failed Skill Check</b> into a <b>Good Skill Check</b></li>
                <dd>- This consumes <b>-1 Token</b></dd>
                <li>The <b>Aura of that Survivor</b> is revealed to you for <b>6 seconds</b></li></dl>
                <i>Corrective Action</i> does not apply to <b>special</b> Skill Checks`;
                break;
            case "ove":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Jonah Vasquez/Overcome.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Overcome";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Becoming injured by any means triggers <i>Overcome</i>:
                <ul><li>Extends the duration of the <b>On-hit Speed Boost</b> by <b>+2 seconds</b></li></ul>
                <i>Overcome</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> Token(s) seconds.<br><br>
                <i>Overcome</i> cannot be used when <b>Exhausted</b>`;
                break;
        //Yoichi Asakawa Perks
            case "booDarThe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yoichi Asakawa/Boon_Dark Theory.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Dark Theory";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Survivors benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <dl><li>Grants a <b>+3% Haste</b> Status Effect</li>
                <dd>- This effect lingers for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds after leaving the <b>Boon Totem's range</b></dd></dl>
                Only <b>one Totem</b> can be blessed by your <b>Boon Perks</b> at a time and all of their effects are active on the <b>same Boon Totem</b>`;
                break;
            case "empCon":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yoichi Asakawa/Empathic Connection.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Empathic Connection";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While other Survivors are in the <b>Injured State</b>, they benefit from the following effects:
                <ul><li><b>Your Aura</b> is revealed to them</li>
                <li>Increases your Healing speed to other Survivors by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> %</li></ul>`;
                break;
            case "parGui":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Yoichi Asakawa/Parental Guidance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Parental Guidance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>stunning the Killer</b> by any means, <i>Parental Guidance</i> triggers its effect:
                <ul><li>Suppresses your <b>Grunts of Pain</b> and the <b>creation of Scratch Marks and Pools of Blood</b> for 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">7</b> seconds</li></ul>`;
                break;
        //Haddie Kaur Perks
            case "innFoc":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Haddie Kaur/Inner Focus.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Inner Focus";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Grants the ability to see the <b>Scratch Marks of other Survivors</b>.<br><br>
                Whenever another Survivor loses a <b>Health State due to the Killer</b>, the <b>Aura of the Killer</b> is revealed to you for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds`;
                break;
            case "over":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Haddie Kaur/Overzealous.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Overzealous";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After cleansing or blessing a Totem, <i>Overzealous</i> activates:
                <ul><li><b>Dull Totem</b>: Increases your Repair speed by 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> %</li>
                <li><b>Hex Totem</b>: Increases your Repair speed by 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> %</li></ul>
                <i>Overzealous</i> deactivates after <b>losing a Health State</b> by any means`;
                break;
            case "resMan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Haddie Kaur/Residual Manifest.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Residual Manifest";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After a successful <b>Killer Blind</b>, the Killer suffers from the <b>Blindness</b> Status Effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds<br><br>
                <i>Residual Manifest</i> grants the ability to <b>rummage</b> through an opened Chest <b>once per Trial</b> and will guarantee a <b>basic Flashlight</b>`;
                break;
        //Ada Wong Perks
            case "lowPro":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ada Wong/Low Profile.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Low Profile";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are the <b>only Survivor</b> not currently incapacitated by either being <b>downed, carried, or hooked</b>, <i>Low Profile</i> activates:
                <ul><li>Suppresses <b>your Grunts of Pain and the creation of Pools of Blood and Scratch Marks</b> for 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">80</b>/
                <b style="color: #ac3ee3;">90</b> seconds</li></ul>
                <i>Low Profile</i> deactivates after use and only accounts for <b>Survivors still participating</b> in the Trial`;
                break;
            case "reaHea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ada Wong/Reactive Healing.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Reactive Healing";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever another Survivor within <b>32 metres</b> of your location <b>loses a Health State</b> by any means while you are in the <b>Injured State</b>, you benefit from the following effect:
                <ul><li>Grants 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">50</b> % of your <b>missing</b> Healing Progression towards your Health Bar</li></ul>`;
                break;
            case "wir":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ada Wong/Wiretap.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Wiretap";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of <b>40%</b>, <i>Wiretap</i> activates:
                <ul><li>Press the <b>Active Ability button</b> while near a <b>partially progressed Generator</b> to install a <b>Trap</b>, which stays active for 
                <b style="color: #e8c252;">100</b>/
                <b style="color: #199b1e;">110</b>/
                <b style="color: #ac3ee3;">120</b> seconds</li>
                <li>Whenever the Killer comes within <b>14 metres</b> of the <b>Trapped Generator</b>, <b>their Aura</b> is revealed to all Survivors</li></ul>
                <i>Wiretap</i> deactivates after the Generator is <b>damaged</b> or once the timer runs out.<br><br>
                The <b>Auras of Trapped Generators</b> are revealed to all Survivors in <b>yellow</b>`;
                break;
        //Rebecca Chambers Perks
            case "betThanNew":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rebecca Chambers/Better than New.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Better than New";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Completing a Healing action on <b>another Survivor</b> grants them the following benefits until <b>they receive damage</b> again:
                <ul><li>Increases their Action speeds for Blessing, Cleansing, Healing, and Unlocking by 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">50</b> %</li></ul>`;
                break;
            case "hyp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rebecca Chambers/Hyperfocus.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hyperfocus";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Succeeding a <b>Great Skill Check</b> while repairing or healing grants <b>+1 Token</b>, up to a maximum of <b>6 Tokens</b>:
                <ul><li>Increases the <b>Skill Check Trigger odds and Pointer Rotation speed</b> by <b>+4% per Token each</b>, up to a maximum of <b>+24 %</b></li>
                <li>Increases the Skill Check Bonus progression by 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">30</b> % of its base value <b>per Token</b>, up to a maximum of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">120</b>/
                <b style="color: #ac3ee3;">180</b> %</li></ul>
                <i>Hyperfocus</i> loses <b>all Tokens</b> after succeeding just a Good Skill Check, failing one, or if the action is interrupted by any means`;
                break;
            case "rea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rebecca Chambers/Reassurance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Reassurance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press the <b>Active Ability button</b> while within <b>6 metres</b> of a <b>hooked Survivor</b> to pause their Sacrifice Process for the next 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds 
                <ul><li>This also pauses any Skill Checks, if the Survivor is in the Struggle Phase</li></ul>
                <i>Reassurance</i> can only be used <b>once per Survivor per Hook Instance</b>`;
                break;
        //Vittorio Toscano Perks
            case "fog":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vittorio Toscano/Fogwise.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Fogwise";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Succeeding a <b>Great Skill Check</b> while repairing a Generator reveals the <b>Aura of the Killer</b> to you for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds`;
                break;
            case "potEne":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vittorio Toscano/Potential Energy.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Potential Energy";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While repairing Generators, press the <b>Active Ability button</b> to activate <i>Potential Energy</i>:
                <dl><li>Continuing to repair the Generator will <b>charge <i>Potential Energy</i> instead of progressing</b> the Generator</li>
                <li>Converts <b>1%</b> of Repair progression into <b>1 Token</b>, up to a maximum of 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">20</b> Tokens</li>
                <li><b>Failed Repair Skill Checks</b> incur a penalty depending on how many Tokens have been accumulated:</li>
                <dd>- <b>Not at Token Limit:</b> Reduces the number of <b>accumulated Tokens by -20%</b>.</dd>
                <dd>- <b>At Token Limit:</b> Regresses the <b>Generator by -10%</b>.</dd></dl>
                When <i>Potential Energy</i> has at least <b>1 Token</b>, press the <b>Active Ability button</b> while repairing a Generator to instantly progress it by <b>+1 % per accumulated Token</b>, deactivating <i>Potential Energy</i><br><br>
                <i>Potential Energy</i> loses <b>all Tokens</b> and deactivates upon <b>losing a Health State</b>`;
                break;
            case "quiGam":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vittorio Toscano/Quick Gambit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Quick Gambit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While being <b>chased</b> by the Killer, the following effects apply:
                <ul><li>The <b>Auras of other Survivors</b> are revealed to you</li>
                <li>Increases the Repair speed of other Survivors by 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> %</li></ul>
                <i>Quick Gambit</i> has a cooldown of <b>40 seconds</b> upon <b>losing a Health State</b>`;
                break;
        //Thalita Lyra Perks
            case "cutLoo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Thalita Lyra/Cut Loose.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Cut Loose";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing a <b>Rush Vault action in a Chase</b>, <i>Cut Loose</i> activates for the next 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds:
                <ul><li>Suppresses both the <b>Loud Noise Notification</b> and the sound effects triggered by rushing to vault</li>
                <li>Successfully performing <b>another Rush Vault action</b> while <i>Cut Loose</i> is active resets the timer</li></ul>
                <i>Cut Loose</i> has a cooldown of <b>45 seconds</b>`;
                break;
            case "friCom":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Thalita Lyra/Friendly Competition.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Friendly Competition";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you complete a Generator <b>with at least one other Survivor</b>, <i>Friendly Competition</i> activates:
                <ul><li>Increases your Repair speed, and that of the other Survivor(s) who completed the repairs with you, by <b>+10%</b> for the next 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">85</b>/
                <b style="color: #ac3ee3;">90</b> seconds</li></ul>`;
                break;
            case "teaPowOfTwo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Thalita Lyra/Teamwork_Power of Two.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Power of Two";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you finish healing another Survivor, <i>Teamwork: Power of Two</i> activates, and both you and the healed Survivor benefit from the following effect:
                <dl><li>Grants a <b>+5% Haste</b> Status Effect for as long as you stay within 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">16</b> metres of one another</li>
                <dd>- This effect lingers for <b>4 seconds</b> once out of range and resumes upon re-entering it before that timer elapses</dd></dl>
                Survivors can only be affected by <b>one instance</b> of <i>Teamwork: Power of Two</i> at a time`;
                break;
        //Renato Lyra Perks
            case "bacPla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Renato Lyra/Background Player.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Background Player";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever another Survivor is <b>picked up</b>, <i>Background Player</i> activates for <b>10 seconds</b>.<br><br>
                Starting to <b>run while it is active</b> causes the following effect:
                <ul><li>Grants a <b>+50% Haste</b> Status Effect for <b>5 seconds</b></li></ul>
                <i>Background Player</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds.<br><br>
                <i>Background Player</i> cannot be used when <b>Exhausted</b>`;
                break;
            case "bloRus":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Renato Lyra/Blood Rush.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Blood Rush";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After unhooking yourself or being unhooked, <i>Blood Rush</i> activates for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds:
                <ul><li>Press the <b>Active Ability button</b> to <b>instantly recover</b> from the <b>Exhausted</b> Status Effect</li></ul>
                <i>Blood Rush</i> is deactivated after use or performing a <b>Conspicuous Action</b>.<br><br>
                <i>Blood Rush</i> is disabled for the remainder of the Trial once the Exit Gates are <b>powered</b>`;
                break;
            case "teaColSte":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Renato Lyra/Teamwork_Collective Stealth.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Collective Stealth";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever another Survivor finishes healing you, Teamwork: Collective Stealth activates, and both you and the Survivor who healed you benefit from the following effect:
                <dl><li>Suppresses your <b>Scratch Marks</b> for as long as you stay within 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">16</b> metres of one another</li>
                <dd>- This effect lingers for <b>4 seconds</b> once out of range and resumes upon re-entering it before that timer elapses</dd></dl>
                Survivors can only be affected by <b>one instance</b> of <i>Teamwork: Collective Stealth</i> at a time`;
                break;
        //Gabriel Soma Perks
            case "madForThi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Gabriel Soma/Made for This.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Made for This";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10.25pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are in the <b>Injured State</b>, <i>Made for This</i> activates and you benefit from the following effects:
                <dl><li>Grants the <b>Endurance</b> Status Effect for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds, after completing a Healing action on <b>another Survivor</b></li>
                <dd>- <b>Endurance</b> is cancelled prematurely when performing a <b>Conspicuous Action</b></dd>
                <li>Grants a 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> % <b>Haste</b> Status Effect <b>while running</b> and also suffering from the <b>Deep Wound</b> Status Effect</li></dl>`;
                break;
            case "sca":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Gabriel Soma/Scavenger.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scavenger";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While holding a <b>depleted Toolbox</b>, <i>Scavenger</i> activates:
                <ul><li>Succeeding at <b>Great Repairing Skill Checks</b> grants <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b></li>
                <li>Reaching the <b>maximum number of Tokens</b> automatically consumes them and <b>fully recharges the Toolbox</b></li>
                <li>Recharging a Toolbox will reduce your Repair speed by <b>-50%</b> for the next 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds</li></ul>
                <i>Scavenger</i> grants the ability to <b>rummage</b> through an opened Chest <b>once per Trial</b> and will guarantee a <b>basic Toolbox</b>`;
                break;
            case "tro":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Gabriel Soma/Troubleshooter.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Troubleshooter";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you are <b>chased by the Killer</b>, <i>Troubleshooter</i> activates:
                <ul><li>The <b>Aura of the Generator with the most progress</b> is revealed to you</li>
                <li>The <b>Aura of the Killer</b> is revealed to you for  seconds after <b>dropping a Pallet</b></li></ul>
                These effects linger for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds <b>after ending the Chase</b>, after which <i>Troubleshooter</i> deactivates`;
                break;
        //Nicolas Cage Perks
            case "dra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nicolas Cage/Dramaturgy.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dramaturgy";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7.9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are <b>Healthy</b>, <i>Dramaturgy</i> activates:
                <dl><li>While <b>running</b>, press the <b>Active Ability button</b> to run with knees high for <b>0.5 seconds</b> to gain a <b>+25% Haste</b> Status Effect for <b>2 seconds</b>, followed by one of the following effects:</li>
                <dd>- Suffer from the <b>Exposed</b> Status Effect for <b>12 seconds</b></dd>
                <dd>- Extend the duration of the <b>Haste</b> Status Effect for <b>another 2 seconds</b></dd>
                <dd>- Scream, but without notifying the Killer</dd>
                <dd>- Receive a <b>random Item of Rare Rarity</b>, with a <b>random selection of Add-ons</b> attached to it, automatically <b>dropping any previously held Item</b></dd>
                <li>The same effect cannot happen <b>twice in a row</b></li></dl>
                <i>Dramaturgy</i> causes the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds.<br><br>
                <i>Dramaturgy</i> cannot be used when <b>Exhausted</b>`;
                break;
            case "ploTwi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nicolas Cage/Plot Twist.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Plot Twist";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are in the <b>Injured State</b>, <i>Plot Twist</i> activates:
                <dl><li>While <b>crouching and motionless</b>, press the <b>Active Ability button</b> to <b>silently enter the Dying State</b> with the following benefits:</li>
                <dd>- Suppresses <b>Grunts of Pain</b></dd>
                <dd>- Suppresses <b>Pools of Blood</b></dd>
                <dd>- Grants the ability to <b>fully recover from the Dying State</b></dd>
                <dd>- Increases recovery speed by <b>25%</b> when used</dd>
                <li>After full recovery using <i>Plot Twist</i>, you are healed instantly and gain a <b>+50% Haste</b> Status Effect for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds</li></dl>
                <i>Plot Twist</i> deactivates after recovering yourself by any means and reactivates once more once the Exit Gates are <b>powered</b>`;
                break;
            case "scePar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Nicolas Cage/Scene Partner.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scene Partner";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are inside the <b>Terror Radius</b>, <i>Scene Partner</i> activates:
                <ul><li><b>Looking at the Killer</b> causes you to scream, which reveals their <b>Aura</b> for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds</li>
                <li>There is a chance of <b>50%</b> that you will scream again, extending the Aura-reveal duration by <b>another +2 seconds</b></li></ul>
                <i>Scene Partner</i> has a cooldown of <b>40 seconds</b>`;
                break;
        //Ellen Ripley Perks
            case "cheTra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ellen Ripley/Chemical Trap.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Chemical Trap";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of <b>20%</b>, <i>Chemical Trap</i> activates:
                <dl><li>Press the <b>Active Ability button</b> while near a <b>dropped Pallet</b> to install a <b>Trap</b>, which stays active for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <li>When the Killer breaks the <b>Trapped Pallet</b>, its <b>Trap explodes</b>, spraying the Killer with a chemical compound:</li>
                <dd>Causes the Killer to suffer from a <b>-50% Hindered</b> Status Effect for <b>4 seconds</b></dd></dl>
                <i>Chemical Trap</i> deactivates after triggering successfully or once the timer runs out.<br><br>
                The <b>Auras of Trapped Pallets</b> are revealed to all Survivors in <b>yellow</b>`;
                break;
            case "ligFoo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ellen Ripley/Light-Footed.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Light-Footed";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are <b>healthy</b>, <i>Light-Footed</i> activates:
                <ul><li>Suppresses the <b>sound of your footsteps while running</b></li></ul>
                <i>Light-Footed</i> has a cooldown of 
                <b style="color: #e8c252;">14</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">10</b> seconds after performing a <b>Rush Vault action</b>`;
                break;
            case "lucSta":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Ellen Ripley/Lucky Star.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lucky Star";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While hiding inside a Locker, you benefit from the following effect:
                <ul><li>Suppresses your <b>Grunts of Pain</b></li></ul>
                After exiting the Locker you benefit from the following effects for <b>30 seconds</b>:
                <ul><li>Suppresses your <b>Grunts of Pain and the creation of Pools of Blood</b></li>
                <li>The <b>Auras of the other Survivors</b> are revealed to you</li>
                <li>The <b>Aura of the closest Generator</b> is revealed to you in <b>yellow</b></li></ul>
                <i>Lucky Star</i> has a cooldown of 
                <b style="color: #e8c252;">35</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">25</b> seconds`;
                break;
        //Alan Wake Perks
            case "booIll":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Alan Wake/Boon_Illumination.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Illumination";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Survivors benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <ul><li>The <b>Auras of all Chests and Generators</b> are revealed to you in <b>blue</b></li></ul>
                Increases your Action speeds for Blessing by 
                <b style="color: #e8c252;">150</b>/
                <b style="color: #199b1e;">175</b>/
                <b style="color: #ac3ee3;">200</b> % while you have a <b>lit Boon Totem</b>.<br><br>
                Survivors can only be affected by <b>one instance</b> of <i>Boon: Illumination</i> at a time.<br><br>
                Only <b>one Totem</b> can be blessed by your <b>Boon Perks</b> at a time and all of their effects are active on the <b>same Boon Totem</b>`;
                break;
            case "chaOfLig":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Alan Wake/Champion of Light.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Champion of Light";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Shining a Flashlight</b> applies the following effect:
                <ul><li>Grants a <b>+50% Haste</b> Status Effect</li></ul>
                Blinding the Killer by any means applies the following effect:
                <dl><li>Causes them to suffer from a <b>-20% Hindered</b> Status Effect for <b>6 seconds</b></li>
                <dd>- This effect does not stack</dd></dl>
                <i>Champion of Light</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds after <b>blinding the Killer</b>`;
                break;
            case "dea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Alan Wake/Deadline.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deadline";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are in the <b>Injured State</b>, <i>Deadline</i> activates:
                <dl><li>Increases the <b>Odds of triggering Skill Checks</b> by 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> % while repairing or healing</li>
                <dd>- Causes Skill Checks to appear in <b>random places</b></dd>
                <li>Reduces the penalty for <b>missed Skill Checks</b> by <b>-50%</b></li></dl>`;
                break;
        //Sable Ward Perks
            case "invWeaSpi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sable Ward/Invocation_Weaving Spiders.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Invocation: Weaving Spiders";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When in the <b>Basement near the circle</b>, press the <b>Active Ability button</b> to begin the <b>Invocation</b>, which takes <b>60 seconds</b> to complete.<br><br>
                During an <b>Invocation</b>, <b>your Aura</b> is revealed to all other Survivors and they can join in, accelerating the process by <b>+100%</b> if they too have an <b><i>Invocation Perk</i></b> equipped, or by <b>+50 %</b> if they have not.<br><br>
                Once the <b>Invocation is completed</b>, the following effects apply:
                <ul><li><b>Permanently</b> reduces the <b>Repair Charges requirement of all Generators in the Trial</b> by 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> Charges</li>
                <li>You automatically enter the <b>Injured State</b> from <b>any previous Health State</b>, and suffer from the <b>Broken</b> Status Effect <b>for the remainder of the Trial</b></li></ul>
                Completing this <b>Invocation</b> disables all other instances of <i>Invocation: Weaving Spiders</i> for the remainder of the Trial`;
                break;
            case "strInSha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sable Ward/Strength in Shadows.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Strength in Shadows";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you are in the <b>Basement</b>, <i>Strength in Shadows</i> activates:
                <ul><li>Unlocks the <i>Strength in Shadows</i> ability, allowing you to <b>self-heal without needing a Med-Kit</b> at <b>70%</b> of the normal Healing speed</li>
                <li>Upon <b>finishing a heal in the Basement</b>, the <b>Aura of the Killer</b> is revealed to you for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li></ul>`;
                break;
            case "wic":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sable Ward/Wicked.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Wicked";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Aura of the Killer</b> is revealed to you for 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds after unhooking yourself or being unhooked.<br><br>
                Grants the ability to perform a <b>successful Self-Unhook at any point during the first Hook Stage, if you are hooked in the Basement</b>
                <ul><li>This effect cannot be triggered during the <b>second Hook Stage</b> or if you are hooked as the <b>Last Survivor Standing</b></li></ul>`;
                break;
        //The Troupe Perks
            case "barIns":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Troupe/Bardic Inspiration.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bardic Inspiration";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press the <b>Active Ability button while standing and motionless</b> to enter the <b>Performance</b> interaction that lasts up to <b>15 seconds</b> and empowers other Survivors within <b>16 metres</b> of your location.<br><br>
                The empowering effect depends on the result of you <b>rolling a d20</b> and lasts for <b>90 seconds</b> after completing the <b>Performance</b>:
                <ul><li><b>1:</b> You scream, but without notifying the Killer</li>
                <li><b>2-10:</b> Skill Checks grant <b>+1%</b> Progression</li>
                <li><b>11-19:</b> Skill Checks grant <b>+2%</b> Progression</li>
                <li><b>20:</b> Skill Checks grant <b>+3%</b> Progression</li></ul>
                <i>Bardic Inspiration</i> has a cooldown of 
                <b style="color: #e8c252;">110</b>/
                <b style="color: #199b1e;">100</b>/
                <b style="color: #ac3ee3;">90</b> seconds after completing the <b>Performance or cancelling it</b>`;
                break;
            case "mirIll":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Troupe/Mirrored Illusion.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Mirrored Illusion";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After repairing Generators for a total of <b>20%</b>, <i>Mirrored Illusion</i> activates:
                <ul><li>Press the <b>Active Ability button</b> when next to either a <b>Chest, Exit Gate, Generator, or a Totem</b> to spawn a <b>Static Illusion</b> that lasts for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li></ul>
                <i>Mirrored Illusion</i> deactivates after triggering successfully`;
                break;
            case "stiSig":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Troupe/Still Sight.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Still Sight";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>standing still</b> for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">2</b> seconds, <i>Still Sight</i> activates:
                <ul><li>The <b>Auras of the Killer</b> as well as <b>any Chests and Generators</b> within <b>24 metres</b> of your location are revealed to you until you <b>start moving again</b></li></ul>`;
                break;
        //Lara Croft Perks
            case "fin":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Lara Croft/Finesse.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Finesse";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are <b>healthy</b>, <i>Finesse</i> activates:
                <ul><li>Increases your Vaulting speed for a <b>Fast Vault</b> by <b>+20%</b></li></ul>
                <i>Finesse</i> has a cooldown of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds after performing a <b>Fast Vault</b>`;
                break;
            case "har":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Lara Croft/Hardened.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hardened";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>unlocking a Chest and either blessing or cleansing a Totem</b>, <i>Hardened</i> activates:
                <ul><li>Suppresses the urge to <b>scream from any cause</b> and instead causes the <b>Aura of the Killer</b> to be revealed to you for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>`;
                break;
            case "spe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Lara Croft/Specialist.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Specialist";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11.75pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>unlock or rummage</b> through a Chest, <i>Specialist</i> gains <b>+1 Token</b>, up to a maximum of <b>6 Tokens</b>:
                <ul><li>Succeeding a <b>Great Repair Skill Check</b> while repairing a Generator consumes <b>all Tokens</b></li>
                <li><b>Permanently</b> reduces the <b>Repair Charges requirement of that Generator</b> by 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> Charges <b>per Token</b>, up to a maximum of 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">24</b> Charges</li></ul>`;
                break;
        //Trevor Belmont Perks
            case "exu":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Trevor Belmont/Exultation.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Exultation";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Stunning</b> the Killer with a <b>Pallet</b> upgrades the <b>Rarity of your held Item to the next tier</b>
                <ul><li>Recharges the <b>Item</b> by <b>+75%</b></li></ul>
                <i>Exultation</i> has a cooldown of 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds`;
                break;
            case "eyeOfBel":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Trevor Belmont/Eyes of Belmont.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Eyes of Belmont";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is <b>completed</b>, the <b>Aura of the Killer</b> is revealed to you for 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> seconds
                <ul><li>Extends the duration of <b>all instances of the Killer's Aura</b> being revealed to you by <b>+2 seconds</b></li></ul>
                <i>Eyes of Belmont</i> benefits from its own effect`;
                break;
            case "momOfGlo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Trevor Belmont/Moment of Glory.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Moment of Glory";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing the <b>Unlocking or Rummaging action on 1 Chest</b>, <i>Moment of Glory</i> activates:
                <dl><li>When you become <b>injured</b>, you instantly suffer from the <b>Broken</b> Status Effect</li>
                <li>You are automatically <b>healed 1 Health State</b> after 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <dd>- This effect is cancelled prematurely if you enter the <b>Dying State</b></dd></dl>
                <i>Moment of Glory</i> does not activate if you already suffer from the <b>Broken</b> Status Effect.<br><br>
                <i>Moment of Glory</i> deactivates after healing you`;
                break;
        //Taurie Cain Perks
            case "cleBre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Taurie Cain/Clean Break.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Clean Break";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After completing a Healing action on <b>another Survivor</b>, <i>Clean Break</i> activates.<br><br>
                Press the <b>Active Ability button</b> while <b>being healed by another Survivor</b> to trigger the following effects:
                <dl><li>Suffer from the <b>Broken</b> Status Effect</li>
                <li>You are automatically <b>healed 1 Health State</b> after 
                <b style="color: #e8c252;">75</b>/
                <b style="color: #199b1e;">60</b>/
                <b style="color: #ac3ee3;">45</b> seconds</li>
                <dd>- This effect is cancelled prematurely if you enter the <b>Dying State</b></dd></dl>
                <i>Clean Break</i> does not activate if you already suffer from the <b>Broken</b> Status Effect.<br><br>
                <i>Clean Break</i> deactivates after healing you`;
                break;
            case "invTreCro":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Taurie Cain/Invocation_Treacherous Crows.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Invocation: Treacherous Crows";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When in the <b>Basement near the circle</b>, press the <b>Active Ability button</b> to begin the <b>Invocation</b>, which takes <b>60 seconds</b> to complete.<br><br>
                During an <b>Invocation</b>, <b>your Aura</b> is revealed to all other Survivors and they can join in, accelerating the process by <b>+100%</b> if they too have an <b><i>Invocation Perk</i></b> equipped, or by <b>+50 %</b> if they have not.<br><br>
                Once the <b>Invocation is completed</b>, the following effects apply:
                <ul><li>Whenever the <b>Killer scares a Crow while a Survivor is inside their Terror Radius</b>, <b>their Aura</b> is revealed to all Survivors for 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">1.5</b>/
                <b style="color: #ac3ee3;">2</b> seconds</li>
                <li>You automatically enter the <b>Injured State</b> from <b>any previous Health State</b>, and suffer from the <b>Broken</b> Status Effect <b>for the remainder of the Trial</b></li></ul>`;
                break;
            case "shoTheBur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Taurie Cain/Shoulder the Burden.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Shoulder the Burden";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Once per Trial</b>, and while <b>you are not on Death Hook</b>, press the <b>Active Ability button</b> while <b>standing in front of a Hooked Survivor</b> to unhook them and trigger the following effects:
                <ul><li>Trade <b>1 Hook Stage with the other Survivor</b> to their benefit</li>
                <li>Causes you to <b>scream</b>, become <b>injured</b>, and suffer from the <b>Broken</b> Status Effect for 
                <b style="color: #e8c252;">160</b>/
                <b style="color: #199b1e;">140</b>/
                <b style="color: #ac3ee3;">120</b> seconds</li></ul>`;
                break;
        //Orela Rose Perks
            case "doNoHar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Orela Rose/Do No Harm.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Do No Harm";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When healing another Survivor, depending on <b>their accumulated Hook Stages</b>, you benefit from the following effects:
                <ul><li>Increases your Healing speed to other Survivors by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> % <b>per Hook Stage</b>, up to a maximum of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">80</b> %</li>
                <li>Increases the Progression bonus of <b>Great Healing Skill Checks</b> by <b>+3</b> %</li>
                <li>Increase the odds of triggering a Skill Check by <b>5</b> %</li></ul>`;
                break;
            case "dutOfCar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Orela Rose/Duty of Care.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Duty of Care";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>healthy</b>, taking a <b>Protection Hit</b> causes <b>all other Survivors within 12 metres of your location</b> to benefit from the following effect:
                <ul><li>Grants them a <b>+25% Haste</b> Status Effect for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds</li></ul>`;
                break;
            case "rapRes":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Orela Rose/Rapid Response.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Rapid Response";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing a <b>Rushed action to exit a Locker</b>, <i>Rapid Response</i> triggers its effect:
                <ul><li>The <b>Aura of the Killer</b> is revealed to you for <b>2 seconds</b></li>
                <li>Causes you to suffer from the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds</li></ul>
                <i>Rapid Response</i> cannot be used while <b>Exhausted</b>`;
                break;
        //Rick Grimes Perks
            case "apoIng":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rick Grimes/Apocalyptic Ingenuity.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Apocalyptic Ingenuity";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Unlocks potential in your Aura-reading ability:<br>
                <li>The <b>Auras of broken Pallets</b> are revealed to you within 
                <b style="color: #e8c252;">24</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">32</b> metres.</li><br>
                After <b>unlocking or rummaging through 1 Chest</b>, <i>Apocalyptic Ingenuity</i> gains a special ability.<br><br>
                While standing next to the location of a <b>broken Pallet</b>, press and hold the <b>Active Ability button</b> for <b>3 seconds</b> to use it:
                <dl><li>Rebuilds it as a Fragile Pallet.</li>
                <dd>- Fragile Pallets instantly break when dropped.</dd></dl>`;
                break;
            case "comAndGetMe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rick Grimes/Come and Get Me.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Come and Get Me!";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>unhooking a Survivor, while crouched and stationary</b>, press the <b>Active Ability button</b> to trigger the following effects:
                <ul><li>Suppresses the creation of <b>Grunts of Pain, Pools of Blood, and Scratch Marks</b> for <b>all injured or dying Survivors within 24 metres of your location</b> for the next 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12.5</b>/
                <b style="color: #ac3ee3;">15</b> seconds.</li>
                <li>Causes you to <b>scream and reveal your Aura to the Killer</b> for <b>5 seconds</b>.</li></ul>`;
                break;
            case "teaTouUp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Rick Grimes/Teamwork_Toughen Up.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Toughen Up";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>injured</b>, whenever <b>another Survivor within 24 metres of your location blinds the Killer by any means or stuns them using a Pallet</b>, <i>Teamwork: Toughen Up</i> triggers its effect:
                <li>Suppresses your <b>Grunts of Pain, and the creation of Pools of Blood and Scratch Marks</b> for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds.</li>`;
                break;
        //Michonne Grimes Perks
            case "con":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Michonne Grimes/Conviction.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Conviction";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are in the <b>Dying State</b>, after completing a <b>Healing action on another Survivor</b>, <i>Conviction</i> activates.<br><br>
                While active, press the <b>Active Ability button</b> after reaching at least <b>25% Recovery progress</b> to trigger the following effects:
                <ul><li>Instantly recover from the <b>Dying State</b>.</li>
                <li>Inflicts the <b>Broken Status Effect</b> after recovery.</li>
                <li>Causes you to <b>automatically re-enter the Dying State</b> after 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds.</li></ul>`;
                break;
            case "lasSta":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Michonne Grimes/Last Stand.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Last Stand";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>staying in the Terror Radius without being chased</b> for 
                <b style="color: #e8c252;">120</b>/
                <b style="color: #199b1e;">105</b>/
                <b style="color: #ac3ee3;">90</b> seconds, <i>Last Stand</i> activates.<br><br>
                While active, perform a <b>Rushed Vault action</b> to trigger its effect:
                <li><b>Stuns the Killer for 3 seconds</b>, if they are <b>within 2.5 metres of that Vault location</b>.</li><br>
                <i>Last Stand</i> is <b>disabled for the remainder of the Trial after use</b>.`;
                break;
            case "teaThrDow":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Michonne Grimes/Teamwork_Throw Down.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Throw Down";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>blind the Killer by any means or stun them using a Pallet</b>, <i>Teamwork: Throw Down</i> triggers its effect:
                <li>Grants the <b>Endurance Status Effect to all other injured Survivors within 24 metres of your location</b> for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds.`;
                break;
        //Vee Boonyasak Perks
            case "ghoNot":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vee Boonyasak/Ghost Notes.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Ghost Notes";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While suffering from the <b>Exhausted Status Effect</b>, you benefit from the following effects:
                <li>Causes your <b>Scratch Marks</b> to disappear <b>50%</b> faster.</li>
                <li>Increases your Recovery rate from the <b>Exhausted Status Effect</b> by 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">7.5</b>/
                <b style="color: #ac3ee3;">10</b> %.</li>`;
                break;
            case "oneTwoThrFou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vee Boonyasak/One-Two-Three-Four.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "One-Two-Three-Four!";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>standing and idle</b>, press the <b>Active Ability button</b> to start a <b>Performance</b>:
                <ul><li>Lasts for up to <b>15 seconds</b></li>
                <li>Empowers Survivors within <b>16 metres</b> of your location</li>
                <li>Triggers <b>continuous Skill Checks</b></li></ul>
                After successfully completing the <b>Performance</b>, empowered Survivors performing <b>Healing or Repairing actions</b> benefit from the following effect for <b>90 seconds</b>:
                <ul><li>Increases the <b>chances of triggering Skill Checks</b> by <b>20%</b></li></ul>
                <i>One-Two-Three-Four!</i> has a cooldown of 
                <b style="color: #e8c252;">110</b>/
                <b style="color: #199b1e;">100</b>/
                <b style="color: #ac3ee3;">90</b> seconds after <b>cancelling or completing the Performance.</b>`;
                break;
            case "roaLif":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Vee Boonyasak/Road Life.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Road Life";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>injured and repairing a Generator</b>, <b>regular Skill Checks</b> have the following effects:
                <ul><li>Gain <b>1 Token</b> for <b>Great Repair</b> Skill Checks.</li>
                <li>Gain <b>0 Tokens</b> for <b>Good Repair</b> Skill Checks.</li>
                <li>Lose <b>1 Token</b> for <b>Failed Repair</b> Skill Checks.</li></ul>
                Once you accumulate 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">4</b> Tokens, consume <b>all Tokens</b> to benefit from the following effect:
                <dl><li>You can heal yourself <b>10</b> % faster</li>
                <dd>- When you stop healing, this ends after <b>4</b> seconds</dd></dl>
                <i>Road Life</i> does not interact with <b>special Skill Checks</b> triggered by outside effects.`;
                break;
        //Dustin Henderson Perks
            case "badBadBoo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dustin Henderson/Bada Bada Boom.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bada Bada Boom";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After completing <b>20% worth of Generator repairs</b>, <i>Bada Bada Boom</i> activates:<br><br>
                While active, press <b>Active Ability button</b> next to a <b>window</b> to install a <b>Trap</b>, which stays active for up to 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds<br>
                The Trap triggers when the <b>Killer performs a vault through the window</b>, causing the <b>Killer</b> to suffer from a <b>-50% Hindered</b> Status Effect for <b>6 seconds</b>.<br>
                <i>Bada Bada Boom</i> deactivates after triggering successfully or once the timer runs out.<br>
                The <b>Auras of Trapped Windows</b> are revealed to <b>all Survivors in yellow</b>`;
                break;
            case "chaPla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dustin Henderson/Change of Plan.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Change of Plan";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You start the Trial with 2 Tokens.<br><br>
                While <b>hiding inside a Locker and holding a non-event Toolbox</b>, press <b>Active Ability button</b> to spend <b>1 Token</b> and transform your <b>Toolbox into a Med-Kit of the same rarity with a random add-on of the same rarity</b>.<br>
                The <b>new Med-kit</b> has 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">90</b>/
                <b style="color: #ac3ee3;">100</b> % of its charges`;
                break;
            case "teaFulCir":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Dustin Henderson/Teamwork_Full Circuit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Full Circuit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For <b>each Survivor repairing a Generator with you</b>, the size of the <b>Good Skill Check zone</b> is increased by 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> %.<br>
                While <b>repairing with at least 1 other Survivor</b>, you repair <b>5%</b> faster.`;
                break;
        //Eleven Perks
            case "extPer":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Eleven/Extrasensory Perception.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Extrasensory Perception";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Crouch for 4 seconds</b> to activate this perk. While active:<br>
                You see the <b>Auras of Survivors, the Killer, and a variety of objects</b>. These are revealed in an <b>expanding 44 meter radius</b>.<br>
                <dl><dd>- Revealed objects include <b>Chests, Exit Gates, Generators, Hatch, Items, Pallets, Totems, and Windows</b>.</dd></dl>
                You gain <b>Elusive and Oblivious</b> Status Effects. When you <b>stop crouching, or after 11 seconds</b>, all effects of this perk end and it enters a 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds cooldown.`;
                break;
            case "teaSofSpo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Eleven/Teamwork_Soft-Spoken.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Teamwork: Soft-Spoken";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For <b>each other Survivor repairing a Generator with you</b>, the <b>range of the Generator's repair noise</b> is heard is reduced by 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> %.<br>
                While <b>repairing with at least 1 other Survivor</b>, you repair <b>5%</b> faster`;
                break;
            case "weSeeYou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Eleven/We See You.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "We See You";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Gain <b>1 Token</b> when the <b>Killer reveals your Aura</b>.<br>
                When you have <b>4 Tokens, they are all consumed, and the Killer's Aura</b> is revealed to <b>you and all other Survivors</b> for 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12.5</b>/
                <b style="color: #ac3ee3;">15</b> seconds.<br>
                This perk has a <b>10 second cooldown for gaining Tokens</b>.`;
                break;
        
        //Kwon Tae-young Perks
            case "aPlaForUs":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kwon Tae-young/A Place For Us.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "A Place for Us";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>healing another Survivor</b>, both you and the healed Survivor gain the <b>Elusive</b> Status Effect<br><br>
                When you finish healing the <b>Obsession</b>, they gain the <b>Elusive</b> Status Effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25.5</b>/
                <b style="color: #ac3ee3;">30</b> seconds.<br><br>
                <b>Reduces</b> your chance of becoming the <b>initial Obsession</b> by reducing the default value by <b>-100%</b>.`;
                break;
            case "fivMovAhe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kwon Tae-young/Five Moves Ahead.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Five Moves Ahead";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Five Moves Ahead</i> activates while you are <b>being chased by the Killer</b> or are <b>inside the Killer's Terror Radius</b>:
                <ul><li>Perform the <b>Pallet Drop</b> interaction <b>50%</b> faster.</li>
                <li>See the <b>Auras</b> of the <b>5</b> closest <b>Pallets</b></li></ul>
                <i>Five Moves Ahead</i> goes on a 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds cooldown when you <b>drop a Pallet</b>.`;
                break;
            case "floSta":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Kwon Tae-young/Flow State.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Flow State";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a <b>Generator is completed</b>, you gain a Token, up to a maximum of <b>5 Tokens</b>.<br><br>
                For <b>each Token</b>:
                <ul><li><b>Bless and cleanse Totems</b> 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b>% faster.</li>
                <li><b>Heal</b> 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b>% faster.</li>
                <li><b>Unhook Survivors</b> 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b>% faster.</li></ul>`;
                break;
        //Shane Wiigwaas Perks
            case "croExa":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Shane Wiigwaas/Cross-Examination.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Cross-Examination";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While <b>inside the Killer's Terror Radius and not being chased by the Killer</b>, the Killer leaves behind <b>Light Marks</b> that you can see. <b>Light Marks</b> have a duration of <b>10 seconds</b> 
                <ul><li>While <b>standing on a Light Mark</b>, gain <b>Elusive</b> Status Effect. This lingers for <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds.</li></ul>`;
                break;
            case "lenAHan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Shane Wiigwaas/Lend a Hand.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lend a Hand";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Cleansing or Blessing a Totem</b> activates this perk:
                <ul><li><b>Once per Survivor, while healing a Survivor</b>, press the <b>Activate Ability button</b> to give the <b>healed Survivor</b> <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> <b>permanent healing charges</b>.</li></ul>`;
                break;
            case "widOpeThr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Shane Wiigwaas/Wide Open Throttle.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Wide Open Throttle";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Fast-vaulting a Pallet</b> triggers the following effects:
                <ul><li>Gain 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12.5</b>/
                <b style="color: #ac3ee3;">15</b>%  <b>Haste</b> Status Effect for <b>3 seconds</b></li>
                <li>The <b>Pallet is immediately reset and blocked by the Entity</b> for <b>60 seconds</b></li></ul>
                This perk then goes on a <b>60 second</b> cooldown`;
                break;
        //Aurora Stardotter Perks
            case "booSte":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Aurora Stardotter/Boon_Steadfast.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Boon: Steadfast";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Press and hold the <b>Active Ability button</b> on a Dull or Hex Totem to <b>bless it</b> and create a <b>Boon Totem</b>.<br>
                Soft chimes ring out in a radius of <b>24 metres</b>.<br><br>
                All Generators benefit from the following effects when inside the <b>Boon Totem's radius</b>:
                <ul><li>Regress <b>50% slower</b>.</li>
                <li>Survivors repair them 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> % faster.</li>
                <li>The <b>Auras of affected Generators</b> are revealed to you in <b>blue</b></li></ul>`;
                break;
            case "fruYouLab":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Aurora Stardotter/Fruits of Your Labor.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Fruits of Your Labor";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever <b>a Generator is completed</b>, you earn <b>1 Token</b>.<br>
                Whenever <b>you finish repairing a Generator</b>, for each Token:
                <ul><li>Gain <b>5 % Haste for 2 seconds</b></li>
                <li>Gain 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">20</b> % healing progress.</li></ul>`;
                break;
            case "salCry":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Aurora Stardotter/Salvations Cry.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Salvation's Cry";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the <b>Killer is chasing you</b>:
                <ul><li>You see the <b>Auras of other Survivors</b> for 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> seconds.</li>
                <li>Survivors <b>not being chased</b> see <b>your Aura for 5 seconds</b>.</li>
                <li>Survivors <b>not being chased</b> see the <b>Killer's Aura for 5 seconds</b>.</li></ul>`;
                break;
        //Sienna Shaw Perks
            case "besGifEve":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sienna Shaw/Best Gift Ever.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Best Gift Ever";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Best Gift Ever</i> starts the Trial with 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> <b>Tokens</b>:<br>
                The <b>first time you drop an Item of each type</b>, spend <b>1 Token</b> to cause the <b>dropped item to be consumed by The Entity</b>, and benefit from an <b>effect based on the Item for the remainder of the Trial</b>:
                <ul><li><b>Flashlights</b>: <b>Pallet-stunning the Killer</b> also causes them to be <b>blinded</b> for <b>2 seconds</b></li>
                <li><b>Fog Vials</b>: <b>Fast-vaulting</b> causes your <b>Scratch Marks</b> to disappear <b>+50% faster</b> for <b>5 seconds</b></li>
                <li><b>Keys</b>: You can <b>rummage each Chest +1 additional time</b></li>
                <li><b>Maps</b>: You see <b>any Auras that last for a duration</b>, for <b>+1 second longer</b></li>
                <li><b>Med-Kits</b>: <b>Healing a Survivor</b> causes <b>you to gain healing progress</b> at <b>25% speed</b></li>
                <li><b>Toolboxes</b>: You see <b>Auras of the 3 Generators that are closest together</b></li></ul>`;
                break;
            case "shaTra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sienna Shaw/Shared Trauma.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Shared Trauma";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Taking a <b>protection hit</b> causes <b>you and all Survivors within 12 metres</b> to <b>recover from Exhausted while running</b> for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> seconds.<br><br>
                You also see <b>Auras of Survivors suffering from Exhausted</b> within <b>32 metres</b>.`;
                break;
            case "valRag":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Sienna Shaw/Valkyrie's Rage.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Valkyrie's Rage";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Valkyrie's Rage</i> activates after <b>being chased</b> for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <dl><li>The next time you <b>Pallet-stun the Killer</b>, they are <b>stunned for +75% longer</b>.</li>
                <dd>- <i>Valkyrie's Rage</i> then <b>deactivates</b></dd></dl>`;
                break;
        //End
            default: 
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Survivor/Characters/Universal/No Choice Survivor Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Empty Slot";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `This is an empty slot for a Perk.<br><br>Add another Perk?`;
        }
    }
}
//Characters
function fixedChar(char){
    switch(char){
        case "anyChar":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Universal/RandomSurvPlaceholder.png";
            document.getElementById("charName").innerHTML = "Any Survivor";
            break;
        case "dwigFai":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Dwight Fairfield/storeBackground_DF.png";
            document.getElementById("charName").innerHTML = "Dwight Fairfield";
            break;
        case "megTho":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Meg Thomas/storeBackground_MT.png";
            document.getElementById("charName").innerHTML = "Meg Thomas";
            break;
        case "clauMor":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Claudette Morel/storeBackground_CM.png";
            document.getElementById("charName").innerHTML = "Claudette Morel";
            break;
        case "jakePar":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Jake Park/storeBackground_JP.png";
            document.getElementById("charName").innerHTML = "Jake Park";
            break;
        case "neaKar":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Nea Karlsson/storeBackground_NK.png";
            document.getElementById("charName").innerHTML = "Nea Karlsson";
            break;
        case "laurStr":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Laurie Strode/storeBackground_LS.png";
            document.getElementById("charName").innerHTML = "Laurie Strode";
            break;
        case "aceVis":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Ace Visconti/AceVisconti.png";
            document.getElementById("charName").innerHTML = "Ace Visconti";
            break;
        case "billOve":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Bill Overbeck/storeBackground_BO.png";
            document.getElementById("charName").innerHTML = "William 'Bill' Overbeck";
            break;
        case "fengMin":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Feng Min/storeBackground_FM.png";
            document.getElementById("charName").innerHTML = "Feng Min";
            break;
        case "daviKin":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/David King/storeBackground_DK.png";
            document.getElementById("charName").innerHTML = "David King";
            break;
        case "quenSmi":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Ouentin Smith/storeBackground_QS.png";
            document.getElementById("charName").innerHTML = "Quentin Smith";
            break;
        case "daviTap":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/David Tapp/storeBackground_FS.png";
            document.getElementById("charName").innerHTML = "David Tapp";
            break;
        case "kateDen":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Kate Denson/storeBackground_GS.png";
            document.getElementById("charName").innerHTML = "Kate Denson";
            break;
        case "adamFra":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Adam Francis/AdamFrancis.png";
            document.getElementById("charName").innerHTML = "Adam Francis";
            break;
        case "jeffJoh":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Jeff Johansen/storeBackground_KS.png";
            document.getElementById("charName").innerHTML = "Jeff Johansen";
            break;
        case "janeRom":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Jane Romero/storeBackground_MS.png";
            document.getElementById("charName").innerHTML = "Jane Romero";
            break;
        case "ashWil":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Ash Williams/storeBackground_ML.png";
            document.getElementById("charName").innerHTML = "Ash Williams";
            break;
        case "nancWhe":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Nancy Wheeler/QF_storeBackground.png";
            document.getElementById("charName").innerHTML = "Nancy Wheeler";
            break;
        case "stevHar":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Steve Harrington/QM_storeBackground.png";
            document.getElementById("charName").innerHTML = "Steve Harrington";
            break;
        case "yuiKim":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Yui Kimura/SS_storeBackground.png";
            document.getElementById("charName").innerHTML = "Yui Kimura";
            break;
        case "zariKas":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Zarina Kassir/US_storeBackground.png";
            document.getElementById("charName").innerHTML = "Zarina Kassir";
            break;
        case "cherMas":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Cheryl Mason/S22_storeBackground.png";
            document.getElementById("charName").innerHTML = "Cheryl Mason";
            break;
        case "feliRic":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Felix Richter/S23_storeBackground.png";
            document.getElementById("charName").innerHTML = "Felix Richter";
            break;
        case "elodRak":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Elodie Rakoto/S24_storeBackground.png";
            document.getElementById("charName").innerHTML = "Élodie Rakoto";
            break;
        case "yunjLee":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/YunJin Lee/S25_storeBackground.png";
            document.getElementById("charName").innerHTML = "Yun-Jin Lee";
            break;
        case "jillVal":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Jill Valentine/S26_storeBackground.png";
            document.getElementById("charName").innerHTML = "Jill Valentine";
            break;
        case "leonKen":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Leon S Kennedy/S27_storeBackground.png";
            document.getElementById("charName").innerHTML = "Leon S. Kennedy";
            break;
        case "mikaRei":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Mikaela Reid/S28_storeBackground.png";
            document.getElementById("charName").innerHTML = "Mikaela Reid";
            break;
        case "jonaVas":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Jonah Vasquez/S29_storeBackground.png";
            document.getElementById("charName").innerHTML = "Jonah Vasquez";
            break;
        case "yoicAsa":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Yoichi Asakawa/S30_storeBackground.png";
            document.getElementById("charName").innerHTML = "Yoichi Asakawa";
            break;
        case "haddKau":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Haddie Kaur/S31_storeBackground.png";
            document.getElementById("charName").innerHTML = "Haddie Kaur";
            break;
        case "adaWon":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Ada Wong/AdaWong.png";
            document.getElementById("charName").innerHTML = "Ada Wong";
            break;
        case "rebeCha":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Rebecca Chambers/S33_storeBackground.png";
            document.getElementById("charName").innerHTML = "Rebecca Chambers";
            break;
        case "vittTos":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Vittorio Toscano/S34_storeBackground.png";
            document.getElementById("charName").innerHTML = "Vittorio Toscano";
            break;
        case "thalLyr":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Thalita Lyra/S35_storeBackground.png";
            document.getElementById("charName").innerHTML = "Thalita Lyra";
            break;
        case "renaLyr":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Renato Lyra/S36_storeBackground.png";
            document.getElementById("charName").innerHTML = "Renato Lyra";
            break;
        case "gabrSom":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Gabriel Soma/S37_storeBackground.png";
            document.getElementById("charName").innerHTML = "Gabriel Soma";
            break;
        case "nicoCag":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Nicolas Cage/S38_storeBackground.png";
            document.getElementById("charName").innerHTML = "Nicolas Cage";
            break;
        case "elleRip":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Ellen Ripley/S39_storeBackground.png";
            document.getElementById("charName").innerHTML = "Ellen Ripley";
            break;
        case "alanWak":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Alan Wake/S40_storeBackground.png";
            document.getElementById("charName").innerHTML = "Alan Wake";
            break;
        case "sablWar":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Sable Ward/S41_storeBackground.png";
            document.getElementById("charName").innerHTML = "Sable Ward";
            break;
        case "theTro":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Troupe/S42_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Troupe";
            break;
        case "laraCro":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Lara Croft/S43_storeBackground.png";
            document.getElementById("charName").innerHTML = "Lara Croft";
            break;
        case "trevBel":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Trevor Belmont/S44_storeBackground.png";
            document.getElementById("charName").innerHTML = "Trevor Belmont";
            break;
        case "taurCai":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Taurie Cain/T_UI_S45_storeBackground.png";
            document.getElementById("charName").innerHTML = "Taurie Cain";
            break;
        case "orelRos":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Orela Rose/T_UI_S46_storeBackground.png";
            document.getElementById("charName").innerHTML = "Orela Rose";
            break;
        case "rickGri":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Rick Grimes/T_UI_S47_storeBackground.png";
            document.getElementById("charName").innerHTML = "Rick Grimes";
            break;
        case "michGri":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Michonne Grimes/T_UI_S48_storeBackground.png";
            document.getElementById("charName").innerHTML = "Michonne Grimes";
            break;
        case "veeBoo":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Vee Boonyasak/T_UI_S49_storeBackground.png";
            document.getElementById("charName").innerHTML = "Vee Boonyasak";
            break;
        case "dustHen":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Dustin Henderson/T_UI_S50_storeBackground.png";
            document.getElementById("charName").innerHTML = "Dustin Henderson";
            break;
        case "elev":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Eleven/T_UI_S51_storeBackground.png";
            document.getElementById("charName").innerHTML = "Eleven";
            break;
        case "kwonTae":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Kwon Tae-young/Kwon Tae-young.png";
            document.getElementById("charName").innerHTML = "Kwon Tae-young";
            break;
        case "shanWii":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Shane Wiigwaas/S53_storeBackground.png";
            document.getElementById("charName").innerHTML = "Shane Wiigwaas";
            break;
        case "auroSta":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Aurora Stardotter/T_UI_S54_storeBackground.png";
            document.getElementById("charName").innerHTML = "Aurora Stardotter";
            break;
        case "sienSha":
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Sienna Shaw/T_UI_S55_storeBackground.png";
            document.getElementById("charName").innerHTML = "Sienna Shaw";
            break;
        default:
            document.getElementById("charImg").src = "DBD Website/Survivor/Characters/Universal/RandomSurvPlaceholder.png";
            document.getElementById("charName").innerHTML = "Any Survivor (Defaulted)";
    }
}
//Items
function fixedItem(item){
    switch (item){
        case "any":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("itemName").innerHTML="Any Item";
            fixedAddons("any","any");
            break;
        case "none": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("itemName").innerHTML="No Item";
            fixedAddons("none","none");
            break;
    //Fog Vials
        case "appFogVial":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Fog Vials/Apprentices Fog Vial.png";
            document.getElementById("itemName").innerHTML="Apprentice's Fog Vial";
            randomFogVials();
            break;
        case "artFogVial":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Fog Vials/Artisans Fog Vial.png";
            document.getElementById("itemName").innerHTML="Artisan's Fog Vial"; 
            randomFogVials();
            break;
        case "vigoFogVial":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Fog Vials/Vigos Fog Vial.png";
            document.getElementById("itemName").innerHTML="Vigo's Fog Vial";
            randomFogVials();
            break;
    //Flashlights
        case "basicFlash":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Flashlights/Flashlight.png";
            document.getElementById("itemName").innerHTML="Flashlight";
            randomFlashlights();
            break;
        case "sportFlash":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Flashlights/Sport Flashlight.png";
            document.getElementById("itemName").innerHTML="Sport Flashlight"; 
            randomFlashlights();
            break;
        case "utilFlash":
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Flashlights/Utility Flashlight.png";
            document.getElementById("itemName").innerHTML="Utility Flashlight";
            randomFlashlights();
            break;
    //Keys
        case "brokeKey": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Keys/Broken Key.png";
            document.getElementById("itemName").innerHTML="Broken Key";
            randomKeys();
            break;
        case "dullKey": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Keys/Dull Key.png";
            document.getElementById("itemName").innerHTML="Dull Key";
            randomKeys();
            break;
        case "skelKey": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Keys/Skeleton Key.png";
            document.getElementById("itemName").innerHTML="Skeleton Key";
            randomKeys();
            break;
    //Maps
        case "cryptMap": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Maps/Cryptic Map.png";
            document.getElementById("itemName").innerHTML="Cryptic Map";
            randomMaps();
            break;
        case "scribMap": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Maps/Scribbled Map.png";
            document.getElementById("itemName").innerHTML="Scribbled Map";
            randomMaps();
            break;
        case "annoMap": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Maps/Annotated Map.png";
            document.getElementById("itemName").innerHTML="Annotated Map";
            randomMaps();
            break;
    //Medkits
        case "campMedkit": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Med-Kits/Camping Aid Kit.png";
            document.getElementById("itemName").innerHTML="Camping Aid Kit";
            randomMedkits();
            break;
        case "firstMedkit": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Med-Kits/First Aid Kit.png";
            document.getElementById("itemName").innerHTML="First Aid Kit";
            randomMedkits();
            break;
        case "emergMedkit": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Med-Kits/Emergency Med-Kit.png";
            document.getElementById("itemName").innerHTML="Emergency Med-Kit";
            randomMedkits();
            break;
        case "rangerMedkit": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Med-Kits/Ranger Med-Kit.png";
            document.getElementById("itemName").innerHTML="Ranger Med-Kit";
            randomMedkits();
            break;
    //Toolboxes
        case "wornToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Worn-Out Tools.png";
            document.getElementById("itemName").innerHTML="Worn-Out Tools";
            randomToolboxes();
            break;
        case "basicToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Toolbox.png";
            document.getElementById("itemName").innerHTML="Toolbox";
            randomToolboxes();
            break;
        case "commodToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Commodious Toolbox.png";
            document.getElementById("itemName").innerHTML="Commodious Toolbox";
            randomToolboxes();
            break;
        case "mechToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Mechanics Toolbox.png";
            document.getElementById("itemName").innerHTML="Mechanic's Toolbox";
            randomToolboxes();
            break;
        case "alexToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Alexs Toolbox.png";
            document.getElementById("itemName").innerHTML="Alex's Toolbox";
            randomToolboxes();
            break;
        case "engineToolbox": 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Toolboxes/Engineers Toolbox.png";
            document.getElementById("itemName").innerHTML="Engineer's Toolbox";
            randomToolboxes();
            break;
        default: 
            document.getElementById("itemImg").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("itemName").innerHTML="No Items Found!";
    }
}
function fixedAddons(addon1,addon2){
    switch (addon1){
    //Any/No Addons
        case "fogVialAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "flashlightAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "keyAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "mapAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "medkitAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "toolboxAnyAddon":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "any":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName1").innerHTML="Any Addon";
            break;
        case "none":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("addonName1").innerHTML="No Addon";
            break;
    //Fog Vials
        //Common
        case "volcanicStone": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Fog Vials/Addons/Volcanic Stone.png";
            document.getElementById("addonName1").innerHTML="Volcanic Stone";
            break;
        //Uncommon
        case "reactiveCompound": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Fog Vials/Addons/Reactive Compound.png";
            document.getElementById("addonName1").innerHTML="Reactive Compound";
            break;
        //Rare
        case "oilySap": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Fog Vials/Addons/Oily Sap.png";
            document.getElementById("addonName1").innerHTML="Oily Sap";
            break;
        //Very Rare
        case "mushroomFormula": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Fog Vials/Addons/Mushroom Formula.png";
            document.getElementById("addonName1").innerHTML="Mushroom Formula";
            break;
        //Ultra Rare
        case "potentExtract":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Fog Vials/Addons/Potent Extract.png";
            document.getElementById("addonName1").innerHTML="Potent Extract";
            break;
    //Flashlights
        //Common
        case "battery": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Battery.png";
            document.getElementById("addonName1").innerHTML="Battery";
            break;
        case "leatherGrip": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Leather Grip.png";
            document.getElementById("addonName1").innerHTML="Leather Grip";
            break;
        case "powerBulb": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Power Bulb.png";
            document.getElementById("addonName1").innerHTML="Power Bulb";
            break;
        case "wideLens": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Wide Lens.png";
            document.getElementById("addonName1").innerHTML="Wide Lens";
            break;
        //Uncommon
        case "focusLens": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Focus Lens.png";
            document.getElementById("addonName1").innerHTML="Focus Lens";
            break;
        case "heavyBattery": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Heavy Duty Battery.png";
            document.getElementById("addonName1").innerHTML="Heavy Duty Battery";
            break;
        case "lowFilament": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Low Amp Filament.png";
            document.getElementById("addonName1").innerHTML="Low Amp Filament";
            break;
        case "rubberGrip": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Rubber Grip.png";
            document.getElementById("addonName1").innerHTML="Rubber Grip";
            break;
        case "tirOptic": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/TIR Optic.png";
            document.getElementById("addonName1").innerHTML="TIR Optic";
            break;
        //Rare
        case "intHalogen": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Intense Halogen.png";
            document.getElementById("addonName1").innerHTML="Intense Halogen";
            break;
        case "longBattery": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Long Life Battery.png";
            document.getElementById("addonName1").innerHTML="Long Life Battery";
            break;
        //Very Rare
        case "highLens": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/High-End Sapphire Lens.png";
            document.getElementById("addonName1").innerHTML="High-End Sapphire Lens";
            break;
        //Ultra Rare
        case "oddBulb":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Flashlights/Addons/Odd Bulb.png";
            document.getElementById("addonName1").innerHTML="Odd Bulb";
            break;
    //Key
        //Common
        case "friendCharm": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Keys/Addons/Friendship Charm.png";
            document.getElementById("addonName1").innerHTML="Friendship Charm";
            break;
        //Uncommon
        case "shrillWhis": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Keys/Addons/Shrill Whistle.png";
            document.getElementById("addonName1").innerHTML="Shrill Whistle";
            break;
        //Rare
        case "braidBauble": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Keys/Addons/Braided Bauble.png";
            document.getElementById("addonName1").innerHTML="Braided Bauble";
            break;
        //Very Rare
        case "uniqueRing": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Keys/Addons/Unique Wedding Ring.png";
            document.getElementById("addonName1").innerHTML="Unique Wedding Ring";
            break;
        //Ultra Rare
        case "bloodAmber": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Keys/Addons/Blood Amber.png";
            document.getElementById("addonName1").innerHTML="Blood Amber";
            break;
    //Maps
        //Common
        case "glowInk": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Maps/Addons/Glowing Ink.png";
            document.getElementById("addonName1").innerHTML="Glowing Ink";
            break;
        //Uncommon
        case "gnarlCompass": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Maps/Addons/Gnarled Compass.png";
            document.getElementById("addonName1").innerHTML="Gnarled Compass";
            break;
        //Rare
        case "batterTape": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Maps/Addons/Battered Tape.png";
            document.getElementById("addonName1").innerHTML="Battered Tape";
            break;
        //Very Rare
        case "sharpFlint": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Maps/Addons/Sharpened Flint.png";
            document.getElementById("addonName1").innerHTML="Sharpened Flint";
            break;
        //Ultra Rare
        case "crimStamp": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Maps/Addons/Crimson Stamp.png";
            document.getElementById("addonName1").innerHTML="Crimson Stamp";
            break;
    //Medkits
        //Common
        case "bandages": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Bandages.png";
            document.getElementById("addonName1").innerHTML="Bandages";
            break;
        case "butterflyTape": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Butterfly Tape.png";
            document.getElementById("addonName1").innerHTML="Butterfly Tape";
            break;
        case "rubberGloves": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Rubber Gloves.png";
            document.getElementById("addonName1").innerHTML="Rubber Gloves";
            break;
        //Uncommon
        case "medScissors": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Medical Scissors.png";
            document.getElementById("addonName1").innerHTML="Medical Scissors";
            break;
        case "needleThread": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Needle and Thread.png";
            document.getElementById("addonName1").innerHTML="Needle & Thread";
            break;
        case "selfWrap": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Self Adherent Wrap.png";
            document.getElementById("addonName1").innerHTML="Self Adherent Wrap";
            break;
        case "sponge": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Sponge.png";
            document.getElementById("addonName1").innerHTML="Sponge";
            break;
        //Rare
        case "gauzeRoll": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Gauze Roll.png";
            document.getElementById("addonName1").innerHTML="Gauze Roll";
            break;
        case "surgSuture": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Surgical Suture.png";
            document.getElementById("addonName1").innerHTML="Surgical Suture";
            break;
        //Very Rare
        case "abdomDressing": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Abdominal Dressing.png";
            document.getElementById("addonName1").innerHTML="Abdominal Dressing";
            break;
        case "stypticAgent": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Styptic Agent.png";
            document.getElementById("addonName1").innerHTML="Styptic Agent";
            break;
        //Ultra Rare
        case "antiSyringe":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Anti-Haemorrhagic Syringe.png";
            document.getElementById("addonName1").innerHTML="Anti-Exhaustion Syringe";
            break;
        case "gelDressings": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Med-Kits/Addons/Gel Dressings.png";
            document.getElementById("addonName1").innerHTML="Gel Dressings";
            break;
    //Toolboxes
        //Common
        case "cleanRag": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Clean Rag.png";
            document.getElementById("addonName1").innerHTML="Clean Rag";
            break;
        case "instructions": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Instructions.png";
            document.getElementById("addonName1").innerHTML="Instructions";
            break;
        case "scraps": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Scraps.png";
            document.getElementById("addonName1").innerHTML="Scraps";
            break;
        //Uncommon
        case "cuttingWire": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Cutting Wire.png";
            document.getElementById("addonName1").innerHTML="Cutting Wire";
            break;
        case "protectiveGloves": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Protective Gloves.png";
            document.getElementById("addonName1").innerHTML="Protective Gloves";
            break;
        case "socketSwivels": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Socket Swivels.png";
            document.getElementById("addonName1").innerHTML="Socket Swivels";
            break;
        case "springClamps": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Spring Clamp.png";
            document.getElementById("addonName1").innerHTML="Spring Clamp";
            break;
        case "wireSpool": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Wire Spool.png";
            document.getElementById("addonName1").innerHTML="Wire Spool";
            break;
        //Rare
        case "gripWrench": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Grip Wrench.png";
            document.getElementById("addonName1").innerHTML="Grip Wrench";
            break;
        case "hacksaw": 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Hacksaw.png";
            document.getElementById("addonName1").innerHTML="Hacksaw";
            break;
        //Ultra Rare
        case "brandNewPart":
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Toolboxes/Addons/Brand New Part.png";
            document.getElementById("addonName1").innerHTML="Brand New Part";
            break;
        default: 
            document.getElementById("addonImg1").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("addonName1").innerHTML="No Addon Found!";
    }
    switch (addon2){
    //Any/No Addons
        case "fogVialAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "flashlightAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "keyAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "mapAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "medkitAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "toolboxAnyAddon":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "any":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor Any Choice Item.png";
            document.getElementById("addonName2").innerHTML="Any Addon";
            break;
        case "none":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("addonName2").innerHTML="No Addon";
            break;
    //Fog Vials
        //Common
        case "volcanicStone": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Fog Vials/Addons/Volcanic Stone.png";
            document.getElementById("addonName2").innerHTML="Volcanic Stone";
            break;
        //Uncommon
        case "reactiveCompound": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Fog Vials/Addons/Reactive Compound.png";
            document.getElementById("addonName2").innerHTML="Reactive Compound";
            break;
        //Rare
        case "oilySap": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Fog Vials/Addons/Oily Sap.png";
            document.getElementById("addonName2").innerHTML="Oily Sap";
            break;
        //Very Rare
        case "mushroomFormula": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Fog Vials/Addons/Mushroom Formula.png";
            document.getElementById("addonName2").innerHTML="Mushroom Formula";
            break;
        //Ultra Rare
        case "potentExtract":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Fog Vials/Addons/Potent Extract.png";
            document.getElementById("addonName2").innerHTML="Potent Extract";
            break;
    //Flashlights
        //Common
        case "battery": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Battery.png";
            document.getElementById("addonName2").innerHTML="Battery";
            break;
        case "leatherGrip": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Leather Grip.png";
            document.getElementById("addonName2").innerHTML="Leather Grip";
            break;
        case "powerBulb": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Power Bulb.png";
            document.getElementById("addonName2").innerHTML="Power Bulb";
            break;
        case "wideLens": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Wide Lens.png";
            document.getElementById("addonName2").innerHTML="Wide Lens";
            break;
        //Uncommon
        case "focusLens": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Focus Lens.png";
            document.getElementById("addonName2").innerHTML="Focus Lens";
            break;
        case "heavyBattery": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Heavy Duty Battery.png";
            document.getElementById("addonName2").innerHTML="Heavy Duty Battery";
            break;
        case "lowFilament": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Low Amp Filament.png";
            document.getElementById("addonName2").innerHTML="Low Amp Filament";
            break;
        case "rubberGrip": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Rubber Grip.png";
            document.getElementById("addonName2").innerHTML="Rubber Grip";
            break;
        case "tirOptic": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/TIR Optic.png";
            document.getElementById("addonName2").innerHTML="TIR Optic";
            break;
        //Rare
        case "intHalogen": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Intense Halogen.png";
            document.getElementById("addonName2").innerHTML="Intense Halogen";
            break;
        case "longBattery": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Long Life Battery.png";
            document.getElementById("addonName2").innerHTML="Long Life Battery";
            break;
        //Very Rare
        case "highLens": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/High-End Sapphire Lens.png";
            document.getElementById("addonName2").innerHTML="High-End Sapphire Lens";
            break;
        //Ultra Rare
        case "oddBulb":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Flashlights/Addons/Odd Bulb.png";
            document.getElementById("addonName2").innerHTML="Odd Bulb";
            break;
    //Key
        //Common
        case "friendCharm": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Keys/Addons/Friendship Charm.png";
            document.getElementById("addonName2").innerHTML="Friendship Charm";
            break;
        //Uncommon
        case "shrillWhis": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Keys/Addons/Shrill Whistle.png";
            document.getElementById("addonName2").innerHTML="Shrill Whistle";
            break;
        //Rare
        case "braidBauble": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Keys/Addons/Braided Bauble.png";
            document.getElementById("addonName2").innerHTML="Braided Bauble";
            break;
        //Very Rare
        case "uniqueRing": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Keys/Addons/Unique Wedding Ring.png";
            document.getElementById("addonName2").innerHTML="Unique Wedding Ring";
            break;
        //Ultra Rare
        case "bloodAmber": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Keys/Addons/Blood Amber.png";
            document.getElementById("addonName2").innerHTML="Blood Amber";
            break;
    //Maps
        //Common
        case "glowInk": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Maps/Addons/Glowing Ink.png";
            document.getElementById("addonName2").innerHTML="Glowing Ink";
            break;
        //Uncommon
        case "gnarlCompass": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Maps/Addons/Gnarled Compass.png";
            document.getElementById("addonName2").innerHTML="Gnarled Compass";
            break;
        //Rare
        case "batterTape": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Maps/Addons/Battered Tape.png";
            document.getElementById("addonName2").innerHTML="Battered Tape";
            break;
        //Very Rare
        case "sharpFlint": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Maps/Addons/Sharpened Flint.png";
            document.getElementById("addonName2").innerHTML="Sharpened Flint";
            break;
        //Ultra Rare
        case "crimStamp": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Maps/Addons/Crimson Stamp.png";
            document.getElementById("addonName2").innerHTML="Crimson Stamp";
            break;
    //Medkits
        //Common
        case "bandages": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Bandages.png";
            document.getElementById("addonName2").innerHTML="Bandages";
            break;
        case "butterflyTape": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Butterfly Tape.png";
            document.getElementById("addonName2").innerHTML="Butterfly Tape";
            break;
        case "rubberGloves": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Rubber Gloves.png";
            document.getElementById("addonName2").innerHTML="Rubber Gloves";
            break;
        //Uncommon
        case "medScissors": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Medical Scissors.png";
            document.getElementById("addonName2").innerHTML="Medical Scissors";
            break;
        case "needleThread": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Needle and Thread.png";
            document.getElementById("addonName2").innerHTML="Needle & Thread";
            break;
        case "selfWrap": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Self Adherent Wrap.png";
            document.getElementById("addonName2").innerHTML="Self Adherent Wrap";
            break;
        case "sponge": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Sponge.png";
            document.getElementById("addonName2").innerHTML="Sponge";
            break;
        //Rare
        case "gauzeRoll": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Gauze Roll.png";
            document.getElementById("addonName2").innerHTML="Gauze Roll";
            break;
        case "surgSuture": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Surgical Suture.png";
            document.getElementById("addonName2").innerHTML="Surgical Suture";
            break;
        //Very Rare
        case "abdomDressing": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Abdominal Dressing.png";
            document.getElementById("addonName2").innerHTML="Abdominal Dressing";
            break;
        case "stypticAgent": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Styptic Agent.png";
            document.getElementById("addonName2").innerHTML="Styptic Agent";
            break;
        //Ultra Rare
        case "antiSyringe":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Anti-Haemorrhagic Syringe.png";
            document.getElementById("addonName2").innerHTML="Anti-Exhaustion Syringe";
            break;
        case "gelDressings": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Med-Kits/Addons/Gel Dressings.png";
            document.getElementById("addonName2").innerHTML="Gel Dressings";
            break;
    //Toolboxes
        //Common
        case "cleanRag": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Clean Rag.png";
            document.getElementById("addonName2").innerHTML="Clean Rag";
            break;
        case "instructions": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Instructions.png";
            document.getElementById("addonName2").innerHTML="Instructions";
            break;
        case "scraps": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Scraps.png";
            document.getElementById("addonName2").innerHTML="Scraps";
            break;
        //Uncommon
        case "cuttingWire": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Cutting Wire.png";
            document.getElementById("addonName2").innerHTML="Cutting Wire";
            break;
        case "protectiveGloves": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Protective Gloves.png";
            document.getElementById("addonName2").innerHTML="Protective Gloves";
            break;
        case "socketSwivels": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Socket Swivels.png";
            document.getElementById("addonName2").innerHTML="Socket Swivels";
            break;
        case "springClamps": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Spring Clamp.png";
            document.getElementById("addonName2").innerHTML="Spring Clamp";
            break;
        case "wireSpool": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Wire Spool.png";
            document.getElementById("addonName2").innerHTML="Wire Spool";
            break;
        //Rare
        case "gripWrench": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Grip Wrench.png";
            document.getElementById("addonName2").innerHTML="Grip Wrench";
            break;
        case "hacksaw": 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Hacksaw.png";
            document.getElementById("addonName2").innerHTML="Hacksaw";
            break;
        //Ultra Rare
        case "brandNewPart":
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Toolboxes/Addons/Brand New Part.png";
            document.getElementById("addonName2").innerHTML="Brand New Part";
            break;
        default: 
            document.getElementById("addonImg2").src="DBD Website/Survivor/Items/Survivor No Choice Item.png";
            document.getElementById("addonName2").innerHTML="No Addon Found!";
    }
}
//Offerings
function fixedOffering(offering){
    switch(offering){
        case "none": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Survivor No Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "No Offering Choice";
            break;
        case "anyOffering": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Survivor Any Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "Any Offering Choice";
            break;
//Bloodpoints
    //All Categories
        case "escCake": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Escape Cake.png";
            document.getElementById("offeringName").innerHTML = "Escape! Cake";
            break;
        case "seaEnve": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Sealed Envelope.png";
            document.getElementById("offeringName").innerHTML = "Sealed Envelope";
            break;
        case "bloPartStre": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Bloody Party Streamers.png";
            document.getElementById("offeringName").innerHTML = "Bloody Party Streamers";
            break;
        case "bouEnve": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Bound Envelope.png";
            document.getElementById("offeringName").innerHTML = "Bound Envelope";
            break;
    //Altruism
        case "primrose": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Primrose Blossom Sachet.png";
            document.getElementById("offeringName").innerHTML = "Primrose Blossom Sachet";
            break;
        case "freshPrim": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fresh Primrose Blossom.png";
            document.getElementById("offeringName").innerHTML = "Fresh Primrose Blossom";
            break;
        case "fragPrim": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fragrant Primrose Blossom.png";
            document.getElementById("offeringName").innerHTML = "Fragrant Primrose Blossom";
            break;
    //Boldness
        case "william": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Sweet William Sachet.png";
            document.getElementById("offeringName").innerHTML = "Sweet Willaim Sachet";
            break;
        case "freshWill": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fresh Sweet William.png";
            document.getElementById("offeringName").innerHTML = "Fresh Sweet William";
            break;
        case "fragWill": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fragrant Sweet William.png";
            document.getElementById("offeringName").innerHTML = "Fragrant Sweet William";
            break;
    //Objectives
        case "bog": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Bog Laurel Sachet.png";
            document.getElementById("offeringName").innerHTML = "Bog Laurel Sachet";
            break;
        case "freshBog": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fresh Bog Laurel.png";
            document.getElementById("offeringName").innerHTML = "Fresh Bog Laurel";
            break;
        case "fragBog": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fragrant Bog Laurel.png";
            document.getElementById("offeringName").innerHTML = "Fragrant Bog Laurel";
            break;
    //Survival
        case "amaranth": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Crispleaf Amaranth Sachet.png";
            document.getElementById("offeringName").innerHTML = "Crispleaf Amaranth Sachet";
            break;
        case "freshAma": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fresh Crispleaf Amaranth.png";
            document.getElementById("offeringName").innerHTML = "Fresh Crispleaf Amaranth";
            break;
        case "fragAma": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Bloodpoints/Fragrant Crispleaf Amaranth.png";
            document.getElementById("offeringName").innerHTML = "Fragrant Crispleaf Amaranth";
            break;
//Luck
    //Single Luck
        case "chalk": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Chalk Pouch.png";
            document.getElementById("offeringName").innerHTML = "Chalk Pouch";
            break;
        case "creamChalk": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Cream Chalk Pouch.png";
            document.getElementById("offeringName").innerHTML = "Cream Chalk Pouch";
            break;
        case "ivoryChalk": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Ivory Chalk Pouch.png";
            document.getElementById("offeringName").innerHTML = "Ivory Chalk Pouch";
            break;
    //All Luck
        case "salt": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Salt Pouch.png";
            document.getElementById("offeringName").innerHTML = "Salt Pouch";
            break;
        case "blackSalt": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Black Salt Statuette.png";
            document.getElementById("offeringName").innerHTML = "Black Salt Statuette";
            break;
        case "lipsSalt": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Vigos Jar of Salty Lips.png";
            document.getElementById("offeringName").innerHTML = "Vigo's Jar of Saly Lips";
            break;
    //Wards
        case "sacWard": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/Sacrificial Ward.png";
            document.getElementById("offeringName").innerHTML = "Sacrificial Ward";
            break;
        case "whiteWard": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Luck_Wards/White Ward.png";
            document.getElementById("offeringName").innerHTML = "White Ward";
            break;
//Map Modifications
    //Basement
        case "bloodBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Bloodied Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Bloodied Blueprint";
            break;
        case "tornBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Torn Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Torn Blueprint";
            break;
    //Chests
        case "tarnCoin": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Tarnished Coin.png";
            document.getElementById("offeringName").innerHTML = "Tarnished Coin";
            break;
        case "shinyCoin": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Shiny Coin.png";
            document.getElementById("offeringName").innerHTML = "Shiny Coin";
            break;
    //Fog Thickness
        case "clearRea": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Clear Reagent.png";
            document.getElementById("offeringName").innerHTML = "Clear Reagent";
            break;
        case "faintRea": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Faint Reagent.png";
            document.getElementById("offeringName").innerHTML = "Faint Reagent";
            break;
        case "hazyRea": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Hazy Reagent.png";
            document.getElementById("offeringName").innerHTML = "Hazy Reagent";
            break;
        case "murkyRea": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Murky Reagent.png";
            document.getElementById("offeringName").innerHTML = "Murky Reagent";
            break;
    //Hatch
        case "annoBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Annotated Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Annotated Blueprint";
            break;
        case "vigoBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Vigos Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Vigo's Blueprint";
            break;
    //Hook
        case "petrOak": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Map Mods/Petrified Oak.png";
            document.getElementById("offeringName").innerHTML = "Petrified Oak";
            break;
//Realm
    //Azarov's Key (Autohaven)
        case "azaKey": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Azarovs Key.png";
            document.getElementById("offeringName").innerHTML = "Azarov's Key";
            break;
    //Grandma's Cookbook (Swamp)
        case "grandmaCook": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Grandmas Cookbook.png";
            document.getElementById("offeringName").innerHTML = "Grandma's Cookbook";
            break;
    //Heart Locket (Coldwind Farm)   
        case "heartLock": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Heart Locket.png";
            document.getElementById("offeringName").innerHTML = "Heart Locket";
            break;
    //Charred Wedding Photo (Crotus Prenn Asylum)    
        case "charWedPhoto": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Charred Wedding Photo.png";
            document.getElementById("offeringName").innerHTML = "Charred Wedding Photograph";
            break;
    //Beef Tallow Mixture (Decimated Borgo)    
        case "beefTallow": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Beef Tallow Mixture.png";
            document.getElementById("offeringName").innerHTML = "Beef Tallow Mixture";
            break;
    //Airlock Doors (Nostromo)    
        case "airlockDoors": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Airlock Doors.png";
            document.getElementById("offeringName").innerHTML = "Airlock Doors";
            break;
    //Alien Flora (Toba Landing)    
        case "alienFlora": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Alien Flora.png";
            document.getElementById("offeringName").innerHTML = "Alien Flora";
            break;
    //Crow's Eye (Forsaken Boneyard)    
        case "crowEye": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Crows Eye.png";
            document.getElementById("offeringName").innerHTML = "Crow's Eye";
            break;
    //Jigsaw Piece (Gideon Meat Plant)
        case "jigsawPiece": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Jigsaw Piece.png";
            document.getElementById("offeringName").innerHTML = "Jigsaw Piece";
            break;
    //Shattered Bottle (Glenvale)
        case "shatteredBottle": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Shattered Bottle.png";
            document.getElementById("offeringName").innerHTML = "Shattered Bottle";
            break;
    //Strode Realty Key (Haddonfield)
        case "strodeKey": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Strode Realty Key.png";
            document.getElementById("offeringName").innerHTML = "Strode Realty Key";
            break;
    //Hawkins National Labatory ID
        case "hawkinsID": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Hawkins National Laboratory ID.png";
            document.getElementById("offeringName").innerHTML = "Hawkins National Labatory ID";
            break;
    //Shattered Glasses (Lery's)
        case "shatteredGlasses": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Shattered Glasses.png";
            document.getElementById("offeringName").innerHTML = "Shattered Glasses";
            break;
    //MacMillan's Phalanx Bone (MacMillan Estate)
        case "macmillanBone": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/MacMillans Phalanx Bone.png";
            document.getElementById("offeringName").innerHTML = "MacMillan's Phalanx Bone";
            break;
    //Damaged Photo (Ormond)
        case "damagedPhoto": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Damaged Photo.png";
            document.getElementById("offeringName").innerHTML = "Damaged Photo";
            break;
    //RPD Badge (Raccoon City)
        case "rpdBadge": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/RPD Badge.png";
            document.getElementById("offeringName").innerHTML = "RPD Badge";
            break;
    //The Last Mask (Red Forest)
        case "lastMask": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/The Last Mask.png";
            document.getElementById("offeringName").innerHTML = "The Last Mask";
            break;
    //Mary's Letter (Silent Hill)
        case "marysLetter": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Marys Letter.png";
            document.getElementById("offeringName").innerHTML = "Mary's Letter";
            break;
    //The Pied Piper (Springwood)
        case "piedPiper": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/The Pied Piper.png";
            document.getElementById("offeringName").innerHTML = "The Pied Piper";
            break;
    //Ichorous Loam (Withered Isle)
        case "ichorousLoam": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Ichorous Loam.png";
            document.getElementById("offeringName").innerHTML = "Ichorous Loam";
            break;
    //Yamaoka Family Crest
        case "yamaokaCrest": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Realms/Yamaoka Family Crest.png";
            document.getElementById("offeringName").innerHTML = "Yamaoka Family Crest";
            break;
//Shrouds
    //Shroud of Union
        case "unionShroud": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Shrouds/Shroud of Union.png";
            document.getElementById("offeringName").innerHTML = "Shroud of Union";
            break;
    //Vigo's Shroud
        case "vigoShroud": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Shrouds/Vigos Shroud.png";
            document.getElementById("offeringName").innerHTML = "Vigo's Shroud";
            break;
    //Shroud of Separation
        case "bindShroud": 
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Shrouds/Shroud of Separation.png";
            document.getElementById("offeringName").innerHTML = "Shroud of Separation";
            break;
        default:  
            document.getElementById("offeringImg").src = "DBD Website/Survivor/Offerings/Survivor No Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "Error: No Offering Found!";
            
    }
}