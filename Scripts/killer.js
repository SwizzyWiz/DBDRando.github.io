/** New Killer Additions Checklist
 * User Preference
 * loadPref()
 * randomAddons()
 * selectAllKill()
 * deselectAllKill()
 * selectAllPerk()
 * deselectAllPerk()
 * fixedChar()
 * fixedPerks()
 * fixedAddon()
 */
//Characters
let trapperRem = localStorage.getItem("trapper");
let wraithRem = localStorage.getItem("wraith");
let hillbillyRem = localStorage.getItem("hillbilly");
let nurseRem = localStorage.getItem("nurse");
let shapeRem = localStorage.getItem("shape");
let hagRem = localStorage.getItem("hag");
let doctorRem = localStorage.getItem("doctor");
let huntressRem = localStorage.getItem("huntress");
let cannibalRem = localStorage.getItem("cannibal");
let nightmareRem = localStorage.getItem("nightmare");
let pigRem = localStorage.getItem("pig");
let clownRem = localStorage.getItem("clown");
let spiritRem = localStorage.getItem("spirit");
let legionRem = localStorage.getItem("legion");
let plagueRem = localStorage.getItem("plague");
let ghostfaceRem = localStorage.getItem("ghostface");
let demogorgonRem = localStorage.getItem("demogorgon");
let oniRem = localStorage.getItem("oni");
let deathslingerRem = localStorage.getItem("deathslinger");
let executionerRem = localStorage.getItem("executioner");
let blightRem = localStorage.getItem("blight");
let twinsRem = localStorage.getItem("twins");
let tricksterRem = localStorage.getItem("trickster");
let nemesisRem = localStorage.getItem("nemesis");
let cenobiteRem = localStorage.getItem("cenobite");
let artistRem = localStorage.getItem("artist");
let onryoRem = localStorage.getItem("onryo");
let dredgeRem = localStorage.getItem("dredge");
let mastermindRem = localStorage.getItem("mastermind");
let knightRem = localStorage.getItem("knight");
let skullMercRem = localStorage.getItem("skullMerc");
let singularityRem = localStorage.getItem("singularity");
let xenomorphRem = localStorage.getItem("xenomorph");
let goodGuyRem = localStorage.getItem("goodGuy");
let unknownRem = localStorage.getItem("unknown");
let lichRem = localStorage.getItem("lich");
let darkLordRem = localStorage.getItem("darkLord");
let houndmasterRem = localStorage.getItem("houndmaster");
let ghoulRem = localStorage.getItem("ghoul");
let animatronicRem = localStorage.getItem("animatronic");
let krasueRem = localStorage.getItem("krasue");
let firstRem = localStorage.getItem("first");
let slasherRem = localStorage.getItem("slasher");
let judgmentRem = localStorage.getItem("judgment");
let terrifierRem = localStorage.getItem("terrifier");
//Base Perks
let univPerksRem = localStorage.getItem("univPerksKill");
let anyChoRem = localStorage.getItem("anyChoKill");
let noChoRem = localStorage.getItem("noChoKill");
//Trapper Perks
let agiRem = localStorage.getItem("agiKill");
let bruStrRem = localStorage.getItem("bruStrKill");
let unnPreRem = localStorage.getItem("unnPreKill");
//Wraith Perks
let bloRem = localStorage.getItem("bloKill");
let preRem = localStorage.getItem("preKill");
let shaRem = localStorage.getItem("shaKill");
//Hillbilly Perks
let endRem = localStorage.getItem("endKill");
let ligRem = localStorage.getItem("ligKill");
let tinRem = localStorage.getItem("tinKill");
//Nurse Perks
let nurCalRem = localStorage.getItem("nurCalKill");
let strRem = localStorage.getItem("strKill");
let thaRem = localStorage.getItem("thaKill");
//Shape Perks
let dyiLigRem = localStorage.getItem("dyiLigKill");
let plaWitYouFooRem = localStorage.getItem("plaWitYouFooKill");
let savBesLasRem = localStorage.getItem("savBesLasKill");
//Hag Perks
let hexDevHopRem = localStorage.getItem("hexDevHopKill");
let hexRuiRem = localStorage.getItem("hexRuiKill");
let hexThiSeaRem = localStorage.getItem("hexThiSeaKill");
//Doctor Perks
let monAbuRem = localStorage.getItem("monAbuKill");
let oveRem = localStorage.getItem("oveKill");
let ovePreRem = localStorage.getItem("ovePreKill");
//Huntress Perks
let beaPreRem = localStorage.getItem("beaPreKill");
let hexHunLulRem = localStorage.getItem("hexHunLulKill");
let terImpRem = localStorage.getItem("terImpKill");
//Cannibal Perks
let bbqRem = localStorage.getItem("bbqKill");
let fraDemRem = localStorage.getItem("fraDemKill");
let knoOutRem = localStorage.getItem("knoOutKill");
//Nightmare Perks
let bloWarRem = localStorage.getItem("bloWarKill");
let firUpRem = localStorage.getItem("firUpKill");
let remMeRem = localStorage.getItem("remMeKill");
//Pig Perks
let makYouChoRem = localStorage.getItem("makYouChoKill");
let scoHooHanTriRem = localStorage.getItem("scoHooHanTriKill");
let surRem = localStorage.getItem("surKill");
//Clown Perks
let bamRem = localStorage.getItem("bamKill");
let couRem = localStorage.getItem("couKill");
let popGoWeaRem = localStorage.getItem("popGoWeaKill");
//Spirit Perks
let hexHauGroRem = localStorage.getItem("hexHauGroKill");
let ranRem = localStorage.getItem("ranKill");
let spiFurRem = localStorage.getItem("spiFurKill");
//Legion Perks
let disRem = localStorage.getItem("disKill");
let iroMaiRem = localStorage.getItem("iroMaiKill");
let madGriRem = localStorage.getItem("madGriKill");
//Plague Perks
let corIntRem = localStorage.getItem("corIntKill");
let darDevRem = localStorage.getItem("darDevKill");
let infFriRem = localStorage.getItem("infFriKill");
//Ghost Face Perks
let furChaRem = localStorage.getItem("furChaKill");
let imAllEarRem = localStorage.getItem("imAllEarKill");
let thrTreRem = localStorage.getItem("thrTreKill");
//Demogorgon Perks
let cruLimRem = localStorage.getItem("cruLimKill");
let minRem = localStorage.getItem("minKill");
let surgeRem = localStorage.getItem("surgeKill");
//Oni Perks
let bloEchRem = localStorage.getItem("bloEchKill");
let nemRem = localStorage.getItem("nemKill");
let zanTacRem = localStorage.getItem("zanTacKill");
//Deathslinger Perks
let deaManSwiRem = localStorage.getItem("deaManSwiKill");
let geaRem = localStorage.getItem("geaKill");
let hexRetRem = localStorage.getItem("hexRetKill");
//Executioner Perks
let deaRem = localStorage.getItem("deaKill");
let forPenRem = localStorage.getItem("forPenKill");
let traTorRem = localStorage.getItem("traTorKill");
//Blight Perks
let draGriRem = localStorage.getItem("draGriKill");
let hexBloFavRem = localStorage.getItem("hexBloFavKill");
let hexUndRem = localStorage.getItem("hexUndKill");
//Twins Perks
let couDeGraRem = localStorage.getItem("couDeGraKill");
let hoaRem = localStorage.getItem("hoaKill");
let oppRem = localStorage.getItem("oppKill");
//Trickster Perks
let hexCroConRem = localStorage.getItem("hexCroConKill");
let noWayOutRem = localStorage.getItem("noWayOutKill");
let staRem = localStorage.getItem("staKill");
//Nemesis Perks
let eruRem = localStorage.getItem("eruKill");
let hysRem = localStorage.getItem("hysKill");
let letPurRem = localStorage.getItem("letPurKill");
//Cenobite Perks
let deadRem = localStorage.getItem("deadKill");
let hexPlaRem = localStorage.getItem("hexPlaKill");
let scoHooGifPaiRem = localStorage.getItem("scoHooGifPaiKill");
//Artist Perks
let griEmbRem = localStorage.getItem("griEmbKill");
let hexPenRem = localStorage.getItem("hexPenKill");
let scoHooPaiResRem = localStorage.getItem("scoHooPaiResKill");
//Onryō Perks
let calBriRem = localStorage.getItem("calBriKill");
let merStoRem = localStorage.getItem("merStoKill");
let scoHooFloRagRem = localStorage.getItem("scoHooFloRagKill");
//Dredge Perks
let darRevRem = localStorage.getItem("darRevKill");
let dissRem = localStorage.getItem("dissKill");
let sepTouRem = localStorage.getItem("sepTouKill");
//Mastermind Perks
let awaAwaRem = localStorage.getItem("awaAwaKill");
let supAnaRem = localStorage.getItem("supAnaKill");
let terRem = localStorage.getItem("terKill");
//Knight Perks
let hexFacDarRem = localStorage.getItem("hexFacDarKill");
let hubRem = localStorage.getItem("hubKill");
let nowHidRem = localStorage.getItem("nowHidKill");
//Skull Merchant Perks
let gamAfoRem = localStorage.getItem("gamAfoKill");
let levRem = localStorage.getItem("levKill");
let thwRem = localStorage.getItem("thwKill");
//Singularity Perks
let forHesRem = localStorage.getItem("forHesKill");
let genLimRem = localStorage.getItem("genLimKill");
let macLeaRem = localStorage.getItem("macLeaKill");
//Xenomorph Perks
let aliInsRem = localStorage.getItem("aliInsKill");
let rapBruRem = localStorage.getItem("rapBruKill");
let ultWeaRem = localStorage.getItem("ultWeaKill");
//Good Guy Perks
let batIncRem = localStorage.getItem("batIncKill");
let friEndRem = localStorage.getItem("friEndKill");
let hexTwoCanPlaRem = localStorage.getItem("hexTwoCanPlaKill");
//Unknown Perks
let unbRem = localStorage.getItem("unbKill");
let undRem = localStorage.getItem("undKill");
let unfRem = localStorage.getItem("unfKill");
//Lich Perks
let darArrRem = localStorage.getItem("darArrKill");
let lanTouRem = localStorage.getItem("lanTouKill");
let weaAttRem = localStorage.getItem("weaAttKill");
//Dark Lord Perks
let domRem = localStorage.getItem("domKill");
let hexWreFatRem = localStorage.getItem("hexWreFatKill");
let humGreRem = localStorage.getItem("humGreKill");
//Houndmaster Perks
let allShaThuRem = localStorage.getItem("allShaThuKill");
let noQuaRem = localStorage.getItem("noQuaKill");
let scoHooJagComRem = localStorage.getItem("scoHooJagComKill");
//Ghoul Perks
let forEntRem = localStorage.getItem("forEntKill");
let hexNotButMisRem = localStorage.getItem("hexNotButMisKill");
let nonAreFreRem = localStorage.getItem("nonAreFreKill");
//Animatronic Perks
let hayRem = localStorage.getItem("hayKill");
let helWanRem = localStorage.getItem("helWanKill");
let phaFeaRem = localStorage.getItem("phaFeaKill");
//Krasue Perks
let hexOveDooRem = localStorage.getItem("hexOveDooKill");
let ravRem = localStorage.getItem("ravKill");
let wanEyeRem = localStorage.getItem("wanEyeKill");
//First Perks
let hexHivMinRem = localStorage.getItem("hexHivMinKill");
let secProRem = localStorage.getItem("secProKill");
let turBacCloRem = localStorage.getItem("turBacCloKill");
//Slasher Perks
let hexScaToDeaRem = localStorage.getItem("hexScaToDeaKill");
let ramRem = localStorage.getItem("ramKill");
let silShaRem = localStorage.getItem("silShaKill");
//Judgment Perks
let celWitRem = localStorage.getItem("celWitKill");
let hexUndYouThuRem = localStorage.getItem("hexUndYouThuKill");
let layWasRem = localStorage.getItem("layWasKill");
//Terrifier Perks
let funBusRem = localStorage.getItem("funBusKill");
let kilSprRem = localStorage.getItem("kilSprKill");
let lauRem = localStorage.getItem("lauKill");

//Addons
let commonsRem = localStorage.getItem("commonsKill");
let uncommonsRem = localStorage.getItem("uncommonsKill");
let raresRem = localStorage.getItem("raresKill");
let veryRaresRem = localStorage.getItem("veryRaresKill");
let ultraRaresRem = localStorage.getItem("ultraRaresKill");

//Offerings
//Bloodpoints
let bloodpointsRem = localStorage.getItem("bloodpointsKill");
let allCategoriesRem = localStorage.getItem("allCategoriesKill");
let brutalityRem = localStorage.getItem("brutalityKill");
let deviousnessRem = localStorage.getItem("deviousnessKill");
let hunterRem = localStorage.getItem("hunterKill");
let sacrificeRem = localStorage.getItem("sacrificeKill");
//Map Modification
let mapModsRem = localStorage.getItem("mapModsKill");
let basementRem = localStorage.getItem("basementKill");
let chestsRem = localStorage.getItem("chestsKill");
let fogThickRem = localStorage.getItem("fogThickKill");
let hatchRem = localStorage.getItem("hatchKill");
let hookRem = localStorage.getItem("hookKill");
//Realms
let realmRem = localStorage.getItem("realmKill");
let azaKeyRem = localStorage.getItem("azaKeyKill");
let grandmaCookRem = localStorage.getItem("grandmaCookKill");
let heartLockRem = localStorage.getItem("heartLockKill");
let charWedPhotoRem = localStorage.getItem("charWedPhotoKill");
let beefTallowRem = localStorage.getItem("beefTallowKill");
let airlockDoorsRem = localStorage.getItem("airlockDoorsKill");
let alienFloraRem = localStorage.getItem("alienFloraKill");
let crowEyeRem = localStorage.getItem("crowEyeKill");
let jigsawPieceRem = localStorage.getItem("jigsawPieceKill");
let shatteredBottleRem = localStorage.getItem("shatteredBottleKill");
let strodeKeyRem = localStorage.getItem("strodeKeyKill");
let hawkinsIDRem = localStorage.getItem("hawkinsIDKill");
let shatteredGlassesRem = localStorage.getItem("shatteredGlassesKill");
let macmillanBoneRem = localStorage.getItem("macmillanBoneKill");
let damagedPhotoRem = localStorage.getItem("damagedPhotoKill");
let rpdBadgeRem = localStorage.getItem("rpdBadgeKill");
let lastMaskRem = localStorage.getItem("lastMaskKill");
let marysLetterRem = localStorage.getItem("marysLetterKill");
let piedPiperRem = localStorage.getItem("piedPiperKill");
let ichorousLoamRem = localStorage.getItem("ichorousLoamKill");
let yamaokaCrestRem = localStorage.getItem("yamaokaCrestKill");
//Secrets/Wards
let secretsWardsRem = localStorage.getItem("secretsWardsKill");
let sepShroudRem = localStorage.getItem("sepShroudKill");
let moriRem = localStorage.getItem("moriKill");
let wardsRem = localStorage.getItem("wardsKill");

function loadPref(){
//Characters
    if(trapperRem=="true"){checking("trapper",true);}
    if(wraithRem=="true"){checking("wraith",true);}
    if(hillbillyRem=="true"){checking("hillbilly",true);}
    if(nurseRem=="true"){checking("nurse",true);}
    if(shapeRem=="true"){checking("shape",true);}
    if(hagRem=="true"){checking("hag",true);}
    if(doctorRem=="true"){checking("doctor",true);}
    if(huntressRem=="true"){checking("huntress",true);}
    if(cannibalRem=="true"){checking("cannibal",true);}
    if(nightmareRem=="true"){checking("nightmare",true);}
    if(pigRem=="true"){checking("pig",true);}
    if(clownRem=="true"){checking("clown",true);}   
    if(spiritRem=="true"){checking("spirit",true);}
    if(legionRem=="true"){checking("legion",true);}
    if(plagueRem=="true"){checking("plague",true);}
    if(ghostfaceRem=="true"){checking("ghostface",true);}
    if(demogorgonRem=="true"){checking("demogorgon",true);}
    if(oniRem=="true"){checking("oni",true);}
    if(deathslingerRem=="true"){checking("deathslinger",true);}
    if(executionerRem=="true"){checking("executioner",true);}
    if(blightRem=="true"){checking("blight",true);}
    if(twinsRem=="true"){checking("twins",true);}
    if(tricksterRem=="true"){checking("trickster",true);}
    if(nemesisRem=="true"){checking("nemesis",true);}
    if(cenobiteRem=="true"){checking("cenobite",true);}
    if(artistRem=="true"){checking("artist",true);}
    if(onryoRem=="true"){checking("onryo",true);}
    if(dredgeRem=="true"){checking("dredge",true);}
    if(mastermindRem=="true"){checking("mastermind",true);}
    if(knightRem=="true"){checking("knight",true);}
    if(skullMercRem=="true"){checking("skullMerc",true);}
    if(singularityRem=="true"){checking("singularity",true);}
    if(xenomorphRem=="true"){checking("xenomorph",true);}
    if(goodGuyRem=="true"){checking("goodGuy",true);}
    if(unknownRem=="true"){checking("unknown",true);}
    if(lichRem=="true"){checking("lich",true);}
    if(darkLordRem=="true"){checking("darkLord",true);}
    if(houndmasterRem=="true"){checking("houndmaster",true);}
    if(ghoulRem=="true"){checking("ghoul",true);}
    if(animatronicRem=="true"){checking("animatronic",true);}
    if(krasueRem=="true"){checking("krasue",true);}
    if(firstRem=="true"){checking("first",true);}
    if(slasherRem=="true"){checking("slasher",true);}
    if(judgmentRem=="true"){checking("judgment",true);}
    if(terrifierRem=="true"){checking("terrifier",true);}
    
//Perks
    if(univPerksRem=="true"){checking("univPerks",true);}
    if(anyChoRem=="true"){checking("anyCho",true);}
    if(noChoRem=="true"){checking("noCho",true);}
//Trapper Perks
    if(agiRem=="true"){checking("agi",true);}  
    if(bruStrRem=="true"){checking("bruStr",true);}  
    if(unnPreRem=="true"){checking("unnPre",true);} 
//Wraith Perks
    if(bloRem=="true"){checking("blo",true);}  
    if(preRem=="true"){checking("pre",true);}  
    if(shaRem=="true"){checking("sha",true);} 
//Hillbilly Perks
    if(endRem=="true"){checking("end",true);}  
    if(ligRem=="true"){checking("lig",true);}  
    if(tinRem=="true"){checking("tin",true);}  
//Nurse Perks
    if(nurCalRem=="true"){checking("nurCal",true);}  
    if(strRem=="true"){checking("str",true);}  
    if(thaRem=="true"){checking("tha",true);}  
//Shape Perks
    if(dyiLigRem=="true"){checking("dyiLig",true);}  
    if(plaWitYouFooRem=="true"){checking("plaWitYouFoo",true);}  
    if(savBesLasRem=="true"){checking("savBesLas",true);}  
//Hag Perks
    if(hexDevHopRem=="true"){checking("hexDevHop",true);}  
    if(hexRuiRem=="true"){checking("hexRui",true);}  
    if(hexThiSeaRem=="true"){checking("hexThiSea",true);}  
//Doctor Perks
    if(monAbuRem=="true"){checking("monAbu",true);}  
    if(oveRem=="true"){checking("ove",true);}  
    if(ovePreRem=="true"){checking("ovePre",true);}  
//Huntress Perks
    if(beaPreRem=="true"){checking("beaPre",true);}  
    if(hexHunLulRem=="true"){checking("hexHunLul",true);}  
    if(terImpRem=="true"){checking("terImp",true);}  
//Cannibal Perks
    if(bbqRem=="true"){checking("bbq",true);}  
    if(fraDemRem=="true"){checking("fraDem",true);}  
    if(knoOutRem=="true"){checking("knoOut",true);}  
//Nightmare Perks
    if(bloWarRem=="true"){checking("bloWar",true);}  
    if(firUpRem=="true"){checking("firUp",true);}  
    if(remMeRem=="true"){checking("remMe",true);}  
//Pig Perks
    if(makYouChoRem=="true"){checking("makYouCho",true);}  
    if(scoHooHanTriRem=="true"){checking("scoHooHanTri",true);}  
    if(surRem=="true"){checking("sur",true);}  
//Clown Perks
    if(bamRem=="true"){checking("bam",true);}  
    if(couRem=="true"){checking("cou",true);}  
    if(popGoWeaRem=="true"){checking("popGoWea",true);}  
//Spirit Perks
    if(hexHauGroRem=="true"){checking("hexHauGro",true);}  
    if(ranRem=="true"){checking("ran",true);}  
    if(spiFurRem=="true"){checking("spiFur",true);}  
//Legion Perks
    if(disRem=="true"){checking("dis",true);}  
    if(iroMaiRem=="true"){checking("iroMai",true);}  
    if(madGriRem=="true"){checking("madGri",true);}  
//Plague Perks
    if(corIntRem=="true"){checking("corInt",true);}  
    if(darDevRem=="true"){checking("darDev",true);}  
    if(infFriRem=="true"){checking("infFri",true);}  
//Ghost Face Perks
    if(furChaRem=="true"){checking("furCha",true);}  
    if(imAllEarRem=="true"){checking("imAllEar",true);}  
    if(thrTreRem=="true"){checking("thrTre",true);}  
//Demogorgon Perks
    if(cruLimRem=="true"){checking("cruLim",true);}  
    if(minRem=="true"){checking("min",true);}  
    if(surgeRem=="true"){checking("surge",true);}  
//Oni Perks
    if(bloEchRem=="true"){checking("bloEch",true);}  
    if(nemRem=="true"){checking("nem",true);}  
    if(zanTacRem=="true"){checking("zanTac",true);}  
//Deathslinger Perks
    if(deaManSwiRem=="true"){checking("deaManSwi",true);}  
    if(geaRem=="true"){checking("gea",true);}  
    if(hexRetRem=="true"){checking("hexRet",true);}  
//Executioner Perks
    if(deaRem=="true"){checking("dea",true);}  
    if(forPenRem=="true"){checking("forPen",true);}  
    if(traTorRem=="true"){checking("traTor",true);}  
//Blight Perks
    if(draGriRem=="true"){checking("draGri",true);}  
    if(hexBloFavRem=="true"){checking("hexBloFav",true);}  
    if(hexUndRem=="true"){checking("hexUnd",true);}  
//Twins Perks
    if(couDeGraRem=="true"){checking("couDeGra",true);}  
    if(hoaRem=="true"){checking("hoa",true);}  
    if(oppRem=="true"){checking("opp",true);}  
//Trickster Perks
    if(hexCroConRem=="true"){checking("hexCroCon",true);}  
    if(noWayOutRem=="true"){checking("noWayOut",true);}  
    if(staRem=="true"){checking("sta",true);}  
//Nemesis Perks
    if(eruRem=="true"){checking("eru",true);}  
    if(hysRem=="true"){checking("hys",true);}  
    if(letPurRem=="true"){checking("letPur",true);}  
//Cenobite Perks
    if(deadRem=="true"){checking("dead",true);}  
    if(hexPlaRem=="true"){checking("hexPla",true);}  
    if(scoHooGifPaiRem=="true"){checking("scoHooGifPai",true);}  
//Artist Perks
    if(griEmbRem=="true"){checking("griEmb",true);}  
    if(hexPenRem=="true"){checking("hexPen",true);}  
    if(scoHooPaiResRem=="true"){checking("scoHooPaiRes",true);}  
//Onryō Perks
    if(calBriRem=="true"){checking("calBri",true);}  
    if(merStoRem=="true"){checking("merSto",true);}  
    if(scoHooFloRagRem=="true"){checking("scoHooFloRag",true);}  
//Dredge Perks
    if(darRevRem=="true"){checking("darRev",true);}  
    if(dissRem=="true"){checking("diss",true);}  
    if(sepTouRem=="true"){checking("sepTou",true);}  
//Mastermind Perks
    if(awaAwaRem=="true"){checking("awaAwa",true);}  
    if(supAnaRem=="true"){checking("supAna",true);}  
    if(terRem=="true"){checking("ter",true);}  
//Knight Perks
    if(hexFacDarRem=="true"){checking("hexFacDar",true);}  
    if(hubRem=="true"){checking("hub",true);}  
    if(nowHidRem=="true"){checking("nowHid",true);}  
//Skull Merchant Perks
    if(gamAfoRem=="true"){checking("gamAfo",true);}  
    if(levRem=="true"){checking("lev",true);}  
    if(thwRem=="true"){checking("thw",true);}  
//Singularity Perks
    if(forHesRem=="true"){checking("forHes",true);}  
    if(genLimRem=="true"){checking("genLim",true);}  
    if(macLeaRem=="true"){checking("macLea",true);}  
//Xenomorph Perks
    if(aliInsRem=="true"){checking("aliIns",true);}  
    if(rapBruRem=="true"){checking("rapBru",true);}  
    if(ultWeaRem=="true"){checking("ultWea",true);}  
//Good Guy Perks
    if(batIncRem=="true"){checking("batInc",true);}  
    if(friEndRem=="true"){checking("friEnd",true);} 
    if(hexTwoCanPlaRem=="true"){checking("hexTwoCanPla",true);}  
//Unknown Perks
    if(unbRem=="true"){checking("unb",true);}  
    if(undRem=="true"){checking("und",true);} 
    if(unfRem=="true"){checking("unf",true);}  
//Lich Perks
    if(darArrRem=="true"){checking("darArr",true);}  
    if(lanTouRem=="true"){checking("lanTou",true);}  
    if(weaAttRem=="true"){checking("weaAtt",true);} 
//Dark Lord Perks
    if(domRem=="true"){checking("dom",true);}  
    if(hexWreFatRem=="true"){checking("hexWreFat",true);}  
    if(humGreRem=="true"){checking("humGre",true);}  
//Houndmaster Perks
    if(allShaThuRem=="true"){checking("allShaThu",true);}  
    if(noQuaRem=="true"){checking("noQua",true);}  
    if(scoHooJagComRem=="true"){checking("scoHooJagCom",true);}  
//Ghoul Perks
    if(forEntRem=="true"){checking("forEnt",true);}  
    if(hexNotButMisRem=="true"){checking("hexNotButMis",true);}  
    if(nonAreFreRem=="true"){checking("nonAreFre",true);}  
//Animatronic Perks
    if(hayRem=="true"){checking("hay",true);}  
    if(helWanRem=="true"){checking("helWan",true);}  
    if(phaFeaRem=="true"){checking("phaFea",true);} 
//Krasue Perks
    if(hexOveDooRem=="true"){checking("hexOveDoo",true);}  
    if(ravRem=="true"){checking("rav",true);}  
    if(wanEyeRem=="true"){checking("wanEye",true);} 
//First Perks
    if(hexHivMinRem=="true"){checking("hexHivMin",true);}  
    if(secProRem=="true"){checking("secPro",true);}  
    if(turBacCloRem=="true"){checking("turBacClo",true);} 
//Slasher Perks
    if(hexScaToDeaRem=="true"){checking("hexScaToDea",true);}  
    if(ramRem=="true"){checking("ram",true);}  
    if(silShaRem=="true"){checking("silSha",true);}
//Judgment Perks
    if(celWitRem=="true"){checking("celWit",true);}  
    if(hexUndYouThuRem=="true"){checking("hexUndYouThu",true);}  
    if(layWasRem=="true"){checking("layWas",true);}
//Terrifier Perks
    if(funBusRem=="true"){checking("funBus",true);}  
    if(kilSprRem=="true"){checking("kilSpr",true);}  
    if(lauRem=="true"){checking("lau",true);}
    
//Addons
    if(commonsRem=="true"){checking("commons",true);}
    if(uncommonsRem=="true"){checking("uncommons",true);}
    if(raresRem=="true"){checking("rares",true);}
    if(veryRaresRem=="true"){checking("veryRares",true);}
    if(ultraRaresRem=="true"){checking("ultraRares",true);}

//Offerings
//Bloodpoints
    if (bloodpointsRem=="true"){checking("bloodpoints",true);}
    if (allCategoriesRem=="true"){checking("allCategories",true);}
    if (brutalityRem=="true"){checking("brutality",true);}
    if (deviousnessRem=="true"){checking("deviousness",true);}
    if (hunterRem=="true"){checking("hunter",true);}
    if (sacrificeRem=="true"){checking("sacrifice",true);}
//Map Modifiaction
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
//Secrets/Wards
    if (secretsWardsRem=="true"){checking("secretsWards",true);}
    if (sepShroudRem=="true"){checking("sepShroud",true);}
    if (moriRem=="true"){checking("mori",true);}
    if (wardsRem=="true"){checking("wards",true);}
}
//Dropdown Button Functions
function dropdownSelections(){
    $("#selectionsKill").slideToggle("slow");
    $("#selectionsPerks").slideToggle("slow");
    $("#selectionsAddons").slideToggle("slow");
    $("#selectionsOffer").slideToggle("slow");

    $("#dropKillsBtn").slideUp("slow");
    $("#dropKills1").slideUp("slow");
    $("#dropKills2").slideUp("slow");
    $("#dropKills3").slideUp("slow");
    $("#dropKills4").slideUp("slow");
    $("#dropKills5").slideUp("slow");

    $("#dropPerksBtn").slideUp("slow");
    $("#dropPerks1").slideUp("slow");
    $("#dropPerks2").slideUp("slow");
    $("#dropPerks3").slideUp("slow");
    $("#dropPerks4").slideUp("slow");
    $("#dropPerks5").slideUp("slow");

    $("#dropAddonsBtn").slideUp("slow");
    $("#dropCommons").slideUp("slow");
    $("#dropUncommons").slideUp("slow");
    $("#dropRares").slideUp("slow");
    $("#dropVeryRares").slideUp("slow");
    $("#dropUltraRares").slideUp("slow");

    $("#dropOfferingsBtn").slideUp("slow");
    $("#dropBloodpoints").slideUp("slow");
    $("#dropMapMods").slideUp("slow");
    $("#dropRealms").slideUp("slow");
    $("#dropSecretsWards").slideUp("slow");
}
function dropdownKillers(){
    $("#dropKillsBtn").slideToggle("slow");
    $("#dropKills1").slideToggle("slow");
    $("#dropKills2").slideToggle("slow");
    $("#dropKills3").slideToggle("slow");
    $("#dropKills4").slideToggle("slow");
    $("#dropKills5").slideToggle("slow");
}
function dropdownPerks(){
    $("#dropPerksBtn").slideToggle("slow");
    $("#dropPerks1").slideToggle("slow");
    $("#dropPerks2").slideToggle("slow");
    $("#dropPerks3").slideToggle("slow");
    $("#dropPerks4").slideToggle("slow");
    $("#dropPerks5").slideToggle("slow");
}
function dropdownAddons(){
    $("#dropAddonsBtn").slideToggle("slow");
    $("#dropCommons").slideToggle("slow");
    $("#dropUncommons").slideToggle("slow");
    $("#dropRares").slideToggle("slow");
    $("#dropVeryRares").slideToggle("slow");
    $("#dropUltraRares").slideToggle("slow");
}
function dropdownOfferings(){
    $("#dropOfferingsBtn").slideToggle("slow");
    $("#dropBloodpoints").slideToggle("slow");
    $("#dropMapMods").slideToggle("slow");
    $("#dropRealms").slideToggle("slow");
    $("#dropSecretsWards").slideToggle("slow");
}
//Initialized Random Array Pools
const perkPool = [];
const charPool = ["anyChar"];
let char;
const addonPool = ["none","none","any","any"];
const offeringPool = ["none", "anyOffering"];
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

    char = charPool[charPool.length - 1];

    fixedChar(char);
    randomAddons(char);
}
//Perk Functions
function namedPerkPooled(name){
    if($('#' + name).is(":checked") && !(perkPool.includes(name))){
        perkPool.push(name);
        localStorage.setItem(name + "Kill","true");
    } if (!$('#' + name).is(":checked")) {
        perkPool.splice(perkPool.indexOf(name),1);
        localStorage.setItem(name + "Kill","false");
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
        localStorage.setItem(name + "Kill","true");
    } if (!$('#' + name).is(":checked") && perkPool.includes(name)){
        let p = perkPool.indexOf(name);
        while (p > -1){
            perkPool.splice(p ,1);
            p = perkPool.indexOf(name);
        }
        revealPerkOptions(className);
        localStorage.setItem(name + "Kill","false");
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
        perkPool.push("bitMur");
        perkPool.push("dee");
        perkPool.push("dist");
        perkPool.push("hexNoOneEscDea");
        perkPool.push("hexThrHun");
        perkPool.push("ins");
        perkPool.push("iroGra");
        perkPool.push("scoHooMonShr");
        perkPool.push("shaHop");
        perkPool.push("sloBut");
        perkPool.push("spiFroSha");
        perkPool.push("unr");
        perkPool.push("whi");
        localStorage.setItem(name + "Kill","true");
    } if (!$('#' + name).is(":checked")){
        perkPool.splice((perkPool.indexOf("bitMur")),1);
        perkPool.splice((perkPool.indexOf("dee")),1);
        perkPool.splice((perkPool.indexOf("dist")),1);
        perkPool.splice((perkPool.indexOf("hexNoOneEscDea")),1);
        perkPool.splice((perkPool.indexOf("hexThrHun")),1);
        perkPool.splice((perkPool.indexOf("ins")),1);
        perkPool.splice((perkPool.indexOf("iroGra")),1);
        perkPool.splice((perkPool.indexOf("scoHooMonShr")),1);
        perkPool.splice((perkPool.indexOf("shaHop")),1);
        perkPool.splice((perkPool.indexOf("sloBut")),1);
        perkPool.splice((perkPool.indexOf("spiFroSha")),1);
        perkPool.splice((perkPool.indexOf("unr")),1);
        perkPool.splice((perkPool.indexOf("whi")),1);
        localStorage.setItem(name + "Kill","false");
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
//Add-ons Functions
function recordedAddon(name){
    if($('#' + name).is(":checked")){
        localStorage.setItem(name + "Kill","true");
    } if (!$('#' + name).is(":checked")) {
        localStorage.setItem(name + "Kill","false");
    }
}
function resetAddons(){
    for (let addLen = addonPool.length - 1; addLen > -1; addLen--){
        addonPool.splice(addLen,1);
    }
    addonPool.push("none");
    addonPool.push("none");
    addonPool.push("any");
    addonPool.push("any");
}
function randomAddons(char){
    resetAddons();
    switch (char){
        case "anyChar":
            break;
        case "trapper":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("bearOil");
                addonPool.push("makeWrap");
                addonPool.push("padJaws");
                addonPool.push("trapGloves");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("fourSpringKit");
                addonPool.push("coffeeGrounds");
                addonPool.push("lenJaws");
                addonPool.push("serrJaws");
                addonPool.push("waxBrick");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("fastTools");
                addonPool.push("rustJaws");
                addonPool.push("secCoil");
                addonPool.push("tarBottle");
                addonPool.push("trapBag");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("honStone");
                addonPool.push("oilyCoil");
                addonPool.push("tensSpring");
                addonPool.push("trapSack");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("bloodCoil");
                addonPool.push("iridStone");
            }
            break;
        case "wraith":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("beastSoot");
                addonPool.push("ghostSoot");
                addonPool.push("houndSoot");
                addonPool.push("serpentSoot");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("warMud");
                addonPool.push("blinkMud");
                addonPool.push("swiftMud");
                addonPool.push("windstormMud");
                addonPool.push("boneClapper");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("warWhite");
                addonPool.push("blinkWhite");
                addonPool.push("shadowWhite");
                addonPool.push("swiftWhite");
                addonPool.push("windstormWhite");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("allBlood");
                addonPool.push("shadowBlood");
                addonPool.push("swiftBlood");
                addonPool.push("windstormBlood");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("allSpirit");
                addonPool.push("coxClapper");
            }
            break;
        case "hillbilly":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("counterweight");
                addonPool.push("crackPrimeBulb");
                addonPool.push("discardAirFilter");
                addonPool.push("steelBoots");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("clogIntake");
                addonPool.push("greasedThrottle");
                addonPool.push("highSpeedScrew");
                addonPool.push("offMotorOil");
                addonPool.push("thermalCasing");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("begrimeChains");
                addonPool.push("dadBoots");
                addonPool.push("lowKickChains");
                addonPool.push("ragEngine");
                addonPool.push("thompsonMix");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("apexMuffler");
                addonPool.push("filthySlippers");
                addonPool.push("loproChains");
                addonPool.push("spikedBoots");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridEngrave");
                addonPool.push("tunedCar");
            }
            break;
        case "nurse":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("metalSpoon");
                addonPool.push("plaidFlannel");
                addonPool.push("whiteComb");
                addonPool.push("woodHorse");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("badManKeepsake");
                addonPool.push("catBoyTreasure");
                addonPool.push("darkCincture");
                addonPool.push("dullBracelet");
                addonPool.push("pocketWatch");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("anxiousGasp");
                addonPool.push("ataxRes");
                addonPool.push("fragWheeze");
                addonPool.push("heavyPanting");
                addonPool.push("spasBreath");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("badManBreath");
                addonPool.push("campbellBreath");
                addonPool.push("jennerBreath");
                addonPool.push("kavBreath");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("matchbox");
                addonPool.push("tornBookmark");
            }
            break;
        case "shape":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("blondHair");
                addonPool.push("bfMemo");
                addonPool.push("memoFlower");
                addonPool.push("tackyEar");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("deadRabbit");
                addonPool.push("fragTuftHair");
                addonPool.push("glassFrag");
                addonPool.push("hairBrush");
                addonPool.push("jewellery");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("hairBow");
                addonPool.push("jMyersMemo");
                addonPool.push("jewelBox");
                addonPool.push("judithJournal");
                addonPool.push("mirrorShard");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("lockHair");
                addonPool.push("reflectFrag");
                addonPool.push("tombPiece");
                addonPool.push("vanityMirror");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("judithTomb");
                addonPool.push("scratchMirror");
            }
            break;
        case "hag":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("bogWater");
                addonPool.push("deadFlyMud");
                addonPool.push("powderEggshell");
                addonPool.push("ropeNecklet");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodWater");
                addonPool.push("cypressNecklet");
                addonPool.push("dragonflyWings");
                addonPool.push("halfEggshell");
                addonPool.push("pussyWillowCat");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bloodiedMud");
                addonPool.push("crackTurtleEgg");
                addonPool.push("driedCicada");
                addonPool.push("swampOrchidNecklet");
                addonPool.push("willowWreath");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("disfigEar");
                addonPool.push("grandmaHeart");
                addonPool.push("rustyShackles");
                addonPool.push("scarHand");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("mintRag");
                addonPool.push("waterlogShoe");
            }
            break;
        case "doctor":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("calmClass1");
                addonPool.push("orderClass1");
                addonPool.push("mapleKnight");
                addonPool.push("mouldyElectrode");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("calmClass2");
                addonPool.push("disClass2");
                addonPool.push("orderClass2");
                addonPool.push("resClass2");
                addonPool.push("polishElectrode");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("disClass3");
                addonPool.push("resClass3");
                addonPool.push("highStimElectrode");
                addonPool.push("interviewTape");
                addonPool.push("scrapTape");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("calmCarter");
                addonPool.push("disCarter");
                addonPool.push("orderCarter");
                addonPool.push("resCarter");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridKing");
                addonPool.push("iridQueen");
            }
            break;
        case "huntress":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("amanToxin");
                addonPool.push("bandageHaft");
                addonPool.push("coarseStone");
                addonPool.push("yellowedCloth");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("leatherLoop");
                addonPool.push("mannaGrassBraid");
                addonPool.push("oakHaft");
                addonPool.push("shinyPin");
                addonPool.push("weightedHead");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("deerskinGloves");
                addonPool.push("flowerBabu");
                addonPool.push("roseRoot");
                addonPool.push("rustyHead");
                addonPool.push("venomConcoct");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("begrimedHead");
                addonPool.push("glowingConcoct");
                addonPool.push("infantryBelt");
                addonPool.push("woodFox");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridHead");
                addonPool.push("soldierPuttee");
            }
            break;
        case "cannibal":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("chainsawFile");
                addonPool.push("sparkPlug");
                addonPool.push("speedLimiter");
                addonPool.push("vegeOil");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("chilli");
                addonPool.push("homemadeMuffler");
                addonPool.push("knifeScratch");
                addonPool.push("longGuideBar");
                addonPool.push("primerBulb");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("begrimedChains");
                addonPool.push("grislyChains");
                addonPool.push("shopLube");
                addonPool.push("beastMarks");
                addonPool.push("theGrease");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("awardChilli");
                addonPool.push("depthGaugeRake");
                addonPool.push("lightChassis");
                addonPool.push("rustChains");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("carTuneGuide");
                addonPool.push("iridFlesh");
            }
            break;
        case "nightmare":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("gardenRake");
                addonPool.push("kidDrawing");
                addonPool.push("sheepBlock");
                addonPool.push("woolShirt");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("catBlock");
                addonPool.push("greenDress");
                addonPool.push("nancySketch");
                addonPool.push("outdoorRope");
                addonPool.push("protoClaws");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("blueDress");
                addonPool.push("jumpRope");
                addonPool.push("nancyMasterpiece");
                addonPool.push("paintThinner");
                addonPool.push("unicornBlock");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("zBlock");
                addonPool.push("classPhoto");
                addonPool.push("pillBottle");
                addonPool.push("swingChains");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("blackBox");
                addonPool.push("redPaintBrush");
            }
            break;
        case "pig":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("combatStraps");
                addonPool.push("interRazor");
                addonPool.push("johnMedFile");
                addonPool.push("shatterSyringe");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("faceMask");
                addonPool.push("lastWill");
                addonPool.push("razorWires");
                addonPool.push("utilBlades");
                addonPool.push("workshopGrease");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bagGears");
                addonPool.push("jigsawAnnoPlan");
                addonPool.push("rulesSet2");
                addonPool.push("rustyAttach");
                addonPool.push("slowReleaseTox");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("amandaSecret");
                addonPool.push("crateGears");
                addonPool.push("jigsawSketch");
                addonPool.push("tamperTimer");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("amandaLetter");
                addonPool.push("videoTape");
            }
            break;
        case "clown":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("fingerlessParadeGloves");
                addonPool.push("partyBottle");
                addonPool.push("robinFeather");
                addonPool.push("vhsPorn");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("keroseneCan");
                addonPool.push("solventJug");
                addonPool.push("starlingFeather");
                addonPool.push("stickySodaBottle");
                addonPool.push("thickCorkStop");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("botChloro");
                addonPool.push("flaskBleach");
                addonPool.push("smellyInnerSoles");
                addonPool.push("spiritHartshorn");
                addonPool.push("sulphAcidVial");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("cheapGinBot");
                addonPool.push("cigarBox");
                addonPool.push("ether15");
                addonPool.push("garishMakeupKit");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("redheadPinkFinger");
                addonPool.push("tattooMidFinger");
            }
            break;
        case "spirit":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("giftBambooComb");
                addonPool.push("origamiCrane");
                addonPool.push("shiaAmulet");
                addonPool.push("zori");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("juniBonsai");
                addonPool.push("kaiunTali");
                addonPool.push("mudSportDayCap");
                addonPool.push("rinBrokeWatch");
                addonPool.push("whiteHairRib");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("katanaTsuba");
                addonPool.push("motherGlasses");
                addonPool.push("rustyFlute");
                addonPool.push("senkoHanabi");
                addonPool.push("uchiwa");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("driedCherBlos");
                addonPool.push("furin");
                addonPool.push("wakiSaya");
                addonPool.push("yakuAmu");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("kintsugiTea");
                addonPool.push("motDauRing");
            }
            break;
        case "legion":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("friendshipBrace");
                addonPool.push("mischiefList");
                addonPool.push("scratchRuler");
                addonPool.push("smileFacePin");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("defaceSmilePin");
                addonPool.push("etchRuler");
                addonPool.push("julieMixTape");
                addonPool.push("muralSketch");
                addonPool.push("neverSleepPills");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("joeyMixTape");
                addonPool.push("stolenSketchBook");
                addonPool.push("stylishGlasses");
                addonPool.push("susieMixTape");
                addonPool.push("legionPin");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("bffs");
                addonPool.push("filthBlade");
                addonPool.push("frankMixTape");
                addonPool.push("stabWoundStudy");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("fumingMixTape");
                addonPool.push("iridButton");
            }
            break;
        case "plague":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("healingSalve");
                addonPool.push("limestoneSeal");
                addonPool.push("oliIncense");
                addonPool.push("prayTabFrag");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("blessApple");
                addonPool.push("emeticPot");
                addonPool.push("haemSeal");
                addonPool.push("potentTinct");
                addonPool.push("prophyAmu");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("ashApple");
                addonPool.push("exorAmu");
                addonPool.push("incenseOint");
                addonPool.push("infectEme");
                addonPool.push("rubbingOil");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("devotAmu");
                addonPool.push("severToe");
                addonPool.push("vileEme");
                addonPool.push("worshipTab");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("blackIncense");
                addonPool.push("iridSeal");
            }
            break;
        case "ghostface":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("philly");
                addonPool.push("cheapCologne");
                addonPool.push("headlineCutouts");
                addonPool.push("walleyeMatch");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("cinchStraps");
                addonPool.push("markedMap");
                addonPool.push("olsenAddressBook");
                addonPool.push("olsenJournal");
                addonPool.push("teleLens");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("chewedPen");
                addonPool.push("knifeBeltClip");
                addonPool.push("lastingPerf");
                addonPool.push("leatherKnifeSheath");
                addonPool.push("olsenWallet");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("driverLicense");
                addonPool.push("droplegKnifeSheath");
                addonPool.push("nightVisMono");
                addonPool.push("victDetailRout");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("ghostfaceTape");
                addonPool.push("outdoorSecCam");
            }
            break;
        case "demogorgon":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("blackHeart");
                addonPool.push("ratLiver");
                addonPool.push("ratTail");
                addonPool.push("rotPumpkin");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("barbGlasses");
                addonPool.push("mewGuts");
                addonPool.push("rotGreenTripe");
                addonPool.push("stickLining");
                addonPool.push("viscWebbing");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("brassCaseLight");
                addonPool.push("deerLung");
                addonPool.push("elevenSoda");
                addonPool.push("thornyVines");
                addonPool.push("violetWaxcap");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("lifeguardWhis");
                addonPool.push("unknownEgg");
                addonPool.push("upDownResin");
                addonPool.push("vermWebcap");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("lepLichen");
                addonPool.push("redMoss");
            }
            break;
        case "oni":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("blackenToenail");
                addonPool.push("crackSaka");
                addonPool.push("paperLant");
                addonPool.push("rotRope");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodSash");
                addonPool.push("childWoodSword");
                addonPool.push("chipSaihai");
                addonPool.push("inkLion");
                addonPool.push("polishMae");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("kanaiTali");
                addonPool.push("scalpTopknot");
                addonPool.push("shatterWaki");
                addonPool.push("woodOniMask");
                addonPool.push("yamaSashi");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("akitoCrutch");
                addonPool.push("lionFang");
                addonPool.push("splintHull");
                addonPool.push("tearTenu");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridCrest");
                addonPool.push("renjiroBloodGlove");
            }
            break;
        case "deathslinger":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("modAmmoBelt");
                addonPool.push("rickChain");
                addonPool.push("snakeOil");
                addonPool.push("spitPolishRag");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("chewTobacco");
                addonPool.push("jawSmash");
                addonPool.push("marshalBadge");
                addonPool.push("poisonOakLeaves");
                addonPool.push("rustedSpike");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bayshoreGoldTooth");
                addonPool.push("honeyLocustThorn");
                addonPool.push("tinOilCan");
                addonPool.push("wantedPost");
                addonPool.push("wardenKeys");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("barbedWire");
                addonPool.push("bayshoreCig");
                addonPool.push("goldCreekWhis");
                addonPool.push("prisonChain");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("hellshireIron");
                addonPool.push("iridCoin");
            }
            break;
        case "executioner":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("blackStrap");
                addonPool.push("copperRing");
                addonPool.push("deadButterfly");
                addonPool.push("leadRing");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("cinderMusicBox");
                addonPool.push("forgotVideo");
                addonPool.push("leopardFabric");
                addonPool.push("spearhead");
                addonPool.push("waxDoll");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("burnManPaint");
                addonPool.push("mannequinFoot");
                addonPool.push("mistDayRemainJudge");
                addonPool.push("tabOppress");
                addonPool.push("valSectPhoto");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("crimCereBook");
                addonPool.push("lostMemoBook");
                addonPool.push("rustColorEgg");
                addonPool.push("scarletEgg");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridSealMeta");
                addonPool.push("obsidGoblet");
            }
            break;
        case "blight":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("chipMono");
                addonPool.push("comp7");
                addonPool.push("foxglove");
                addonPool.push("placeboTab");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("blightRat");
                addonPool.push("cankerThorn");
                addonPool.push("plagBile");
                addonPool.push("pustDust");
                addonPool.push("shredNotes");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("adrenVial");
                addonPool.push("blightCrow");
                addonPool.push("comp21");
                addonPool.push("roseTonic");
                addonPool.push("umbraSalt");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("alchemRing");
                addonPool.push("soulChem");
                addonPool.push("summonStone");
                addonPool.push("vigoJourn");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("comp33");
                addonPool.push("iridBlightTag");
            }
            break;
        case "twins":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("catFig");
                addonPool.push("sourMilk");
                addonPool.push("tinyFingernail");
                addonPool.push("toySword");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("babyTeeth");
                addonPool.push("bloodBlackHood");
                addonPool.push("catEye");
                addonPool.push("cereCandela");
                addonPool.push("madeleineGlove");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("madeleineScarf");
                addonPool.push("rustedNeedle");
                addonPool.push("sewerSludge");
                addonPool.push("staleBiscuit");
                addonPool.push("weightRattle");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("dropPerf");
                addonPool.push("forestStew");
                addonPool.push("spinTop");
                addonPool.push("victorSoldier");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridPendant");
                addonPool.push("silencingCloth");
            }
            break;
        case "trickster":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("infernoWire");
                addonPool.push("killPartChords");
                addonPool.push("mementoBlades");
                addonPool.push("trickPouch");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("cageHeartShoe");
                addonPool.push("jiwoonAuto");
                addonPool.push("luckyBlade");
                addonPool.push("onTargSing");
                addonPool.push("teqMoonrock");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bloodBoa");
                addonPool.push("fizzSoda");
                addonPool.push("melodiMurder");
                addonPool.push("ripperBrace");
                addonPool.push("waitYouWatch");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("cutThruSing");
                addonPool.push("diaCuff");
                addonPool.push("edgeRevAlbum");
                addonPool.push("trickBlade");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("deathThroesComp");
                addonPool.push("iridPhoto");
            }
            break;
        case "nemesis":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("brianIntestine");
                addonPool.push("damageSyringe");
                addonPool.push("starsFieldComMan");
                addonPool.push("visitWrist");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("adminWrist");
                addonPool.push("adrenInject");
                addonPool.push("marvBlood");
                addonPool.push("mikhailEye");
                addonPool.push("zomHeart");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("lickTongue");
                addonPool.push("plant43Vines");
                addonPool.push("seroInject");
                addonPool.push("tVirusSamp");
                addonPool.push("tyrantGore");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("brokeRecCoin");
                addonPool.push("depleteInkRib");
                addonPool.push("jillSand");
                addonPool.push("neaPara");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridUmbBadge");
                addonPool.push("shatterStarsBadge");
            }
            break;
        case "cenobite":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("bentNail");
                addonPool.push("burnCandle");
                addonPool.push("leatherStrip");
                addonPool.push("livelyCrickets");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("flickerTele");
                addonPool.push("liquiGore");
                addonPool.push("skewerRat");
                addonPool.push("spoilMeal");
                addonPool.push("wrigMaggots");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("frankHeart");
                addonPool.push("larryBlood");
                addonPool.push("larryRemains");
                addonPool.push("sliceFrank");
                addonPool.push("torturePillar");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("chattererTooth");
                addonPool.push("greasyBlackLens");
                addonPool.push("impalingWire");
                addonPool.push("origPain");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("engineerFang");
                addonPool.push("iridLamentConfig");
            }
            break;
        case "artist":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("chocloCorn");
                addonPool.push("oilPaints");
                addonPool.push("thickTar");
                addonPool.push("vibObit");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("autoDraw");
                addonPool.push("festerCarrion");
                addonPool.push("stillLifeCrow");
                addonPool.push("untitledAgony");
                addonPool.push("velvetFab");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("charcoalStick");
                addonPool.push("darkInk");
                addonPool.push("oGriefLover");
                addonPool.push("silverBell");
                addonPool.push("thornyNest");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("inkEgg");
                addonPool.push("matiasBabyShoes");
                addonPool.push("severHands");
                addonPool.push("severTongue");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("gardenRot");
                addonPool.push("iridFeather");
            }
            break;
        case "onryo":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("cabinSign");
                addonPool.push("motherMirror");
                addonPool.push("oldNews");
                addonPool.push("videoCopy");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("clumpHair");
                addonPool.push("reikoWatch");
                addonPool.push("seaSoakCloth");
                addonPool.push("wellStone");
                addonPool.push("yoichiFishNet");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bloodFingernails");
                addonPool.push("motherComb");
                addonPool.push("rickPinwheel");
                addonPool.push("ringDraw");
                addonPool.push("wellWater");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("distortPhoto");
                addonPool.push("tapeEditDeck");
                addonPool.push("telephone");
                addonPool.push("vcr");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridVideo");
                addonPool.push("remoteControl");
            }
            break;
        case "dredge":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("caffeineTab");
                addonPool.push("followCowl");
                addonPool.push("mortarPestle");
                addonPool.push("woodPlank");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("airFreshener");
                addonPool.push("burntLetters");
                addonPool.push("fallShingle");
                addonPool.push("haddieCalendar");
                addonPool.push("malthinkSkull");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("brokeDoll");
                addonPool.push("destroyPillow");
                addonPool.push("ottomaWriting");
                addonPool.push("warHelmet");
                addonPool.push("worryStone");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("boatKey");
                addonPool.push("fieldRecord");
                addonPool.push("lavaMic");
                addonPool.push("tillBlade");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridWoodPlank");
                addonPool.push("sacKnife");
            }
            break;
        case "mastermind":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("jewelBeetle");
                addonPool.push("rpdShoWalkie");
                addonPool.push("unicornMedal");
                addonPool.push("uroTendril");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bullhorn");
                addonPool.push("chaliceGold");
                addonPool.push("leatherGloves");
                addonPool.push("lionMedal");
                addonPool.push("looseCrank");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("eggGold");
                addonPool.push("maidenMedal");
                addonPool.push("portSafe");
                addonPool.push("redHerb");
                addonPool.push("videoConDev");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("darkSunglasses");
                addonPool.push("greenHerb");
                addonPool.push("heliStick");
                addonPool.push("uroVirus");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridUroVial");
                addonPool.push("labPhoto");
            }
            break;
        case "knight":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("grittyLump");
                addonPool.push("mapRealm");
                addonPool.push("pillageMead");
                addonPool.push("tatterTabard");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("battleAxeHead");
                addonPool.push("callArms");
                addonPool.push("coldSteelMana");
                addonPool.push("driedHorsemeat");
                addonPool.push("treatedBlade");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("brokeHilt");
                addonPool.push("grimIronMask");
                addonPool.push("ironworkTongs");
                addonPool.push("sharpMount");
                addonPool.push("townWatchTorch");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("blacksmithHammer");
                addonPool.push("flintSteel");
                addonPool.push("healingPoul");
                addonPool.push("jailerChime");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridComBan");
                addonPool.push("knightCont");
            }
            break;
        case "skullMerc":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("adiValIssue");
                addonPool.push("highCurrUpgrade");
                addonPool.push("highPowFlood");
                addonPool.push("ultraSpeak");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("adaptLight");
                addonPool.push("lowPowMode");
                addonPool.push("shotgunSpeak");
                addonPool.push("stereoRemMic");
                addonPool.push("supercharge");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("brownNoiseGen");
                addonPool.push("infraUpgrade");
                addonPool.push("looseScrew");
                addonPool.push("powderGlass");
                addonPool.push("vitTarProcess");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("advMovePred");
                addonPool.push("geographRead");
                addonPool.push("protoRotor");
                addonPool.push("randomStrobe");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("expireBatt");
                addonPool.push("iridUnpubManu");
            }
            break;
        case "singularity":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("brokeSecKey");
                addonPool.push("diagToolRepair");
                addonPool.push("heavyWater");
                addonPool.push("nutSlurry");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("androidArm");
                addonPool.push("cremateRemain");
                addonPool.push("cryoGel");
                addonPool.push("kidBallGlove");
                addonPool.push("ultraSensor");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("holoGen");
                addonPool.push("hyperSpray");
                addonPool.push("liveWire");
                addonPool.push("nanoGel");
                addonPool.push("spentOxyTank");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("crewMani");
                addonPool.push("diagToolConstruct");
                addonPool.push("foreignPlantFib");
                addonPool.push("somaFamPhoto");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("deniRequisForm");
                addonPool.push("iridCrystalShard");
            }
            break;
        case "xenomorph":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("cerealRation");
                addonPool.push("drinkBird");
                addonPool.push("ovomorph");
                addonPool.push("ripleyWatch");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("ashInnards");
                addonPool.push("brettCap");
                addonPool.push("crewHeadset");
                addonPool.push("lambertStarMap");
                addonPool.push("lightWand");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("emergHelmet");
                addonPool.push("kaneHelmet");
                addonPool.push("moultSkin");
                addonPool.push("multiHatchet");
                addonPool.push("parkerHeadband");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("catCarrier");
                addonPool.push("harpoonGun");
                addonPool.push("selfDestBolt");
                addonPool.push("semiKeyBoard");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("acidicBlood");
                addonPool.push("improvCattleProd");
            }
            break;
        case "goodGuy":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("dollEyes");
                addonPool.push("goodGuyBox");
                addonPool.push("strobLight");
                addonPool.push("tinyScalpel");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("autoScrewdriver");
                addonPool.push("electricCarvKnife");
                addonPool.push("hairSprayCandle");
                addonPool.push("jumpRope");
                addonPool.push("powerDrill");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("portTv");
                addonPool.push("ratPoison");
                addonPool.push("runningShoes");
                addonPool.push("silkPillow");
                addonPool.push("yardstick");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("mirrorShards");
                addonPool.push("pileNails");
                addonPool.push("plasticBag");
                addonPool.push("straightRazor");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("hardHat");
                addonPool.push("iridAmu");
            }
            break;
        case "unknown":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("blurryPhoto");
                addonPool.push("punctEyeball");
                addonPool.push("rabbitFoot");
                addonPool.push("sketchAttempt");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("devUndisOrigin");
                addonPool.push("lastKnownRecord");
                addonPool.push("noteTheories");
                addonPool.push("slashBackpack");
                addonPool.push("victimMap");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bMoviePoster");
                addonPool.push("footprintCast");
                addonPool.push("frontPageArticle");
                addonPool.push("hypnoWatch");
                addonPool.push("vanishBox");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("discardMilkCart");
                addonPool.push("homemadeMask");
                addonPool.push("obscureGameCart");
                addonPool.push("serumVial");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("capDark");
                addonPool.push("iridOssRep");
            }
            break;
        case "lich":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("crystalBall");
                addonPool.push("ravenFeather");
                addonPool.push("tatterHeadband");
                addonPool.push("trickGlove");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("glassEye");
                addonPool.push("lantReveal");
                addonPool.push("potSpeed");
                addonPool.push("ringSpellStor");
                addonPool.push("ringTelekin");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bootSpeed");
                addonPool.push("cloakElven");
                addonPool.push("ornateHorn");
                addonPool.push("pearlPower");
                addonPool.push("staffWither");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("bagHold");
                addonPool.push("cloakInvis");
                addonPool.push("dragonDagger");
                addonPool.push("robeEyes");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridBookVileDark");
                addonPool.push("vorpalSword");
            }
            break;
        case "darkLord":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("cerbTalon");
                addonPool.push("clockTowerGear");
                addonPool.push("rubyCirclet");
                addonPool.push("travHat");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodFillGob");
                addonPool.push("magicTicket");
                addonPool.push("moonstoneNeck");
                addonPool.push("whiteWolfMedal");
                addonPool.push("wingedBoot");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("forceEcho");
                addonPool.push("killDoll");
                addonPool.push("pocketWatch");
                addonPool.push("sunglasses");
                addonPool.push("sylphFeather");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("cubeZoe");
                addonPool.push("lapisLazuli");
                addonPool.push("medusaHair");
                addonPool.push("wargFang");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("alucardShield");
                addonPool.push("iridRingVlad");
            }
            break;
        case "houndmaster":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("creatureBone");
                addonPool.push("stickyPitch");
                addonPool.push("trainerBook");
                addonPool.push("youngCoconut");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("barleyMeal");
                addonPool.push("belayingPins");
                addonPool.push("knottedRope");
                addonPool.push("smokedSnapper");
                addonPool.push("spyglass");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("fattyMeat");
                addonPool.push("spikedCollar");
                addonPool.push("trainingBell");
                addonPool.push("unfinishMap");
                addonPool.push("waterskin");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("gunpowderTin");
                addonPool.push("leatherHarness");
                addonPool.push("marlinspike");
                addonPool.push("shipFigurehead");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridWheelHandle");
                addonPool.push("tornNovel");
            }
            break;
        case "ghoul":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("anteikuApron");
                addonPool.push("freshCoffee");
                addonPool.push("kanekiWallet");
                addonPool.push("blackGoatEgg");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodStainedHandkerchief");
                addonPool.push("brokenChain");
                addonPool.push("hideHeadphones");
                addonPool.push("kanekiSatchel");
                addonPool.push("taiyaki");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("amonNecktie");
                addonPool.push("aogiriTreeRobe");
                addonPool.push("madoGlove");
                addonPool.push("redSpiderLily");
                addonPool.push("rizeGlasses");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("ccgIDCard");
                addonPool.push("hinamiUmbrella");
                addonPool.push("redHeadedCentipede");
                addonPool.push("tortureApparatus");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("iridEyePatch");
                addonPool.push("yamoriMask");
            }
            break;
        case "animatronic":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("greasyPaperPlate");
                addonPool.push("helpWantedAd");
                addonPool.push("restaurantMenu");
                addonPool.push("rottenPizza");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("officePhone");
                addonPool.push("partyHat");
                addonPool.push("rippedCurtain");
                addonPool.push("securityGuardBadge");
                addonPool.push("streamers");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("bonnieGuitarStrings");
                addonPool.push("chicaBib");
                addonPool.push("foxyHook");
                addonPool.push("freddyHat");
                addonPool.push("purpleGuyDrawing");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("accessPanel");
                addonPool.push("celebratePoster");
                addonPool.push("endoCPU");
                addonPool.push("lootBag");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("fazCoin");
                addonPool.push("iridRemnant");
            }
            break;
        case "krasue":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("brokenTiara");
                addonPool.push("firstLibretto");
                addonPool.push("lucklessMouse");
                addonPool.push("stickyLozenge");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("chunkMalai");
                addonPool.push("crumpledSheetMusic");
                addonPool.push("defectiveMetronome");
                addonPool.push("pigsEye");
                addonPool.push("wrigglingParasite");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("dulledKnife");
                addonPool.push("framedNewspaper");
                addonPool.push("janjiraHand");
                addonPool.push("spatteredHandkerchief");
                addonPool.push("theatreBinoculars");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("lorenzaRemain");
                addonPool.push("mysteriousElixir");
                addonPool.push("queenSceptre");
                addonPool.push("rottenSwine");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("chickenHead");
                addonPool.push("shreddedGown");
            }
            break;
        case "first":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("beadMaze");
                addonPool.push("orderlyID");
                addonPool.push("shatteredWristRocket");
                addonPool.push("stainedGlassMural");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodyRollerSkate");
                addonPool.push("clockHands");
                addonPool.push("guttedSupercom");
                addonPool.push("midCenturyRadio");
                addonPool.push("smashedCassetteDeck");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("electrodeCap");
                addonPool.push("forgedDeathCertificate");
                addonPool.push("neckTendril");
                addonPool.push("rabbitRemains");
                addonPool.push("victorsRazorBlade");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("blackWidowSpider");
                addonPool.push("brokenSkateboard");
                addonPool.push("electroshockCollar");
                addonPool.push("pizzaGoggles");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("chessPiece");
                addonPool.push("iridSoteriaChip");
            }
            break;
        case "slasher":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("bentWheel");
                addonPool.push("gardenClaw");
                addonPool.push("knittingNeedle");
                addonPool.push("orderlysShoe");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodySmile");
                addonPool.push("coronersCoffee");
                addonPool.push("partyNoisemaker");
                addonPool.push("sleepingBag");
                addonPool.push("toxicWaste");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("eyeGoop");
                addonPool.push("imprintedAluminum");
                addonPool.push("mirrorShardsSlasher");
                addonPool.push("saunaRock");
                addonPool.push("twoNails");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("bloodyMagazine");
                addonPool.push("burntFuse");
                addonPool.push("deputysBadge");
                addonPool.push("missingCorkscrew");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("dirtyMoney");
                addonPool.push("iridBoatMotor");
            }
            break;
        case "judgment":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("hereticsMark");
                addonPool.push("koenradsGauntlet");
                addonPool.push("prayerKneeler");
                addonPool.push("searchersSkull");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("aurorasTelereceptor");
                addonPool.push("confessorsWarHorn");
                addonPool.push("magnetisedManacles");
                addonPool.push("markOfTheAdherent");
                addonPool.push("undyingFlame");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("blindfoldOfTheDevoted");
                addonPool.push("electricTorch");
                addonPool.push("holyWingedIcon");
                addonPool.push("orderOfInquisition");
                addonPool.push("superheatedGlass");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("chainsOfTheHeretic");
                addonPool.push("crownOfTheDestroyer");
                addonPool.push("eyesOfGerhardt");
                addonPool.push("improvisedDetonators");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("mirrorOfTheCreators");
                addonPool.push("obsidianFeather");
            }
            break;
        case "terrifier":
        //Commons
            if($("#commons").is(":checked")){
                addonPool.push("alliesScalp");
                addonPool.push("blackenedHeart");
                addonPool.push("bottleOfBleach");
                addonPool.push("mikesPhone");
            }
        //Uncommons
            if($("#uncommons").is(":checked")){
                addonPool.push("bloodstainedBullet");
                addonPool.push("brookesPustule");
                addonPool.push("burntWings");
                addonPool.push("shinyTricycle");
                addonPool.push("siennasFlesh");
            }
        //Rares
            if($("#rares").is(":checked")){
                addonPool.push("candyHeadBowl");
                addonPool.push("deadOpossum");
                addonPool.push("emily");
                addonPool.push("thortonSalt");
                addonPool.push("victoriasEye");
            }
        //Very Rares
            if($("#veryRares").is(":checked")){
                addonPool.push("artCrispies");
                addonPool.push("explosiveGift");
                addonPool.push("jonathansSkull");
                addonPool.push("wackyJacks");
            }
        //Ultra Rares
            if($("#ultraRares").is(":checked")){
                addonPool.push("ductTape");
                addonPool.push("ninthCircle");
            }
            break;
        default:

    }
    for(let l = addonPool.length - 1; l > 0; l--){
        let j = Math.floor(Math.random() * (l + 1));
        let k = addonPool[l];
        addonPool[l] = addonPool[j];
        addonPool[j] = k;
    }

    let addon1 = addonPool[addonPool.length - 1];
    let addon2 = addonPool[addonPool.length - 2];

    fixedAddon(addon1,addon2);
}
//Offering Functions
function namedOfferingSelected(name){
    if ($('#' + name).is(":checked")){
        selectOfferingOptions(name);
        $('#' + name + "Options").slideToggle("slow");
        localStorage.setItem(name + "Kill","true");
    } if (!$('#' + name).is(":checked")){
        deselectOfferingOptions(name);
        $('#' + name + "Options").slideToggle("slow");
        localStorage.setItem(name + "Kill","false");
    }
}
function selectOfferingOptions(name){
    switch (name){
    //Bloodpoints
        case "bloodpoints": 
        //All Categories
            if (!$("#allCategories").is(":checked")){
                offeringPool.push("hollowShell");
                offeringPool.push("survPudding");
                offeringPool.push("bloPartStre");
            }
        //Brutality
            if (!$("#brutality").is(":checked")){
                offeringPool.push("tanager");
                offeringPool.push("devTanager");
                offeringPool.push("ardTanager");
            }
        //Deviousness
            if (!$("#deviousness").is(":checked")){
                offeringPool.push("raven");
                offeringPool.push("devRaven");
                offeringPool.push("ardRaven");
            }
        //Hunter
            if (!$("#hunter").is(":checked")){
                offeringPool.push("spotOwl");
                offeringPool.push("devSpotOwl");
                offeringPool.push("ardSpotOwl");
            }
        //Sacrifice
            if (!$("#sacrifice").is(":checked")){
                offeringPool.push("shrike");
                offeringPool.push("devShrike");
                offeringPool.push("ardShrike");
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
                offeringPool.push("scratchCoin");
                offeringPool.push("cutCoin");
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
                offeringPool.push("mouldyOak");
                offeringPool.push("rotOak");
                offeringPool.push("putrOak");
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
    //Secrets/Wards
        case "secretsWards": 
        //Shroud of Separation
            if (!$("#sepShroud").is(":checked")){
                offeringPool.push("sepShroud");
            }
        //Mori
            if (!$("#mori").is(":checked")){
                offeringPool.push("ivoryMori");
                offeringPool.push("ebonyMori");
            }
        //Wards
            if (!$("#wards").is(":checked")){
                offeringPool.push("sacWard");
                offeringPool.push("blackWard");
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
                offeringPool.splice((offeringPool.indexOf("hollowShell")),1);
                offeringPool.splice((offeringPool.indexOf("survPudding")),1);
                offeringPool.splice((offeringPool.indexOf("bloPartStre")),1);
            }
        //Brutality
            if (!$("#brutality").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("tanager")),1);
                offeringPool.splice((offeringPool.indexOf("devTanager")),1);
                offeringPool.splice((offeringPool.indexOf("ardTanager")),1);
            }
        //Deviousness
            if (!$("#deviousness").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("raven")),1);
                offeringPool.splice((offeringPool.indexOf("devRaven")),1);
                offeringPool.splice((offeringPool.indexOf("ardRaven")),1);
            }
        //Hunter
            if (!$("#hunter").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("spotOwl")),1);
                offeringPool.splice((offeringPool.indexOf("devSpotOwl")),1);
                offeringPool.splice((offeringPool.indexOf("ardSpotOwl")),1);
            }
        //Sacrifice
            if (!$("#sacrifice").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("shrike")),1);
                offeringPool.splice((offeringPool.indexOf("devShrike")),1);
                offeringPool.splice((offeringPool.indexOf("ardShrike")),1);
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
                offeringPool.splice((offeringPool.indexOf("scratchCoin")),1);
                offeringPool.splice((offeringPool.indexOf("cutCoin")),1);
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
                offeringPool.splice((offeringPool.indexOf("mouldyOak")),1);
                offeringPool.splice((offeringPool.indexOf("rotOak")),1);
                offeringPool.splice((offeringPool.indexOf("putrOak")),1);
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
    //Secrets/Wards
        case "secretsWards": 
        //Shroud of Separation
            if (!$("#sepShroud").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("sepShroud")),1);
            }
        //Mori
            if (!$("#mori").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("ivoryMori")),1);
                offeringPool.splice((offeringPool.indexOf("ebonyMori")),1);
            }
        //Wards
            if (!$("#wards").is(":checked")){
                offeringPool.splice((offeringPool.indexOf("sacWard")),1);
                offeringPool.splice((offeringPool.indexOf("blackWard")),1);
            }
            break;
        default: 

    }
}
function namedOfferingPooled(name){
    if ($('#' + name).is(":checked")){
        switch (name){
            case "allCategories": 
                offeringPool.push("hollowShell");
                offeringPool.push("survPudding");
                offeringPool.push("bloPartStre");
                localStorage.setItem(name + "Kill","true");
                break;
            case "brutality": 
                offeringPool.push("tanager");
                offeringPool.push("devTanager");
                offeringPool.push("ardTanager");
                localStorage.setItem(name + "Kill","true");
                break;
            case "deviousness": 
                offeringPool.push("raven");
                offeringPool.push("devRaven");
                offeringPool.push("ardRaven");
                localStorage.setItem(name + "Kill","true");
                break;
            case "hunter": 
                offeringPool.push("spotOwl");
                offeringPool.push("devSpotOwl");
                offeringPool.push("ardSpotOwl");
                localStorage.setItem(name + "Kill","true");
                break;
            case "sacrifice": 
                offeringPool.push("shrike");
                offeringPool.push("devShrike");
                offeringPool.push("ardShrike");
                localStorage.setItem(name + "Kill","true");
                break;
            case "basement": 
                offeringPool.push("bloodBlue");
                offeringPool.push("tornBlue");
                localStorage.setItem(name + "Kill","true");
                break;
            case "chests":
                offeringPool.push("scratchCoin");
                offeringPool.push("cutCoin");
                localStorage.setItem(name + "Kill","true");
                break;
            case "fogThick": 
                offeringPool.push("clearRea");
                offeringPool.push("faintRea");
                offeringPool.push("hazyRea");
                offeringPool.push("murkyRea");
                localStorage.setItem(name + "Kill","true");
                break;
            case "hatch": 
                offeringPool.push("annoBlue");
                offeringPool.push("vigoBlue");
                localStorage.setItem(name + "Kill","true");
                break;
            case "hook": 
                offeringPool.push("mouldyOak");
                offeringPool.push("rotOak");
                offeringPool.push("putrOak");
                localStorage.setItem(name + "Kill","true");
                break;
            case "azaKey": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "grandmaCook": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "heartLock": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "charWedPhoto": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "beefTallow": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "airlockDoors": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "alienFlora": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "crowEye": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "jigsawPiece":
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "shatteredBottle": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "strodeKey": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "hawkinsID": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "shatteredGlasses": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "macmillanBone": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "damagedPhoto": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "rpdBadge": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "lastMask": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "marysLetter": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "piedPiper": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "ichorousLoam": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "yamaokaCrest": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "sepShroud": 
                offeringPool.push(name);
                localStorage.setItem(name + "Kill","true");
                break;
            case "mori": 
                offeringPool.push("ivoryMori");
                offeringPool.push("ebonyMori");
                localStorage.setItem(name + "Kill","true");
                break;
            case "wards": 
                offeringPool.push("sacWard");
                offeringPool.push("blackWard");
                localStorage.setItem(name + "Kill","true");
                break;
            default: 

        } 
    }if (!$('#' + name).is(":checked")){
        switch (name){
            case "allCategories": 
                offeringPool.splice((offeringPool.indexOf("hollowShell")),1);
                offeringPool.splice((offeringPool.indexOf("survPudding")),1);
                offeringPool.splice((offeringPool.indexOf("bloPartStre")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "brutality": 
                offeringPool.splice((offeringPool.indexOf("tanager")),1);
                offeringPool.splice((offeringPool.indexOf("devTanager")),1);
                offeringPool.splice((offeringPool.indexOf("ardTanager")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "deviousness": 
                offeringPool.splice((offeringPool.indexOf("raven")),1);
                offeringPool.splice((offeringPool.indexOf("devRaven")),1);
                offeringPool.splice((offeringPool.indexOf("ardRaven")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "hunter": 
                offeringPool.splice((offeringPool.indexOf("spotOwl")),1);
                offeringPool.splice((offeringPool.indexOf("devSpotOwl")),1);
                offeringPool.splice((offeringPool.indexOf("ardSpotOwl")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "sacrifice": 
                offeringPool.splice((offeringPool.indexOf("shrike")),1);
                offeringPool.splice((offeringPool.indexOf("devShrike")),1);
                offeringPool.splice((offeringPool.indexOf("ardShrike")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "basement": 
                offeringPool.splice((offeringPool.indexOf("bloodBlue")),1);
                offeringPool.splice((offeringPool.indexOf("tornBlue")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "chests":
                offeringPool.splice((offeringPool.indexOf("scratchCoin")),1);
                offeringPool.splice((offeringPool.indexOf("cutCoin")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "fogThick": 
                offeringPool.splice((offeringPool.indexOf("clearRea")),1);
                offeringPool.splice((offeringPool.indexOf("faintRea")),1);
                offeringPool.splice((offeringPool.indexOf("hazyRea")),1);
                offeringPool.splice((offeringPool.indexOf("murkyRea")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "hatch": 
                offeringPool.splice((offeringPool.indexOf("annoBlue")),1);
                offeringPool.splice((offeringPool.indexOf("vigoBlue")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "hook": 
                offeringPool.splice((offeringPool.indexOf("mouldyOak")),1);
                offeringPool.splice((offeringPool.indexOf("rotOak")),1);
                offeringPool.splice((offeringPool.indexOf("putrOak")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "azaKey": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "grandmaCook": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "heartLock": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "charWedPhoto": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "beefTallow": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "airlockDoors": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "alienFlora": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "crowEye": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "jigsawPiece":
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "shatteredBottle": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "strodeKey": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "hawkinsID": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "shatteredGlasses": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name,"false");
                break;
            case "macmillanBone": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "damagedPhoto": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "rpdBadge": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "lastMask": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "marysLetter": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "piedPiper": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "ichorousLoam": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "yamaokaCrest": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "sepShroud": 
                offeringPool.splice((offeringPool.indexOf(name)),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "mori": 
                offeringPool.splice((offeringPool.indexOf("ivoryMori")),1);
                offeringPool.splice((offeringPool.indexOf("ebonyMori")),1);
                localStorage.setItem(name + "Kill","false");
                break;
            case "wards": 
                offeringPool.splice((offeringPool.indexOf("sacWard")),1);
                offeringPool.splice((offeringPool.indexOf("blackWard")),1);
                localStorage.setItem(name + "Kill","false");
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
    randomOffering();
}
//Select/Deselect All Functions
function checking(id,boolean){
    $('#' + id).prop('checked',boolean);
    $('#' + id).trigger("onchange");
}
//Characters
function selectAllKill(){
    if(!$("#trapper").is(":checked")){checking("trapper",true);}
    if(!$("#wraith").is(":checked")){checking("wraith",true);}
    if(!$("#hillbilly").is(":checked")){checking("hillbilly",true);}
    if(!$("#nurse").is(":checked")){checking("nurse",true);}
    if(!$("#shape").is(":checked")){checking("shape",true);}
    if(!$("#hag").is(":checked")){checking("hag",true);}
    if(!$("#doctor").is(":checked")){checking("doctor",true);}
    if(!$("#huntress").is(":checked")){checking("huntress",true);}
    if(!$("#cannibal").is(":checked")){checking("cannibal",true);}
    if(!$("#nightmare").is(":checked")){checking("nightmare",true);}
    if(!$("#pig").is(":checked")){checking("pig",true);}
    if(!$("#clown").is(":checked")){checking("clown",true);}
    if(!$("#spirit").is(":checked")){checking("spirit",true);}   
    if(!$("#legion").is(":checked")){checking("legion",true);}
    if(!$("#plague").is(":checked")){checking("plague",true);}
    if(!$("#ghostface").is(":checked")){checking("ghostface",true);}
    if(!$("#demogorgon").is(":checked")){checking("demogorgon",true);}
    if(!$("#oni").is(":checked")){checking("oni",true);}
    if(!$("#deathslinger").is(":checked")){checking("deathslinger",true);}
    if(!$("#executioner").is(":checked")){checking("executioner",true);}
    if(!$("#blight").is(":checked")){checking("blight",true);}
    if(!$("#twins").is(":checked")){checking("twins",true);}
    if(!$("#trickster").is(":checked")){checking("trickster",true);}
    if(!$("#nemesis").is(":checked")){checking("nemesis",true);}
    if(!$("#cenobite").is(":checked")){checking("cenobite",true);}
    if(!$("#artist").is(":checked")){checking("artist",true);}
    if(!$("#onryo").is(":checked")){checking("onryo",true);}
    if(!$("#dredge").is(":checked")){checking("dredge",true);}
    if(!$("#mastermind").is(":checked")){checking("mastermind",true);}
    if(!$("#knight").is(":checked")){checking("knight",true);}
    if(!$("#skullMerc").is(":checked")){checking("skullMerc",true);}
    if(!$("#singularity").is(":checked")){checking("singularity",true);}
    if(!$("#xenomorph").is(":checked")){checking("xenomorph",true);}
    if(!$("#goodGuy").is(":checked")){checking("goodGuy",true);}
    if(!$("#unknown").is(":checked")){checking("unknown",true);}
    if(!$("#lich").is(":checked")){checking("lich",true);}
    if(!$("#darkLord").is(":checked")){checking("darkLord",true);}
    if(!$("#houndmaster").is(":checked")){checking("houndmaster",true);}
    if(!$("#ghoul").is(":checked")){checking("ghoul",true);}
    if(!$("#animatronic").is(":checked")){checking("animatronic",true);}
    if(!$("#krasue").is(":checked")){checking("krasue",true);}
    if(!$("#first").is(":checked")){checking("first",true);}
    if(!$("#slasher").is(":checked")){checking("slasher",true);}
    if(!$("#judgment").is(":checked")){checking("judgment",true);}
    if(!$("#terrifier").is(":checked")){checking("terrifier",true);}
}
function deselectAllKill(){
    if($("#trapper").is(":checked")){checking("trapper",false);}
    if($("#wraith").is(":checked")){checking("wraith",false);}
    if($("#hillbilly").is(":checked")){checking("hillbilly",false);}
    if($("#nurse").is(":checked")){checking("nurse",false);}
    if($("#shape").is(":checked")){checking("shape",false);}
    if($("#hag").is(":checked")){checking("hag",false);}
    if($("#doctor").is(":checked")){checking("doctor",false);}
    if($("#huntress").is(":checked")){checking("huntress",false);}
    if($("#cannibal").is(":checked")){checking("cannibal",false);}
    if($("#nightmare").is(":checked")){checking("nightmare",false);}
    if($("#pig").is(":checked")){checking("pig",false);}
    if($("#clown").is(":checked")){checking("clown",false);}
    if($("#spirit").is(":checked")){checking("spirit",false);}   
    if($("#legion").is(":checked")){checking("legion",false);}
    if($("#plague").is(":checked")){checking("plague",false);}
    if($("#ghostface").is(":checked")){checking("ghostface",false);}
    if($("#demogorgon").is(":checked")){checking("demogorgon",false);}
    if($("#oni").is(":checked")){checking("oni",false);}
    if($("#deathslinger").is(":checked")){checking("deathslinger",false);}
    if($("#executioner").is(":checked")){checking("executioner",false);}
    if($("#blight").is(":checked")){checking("blight",false);}
    if($("#twins").is(":checked")){checking("twins",false);}
    if($("#trickster").is(":checked")){checking("trickster",false);}
    if($("#nemesis").is(":checked")){checking("nemesis",false);}
    if($("#cenobite").is(":checked")){checking("cenobite",false);}
    if($("#artist").is(":checked")){checking("artist",false);}
    if($("#onryo").is(":checked")){checking("onryo",false);}
    if($("#dredge").is(":checked")){checking("dredge",false);}
    if($("#mastermind").is(":checked")){checking("mastermind",false);}
    if($("#knight").is(":checked")){checking("knight",false);}
    if($("#skullMerc").is(":checked")){checking("skullMerc",false);}
    if($("#singularity").is(":checked")){checking("singularity",false);}
    if($("#xenomorph").is(":checked")){checking("xenomorph",false);}
    if($("#goodGuy").is(":checked")){checking("goodGuy",false);}
    if($("#unknown").is(":checked")){checking("unknown",false);}
    if($("#lich").is(":checked")){checking("lich",false);}
    if($("#darkLord").is(":checked")){checking("darkLord",false);}
    if($("#houndmaster").is(":checked")){checking("houndmaster",false);}
    if($("#ghoul").is(":checked")){checking("ghoul",false);}
    if($("#animatronic").is(":checked")){checking("animatronic",false);}
    if($("#krasue").is(":checked")){checking("krasue",false);}
    if($("#first").is(":checked")){checking("first",false);}
    if($("#slasher").is(":checked")){checking("slasher",false);}
    if($("#judgment").is(":checked")){checking("judgment",false);}
    if($("#terrifier").is(":checked")){checking("terrifier",false);}
}
//Perks
function selectAllPerk(){
    if(!$("#univPerks").is(":checked")){checking("univPerks",true);}
    if(!$("#anyCho").is(":checked")){checking("anyCho",true);}
    if(!$("#noCho").is(":checked")){checking("noCho",true);}
    //Trapper Perks
    if(!$("#agi").is(":checked")){checking("agi",true);}
    if(!$("#bruStr").is(":checked")){checking("bruStr",true);}  
    if(!$("#unnPre").is(":checked")){checking("unnPre",true);} 
    //Wraith Perks
    if(!$("#blo").is(":checked")){checking("blo",true);}  
    if(!$("#pre").is(":checked")){checking("pre",true);}  
    if(!$("#sha").is(":checked")){checking("sha",true);} 
    //Hillbilly Perks
    if(!$("#end").is(":checked")){checking("end",true);}  
    if(!$("#lig").is(":checked")){checking("lig",true);}  
    if(!$("#tin").is(":checked")){checking("tin",true);}  
    //Nurse Perks
    if(!$("#nurCal").is(":checked")){checking("nurCal",true);}  
    if(!$("#str").is(":checked")){checking("str",true);}  
    if(!$("#tha").is(":checked")){checking("tha",true);}  
    //Shape Perks
    if(!$("#dyiLig").is(":checked")){checking("dyiLig",true);}  
    if(!$("#plaWitYouFoo").is(":checked")){checking("plaWitYouFoo",true);}  
    if(!$("#savBesLas").is(":checked")){checking("savBesLas",true);}  
    //Hag Perks
    if(!$("#hexDevHop").is(":checked")){checking("hexDevHop",true);}  
    if(!$("#hexRui").is(":checked")){checking("hexRui",true);}  
    if(!$("#hexThiSea").is(":checked")){checking("hexThiSea",true);}  
    //Doctor Perks
    if(!$("#monAbu").is(":checked")){checking("monAbu",true);}  
    if(!$("#ove").is(":checked")){checking("ove",true);}  
    if(!$("#ovePre").is(":checked")){checking("ovePre",true);}  
    //Huntress Perks
    if(!$("#beaPre").is(":checked")){checking("beaPre",true);}  
    if(!$("#hexHunLul").is(":checked")){checking("hexHunLul",true);}  
    if(!$("#terImp").is(":checked")){checking("terImp",true);}  
    //Cannibal Perks
    if(!$("#bbq").is(":checked")){checking("bbq",true);}  
    if(!$("#fraDem").is(":checked")){checking("fraDem",true);}  
    if(!$("#knoOut").is(":checked")){checking("knoOut",true);}  
    //Nightmare Perks
    if(!$("#bloWar").is(":checked")){checking("bloWar",true);}  
    if(!$("#firUp").is(":checked")){checking("firUp",true);}  
    if(!$("#remMe").is(":checked")){checking("remMe",true);}  
    //Pig Perks
    if(!$("#makYouCho").is(":checked")){checking("makYouCho",true);}  
    if(!$("#scoHooHanTri").is(":checked")){checking("scoHooHanTri",true);}  
    if(!$("#sur").is(":checked")){checking("sur",true);}  
    //Clown Perks
    if(!$("#bam").is(":checked")){checking("bam",true);}  
    if(!$("#cou").is(":checked")){checking("cou",true);}  
    if(!$("#popGoWea").is(":checked")){checking("popGoWea",true);}  
    //Spirit Perks
    if(!$("#hexHauGro").is(":checked")){checking("hexHauGro",true);}  
    if(!$("#ran").is(":checked")){checking("ran",true);}  
    if(!$("#spiFur").is(":checked")){checking("spiFur",true);}  
    //Legion Perks
    if(!$("#dis").is(":checked")){checking("dis",true);}  
    if(!$("#iroMai").is(":checked")){checking("iroMai",true);}  
    if(!$("#madGri").is(":checked")){checking("madGri",true);}  
    //Plague Perks
    if(!$("#corInt").is(":checked")){checking("corInt",true);}  
    if(!$("#darDev").is(":checked")){checking("darDev",true);}  
    if(!$("#infFri").is(":checked")){checking("infFri",true);}  
    //Ghostface Perks
    if(!$("#furCha").is(":checked")){checking("furCha",true);}  
    if(!$("#imAllEar").is(":checked")){checking("imAllEar",true);}  
    if(!$("#thrTre").is(":checked")){checking("thrTre",true);}  
    //Demogorgon Perks
    if(!$("#cruLim").is(":checked")){checking("cruLim",true);}  
    if(!$("#min").is(":checked")){checking("min",true);}  
    if(!$("#surge").is(":checked")){checking("surge",true);}  
    //Oni Perks
    if(!$("#bloEch").is(":checked")){checking("bloEch",true);}  
    if(!$("#nem").is(":checked")){checking("nem",true);}  
    if(!$("#zanTac").is(":checked")){checking("zanTac",true);}  
    //Deathslinger Perks
    if(!$("#deaManSwi").is(":checked")){checking("deaManSwi",true);}  
    if(!$("#gea").is(":checked")){checking("gea",true);} 
    if(!$("#hexRet").is(":checked")){checking("hexRet",true);}  
    //Executioner Perks
    if(!$("#dea").is(":checked")){checking("dea",true);}  
    if(!$("#forPen").is(":checked")){checking("forPen",true);}  
    if(!$("#traTor").is(":checked")){checking("traTor",true);}  
    //Blight Perks
    if(!$("#draGri").is(":checked")){checking("draGri",true);}  
    if(!$("#hexBloFav").is(":checked")){checking("hexBloFav",true);}  
    if(!$("#hexUnd").is(":checked")){checking("hexUnd",true);}  
    //Twins Perks
    if(!$("#couDeGra").is(":checked")){checking("couDeGra",true);}  
    if(!$("#hoa").is(":checked")){checking("hoa",true);}  
    if(!$("#opp").is(":checked")){checking("opp",true);}  
    //Trickster Perks
    if(!$("#hexCroCon").is(":checked")){checking("hexCroCon",true);}  
    if(!$("#noWayOut").is(":checked")){checking("noWayOut",true);}  
    if(!$("#sta").is(":checked")){checking("sta",true);}  
    //Nemesis Perks
    if(!$("#eru").is(":checked")){checking("eru",true);}  
    if(!$("#hys").is(":checked")){checking("hys",true);}  
    if(!$("#letPur").is(":checked")){checking("letPur",true);}  
    //Cenobite Perks
    if(!$("#dead").is(":checked")){checking("dead",true);}  
    if(!$("#hexPla").is(":checked")){checking("hexPla",true);}  
    if(!$("#scoHooGifPai").is(":checked")){checking("scoHooGifPai",true);}  
    //Artist Perks
    if(!$("#griEmb").is(":checked")){checking("griEmb",true);}  
    if(!$("#hexPen").is(":checked")){checking("hexPen",true);}  
    if(!$("#scoHooPaiRes").is(":checked")){checking("scoHooPaiRes",true);}  
    //Onryo Perks
    if(!$("#calBri").is(":checked")){checking("calBri",true);}  
    if(!$("#merSto").is(":checked")){checking("merSto",true);}  
    if(!$("#scoHooFloRag").is(":checked")){checking("scoHooFloRag",true);}  
    //Dredge Perks
    if(!$("#darRev").is(":checked")){checking("darRev",true);}  
    if(!$("#diss").is(":checked")){checking("diss",true);}  
    if(!$("#sepTou").is(":checked")){checking("sepTou",true);}  
    //Mastermind Perks
    if(!$("#awaAwa").is(":checked")){checking("awaAwa",true);}  
    if(!$("#supAna").is(":checked")){checking("supAna",true);}  
    if(!$("#ter").is(":checked")){checking("ter",true);}  
    //Knight Perks
    if(!$("#hexFacDar").is(":checked")){checking("hexFacDar",true);}  
    if(!$("#hub").is(":checked")){checking("hub",true);}  
    if(!$("#nowHid").is(":checked")){checking("nowHid",true);}  
    //Skull Merchant Perks
    if(!$("#gamAfo").is(":checked")){checking("gamAfo",true);}  
    if(!$("#lev").is(":checked")){checking("lev",true);}  
    if(!$("#thw").is(":checked")){checking("thw",true);}  
    //Singularity Perks
    if(!$("#forHes").is(":checked")){checking("forHes",true);}  
    if(!$("#genLim").is(":checked")){checking("genLim",true);}  
    if(!$("#macLea").is(":checked")){checking("macLea",true);}  
    //Xenomorph Perks
    if(!$("#aliIns").is(":checked")){checking("aliIns",true);}  
    if(!$("#rapBru").is(":checked")){checking("rapBru",true);}  
    if(!$("#ultWea").is(":checked")){checking("ultWea",true);}  
    //Good Guy Perks
    if(!$("#batInc").is(":checked")){checking("batInc",true);}  
    if(!$("#friEnd").is(":checked")){checking("friEnd",true);}  
    if(!$("#hexTwoCanPla").is(":checked")){checking("hexTwoCanPla",true);}  
    //Unknown Perks
    if(!$("#unb").is(":checked")){checking("unb",true);}  
    if(!$("#und").is(":checked")){checking("und",true);}  
    if(!$("#unf").is(":checked")){checking("unf",true);}  
    //Lich Perks
    if(!$("#darArr").is(":checked")){checking("darArr",true);}  
    if(!$("#lanTou").is(":checked")){checking("lanTou",true);}  
    if(!$("#weaAtt").is(":checked")){checking("weaAtt",true);}  
    //Dark Lord Perks
    if(!$("#dom").is(":checked")){checking("dom",true);}  
    if(!$("#hexWreFat").is(":checked")){checking("hexWreFat",true);}  
    if(!$("#humGre").is(":checked")){checking("humGre",true);}  
    //Houndmaster Perks
    if(!$("#allShaThu").is(":checked")){checking("allShaThu",true);}  
    if(!$("#noQua").is(":checked")){checking("noQua",true);}  
    if(!$("#scoHooJagCom").is(":checked")){checking("scoHooJagCom",true);} 
    //Ghoul Perks
    if(!$("#hexNotButMis").is(":checked")){checking("hexNotButMis",true);}  
    if(!$("#forEnt").is(":checked")){checking("forEnt",true);}  
    if(!$("#nonAreFre").is(":checked")){checking("nonAreFre",true);}  
    //Animatronic Perks
    if(!$("#hay").is(":checked")){checking("hay",true);}  
    if(!$("#helWan").is(":checked")){checking("helWan",true);}  
    if(!$("#phaFea").is(":checked")){checking("phaFea",true);} 
    //Krasue Perks
    if(!$("#hexOveDoo").is(":checked")){checking("hexOveDoo",true);}  
    if(!$("#rav").is(":checked")){checking("rav",true);}  
    if(!$("#wanEye").is(":checked")){checking("wanEye",true);} 
    //First Perks
    if(!$("#hexHivMin").is(":checked")){checking("hexHivMin",true);}  
    if(!$("#secPro").is(":checked")){checking("secPro",true);}  
    if(!$("#turBacClo").is(":checked")){checking("turBacClo",true);} 
    //Slasher Perks
    if(!$("#hexScaToDea").is(":checked")){checking("hexScaToDea",true);}  
    if(!$("#ram").is(":checked")){checking("ram",true);}  
    if(!$("#silSha").is(":checked")){checking("silSha",true);}
    //Judgment Perks
    if(!$("#celWit").is(":checked")){checking("celWit",true);}  
    if(!$("#hexUndYouThu").is(":checked")){checking("hexUndYouThu",true);}  
    if(!$("#layWas").is(":checked")){checking("layWas",true);}
    //Terrifier Perks
    if(!$("#funBus").is(":checked")){checking("funBus",true);}  
    if(!$("#kilSpr").is(":checked")){checking("kilSpr",true);}  
    if(!$("#lau").is(":checked")){checking("lau",true);}
}
function deselectAllPerk(){
    if($("#univPerks").is(":checked")){checking("univPerks",false);}
    if($("#anyCho").is(":checked")){checking("anyCho",false);}
    if($("#noCho").is(":checked")){checking("noCho",false);}
    //Trapper Perks
    if($("#agi").is(":checked")){checking("agi",false);}
    if($("#bruStr").is(":checked")){checking("bruStr",false);}  
    if($("#unnPre").is(":checked")){checking("unnPre",false);} 
    //Wraith Perks
    if($("#blo").is(":checked")){checking("blo",false);}  
    if($("#pre").is(":checked")){checking("pre",false);}  
    if($("#sha").is(":checked")){checking("sha",false);} 
    //Hillbilly Perks
    if($("#end").is(":checked")){checking("end",false);}  
    if($("#lig").is(":checked")){checking("lig",false);}  
    if($("#tin").is(":checked")){checking("tin",false);}  
    //Nurse Perks
    if($("#nurCal").is(":checked")){checking("nurCal",false);}  
    if($("#str").is(":checked")){checking("str",false);}  
    if($("#tha").is(":checked")){checking("tha",false);}  
    //Shape Perks
    if($("#dyiLig").is(":checked")){checking("dyiLig",false);}  
    if($("#plaWitYouFoo").is(":checked")){checking("plaWitYouFoo",false);}  
    if($("#savBesLas").is(":checked")){checking("savBesLas",false);}  
    //Hag Perks
    if($("#hexDevHop").is(":checked")){checking("hexDevHop",false);}  
    if($("#hexRui").is(":checked")){checking("hexRui",false);}  
    if($("#hexThiSea").is(":checked")){checking("hexThiSea",false);}  
    //Doctor Perks
    if($("#monAbu").is(":checked")){checking("monAbu",false);}  
    if($("#ove").is(":checked")){checking("ove",false);}  
    if($("#ovePre").is(":checked")){checking("ovePre",false);}  
    //Huntress Perks
    if($("#beaPre").is(":checked")){checking("beaPre",false);}  
    if($("#hexHunLul").is(":checked")){checking("hexHunLul",false);}  
    if($("#terImp").is(":checked")){checking("terImp",false);}  
    //Cannibal Perks
    if($("#bbq").is(":checked")){checking("bbq",false);}  
    if($("#fraDem").is(":checked")){checking("fraDem",false);}  
    if($("#knoOut").is(":checked")){checking("knoOut",false);}  
    //Nightmare Perks
    if($("#bloWar").is(":checked")){checking("bloWar",false);}  
    if($("#firUp").is(":checked")){checking("firUp",false);}  
    if($("#remMe").is(":checked")){checking("remMe",false);}  
    //Pig Perks
    if($("#makYouCho").is(":checked")){checking("makYouCho",false);}  
    if($("#scoHooHanTri").is(":checked")){checking("scoHooHanTri",false);}  
    if($("#sur").is(":checked")){checking("sur",false);}  
    //Clown Perks
    if($("#bam").is(":checked")){checking("bam",false);}  
    if($("#cou").is(":checked")){checking("cou",false);}  
    if($("#popGoWea").is(":checked")){checking("popGoWea",false);}  
    //Spirit Perks
    if($("#hexHauGro").is(":checked")){checking("hexHauGro",false);}  
    if($("#ran").is(":checked")){checking("ran",false);}  
    if($("#spiFur").is(":checked")){checking("spiFur",false);}  
    //Legion Perks
    if($("#dis").is(":checked")){checking("dis",false);}  
    if($("#iroMai").is(":checked")){checking("iroMai",false);}  
    if($("#madGri").is(":checked")){checking("madGri",false);}  
    //Plague Perks
    if($("#corInt").is(":checked")){checking("corInt",false);}  
    if($("#darDev").is(":checked")){checking("darDev",false);}  
    if($("#infFri").is(":checked")){checking("infFri",false);}  
    //Ghostface Perks
    if($("#furCha").is(":checked")){checking("furCha",false);}  
    if($("#imAllEar").is(":checked")){checking("imAllEar",false);}  
    if($("#thrTre").is(":checked")){checking("thrTre",false);}  
    //Demogorgon Perks
    if($("#cruLim").is(":checked")){checking("cruLim",false);}  
    if($("#min").is(":checked")){checking("min",false);}  
    if($("#surge").is(":checked")){checking("surge",false);}  
    //Oni Perks
    if($("#bloEch").is(":checked")){checking("bloEch",false);}  
    if($("#nem").is(":checked")){checking("nem",false);}  
    if($("#zanTac").is(":checked")){checking("zanTac",false);}  
    //Deathslinger Perks
    if($("#deaManSwi").is(":checked")){checking("deaManSwi",false);}  
    if($("#gea").is(":checked")){checking("gea",false);} 
    if($("#hexRet").is(":checked")){checking("hexRet",false);}  
    //Executioner Perks
    if($("#dea").is(":checked")){checking("dea",false);}  
    if($("#forPen").is(":checked")){checking("forPen",false);}  
    if($("#traTor").is(":checked")){checking("traTor",false);}  
    //Blight Perks
    if($("#draGri").is(":checked")){checking("draGri",false);}  
    if($("#hexBloFav").is(":checked")){checking("hexBloFav",false);}  
    if($("#hexUnd").is(":checked")){checking("hexUnd",false);}  
    //Twins Perks
    if($("#couDeGra").is(":checked")){checking("couDeGra",false);}  
    if($("#hoa").is(":checked")){checking("hoa",false);}  
    if($("#opp").is(":checked")){checking("opp",false);}  
    //Trickster Perks
    if($("#hexCroCon").is(":checked")){checking("hexCroCon",false);}  
    if($("#noWayOut").is(":checked")){checking("noWayOut",false);}  
    if($("#sta").is(":checked")){checking("sta",false);}  
    //Nemesis Perks
    if($("#eru").is(":checked")){checking("eru",false);}  
    if($("#hys").is(":checked")){checking("hys",false);}  
    if($("#letPur").is(":checked")){checking("letPur",false);}  
    //Cenobite Perks
    if($("#dead").is(":checked")){checking("dead",false);}  
    if($("#hexPla").is(":checked")){checking("hexPla",false);}  
    if($("#scoHooGifPai").is(":checked")){checking("scoHooGifPai",false);}  
    //Artist Perks
    if($("#griEmb").is(":checked")){checking("griEmb",false);}  
    if($("#hexPen").is(":checked")){checking("hexPen",false);}  
    if($("#scoHooPaiRes").is(":checked")){checking("scoHooPaiRes",false);}  
    //Onryo Perks
    if($("#calBri").is(":checked")){checking("calBri",false);}  
    if($("#merSto").is(":checked")){checking("merSto",false);}  
    if($("#scoHooFloRag").is(":checked")){checking("scoHooFloRag",false);}  
    //Dredge Perks
    if($("#darRev").is(":checked")){checking("darRev",false);}  
    if($("#diss").is(":checked")){checking("diss",false);}  
    if($("#sepTou").is(":checked")){checking("sepTou",false);}  
    //Mastermind Perks
    if($("#awaAwa").is(":checked")){checking("awaAwa",false);}  
    if($("#supAna").is(":checked")){checking("supAna",false);}  
    if($("#ter").is(":checked")){checking("ter",false);}  
    //Knight Perks
    if($("#hexFacDar").is(":checked")){checking("hexFacDar",false);}  
    if($("#hub").is(":checked")){checking("hub",false);}  
    if($("#nowHid").is(":checked")){checking("nowHid",false);}  
    //Skull Merchant Perks
    if($("#gamAfo").is(":checked")){checking("gamAfo",false);}  
    if($("#lev").is(":checked")){checking("lev",false);}  
    if($("#thw").is(":checked")){checking("thw",false);}  
    //Singularity Perks
    if($("#forHes").is(":checked")){checking("forHes",false);}  
    if($("#genLim").is(":checked")){checking("genLim",false);}  
    if($("#macLea").is(":checked")){checking("macLea",false);}  
    //Xenomorph Perks
    if($("#aliIns").is(":checked")){checking("aliIns",false);}  
    if($("#rapBru").is(":checked")){checking("rapBru",false);}  
    if($("#ultWea").is(":checked")){checking("ultWea",false);}  
    //Good Guy Perks
    if($("#batInc").is(":checked")){checking("batInc",false);}  
    if($("#friEnd").is(":checked")){checking("friEnd",false);}  
    if($("#hexTwoCanPla").is(":checked")){checking("hexTwoCanPla",false);}  
    //Unknown Perks
    if($("#unb").is(":checked")){checking("unb",false);}  
    if($("#und").is(":checked")){checking("und",false);}  
    if($("#unf").is(":checked")){checking("unf",false);}  
    //Lich Perks
    if($("#darArr").is(":checked")){checking("darArr",false);}  
    if($("#lanTou").is(":checked")){checking("lanTou",false);}  
    if($("#weaAtt").is(":checked")){checking("weaAtt",false);}  
    //Dark Lord Perks
    if($("#dom").is(":checked")){checking("dom",false);}  
    if($("#hexWreFat").is(":checked")){checking("hexWreFat",false);}  
    if($("#humGre").is(":checked")){checking("humGre",false);}  
    //Houndmaster Perks
    if($("#allShaThu").is(":checked")){checking("allShaThu",false);}  
    if($("#noQua").is(":checked")){checking("noQua",false);}  
    if($("#scoHooJagCom").is(":checked")){checking("scoHooJagCom",false);} 
    //Ghoul Perks
    if($("#hexNotButMis").is(":checked")){checking("hexNotButMis",false);}  
    if($("#forEnt").is(":checked")){checking("forEnt",false);}  
    if($("#nonAreFre").is(":checked")){checking("nonAreFre",false);} 
    //Animatronic Perks
    if($("#hay").is(":checked")){checking("hay",false);}  
    if($("#helWan").is(":checked")){checking("helWan",false);}  
    if($("#phaFea").is(":checked")){checking("phaFea",false);} 
    //Krasue Perks
    if($("#hexOveDoo").is(":checked")){checking("hexOveDoo",false);}  
    if($("#rav").is(":checked")){checking("rav",false);}  
    if($("#wanEye").is(":checked")){checking("wanEye",false);} 
    //First Perks
    if($("#hexHivMin").is(":checked")){checking("hexHivMin",false);}  
    if($("#secPro").is(":checked")){checking("secPro",false);}  
    if($("#turBacClo").is(":checked")){checking("turBacClo",false);} 
    //Slasher Perks
    if($("#hexScaToDea").is(":checked")){checking("hexScaToDea",false);}  
    if($("#ram").is(":checked")){checking("ram",false);}  
    if($("#silSha").is(":checked")){checking("silSha",false);}
    //Judgment Perks
    if($("#celWit").is(":checked")){checking("celWit",false);}  
    if($("#hexUndYouThu").is(":checked")){checking("hexUndYouThu",false);}  
    if($("#layWas").is(":checked")){checking("layWas",false);}
    //Terrifier Perks
    if($("#funBus").is(":checked")){checking("funBus",false);}  
    if($("#kilSpr").is(":checked")){checking("kilSpr",false);}  
    if($("#lau").is(":checked")){checking("lau",false);}
}
//Add-ons
function selectAllAddon(){
    if(!$("#commons").is(":checked")){checking("commons",true);}
    if(!$("#uncommons").is(":checked")){checking("uncommons",true);}
    if(!$("#rares").is(":checked")){checking("rares",true);}
    if(!$("#veryRares").is(":checked")){checking("veryRares",true);}
    if(!$("#ultraRares").is(":checked")){checking("ultraRares",true);}
}
function deselectAllAddon(){
    if($("#commons").is(":checked")){checking("commons",false);}
    if($("#uncommons").is(":checked")){checking("uncommons",false);}
    if($("#rares").is(":checked")){checking("rares",false);}
    if($("#veryRares").is(":checked")){checking("veryRares",false);}
    if($("#ultraRares").is(":checked")){checking("ultraRares",false);}
}
//Offerings
function selectAllOffering(){
    if(!$("#bloodpoints").is(":checked")){checking("bloodpoints",true);}
    if(!$("#mapMods").is(":checked")){checking("mapMods",true);}
    if(!$("#realm").is(":checked")){checking("realm",true);}
    if(!$("#secretsWards").is(":checked")){checking("secretsWards",true);}
}
function deselectAllOffering(){
    if ($("#bloodpoints").is(":checked")){checking("bloodpoints",false);}
    if ($("#mapMods").is(":checked")){checking("mapMods",false);}
    if ($("#realm").is(":checked")){checking("realm",false);}
    if ($("#secretsWards").is(":checked")){checking("secretsWards",false);}
    if ($("#allCategories").is(":checked")){checking("allCategories",false);}
    if ($("#brutality").is(":checked")){checking("brutality",false);}
    if ($("#deviousness").is(":checked")){checking("deviousness",false);}
    if ($("#hunter").is(":checked")){checking("hunter",false);}
    if ($("#sacrifice").is(":checked")){checking("sacrifice",false);}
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
    if ($("#sepShroud").is(":checked")){checking("sepShroud",false);}
    if ($("#mori").is(":checked")){checking("mori",false);}
    if ($("#wards").is(":checked")){checking("wards",false);}
    
}
//After Randomize Display Fixes
//Characters
function fixedChar(char){
    switch(char){
        case "anyChar":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Universal/RandomKiller Placeholder.png";
            document.getElementById("charName").innerHTML = "Any Killer";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Universal/Killer Any Choice Power.png";
            document.getElementById("powerName").innerHTML = "Selected Killer's Power";
            break;
        case "trapper":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Trapper/storeBackground_TR.png";
            document.getElementById("charName").innerHTML = "The Trapper";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Trapper/Bear Trap.png";
            document.getElementById("powerName").innerHTML = "Bear Trap";
            break;
        case "wraith":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Wraith/storeBackground_WR.png";
            document.getElementById("charName").innerHTML = "The Wraith";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Wraith/The Wailing Bell.png";
            document.getElementById("powerName").innerHTML = "Wailing Bell";
            break;
        case "hillbilly":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Hillbilly/storeBackground_HB.png";
            document.getElementById("charName").innerHTML = "The Hillbilly";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Hillbilly/Chainsaw.png";
            document.getElementById("powerName").innerHTML = "Chainsaw";
            break;
        case "nurse":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Nurse/storeBackground_NR.png";
            document.getElementById("charName").innerHTML = "The Nurse";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Nurse/Spencers Last Breath.png";
            document.getElementById("powerName").innerHTML = "Spencer's Last Breath";
            break;
        case "shape":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Shape/storeBackground_SH.png";
            document.getElementById("charName").innerHTML = "The Shape";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Shape/Evil Within.png";
            document.getElementById("powerName").innerHTML = "Evil Within";
            break;
        case "hag":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Hag/storeBackground_HA.png";
            document.getElementById("charName").innerHTML = "The Hag";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Hag/Blackened Catalyst.png";
            document.getElementById("powerName").innerHTML = "Blackened Catalyst";
            break;
        case "doctor":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Doctor/storeBackground_DO.png";
            document.getElementById("charName").innerHTML = "The Doctor";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Doctor/Carters Spark.png";
            document.getElementById("powerName").innerHTML = "Carter's Spark";
            break;
        case "huntress":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Huntress/storeBackground_BE.png";
            document.getElementById("charName").innerHTML = "The Huntress";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Huntress/Hunting Hatchets.png";
            document.getElementById("powerName").innerHTML = "Hunting Hatchets";
            break;
        case "cannibal":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Cannibal/storeBackground_CA.png";
            document.getElementById("charName").innerHTML = "The Cannibal";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Cannibal/Bubbas Chainsaw.png";
            document.getElementById("powerName").innerHTML = "Bubba's Chainsaw";
            break;
        case "nightmare":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Nightmare/storeBackground_SD.png";
            document.getElementById("charName").innerHTML = "The Nightmare";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Nightmare/Dream Demon.png";
            document.getElementById("powerName").innerHTML = "Dream Demon";
            break;
        case "pig":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Pig/storeBackground_FK.png";
            document.getElementById("charName").innerHTML = "The Pig";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Pig/Jigsaws Baptism.png";
            document.getElementById("powerName").innerHTML = "Jigsaw's Baptism";
            break;
        case "clown":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Clown/storeBackground_GK.png";
            document.getElementById("charName").innerHTML = "The Clown";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Clown/The Afterpiece Tonic.png";
            document.getElementById("powerName").innerHTML = "The Afterpiece Tonic";
            break;
        case "spirit":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Spirit/storeBackground_RY.png";
            document.getElementById("charName").innerHTML = "The Spirit";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Spirit/Yamaokas Haunting.png";
            document.getElementById("powerName").innerHTML = "Yamaoka's Haunting";
            break;
        case "legion":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Legion/storeBackground_KK.png";
            document.getElementById("charName").innerHTML = "The Legion";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Legion/Feral Frenzy.png";
            document.getElementById("powerName").innerHTML = "Feral Frenzy";
            break;
        case "plague":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Plague/storeBackground_MK.png";
            document.getElementById("charName").innerHTML = "The Plague";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Plague/Vile Purge.png";
            document.getElementById("powerName").innerHTML = "Vile Purge";
            break;
        case "ghostface":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Ghost Face/storeBackground_OK.png";
            document.getElementById("charName").innerHTML = "The Ghost Face";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Ghost Face/Night Shroud.png";
            document.getElementById("powerName").innerHTML = "Night Shroud";
            break;
        case "demogorgon":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Demogorgon/QK_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Demogorgon";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Demogorgon/Of the Abyss.png";
            document.getElementById("powerName").innerHTML = "Of the Abyss";
            break;
        case "oni":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Oni/SK_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Oni";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Oni/Yamaokas Wrath.png";
            document.getElementById("powerName").innerHTML = "Yamaoka's Wrath";
            break;
        case "deathslinger":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Deathslinger/UK_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Deathslinger";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Deathslinger/The Redeemer.png";
            document.getElementById("powerName").innerHTML = "The Redeemer";
            break;
        case "executioner":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Executioner/K20_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Executioner";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Executioner/Rites of Judgement.png";
            document.getElementById("powerName").innerHTML = "Rites of Judgement";
            break;
        case "blight":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Blight/K21_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Blight";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Blight/Blighted Corruption.png";
            document.getElementById("powerName").innerHTML = "Blighted Corruption";
            break;
        case "twins":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Twins/K22_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Twins";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Twins/Blood Bond.png";
            document.getElementById("powerName").innerHTML = "Blood Bond";
            break;
        case "trickster":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Trickster/K23_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Trickster";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Trickster/Showstopper.png";
            document.getElementById("powerName").innerHTML = "Showstopper";
            break;
        case "nemesis":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Nemesis/K24_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Nemesis";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Nemesis/T-Virus.png";
            document.getElementById("powerName").innerHTML = "T-Virus";
            break;
        case "cenobite":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Cenobite/K25_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Cenobite";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Cenobite/Summons of Pain.png";
            document.getElementById("powerName").innerHTML = "Summons of Pain";
            break;
        case "artist":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Artist/K26_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Artist";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Artist/Birds of Torment.png";
            document.getElementById("powerName").innerHTML = "Birds of Torment";
            break;
        case "onryo":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Onryo/K27_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Onryō";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Onryo/Deluge of Fear.png";
            document.getElementById("powerName").innerHTML = "Deluge of Fear";
            break;
        case "dredge":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Dredge/K28_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Dredge";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Dredge/Reign of Darkness.png";
            document.getElementById("powerName").innerHTML = "Reign of Darkness";
            break;
        case "mastermind":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Mastermind/K29_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Mastermind";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Mastermind/Virulent Bound.png";
            document.getElementById("powerName").innerHTML = "Virulent Bound";
            break;
        case "knight":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Knight/K30_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Knight";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Knight/Guardia Compagnia.png";
            document.getElementById("powerName").innerHTML = "Guardia Compagnia";
            break;
        case "skullMerc":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Skull Merchant/K31_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Skull Merchant";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Skull Merchant/Eyes in the Sky.png";
            document.getElementById("powerName").innerHTML = "Eyes in the Sky";
            break;
        case "singularity":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Singularity/K32_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Singularity";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Singularity/Quantum Instantiation.png";
            document.getElementById("powerName").innerHTML = "Quantum Instantiation";
            break;
        case "xenomorph":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Xenomorph/K33_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Xenomorph";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Xenomorph/Hidden Pursuit.png";
            document.getElementById("powerName").innerHTML = "Hidden Pursuit";
            break;
        case "goodGuy":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Good Guy/K34_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Good Guy";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Good Guy/Playtimes Over.png";
            document.getElementById("powerName").innerHTML = "Playtime's Over";
            break;
        case "unknown":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Unknown/K35_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Unknown";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Unknown/UVX.png";
            document.getElementById("powerName").innerHTML = "UVX";
            break;
        case "lich":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Lich/K36_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Lich";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Lich/Vile Darkness.png";
            document.getElementById("powerName").innerHTML = "Vile Darkness";
            break;
        case "darkLord":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Dark Lord/K37_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Dark Lord";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Dark Lord/Vampiric Shift.png";
            document.getElementById("powerName").innerHTML = "Vampiric Power";
            break;
        case "houndmaster":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Houndmaster/T_UI_K38_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Houndmaster";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Houndmaster/Scent of Blood.png";
            document.getElementById("powerName").innerHTML = "Scent of Blood";
            break;
        case "ghoul":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Ghoul/T_UI_K39_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Ghoul";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Ghoul/One-Eyed Terror.png";
            document.getElementById("powerName").innerHTML = "One-Eyed Terror";
            break;
        case "animatronic":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Animatronic/K40_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Animatronic";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Animatronic/Fazbears Fright.png";
            document.getElementById("powerName").innerHTML = "Fazbear's Fright";
            break;
        case "krasue":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Krasue/T_UI_K41_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Krasue";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Krasue/Unbodied Flesh.png";
            document.getElementById("powerName").innerHTML = "Unbodied Flesh";
            break;
        case "first":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/First/T_UI_K42_storeBackground.png";
            document.getElementById("charName").innerHTML = "The First";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/First/Test Subject 001.png";
            document.getElementById("powerName").innerHTML = "Test Subject #001";
            break;
        case "slasher":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Slasher/T_UI_K43_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Slasher";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Slasher/Omnipresent Evil.png";
            document.getElementById("powerName").innerHTML = "Omnipresent Evil";
            break;
        case "judgment":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Judgment/T_UI_K44_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Judgment";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Judgment/Will of the Gods.png";
            document.getElementById("powerName").innerHTML = "Will of the Gods";
            break;
        case "terrifier":
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Terrifier/T_UI_K45_storeBackground.png";
            document.getElementById("charName").innerHTML = "The Terrifier";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Terrifier/Bag of Toys.png";
            document.getElementById("powerName").innerHTML = "Bag of Toys";
            break;
        default:
            document.getElementById("charImg").src = "DBD Website/Killer/Characters/Universal/RandomKiller Placeholder.png";
            document.getElementById("charName").innerHTML = "Any Killer (Defaulted)";
            document.getElementById("powerImg").src = "DBD Website/Killer/Powers/Universal/Killer Any Choice Power.png";
            document.getElementById("powerName").innerHTML = "Selected Killer's Power (Defaulted)";
    }
}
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
    for (let i = 0;i < 4;i++){
        switch(perks[i]){
        //Any Choice Perks Start 
            case "anyCho":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Killer Any Choice Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Any Choice";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = "Choose any Perk that you want in this slot";
                break;
        //No Choice Perks Start
            case "noCho":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Killer No Choice Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No Choice";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "20pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = "Lose any Perk from this slot";
                break;
        //Universal Perks Start
            case "bitMur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Bitter Murmur.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bitter Murmur";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is completed, <i>Bitter Murmur</i> triggers its primary effect:
                <ul><li>The <b>Auras</b> of any Survivors within 20 metres of that Generator are revealed to you for 10 seconds</li></ul>
                Once the last Generator is completed, <i>Bitter Murmur</i> triggers its secondary effect:
                <ul><li>The <b>Auras</b> of all Survivors are revealed to you for 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds</li></ul>`;
                break;
            case "dee":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Deerstalker.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deerstalker";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor <b>reads your Aura</b>, <i>Deerstalker</i> activates for the <b>same duration as their Aura-reading action</b>:
                <ul><li>The <b>Aura of that Survivor</b> is revealed to you</li></ul>
                Furthermore, the following effect triggers automatically every 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <ul><li><b>Your Aura</b> is revealed for <b>4 seconds</b> to the Survivor with <b>currently the lowest cumulative Chase time</b></li></ul>`;
                break;
            case "dist":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Distressing.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Distressing";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "19pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Survivors within your Terror Radius</b> repair 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b>% slower.<br><br>
                Permanently increases your <b>Terror Radius</b> by <b>30</b> %`;
                break;
            case "hexNoOneEscDea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Hex_No One Escapes Death.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: No One Escapes Death";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once the Exit Gates are powered, if there is still a Dull Totem remaining in the environment, <i>Hex: No One Escapes Death</i> activates and lights it:
                <ul><li>Grants a 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b>% 
                <b>Haste</b> Status Effect.</li>
                <li>Causes all Survivors to suffer from the <b>Exposed</b> Status Effect.</li></ul>
                Once the Status Effect is revealed to Survivors, <i>Hex: No One Escapes Death</i> triggers the following effect:
                <dl><li>The <b>Aura</b> of its Hex Totem is revealed to all Survivors with 4 metres.</li>
                <dd>- This range gradually expands to 24 metres over the course of 30 seconds.</dd></dl>
                <i>Hex: No One Escapes Death</i> remains inactive if no Dull Totems are available.`;
                break;
            case "hexThrHun":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Hex_Thrill of the Hunt.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Thrill of the Hunt";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>first time you hook a Survivor</b>, a <b>Dull Totem ignites</b>.<br><br>
                When you <b>hook a Survivor</b>, <b>block all Hex Totems</b> for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds for <b>each lit Hex Totem</b>`;
                break;
            case "ins":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Insidious.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Insidious";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After standing still for <b>2</b> seconds, <i>Insidous</i> activates:
                <ul><li>Grants the <b>Undetectable</b> Status Effect for as long as you remain stationary.</li>
                <li>Whenever you act, this ends after 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> seconds</li></ul>`;
                break;
            case "iroGra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Iron Grasp.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Iron Grasp";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are carrying a Survivor, the following effects apply: 
                <ul><li>Reduces the strength of the Wiggle effects, causing involuntary strafing, by 75%.</li>
                <li>Increases the maximum Wiggle duration by 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">11</b>/
                <b style="color: #ac3ee3;">12</b>%</li></ul>`;
                break;
            case "scoHooMonShr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Scourge Hook_Monstrous Shrine.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Monstrous Shrine";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <b>4 random Hooks</b>, as well as the <b>4 Basement Hooks</b>, are changed into <b>Scourge Hooks</b>: 
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in white.</li></ul>
                Whenever a Survivor is hooked onto a <b>Scourge Hook</b>, the following effect applies when you are farther than 24 metres from the hooked Survivor:
                <ul><li>Generators not being repaired regress at <b>200% speed</b>.</li>
                <li>When the <b>Survivor is no longer hooked</b> this effect ends in 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds.</li></ul>`;
                break;
            case "shaHop":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Shattered Hope.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Shattered Hope";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Instead of snuffing <b>Boon Totems</b> you destroy them.<br><br> 
                Whenever a Totem is blessed, cleansed or destroyed: 
                <ul><li><b>Dull and Hex Totems are blocked</b> for 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds.</li>
                <li>You see the <b>Auras of Boon Totems</b> for 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds.</li></ul>`;
                break;
            case "sloBut":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Sloppy Butcher.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Sloppy Butcher";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Wounds inflicted by <b>Basic Attacks</b> cause Survivors to suffer from the <b>Haemorrhage</b> and <b>Mangled</b> Status Effects for 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">80</b>/
                <b style="color: #ac3ee3;">90</b> seconds.
                <ul><li>Increases the Bleeding frequency of injured Survivors by
                <b style="color: #e8c252;">50</b>/
                <b style="color: #199b1e;">75</b>/
                <b style="color: #ac3ee3;">100</b>% for the same duration.</li></ul>
                Increases the Regression rate at which partial Healing Progression is lost because of <b>Haemorrhage</b> by +25 %.`;
                break;
            case "spiFroSha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Spies from the Shadows.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Spies from the Shadows";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are within 
                <b style="color: #e8c252;">36</b>/
                <b style="color: #199b1e;">38</b>/
                <b style="color: #ac3ee3;">40</b> metres of a Crow that was startled by a nearby Survivor, you are alerted with a <b>Loud Noise Notification</b>.<br><br>
                <i>Spies from the Shadows</i> has a cool-down of <b>3 seconds</b> between alerts.`;
                break;
            case "unr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Unrelenting.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Unrelenting";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Reduces the Cooldown of missed <b>Basic Attacks</b> by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b>%.<br><br>
                Reduces the Cooldown of successful <b>Basic Attacks</b> by <b>10</b> %`;
                break;
            case "whi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Whispers.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Whispers";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever at least one Survivor is within 
                <b style="color: #e8c252;">28</b>/
                <b style="color: #199b1e;">26</b>/
                <b style="color: #ac3ee3;">24</b> metres of your location, you hear the sporadic whispers of the Entity.<br><br>
                While outside of 
                <b style="color: #e8c252;">28</b>/
                <b style="color: #199b1e;">26</b>/
                <b style="color: #ac3ee3;">24</b> metres of at least one Survivor, you gain <b>7% Haste</b> Status Effect`;
                break;
    //Unique Killer Perks Start

        //Trapper Perks
            case "agi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trapper/Agitation.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Agitation";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While carrying a Survivor, <i>Agitation</i> activates:
                <ul><li>Increases your Carrying speed by 
                <b style="color: #e8c252;">14</b>/
                <b style="color: #199b1e;">16</b>/
                <b style="color: #ac3ee3;">18</b> %</li>
                <li>Increases your <b>Terror Radius</b> by <b>+12 metres</b>.</li></ul>`;
                break;
            case "bruStr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trapper/Brutal Strength.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Brutal Strength";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While performing the Break or Damage action on Breakable Walls, Pallets, or Generators, <i>Brutal Strength</i> triggers its effect:
                <ul><li>Increases the Action speed by 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">20</b> %</li></ul>`;
                break;
            case "unnPre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trapper/Unnerving Presence.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Unnerving Presence";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While inside your <b>Terror Radius</b>, Survivors performing Repairing or Healing actions suffer from the following effects:
                <ul><li>Increases the chances of triggering a Skill Check by <b>+10%</b>.</li>
                <li>Reduces the Success zone of those Skill Checks by 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> %</li></ul>`;
                break;
        //Wraith Perks
            case "blo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Wraith/Bloodhound.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bloodhound";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Bloodhound</i> causes the following effects:
                <ul><li><b>Pools of Blood</b> left by injured Survivors appear in <b>bright red</b></li>
                <li>Extends their lifetime by 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds</li></ul>`;
                break;
            case "pre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Wraith/Predator.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Predator";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you lose a Survivor in a Chase, <i>Predator</i> triggers its effect:
                <ul><li>Their <b>Aura</b> is revealed to you for <b>4 seconds</b></li></ul>
                <i>Predator</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds.`;
                break;
            case "sha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Wraith/Shadowborn.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Shadowborn";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are blinded by any means, <i>Shadowborn</i> triggers its effect:
                <ul><li>Grants a 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> % <b>Haste</b> Status Effect for <b>10 seconds</b></li></ul>`;
                break;
        //Hillbilly Perks
            case "end":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hillbilly/Enduring.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Enduring";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Reduces the duration of Pallet Stuns by 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">50</b> %<br><br>
                <i>Enduring</i> has no effect while carrying a Survivor.`;
                break;
            case "lig":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hillbilly/Lightborn.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lightborn";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of Survivors attempting to blind you by any means are revealed to you for
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds<br><br>
                Grants immunity from being blinded from <b>Flashlights</b>, <b>Firecrackers</b>, <b>Flash Grenades</b>, and <b><i>Blast Mine</i></b>`;
                break;
            case "tin":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hillbilly/Tinkerer.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Tinkerer";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is repaired to <b>70%</b>, you benefit from the following effects:
                <ul><li>Triggers a <b>Loud Noise Notification</b> for that Generator, revealing its location</li>
                <li>Grants the <b>Undetectable</b> Status Effect for the next 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">16</b> seconds</li></ul>
                <i>Tinkerer</i> can only trigger once per Generator per Trial.`;
                break;
        //Nurse Perks
            case "nurCal":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nurse/A Nurses Calling.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "A Nurse's Calling";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "19pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of Survivors who are healing or being healed are revealed to you within 
                <b style="color: #e8c252;">28</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">32</b> metres <br><br>
                Does not affect Survivors that are in the <b>Dying State</b>`;
                break;
            case "str":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nurse/Stridor.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Stridor";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the volume of <b>Grunts of Pain</b> of injured Survivors by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">50</b> %<br><br>
                Increases the volume of regular breathing of Survivors by 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> %`;
                break;
            case "tha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nurse/Thanatophobia.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Thanatophobia";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each injured, dying, or hooked Survivor afflicts Survivors with a stackable 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">1.5</b>/
                <b style="color: #ac3ee3;">2</b> % Action Speed penalty to Repairing, Sabotaging, and Cleansing, up to a maximum of 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">8</b> %<br><br>
                Increases the Action Speed penalty by a further <b>12%</b>, if there are 4 Survivors, who are either injured, dying, or hooked at the same time `;
                break;
        //Shape Perks
            case "dyiLig":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Shape/Dying Light.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dying Light";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time you hook a Survivor other than your <b>Obsession</b>, you gain <b>+1 Token</b>:
                <ul><li>For as long as the <b>Obsession</b> is alive, all other Survivors suffer from a stackable 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">2.5</b>/
                <b style="color: #ac3ee3;">3</b> % per Token Action Speed penalty to Repairing, Healing, and Sabotaging, up to a maximum of 
                <b style="color: #e8c252;">22</b>/
                <b style="color: #199b1e;">27.5</b>/
                <b style="color: #ac3ee3;">33</b> % or <b>11 Tokens</b></li>
                <li>The <b>Obsession</b> is unaffected by this penalty and instead granted a permanent <b>+33%</b> Action Speed bonus to Unhooking and Healing other Survivors</li></ul>`;
                break;
            case "plaWitYouFoo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Shape/Play with Your Food.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Play with Your Food";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time you chase your <b>Obsession</b> and let them escape, <i>Play with Your Food</i> gains <b>+1 Token</b>, up to a maximum of <b>3 Tokens</b>
                <ul><li>Grants a stackable 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> % <b>Haste</b> Status Effect per Token, up to a maximum of
                <b style="color: #e8c252;">9</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">15</b> %</li></ul>
                Performing <b>Basic Attacks</b>, or <b>Special Attacks</b> that can damage Survivors, consumes <b>-1 Token</b><br><br>
                <i>Play with Your Food</i> has a cooldown of <b>10 seconds</b> on Token-accumulation`;
                break;
            case "savBesLas":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Shape/Save the Best for Last.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Save the Best for Last";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hit a Survivor other than your <b>Obsession</b> with a <b>Basic Attack</b>, <i>Save the Best for Last</i> gains <b>+1 Token</b>, up to a maximum of 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> Tokens:
                <ul><li>Grants a stackable <b>-5%</b> Cooldown reduction on <b>successful Basic Attacks</b> per Token, up to a maximum of
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> %</li></ul>
                Whenever you hit your <b>Obsession</b> with a <b>Basic or Special Attack</b>, <i>Save the Best for Last</i> loses <b>-2 Tokens</b>
                <ul><li>When the <b>Obsession</b> is sacrificed or killed, <i>Save the Best for Last</i> freezes its current Token count</li></ul>`;
                break;
        //Hag Perks
            case "hexDevHop":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hag/Hex_Devour Hope.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Devour Hope";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor is rescued from a Hook while you are at least <b>24 metres</b> away, <i>Hex: Devour Hope</i> is granted <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b>:
                <ul><li><b>2 Tokens:</b> Grants a 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> % <b>Haste</b> Status Effect for <b>10 seconds <i>after</i> 10 seconds</b> of having hooked a Survivor.</li>
                <li><b>3 Tokens:</b> Causes all Survivors to suffer from a permanent <b>Exposed</b> Status Effect.</li>
                <li><b>5 Tokens:</b> Grants the ability to <b>kill all Survivors by your own hand</b>.</li></ul>`;
                break;
            case "hexRui":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hag/Hex_Ruin.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Ruin";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is not being repaired by a Survivor, it will immediately and automatically regress its Repair progress at 
                <b style="color: #e8c252;">100</b>/
                <b style="color: #199b1e;">125</b>/
                <b style="color: #ac3ee3;">150</b> % of the normal Regression speed`;
                break;
            case "hexThiSea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Hag/Hex_The Third Seal.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: The Third Seal";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The last 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> Survivors you hit with a <b>Basic or Special Attack</b> suffer permanently from the <b>Blindness</b> Status Effect`;
                break;
        //Doctor Perks
            case "monAbu":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Doctor/Monitor and Abuse.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Monitor & Abuse";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>are in a Chase with a Survivor</b>, the following effect applies: 
                <ul><li>Increases your <b>Terror Radius</b> 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">10</b>/
                <b style="color: #ac3ee3;">15</b> %.</li></ul>
                Whenever you are <b>not in a Chase with a Survivor</b>, the following effect applies:
                <ul><li>Reduces your <b>Terror Radius</b> by 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> %</li></ul>`;
                break;
            case "ove":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Doctor/Overcharge.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Overcharge";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator applies <i>Overcharge</i>:
                <dl><li>The next Survivor interacting with that Generator is faced with a difficult Skill Check</li>
                <dd>- Failing that Skill Check instantly regresses the Generator by 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> % of its maximum possible Progression in addition to the default Progression penalty.</dd></dl>
                After <i>Overcharge</i> is applied to a Generator, the following effect also applies:
                <ul><li>Increases the Regression speed from <b>85%</b> to <b>130%</b> of its default value over the next <b>30 seconds</b></li></ul>`;
                break;
            case "ovePre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Doctor/Overwhelming Presence.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Overwhelming Presence";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor starts using an <b>Item within 32 metres of your location</b>, <i>Overwhelming Presence</i> triggers its primary effect:
                <li>Inflicts the <b>Exhausted Status Effect</b> for <b>15 seconds</b>.</li><br>
                Whenever a <b>Survivor within 32 metres of your location becomes Exhausted by any means</b>, <i>Overwhelming Presence</i> triggers its secondary effect:
                <li>The <b>Aura of whichever Exhausted Survivor is closest</b> to your location is revealed to you for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds.</li>
                <i>Overwhelming Presence</i> has a cooldown of <b>25 seconds</b>.`;
                break;
        //Huntress Perks
            case "beaPre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Huntress/Beast of Prey.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Beast of Prey";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Grants the <b>Undetectable</b> Status Effect for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> seconds upon triggering the <b>Bloodlust</b> Status Effect`;
                break;
            case "hexHunLul":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Huntress/Hex_Huntress Lullaby.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Huntress Lullaby";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases the default Progression penalty incurred by Failed Skill Checks by
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">6</b> %
                <ul><li>This only affects Healing and Repairing actions.</li></ul>
                Whenever a Survivor is hooked, <i>Hex: Huntress Lullaby</i> grows in power and gains <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b>:
                <dl><li>Increasingly shortens the time between an affected incoming Skill Check appearing and triggering its audio cue beforehand:</li>
                <dd>- <b>1 Token: -14%</b></dd>
                <dd>- <b>2 Tokens: -28%</b></dd>
                <dd>- <b>3 Tokens: -42%</b></dd>
                <dd>- <b>4 Tokens: -56%</b></dd>
                <dd>- <b>5 Tokens: Suppresses the audio cue altogether</b></dd></dl>`;
                break;
            case "terImp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Huntress/Territorial Imperative.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Territorial Imperative";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are farther than <b>24 metres</b> from the Basement while a Survivor enters it, <i>Territorial Imperative</i> activates: 
                <ul><li>The <b>Aura</b> of that Survivor is revealed to you for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds </li></ul>
                <i>Territorial Imperative</i> has a cooldown of <b>45 seconds</b>.`;
                break;
        //Cannibal Perks
            case "bbq":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cannibal/Barbecue and Chilli.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Barbecue & Chilli";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After hooking a Survivor, all Survivors who are at least 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> metres away from that Hook have their <b>Aura</b> revealed to you for <b>5 seconds</b>`;
                break;
            case "fraDem":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cannibal/Franklins Demise.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Franklin's Demise";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Survivors hit with your vicious <b>Basic Attack drop any equipped Item</b> on impact:
                <li>The <b>Auras</b> of <b>dropped Items</b> are revealed to you within 
                <b style="color: #e8c252;">32</b>/
                <b style="color: #199b1e;">48</b>/
                <b style="color: #ac3ee3;">64</b> metres</li>`;
                break;
            case "knoOut":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cannibal/Knock Out.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Knock Out";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor moves farther than <b>10 metres</b> from a Pallet within <b>6 seconds</b> of dropping it, <i>Knock Out</i> triggers its effect:
                <ul><li>Causes them to suffer from a <b>-20% Hindered</b> Status Effect for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds</li></ul>
                <i>Knock Out</i> ends early if the <b>Pallet</b> is broken`;
                break;
        //Nightmare Perks
            case "bloWar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nightmare/Blood Warden.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Blood Warden";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `As soon as at least one Exit Gate is opened, <i>Blood Warden</i> activates:
                <ul><li>The <b>Auras</b> of Survivors are revealed to you, whenever they are inside the Exit Gate</li></ul>
                Once per Trial, hooking a Survivor while <i>Blood Warden</i> is active calls upon The Entity to trigger the following effect:
                <ul><li>Blocks all opened Exit Gates for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds, preventing any remaining Survivor from leaving the Trial through them.</li></ul>`;
                break;
            case "firUp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nightmare/Fire Up.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Fire Up";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For each completed Generator, <i>Fire Up</i> gains <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b>:
                <dl><li>Increases the Action speeds for the following interactions by a stackable 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> % per <b>Token</b>, up to a maximum of 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> %:</li>
                <dd>- Picking up and dropping Survivors</dd>
                <dd>- Breaking Breakable Walls and dropped Pallets</dd>
                <dd>- Damaging Generators</dd>
                <dd>- Vaulting Windows</dd></dl>`;
                break;
            case "remMe":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nightmare/Remember Me.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Remember Me";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the <b>Obsession</b> loses a Health State by any means, <i>Remember Me</i> gains <b>+1 Token</b>, up to a maximum of 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> <b>Tokens:</b>
                <dl><li>Increases the Opening time of the Exit Gates by a stackable <b>+6 seconds</b> per <b>Token</b>, up to a maximum of
                <b style="color: #e8c252;">18</b>/
                <b style="color: #199b1e;">24</b>/
                <b style="color: #ac3ee3;">30</b> seconds</li>
                <dd>- The <b>Obsession</b> is exempt from this penalty</dd></dl>`;
                break;
        //Pig Perks
            case "makYouCho":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Pig/Make Your Choice.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Make Your Choice";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor is rescued from a Hook, while you are farther than <b>32 metres</b> away, <i>Make Your Choice</i> activates:
                <ul><li>Causes the unhooking Survivor to scream and reveal their location to you</li>
                <li>Causes them to suffer from the <b>Exposed</b> Status Effect for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li></ul>
                <i>Make Your Choice</i> has a cooldown of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds`;
                break;
            case "scoHooHanTri":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Pig/Scourge Hook_Hangmans Trick.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Hangman's Trick";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, 4 random Hooks are changed into <b>Scourge Hooks</b>:
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in <b>white</b></li>
                <li>Receive a <b>Loud Noise Notification</b>, whenever a Survivor starts sabotaging a Hook</li>
                <li>While carrying a Survivor, the <b>Auras</b> of all Survivors within 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">16</b> metres of a <b>Scourge Hook</b> are revealed to you</li></ul>`;
                break;
            case "sur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Pig/Surveillance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Surveillance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of regressing Generators are highlighted in <b>white</b>
                <ul><li>If the Regression progress is interrupted on a Generator, its <b>Aura</b> will be highlighted in <b>yellow</b> for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">16</b> seconds</li></ul>
                <i>Surveillance</i> increases the audible range of Survivors' Generator-repairing noises by <b>8 metres</b>`;
                break;
        //Clown Perks
            case "bam":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Clown/Bamboozle.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Bamboozle";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After vaulting a Window, <i>Bamboozle</i> calls upon The Entity to block that Window for the next 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">16</b> seconds
                <ul><li>Blocked Windows cannot be vaulted by Survivors</li>
                <li>Increases your general Vaulting speed by 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">10</b>/
                <b style="color: #ac3ee3;">15</b> %</li></ul>
                <i>Bamboozle</i> only blocks one Window at a time and does not apply either of its effects to vaulting Pallets`;
                break;
            case "cou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Clown/Coulrophobia.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Coulrophobia";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For all Survivors within your <b>Terror Radius</b>, the following effects apply:
                <ul><li>Reduces their Healing speed by 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> %</li>
                <li>Increases the Rotation speed of Healing Skill Checks by <b>+50%</b></li></ul>`;
                break;
            case "popGoWea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Clown/Pop Goes the Weasel.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Pop Goes the Weasel";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After hooking a Survivor, <i>Pop Goes the Weasel</i> activates for 
                <b style="color: #e8c252;">35</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">45</b> seconds<br>
                Perform the Damage Generator action while <i>Pop Goes the Weasel</i> is active to benefit from the following effect:
                <ul><li>Instantly regresses the damaged Generator by <b>-15%</b> of its total Progression</li></ul>
                <i>Pop Goes the Weasel</i> deactivates after the Generator is damaged or once the timer runs out`;
                break;
        //Spirit Perks
            case "hexHauGro":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Spirit/Hex_Haunted Ground.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Haunted Ground";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <i>Hex: Haunted Ground</i> spawns <b>2 Hex Totems</b> in the environment.<br>
                When either <b>Hex Totem</b> is blessed or cleansed by a Survivor, the following effects apply:
                <ul><li>Causes all Survivors to suffer from the <b>Exposed</b> Status Effect for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <li>Transforms the <b>second Hex Totem</b> into a Dull Totem</li></ul>`;
                break;
            case "ran":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Spirit/Rancor.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Rancor";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time a Generator is completed, the following effects apply:
                <ul><li>Your <b>Aura</b> is revealed to the <b>Obsession</b> for
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">3</b> seconds</li>
                <li>The location of all Survivors are revealed to you for <b>3 seconds</b></li></ul>
                Once the Exit Gates are powered, the following effects apply for the remainder of the Trial:
                <ul><li>The <b>Obsession</b> suffers from the <b>Exposed</b> Status Effect</li>
                <li>Grants the ability to <b>kill the Obsession</b> by your own hand</li></ul>`;
                break;
            case "spiFur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Spirit/Spirit Fury.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Spirit Fury";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After manually breaking a dropped Pallet by any means for a total of 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">2</b> times, <i>Spirit Fury</i> activates:
                <dl><li>Causes The Entity to instantly break the next Pallet used to stun you.</li>
                <dd>- The normal Stun penalty applies afterwards, unless it is mitigated by other effects.</dd></dl>
                <i>Spirit Fury</i> deactivates after use`;
                break;
        //Legion Perks
            case "dis":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Legion/Discordance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Discordance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Any Generator within a range of 
                <b style="color: #e8c252;">64</b>/
                <b style="color: #199b1e;">96</b>/
                <b style="color: #ac3ee3;">128</b> metres that is being repaired by <b>2 or more Survivors</b> is marked by a <b>yellow Aura</b>
                <ul><li>When the Generator is first highlighted, <i>Discordance</i> triggers a <b>Loud Noise Notification</b> on the Generator</li>
                <li>After the Generator is no longer within range or is being repaired by just <b>1 Survivor</b>, the highlighted <b>Aura</b> will linger for another <b>4 seconds</b></li></ul>`;
                break;
            case "iroMai":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Legion/Iron Maiden.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Iron Maiden";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Iron Maiden</i> increases your Locker Search speed by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">50</b> %.<br>
                Survivors who exit a Locker suffer from the following afflictions:
                <ul><li>Scream and reveal their location to you for <b>4 seconds</b></li>
                <li>Suffer from the <b>Exposed</b> Status Effect for <b>30 seconds</b></li></ul>`;
                break;
            case "madGri":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Legion/Mad Grit.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Mad Grit";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are carrying a Survivor, <i>Mad Grit</i> activates:
                <ul><li>Removes the Cooldown of <b>missed Basic Attacks</b></li>
                <li>Pauses the Wiggle Progression of the carried Survivor for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> seconds each time you successfully hit another Survivor</li></ul>`;
                break;
        //Plague Perks
            case "corInt":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Plague/Corrupt Intervention.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Corrupt Intervention";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, the 3 Generators located farthest from you are blocked by The Entity for 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">100</b>/
                <b style="color: #ac3ee3;">120</b> seconds<br><br>
                <i>Corrupt Intervention</i> deactivates prematurely once the first Survivor is put into the Dying State`;
                break;
            case "darDev":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Plague/Dark Devotion.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dark Devotion";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever the <b>Obsession</b> loses a Health State by any means and thus enters the Injured State, <i>Dark Devotion</i> activates:
                <ul><li>Your <b>Terror Radius</b> transfers to the <b>Obsession</b> for 
                <b style="color: #e8c252;">35</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">45</b> seconds, and its radius is set to <b>40 metres</b></li>
                <li>Grants the <b>Undetectable</b> Status Effect for the same duration</li></ul>
                The <b>Obsession</b> with your transferred <b>Terror Radius</b> is also considered to be '<b>inside the Terror Radius</b>' for other purposes`;
                break;
            case "infFri":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Plague/Infectious Fright.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Infectious Fright";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor is put into the Dying State by any means, all other Survivors within your <b>Terror Radius</b> will scream and reveal their current location to you for
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds`;
                break;
        //Ghostface Perks
            case "furCha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghost Face/Furtive Chase.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Furtive Chase";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.1pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time you hook your <b>Obsession</b>, you benefit from the following effects for 
                <b style="color: #e8c252;">14</b>/
                <b style="color: #199b1e;">16</b>/
                <b style="color: #ac3ee3;">18</b> seconds:
                <ul><li>Grants the <b>Undetectable</b> Status Effect</li>
                <li>Grants a <b>+10% Haste</b> Status Effect</li></ul>
                Whenever the <b>Obsession</b> is rescued from a Hook, their rescuer will become the new <b>Obsession</b>`;
                break;
            case "imAllEar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghost Face/Im All Ears.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "I'm All Ears";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor performs a Rushed Vault action within <b>48 metres</b> of your location, you benefit from the following effect: 
                <ul><li>The <b>Aura</b> of the Survivor is revealed to you for <b>8 seconds</b></li></ul>
                <i>I'm All Ears</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "thrTre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghost Face/Thrilling Tremors.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Thrilling Tremors";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After picking up a Survivor, all Generators not currently being repaired by Survivors are blocked by The Entity for the next <b>16 seconds</b> 
                <ul><li>The <b>Auras</b> of blocked Generators are highlighted to you in <b>white</b></li></ul>
                <i>Thrilling Tremors</i> has a cooldown of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
        //Demogorgon Perks
            case "cruLim":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Demogorgon/Cruel Limits.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Cruel Limits";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is completed, <i>Cruel Limits</i> activates:
                <ul><li>Blocks every Vault location on the Map for all Survivors for the next 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds</li>
                <li>The <b>Auras</b> of the blocked Vault locations are highlighted to you in <b>yellow</b></li></ul>`;
                break;
            case "min":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Demogorgon/Mindbreaker.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Mindbreaker";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `All Survivors repairing a Generator suffer from the following afflictions:
                <dl><li>Incurs the <b>Blindness</b> and <b>Exhausted</b> Status Effects for the duration of the Repair action</li>
                <dd>- If a Survivor was already suffering from <b>Exhausted</b> prior to <i>Mindbreaker</i> affecting them, the Status Effect's timer will be paused and not recover for the duration of the Repair action</dd>
                <dd>- Both Status Effects linger for another 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds after a Survivor stops repairing</dd></ul>`;
                break;
            case "surge":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Demogorgon/Surge.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Surge";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you put a Survivor into the Dying State with your <b>Basic Attack</b>, <i>Surge</i> triggers its effect:
                <ul><li>Causes all Generators within <b>32 metres</b> of your location to instantly explode and start regressing</li>
                <li>Instantly regresses all affected Generators by 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> %</li></ul>`;
                break;
        //Oni Perks
            case "bloEch":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Oni/Blood Echo.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Blood Echo";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hook a Survivor, all other injured Survivors suffer from the <b>Exhausted</b> and <b>Haemorrhage</b> Status Effects for
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "nem":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Oni/Nemesis.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Nemesis";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor other than your <b>Obsession</b> blinds you by any means or stuns you with a Pallet or a Locker, <i>Nemesis</i> triggers its primary effect:
                <ul><li>Causes that Survivor to become your current <b>Obsession</b></li></ul>
                Whenever your <b>Obsession</b> switches to a different Survivor by any means, <i>Nemesis</i> triggers its secondary effects:
                <ul><li>Causes that Survivor to suffer from the <b>Oblivious</b> Status Effect for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <li>Their <b>Aura</b> is revealed to you for <b>8 seconds</b></li></ul>`;
                break;
            case "zanTac":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Oni/Zanshin Tactics.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Zanshin Tactics";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The Auras of Pallets and Windows are revealed to you within 32 metres<br>><br>
                Whenever a Survivor drops a Pallet, their Aura is revealed to you for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds`;
                break;
        //Deathslinger Perks
            case "deaManSwi":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Deathslinger/Dead Mans Switch.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dead Man's Switch";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After hooking a Survivor, <i>Dead Man's Switch</i> activates:
                <ul><li>Blocks the first Generator any Survivor stops repairing after <b>2</b> seconds for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> seconds</li>
                <li>The Blocked Generator is highlighted to you in <b>white</b></li></ul>
                <i>Dead Man's Switch</i> cannot activate if its effect is still active from a previous activation`;
                break;
            case "gea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Deathslinger/Gearhead.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Gearhead";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After a Survivor loses a Health State, <i>Gearhead</i> activates for <b>30 seconds</b>:
                <ul><li>While <i>Gearhead</i> is active, a Survivor succeeding a Good Skill Check while repairing reveals their <b>Aura</b> to you for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> seconds</li></ul>`;
                break;
            case "hexRet":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Deathslinger/Hex_Retribution.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Retribution";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor blesses or cleanses a Totem, the following effects apply:
                <ul><li>Causes that Survivor to suffer from the <b>Oblivious</b> Status Effect for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li>
                <li>The <b>Auras</b> of all Survivors are revealed to you for <b>20 seconds<b> after completing the interaction</li></ul>`;
                break;
        //Executioner Perks
            case "dea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Executioner/Deathbound.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deathbound";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor finishes healing another Survivor for the equivalent of 1 Health State, <i>Deathbound</i> activates:
                <ul><li>Causes the Healer to scream and reveal their location</li>
                <li>Causes the Healer to suffer from the <b>Oblivious</b> Status Effect whenever they are farther than 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">4</b> metres from the other Survivor</li></ul>
                <i>Deathbound</i> deactivates after the Healer loses a Health State`;
                break;
            case "forPen":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Executioner/Forced Penance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Forced Penance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "18pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Survivors who take a Protection Hit suffer from the <b>Broken</b> Status Effect for the next 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">80</b> seconds`;
                break;
            case "traTor":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Executioner/Trail of Torment.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Trail of Torment";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator activates <i>Trail of Torment</i>:
                <ul><li>Grants the <b>Undetectable</b> Status Effect until the Generator stops regressing</li>
                <li>The <b>Aura</b> of the damaged Generator is revealed to all Survivors in <b>yellow</b></li></ul>
                <i>Trail of Torment</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
        //Blight Perks
            case "draGri":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Blight/Dragons Grip.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dragon's Grip";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator activates <i>Dragon's Grip</i> for the next <b>30 seconds</b>:
                <ul><li>The first Survivor interacting with the damaged Generator will scream, revealing their location for <b>4 seconds</b>, and suffer from the <b>Exposed</b> Status Effect for <b>60 seconds</b></li></ul>
                <i>Dragon's Grip</i> has a cooldown of 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "hexBloFav":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Blight/Hex_Blood Favour.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Blood Favour";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a <b>healthy Survivor</b> becomes <b>injured by your Basic Attack</b>, <i>Hex: Blood Favour</i> triggers its effect:
                <dl><li>Blocks all upright Pallets within <b>32</b> metres of that Survivor's location at the time for 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b> seconds</li>
                <dd>- Blocked Pallets cannot be dropped</dd></dl>`;
                break;
            case "hexUnd":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Blight/Hex_Undying.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Undying";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>Auras</b> of Survivors within 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">4</b> metres of any <b>Dull Totem</b> are revealed to you
                <ul><li>When another Perk's Hex Totem is cleansed or blessed, its Hex is transferred to the <i>Hex: Undying</i> Totem, including any accumulated Tokens, disabling <i>Hex: Undying</i> instead</li></ul>`;
                break;
        //Twins Perks
            case "couDeGra":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Twins/Coup de Grace.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Coup de Grâce";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is completed, <i>Coup de Grâce</i> gains <b>+2 Tokens</b>, up to a maximum of <b>10 Tokens</b> per Trial:
                <ul><li>Increases the range of your next <b>Lunge Attack</b> by 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">75</b>/
                <b style="color: #ac3ee3;">80</b> %, while consuming <b>-1 Token</b></li></ul>
                <i>Coup de Grâce</i> can only hold a maximum of <b>5 Tokens</b> at a time`;
                break;
            case "hoa":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Twins/Hoarder.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hoarder";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<i>Hoarder</i> triggers a <b>Loud Noise Notification</b> for <b>4 seconds</b>, whenever a Survivor performs any of the following actions within 
                <b style="color: #e8c252;">32</b>/
                <b style="color: #199b1e;">48</b>/
                <b style="color: #ac3ee3;">64</b> metres of your location:
                <ul><li>Unlocks a Chest</li>
                <li>Picks up any Item</li></ul>
                <i>Hoarder</i> spawns <b>2 additional Chests</b> in the Trial`;
                break;
            case "opp":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Twins/Oppression.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Oppression";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator activates <i>Oppression</i>:
                <ul><li>Causes up to <b>4 additional Generators</b> to also start regressing</li>
                <li>Triggers a difficult Skill Check for all Survivors currently repairing an <b>affected Generator</b></li></ul>
                <i>Oppression</i> has a cooldown of 
                <b style="color: #e8c252;">45</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">35</b> seconds`;
                break;
        //Trickster Perks
            case "hexCroCon":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trickster/Hex_Crowd Control.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Crowd Control";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever any Survivor performs a Rushed action to vault a <b>Window</b>, <i>Hex: Crowd Control</i> activates on a <b>random Totem</b> andtriggers its effect:
                <ul><li>Blocks that <b>Window</b> for all Survivors</li>
                <li>Increases <b>basic-vault</b> speed of <b>blocked Windows</b> by <b>15%</b></li>
                <li>Reveals <b>Auras</b> of <b>blocked Windows</b> to you within <b>24</b> metres</li></ul>
                <i>Hex: Crowd Control</i> has a limit of 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> Windows it can affect at a time</i>`;
                break;
            case "noWayOut":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trickster/No Way Out.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No Way Out";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `For each Survivor you hook for the <b>first time</b>, <i>No Way Out</i> gains <b>+1 Token</b>.<br><br>
                Once the Exit Gates have been powered, <i>No Way Out</i> activates:
                <ul><li>When a Survivor interacts with an Exit Gate Switch, you receive a <b>Loud Noise Notification</b> and The Entity blocks <b>both</b> Exit Gate Switches for <b>12 seconds</b> and an additional 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">12</b> seconds per Token in your possession, up to a combined maximum of 
                <b style="color: #e8c252;">36</b>/
                <b style="color: #199b1e;">48</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li></ul>`;
                break;
            case "sta":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Trickster/Starstruck.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Starstruck";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When carrying a Survivor, <i>Starstruck</i> activates:
                <ul><li>Survivors suffer from the <b>Exposed</b> Status Effect while in your <b>Terror Radius</b></li>
                <li>The Status Effect lingers for 
                <b style="color: #e8c252;">26</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">30</b> after leaving your <b>Terror Radius</b></li></ul>
                After hooking or dropping the carried Survivor, <i>Starstruck</i> deactivates:
                <ul><li>The Status Effect persists for 
                <b style="color: #e8c252;">26</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">30</b> seconds for any Survivor inside your <b>Terror Radius</b> at that moment</li></ul>
                <i>Starstruck</i> has a cooldown of <b>60 seconds</b> once the Survivor is no longer being carried`;
                break;
        //Nemesis Perks
            case "eru":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nemesis/Eruption.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Eruption";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator applies <i>Eruption</i>:
                <ul><li>All affected Generators are highlighted to you in <b>yellow</b></li>
                <li>The next time any Survivor enters the Dying State by any means, all affected Generators explode and immediately start regressing, which removes the <b>highlighted Aura</b></li>
                <li>Instantly regresses the Generator by <b>-10%</b> of its maximum possible Progression</li>
                <li>Causes all Survivors repairing the <b>afflicted Generators</b> to scream and reveal their <b>Aura</b> to you for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">10</b>/
                <b style="color: #ac3ee3;">12</b> seconds</li></ul>
                <i>Eruption</i> has a cooldown of <b>30 seconds</b>`;
                break;
            case "hys":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nemesis/Hysteria.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hysteria";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you injure a healthy Survivor, <i>Hysteria</i> triggers its effect:
                <dl><li>Causes all Survivors currently in the Injured State to suffer from the <b>Oblivious</b> Status Effect for 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> seconds</li>
                <dd>- This effect also applies the Survivor triggering it</dd></dl>
                <i>Hysteria</i> has a cooldown of <b>20 seconds</b>`;
                break;
            case "letPur":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Nemesis/Lethal Pursuer.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lethal Pursuer";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, the <b>Auras</b> of all Survivors are revealed to you for 
                <b style="color: #e8c252;">7</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">9</b> seconds
                <ul><li>Extends the duration of all instances of a <b>Survivor Aura</b> being revealed to you by <b>+2 seconds</b></li></ul>
                <i>Lethal Pursuer</i> benefits from its own effect`;
                break;
        //Cenobite Perks
            case "dead":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cenobite/Deadlock.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Deadlock";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator is completed, The Entity blocks the Generator with the most progression for 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> seconds
                <ul><li>The <b>Aura</b> of the blocked Generator is revealed to you in <b>white</b> during this time</li></ul>`;
                break;
            case "hexPla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cenobite/Hex_Plaything.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Plaything";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `If there is at least <b>one Dull Totem remaining</b> in the Trial Grounds, <i>Hex: Plaything</i> activates on a random Totem each time a Survivor is hooked for the <b>first time</b>:
                <ul><li>The hooked Survivor suffers from the <b>Cursed</b> and <b>Oblivious</b> Status Effects until <i>Hex: Plaything</i> is cleansed</li>
                <li>For the first <b>90 seconds</b>, only the <b>Cursed Survivor</b> is able to cleanse the Hex Totem</li>
                <li>The <b>Aura</b> of <i>Hex: Plaything's</i> Hex Totem is revealed to the <b>Cursed Survivor</b> within 
                <b style="color: #e8c252;">24</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">16</b> metres</li></ul>`;
                break;
            case "scoHooGifPai":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Cenobite/Scourge Hook_Gift of Pain.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Gift of Pain";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <b>4 random Hooks</b> are changed into <b>Scourge Hooks</b>:
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in <b>white</b></li></ul>
                Each time a Survivor is unhooked from a <b>Scourge Hook</b>, the following effects apply:
                <ul><li>The Survivor suffers from the <b>Haemorrhage</b> and <b>Mangled</b> Status Effects for <b>90 seconds</b></li>
                <li>After the first time they are healed, affected Survivors suffer from a 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">13</b>/
                <b style="color: #ac3ee3;">16</b> % Action Speed penalty to Repairing and Healing until they are injured again</li></ul>`;
                break;
        //Artist Perks
            case "griEmb":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Artist/Grim Embrace.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Grim Embrace";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Each time a Survivor is <b>hooked for the first time</b>, <i>Grim Embrace</i> gains <b>+1 Token</b> and activates once you are at least <b>16 metres</b> away from the Hook:
                <ul><li><b>1-3 Tokens:</b> Blocks all Generators for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> seconds</li>
                <li><b>4 Tokens:</b> Blocks all Generators for <b>40 seconds</b> and the <b>Aura</b> of the <b>Obsession</b> is revealed to you for <b>6 seconds</b></li></ul>`;
                break;
            case "hexPen":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Artist/Hex_Pentimento.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Pentimento";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You see the <b>Auras</b> of <b>cleansed Totems</b>.<br><br>
                You can perform a ritual on a <b>cleansed Totem</b> to resurrect it as a <b>Rekindled Totem</b>.<br>
                For each <b>Rekindled Totem</b>, <i>Hex: Pentimento</i> gains <b>+1 Token</b>, up to a maximum of <b>5 Tokens</b>:
                <ul><li><b>1 Token:</b> Reduces the Action speeds for Healing and Repairing by <b>-20%</b></li>
                <li><b>2 to 5 Tokens:</b> Increase the strength of the Action Speed penalty by a stackable 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">2</b>/
                <b style="color: #ac3ee3;">3</b> % <b>per Token</b>, up to a maximum of 
                <b style="color: #e8c252;">24</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">32</b> %</li></ul>
                Survivors <b>cursed</b> by <i>Hex: Pentimento</i> see the <b>Auras of Rekindled Totems within 16 metres</b><br>
                When a <b>Rekindled Totem</b> is cleansed, its remains are consumed by The Entity and it <b>cannot be rekindled</b>`;
                break;
            case "scoHooPaiRes":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Artist/Scourge Hook_Pain Resonance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Pain Resonance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "7pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <b>4 random Hooks</b> are changed into <b>Scourge Hooks</b>:
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in <b>white</b></li></ul>
                Start the Trial with 4 Token.<br>
                Whenever a Survivor is hooked onto a <b>Scourge Hook for the first time</b>, <i>Scourge Hook: Pain Resonance</i> consumes <b>-1 Token</b> and applies the following effects:
                <dl><li>Causes the Generator with the <b>most progression</b> to explode, damaging it.</li>
                <dd>- Instantly regresses the damaged Generator by 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">15</b>/
                <b style="color: #ac3ee3;">20</b> % of its total Progression</dd>
                <dd>- Causes the damaged Generator to start regressing afterwards</dd>
                <li>Causes all Survivors repairing the <b>damaged Generator</b> to scream</li>
                <dd>- This does not trigger a <b>Loud Noise Notification</b></dd></dl>
                <i>Scourge Hook: Pain Resonance</i> is disabled for the remainder of the Trial once <b>all Tokens</b> are consumed`;
                break;
        //Onryo Perks
            case "calBri":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Onryo/Call of Brine.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Call of Brine";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing the Damage Generator action on a Generator, <i>Call of Brine</i> activates for <b>90 seconds</b>
                <ul><li>The <b>damaged Generator</b> regresses at 
                <b style="color: #e8c252;">130</b>/
                <b style="color: #199b1e;">140</b>/
                <b style="color: #ac3ee3;">150</b> % of the normal Regression speed and its <b>Aura</b> is highlighted to you in <b>yellow</b></li>
                <li>Receive a <b>Loud Noise Notification</b> each time a Survivor hits a Good Skill Check on the <b>affected Generator</b></li></ul>`;
                break;
            case "merSto":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Onryo/Merciless Storm.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Merciless Storm";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Generator reaches <b>90%</b> of Repair progression, <i>Merciless Storm</i> triggers its effect:
                <ul><li>All Survivors repairing <b>that Generator</b> are faced with a continuous stream of Skill Checks until the Generator is completed</li>
                <li>If any contributing Survivor fails a Skill Check or interrupts the action by any means, The Entity blocks the Generator for 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds</li></ul>
                <i>Merciless Storm</i> can only trigger once per Generator per Trial`;
                break;
            case "scoHooFloRag":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Onryo/Scourge Hook_Floods of Rage.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Floods of Rage";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <b>4 random Hooks</b> are changed into <b>Scourge Hooks</b>:
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in <b>white</b></li></ul>
                Each time a Survivor is unhooked from a <b>Scourge Hook</b>, the following effects apply:
                <ul><li>The <b>Auras</b> of all <b>other Survivors</b> are revealed for 
                <b style="color: #e8c252;">5</b>/
                <b style="color: #199b1e;">6</b>/
                <b style="color: #ac3ee3;">7</b> seconds</li></ul>`;
                break;
        //Dredge Perks
            case "darRev":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dredge/Darkness Revealed.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Darkness Revealed";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Searching a Locker has the following effect:
                <ul><li>The <b>Auras</b> of Survivors within <b>8 metres</b> of <b>any Locker</b> are revealed to you for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> seconds</li></ul>
                <i>Darkness Revealed</i> has a cooldown of <b>30 seconds</b>`;
                break;
            case "diss":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dredge/Dissolution.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dissolution";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>3 seconds</b> of injuring a Survivor with your <b>Basic Attack</b>, <i>Dissolution</i> activates for 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b> seconds:
                <ul><li>Instantly breaks the next Pallet that Survivor performs a Fast Vault across while inside your <b>Terror Radius</b></li></ul>`;
                break;
            case "sepTou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dredge/Septic Touch.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Septic Touch";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor performs a Healing action while they are inside your <b>Terror Radius</b>, that Survivor suffers from the <b>Blindness</b> and <b>Exhausted</b> Status Effects
                <ul><li>These effects linger for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds after the Healing action is <b>interrupted by any means</b></li></ul>`;
                break;
        //Mastermind Perks
            case "awaAwa":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Mastermind/Awakened Awareness.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Awakened Awareness";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `While carrying a Survivor, you benefit from the following effect:
                <ul><li>The <b>Auras</b> of all Survivors within 
                <b style="color: #e8c252;">16</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> metres of your location are revealed to you</li></ul>`;
                break;
            case "supAna":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Mastermind/Superior Anatomy.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Superior Anatomy";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor performs a Rushed Vault within <b>12 metres</b> of your location, <i>Superior Anatomy</i> activates:
                <ul><li>Increases your Vaulting speed by 
                <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">40</b> % for <b>10</b> seconds</li></ul>
                <i>Superior Anatomy</i> has a cooldown of <b>20 seconds</b>`;
                break;
            case "ter":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Mastermind/Terminus.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Terminus";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Once the Exit Gates are <b>powered</b>, <i>Terminus</i> activates:
                <ul><li>All Survivors who are either injured, dying, or hooked, suffer from the <b>Broken</b> Status Effect until an Exit Gate is <b>opened</b></li>
                <li>This effect lingers for an additional 
                <b style="color: #e8c252;">35</b>/
                <b style="color: #199b1e;">40</b>/
                <b style="color: #ac3ee3;">45</b> seconds</li></ul>`;
                break;
        //Knight Perks
            case "hexFacDar":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Knight/Hex_Face the Darkness.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Face the Darkness";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you injure a Survivor by any means, if there is still <b>a Dull Totem remaining</b> on the Map, <i>Hex: Face the Darkness</i> activates and lights it, <b>cursing that Survivor</b>:
                <ul><li>Causes all <b>other Survivors</b> to scream every 
                <b style="color: #e8c252;">35</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">25</b> seconds, if they are outside of the <b>Terror Radius</b>, revealing their <b>Auras</b> for <b>2 seconds</b> each time</li></ul>
                <i>Hex: Face the Darkness</i> deactivates once the <b>Cursed Survivor</b> either enters the Dying State or is fully healed, which extinguishes the Totem.<br><br>
                <i>Hex: Face the Darkness</i> is disabled for the remainder of the Trial, if a Survivor manages to cleanse its Hex Totem`;
                break;
            case "hub":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Knight/Hubris.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hubris";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are stunned by a Survivor, that Survivor suffers from the <b>Exposed</b> Status Effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds<br><br>
                <i>Hubris</i> has a cooldown of <b>20 seconds</b>`;
                break;
            case "nowHid":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Knight/Nowhere to Hide.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Nowhere to Hide";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator triggers <i>Nowhere to Hide</i>:
                <ul><li>The <b>Auras</b> of all Survivors within <b>24 metres</b> of the <b>affected Generator</b> are revealed to you for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>`;
                break;
        //Skull Merchant Perks
            case "gamAfo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Skull Merchant/Game Afoot.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Game Afoot";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hit the Survivor with the <b>highest cumulative Chase time</b>, with a <b>Basic Attack</b>, they become the <b>Obsession</b><br>
                While you are chasing your <b>Obsession</b>, <i>Game Afoot</i> activates its secondary effect:
                <ul><li>Grants a <b>10% Haste</b> Status Effect for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> seconds after damaging a Generator or breaking a Breakable Wall or Pallet</li></ul>`;
                break;
            case "lev":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Skull Merchant/Leverage.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Leverage";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor performs an Unhook action, they suffer from the following effect for <b>60 seconds</b>:
                <ul><li>Reduces their Healing speed by 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> %</li></ul>`;
                break;
            case "thw":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Skull Merchant/THWACK.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "THWACK!";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Start the Trial with 3 Tokens.<br>
                Whenever you break a Breakable Wall or a dropped Pallet, <i>THWACK!</i> consumes <b>-1 Token</b> and applies the following effect:
                <ul><li>Causes all Survivors within <b>36 metres</b> of your location to scream and reveal their <b>Aura</b> for 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">5</b>/
                <b style="color: #ac3ee3;">6</b> seconds</li></ul>
                Whenever you hook a Survivor, <i>THWACK!</i> is granted <b>+1 Token</b>`;
                break;
        //Singularity Perks
            case "forHes":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Singularity/Forced Hesitation.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Forced Hesitation";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor is put into the Dying State by any means, all <b>other Survivors</b> within <b>16 metres</b> of them suffer from a <b>-20% Hindered</b> Status Effect for <b>10 seconds.</b><br><br>
                <i>Forced Hesitation</i> has a cooldown of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break;
            case "genLim":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Singularity/Genetic Limits.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Genetic Limits";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor loses a Health State, they suffer from the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> seconds`;
                break;
            case "macLea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Singularity/Machine Learning.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Machine Learning";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing the Damage Generator action, <i>Machine Learning</i> activates:
                <dl><li>Causes that Generator to become a <b>Compromised Generator</b></li>
                <dd>- Up to 3 Generators can be comprimised</dd>
                <li>The <b>Aura</b> of the <b>Compromised Generator</b> is highlighted to you in <b>yellow</b> until it is completed</li></dl>
                Once a <b>Compromised Generator</b> is completed, you benefit from the following effects for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds:
                <ul><li><b>Undetectable</b> Status Effect</li>
                <li><b>+8% Haste</b> Status Effect</li>
                <li>Other Generators <b>lose compromised</b></li></ul>
                <i>Machine Learning</i> deactivates after use`;
                break;
        //Xenomorph Perks
            case "aliIns":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Xenomorph/Alien Instinct.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Alien Instinct";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hook a Survivor, <i>Alien Instinct</i> activates:
                <ul><li>The <b>Aura of the farthest Survivor from your current location</b> who is in the Injured State is revealed to you for <b>8 seconds</b></li>
                <li>Causes that Survivor to suffer from the <b>Oblivious</b> Status Effect for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds</li></ul>`;
                break;
            case "rapBru":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Xenomorph/Rapid Brutality.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Rapid Brutality";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `You can no longer gain the <b>Bloodlust</b> Status Effect<br><br>
                Successfully hitting a Survivor with a <b>Basic Attack</b> grants you a <b>+5% Haste</b> Status Effect for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> seconds`;
                break;
            case "ultWea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Xenomorph/Ultimate Weapon.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Ultimate Weapon";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Opening a Locker causes all Survivors within <b>40 metres</b> to suffer from the following effects:
                <ul><li>Causes them to scream and reveal their location to you</li>
                <li>Inflicts the <b>Blindness</b> Status Effect for <b>30 seconds</b></li></ul>
                <i>Ultimate Weapon</i> has a cooldown of 
                <b style="color: #e8c252;">55</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">45</b> seconds`;
                break;
        //Good Guy Perks
            case "batInc":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Good Guy/Batteries Included.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Batteries Included";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you are within <b>16 metres</b> of a <b>completed Generator</b>, you are granted a <b>+5% Haste</b> Status Effect
                <ul><li>This effect lingers for 
                <b style="color: #e8c252;">1</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">5</b> second(s) after leaving the Generator's range</li></ul>`;
                break;
            case "friEnd":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Good Guy/Friends til the End.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Friends 'til the End";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you hook any Survivor that is <b>not the Obsession</b>, the following effects apply to the <b>Obsession</b>:
                <ul><li>Their <b>Aura</b> is revealed for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li>
                <li>They suffer from the <b>Exposed</b> Status Effect for <b>20 seconds</b></li></ul>
                When you hook the <b>Obsession</b>, the following effects apply to a random Survivor:
                <ul><li>Causes the Survivor to scream and reveal their location to the Killer</li>
                <li>They become the new <b>Obsession</b></li></ul>`;
                break;
            case "hexTwoCanPla":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Good Guy/Hex_Two Can Play.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Two Can Play";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Anytime you are stunned or blinded by any Survivor a total of 
                <b style="color: #e8c252;">4</b>/
                <b style="color: #199b1e;">3</b>/
                <b style="color: #ac3ee3;">2</b> times, and if there is not yet a <b>Hex Totem already associated with <i>Hex: Two Can Play</i></b> and there is at least <b>one Dull Totem remaining</b> in the Trial Grounds, <i>Hex: Two Can Play</i> activates on a random Totem:
                <dl><li>Blinds all Survivors who stun or blind you for <b>1.5 seconds</b></li>
                <dd>- This does not affect carried Survivors</dd></dl>`;
                break;
        //Unknown Perks
            case "unb":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Unknown/Unbound.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Unbound";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When a Survivor becomes injured by any means, <i>Unbound</i> activates for 
                <b style="color: #e8c252;">26</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <dl><li>Grants a <b>+5% Haste</b> Status Effect for <b>25 seconds</b> after vaulting a Window</li>
                <dd>- This effect cannot stack with itself</dd></dl>`;
                break;
            case "und":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Unknown/Undone.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Undone";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hook a Survivor, <i>Undone</i> gains <b>+1 Tokens</b>, up to a maximum of <b>3 Tokens<b><br><br>
                Whenever you damage a Generator, <b>spend all Tokens</b>. For <b>each Token spent</b>:
                <ul><li> The Generator loses 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> % progress</li>
                <li> The Generator is blocked for 
                <b style="color: #e8c252;">8</b>/
                <b style="color: #199b1e;">9</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li></ul>`;
                break;
            case "unf":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Unknown/Unforeseen.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Unforeseen";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Performing the Damage Generator action on a Generator applies <i>Unforeseen</i> for 
                <b style="color: #e8c252;">22</b>/
                <b style="color: #199b1e;">26</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <ul><li>Transfers your <b>Terror Radius</b> to the damaged Generator and sets its range to <b>32 metres</b></li>
                <li>Grants the <b>Undetectable</b> Status Effect</li></ul>`;
                break;
        //Lich Perks
            case "darArr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Lich/Dark Arrogance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dark Arrogance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Increases your <b>Vaulting speed</b> in exchange for <b>increased vulnerability to being blinded and stunned</b>:
                <ul><li><b>Permanently increases the duration of Killer Blinds by any means</b> and the <b>duration of Pallet Stuns</b> by <b>15%</b></li>
                <li><b>Permanently increases your Vaulting speed</b> by <b>15%</b></li>
                <li><b>Permanently decreases your successful Basic Attack cooldown</b> by 
                <b style="color: #e8c252;">13</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">15</b> %</li></ul>`;
                break;
            case "lanTou":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Lich/Languid Touch.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Languid Touch";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When a Survivor scares off a Crow within <b>36 metres</b> of your location, <i>Languid Touch</i> activates:
                <ul><li>Causes that Survivor to suffer from the <b>Exhausted</b> Status Effect for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li></ul>
                <i>Languid Touch</i> has a cooldown of <b>5 seconds</b>`;
                break;
            case "weaAtt":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Lich/Weave Attunement.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Weave Attunement";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever an <b>Item is depleted for the first time</b>, it is automatically dropped:
                <dl><li>The <b>Auras of dropped Survivor Items</b> are revealed to you, as well as the <b>Auras</b> of any Survivors within <b>12 metres</b> of them</li>
                <dd>- Affected Survivors see the Aura of that Item as well</dd>
                <li>Causes Survivors picking up a Survivor Item to suffer from the <b>Oblivious</b> Status Effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds</li></dl>`;
                break;
        //Dark Lord Perks
            case "dom":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dark Lord/Dominance.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Dominance";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The first time each Totem are blessed or cleansed with by a Survivor, <i>Dominance</i> triggers its effect:
                <ul><li>The Totem is blocked for <b>25</b> seconds</li>
                <li>The Survivor screams</li>
                <li>You see their <b>Aura</b> for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>`;
                break;
            case "hexWreFat":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dark Lord/Hex_Wretched Fate.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Wretched Fate";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After a Generator is completed, <i>Hex: Wretched Fate</i> activates and lights a random Dull Totem, <b>cursing the Obsession</b>:
                <ul><li>Reduces their Repair speed by 
                <b style="color: #e8c252;">27</b>/
                <b style="color: #199b1e;">30</b>/
                <b style="color: #ac3ee3;">33</b> %</li>
                <li>The <b>Aura of the Hex Totem</b> is revealed to them within <b>12 metres</b></li></ul>`;
                break;
            case "humGre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Dark Lord/Human Greed.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Human Greed";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Grants the ability to <b>kick open Chests and close them</b>
                <ul><li>The <b>Auras of unopened Chests</b> are revealed to you at all times</li>
                <li>The <b>Auras</b> of Survivors coming within <b>8 metres</b> of unopened or closed Chests are revealed to you for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds</li></ul>
                <i>Human Greed</i> has a cooldown of <b>10 seconds</b> on the <b>ability to kick Chests</b>`;
                break;
        //Houndmaster Perks
            case "allShaThu":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Houndmaster/All-Shaking Thunder.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "All-Shaking Thunder";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After falling from a height, <i>All-Shaking Thunder</i> activates for 
                <b style="color: #e8c252;">15</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">25</b> seconds:
                <ul><li>Increases the range of your <b>Lunge Attack</b> by <b>+75%</b></li></ul>
                <i>All-Shaking Thunder</i> has a cooldown of <b>5 seconds</b>`;
                break;
            case "noQua":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Houndmaster/No Quarter.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "No Quarter";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor <b>healing themselves</b> by any means reaches <b>75%</b> Healing Progress, <i>No Quarter</i> triggers its effect:
                <ul><li>The Survivor is faced with a continuous stream of Skill Checks until the Self-Heal is completed</li>
                <li>If they fail a Skill Check or interrupt the action by any means, they suffer from the <b>Broken</b> Status Effect for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds</li></ul>`;
                break;
            case "scoHooJagCom":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Houndmaster/Scourge Hook_Jagged Compass.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Scourge Hook: Jagged Compass";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `At the start of the Trial, <b>4 random Hooks</b> are changed into <b>Scourge Hooks</b>:
                <ul><li>The <b>Auras</b> of <b>Scourge Hooks</b> are revealed to you in <b>white</b></li></ul>
                Whenever a Survivor is unhooked from a normal Hook, the following effect applies:
                <ul><li>The Hook is converted into a <b>Scourge Hook</b></li></ul>
                Whenever you hook a Survivor onto a <b>Scourge Hook</b>, the following effect applies:
                <ul><li>The <b>Aura</b> of the Generator with the <b>most progression</b> is highlighted in <b>yellow</b> for 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> seconds</li></ul>`;
                break;
        //Ghoul Perks
            case "forEnt":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghoul/Forever Entwined.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Forever Entwined";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor takes damage, <i>Forever Entwined</i> gains <b>+1 Token</b>, up to a maximum of 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">7</b>/
                <b style="color: #ac3ee3;">8</b> <b>Tokens</b>:
                <ul><li>Increases the Action speeds for Dropping, Hooking, and Picking up a Survivor by a stackable <b>+4% per Token</b>, up to a maximum of 
                <b style="color: #e8c252;">24</b>/
                <b style="color: #199b1e;">28</b>/
                <b style="color: #ac3ee3;">32</b> %</li></ul>`;
                break;
            case "hexNotButMis":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghoul/Hex_Nothing but Misery.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Nothing but Misery";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After damaging Survivors a total of <b>4 times with Basic Attacks</b>, a random Dull Totem becomes a <b>Hex Totem</b>, <b>cursing all Survivors</b>:
                <ul><li>Survivors damaged by a <b>Basic Attack</b> suffer from a <b>-5% Hindered</b> Status Effect for 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12.5</b>/
                <b style="color: #ac3ee3;">15</b> seconds and vault 
                <b style="color: #e8c252;">10</b>/
                <b style="color: #199b1e;">12.5</b>/
                <b style="color: #ac3ee3;">15</b> % slower</li></ul>`;
                break;
            case "nonAreFre":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Ghoul/None Are Free.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "None Are Free";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you hook a Survivor for the <b>first time</b>, <i>None Are Free</i> gains <b>+1 Token</b>, up to a maximum of <b>4 Tokens</b>.<br>
                Once all Generators are completed, <i>None Are Free</i> calls upon The Entity to trigger the following effect:
                <ul><li>Blocks all Windows and upright Pallets for a stackable 
                <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">14</b>/
                <b style="color: #ac3ee3;">16</b> seconds per Token, up to a maximum of 
                <b style="color: #e8c252;">48</b>/
                <b style="color: #199b1e;">56</b>/
                <b style="color: #ac3ee3;">64</b> seconds</li></ul>`;
                break;
        //Animatronic Perks
            case "hay":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Animatronic/Haywire.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Haywire";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor <b>stops opening an Exit Gate</b> after accumulating at least <b>50%</b> Progression towards being opened, <i>Haywire</i> causes it to regress:
                <ul><li>Regresses at a rate of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">45</b>/
                <b style="color: #ac3ee3;">50</b> % of the normal Gate-Opening speed</li>
                <li>Causes Survivors to see the <b>lights atop the switch</b> flickering randomly while it regresses</li></ul>`;
                break;
            case "helWan":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Animatronic/Help Wanted.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Help Wanted";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After performing the Damage Generator action, <i>Help Wanted</i> activates:
                <ul><li>Causes that Generator to become a <b>Compromised Generator</b></li>
                <li>Up to 3 Generators can be compromised at a time</li></ul>
                Once the <b>Compromised Generator is completed</b>, you benefit from the following effect for 
                <b style="color: #e8c252;">70</b>/
                <b style="color: #199b1e;">80</b>/
                <b style="color: #ac3ee3;">90</b> seconds:
                <ul><li>Increases the Recovery speed of <b>successful Basic Attacks</b> by <b>25%</b></li>
                <li>Generators not being repaired regress at <b>150%</b> speed</li>
                <li>Other Generators <b>lose compromised</b></li></ul>`;
                break;  
            case "phaFea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Animatronic/Phantom Fear.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Phantom Fear";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a Survivor within your <b>Terror Radius</b> looks at you, they suffer from the following effects:
                <ul><li>Causes them to <b>scream and reveal their Aura</b> to you for <b>2 seconds</b></li></ul>
                <i>Phantom Fear</i> has a cooldown of 
                <b style="color: #e8c252;">80</b>/
                <b style="color: #199b1e;">70</b>/
                <b style="color: #ac3ee3;">60</b> seconds`;
                break;   
        //Krasue Perks
            case "hexOveDoo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Krasue/Hex_Overture of Doom.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Overture of Doom";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Creates a <b>Hex Totem</b> that <b>curses the farthest Generator from its location</b>:
                <li>The <b>Aura of the Cursed Generator</b> is highlighted in <b>yellow</b>.</li>
                When a Survivor repairs the <b>Cursed Generator</b> for at least <b>5 seconds</b>, <i>Hex: Overture of Doom</i> triggers the following effects for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds:
                <dl><li>Transfers your <b>Terror Radius</b> to the <b>Cursed Generator</b>.</li>
                <dd>- <b>This Terror Radius</b> is set to <b>32 metres</b></dd>
                <li>Grants the <b>Undetectable Status Effect</b></li></dl>
                Once the <b>Cursed Generator is repaired</b>, the <b>next farthest Generator becomes cursed</b>.<br>
                All <b>Hex Effects</b> persist until their <b>associated Hex Totem</b> is either <b>cleansed or blessed</b>.`;
                break;
            case "rav":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Krasue/Ravenous.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Ravenous";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "9pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>hook a Survivor for the first time</b>, <i>Ravenous</i> gains <b>1 Token</b>, up to a maximum of <b>4 Tokens</b>.<br>
                For each Token:
                <ul><li>Gain <b>4% Haste</b> Status Effect while carrying Survivors</li>
                <li>Hook Survivors <b>4%</b> faster</li></ul>
                Once you accumulate <b>4 Tokens</b>, <b>all Survivors</b> suffer from the following effects:
                <ul><li>Causes them to scream</li>
                <li>Inflicts the <b>Exposed Status Effect</b> for 
                <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">65</b>/
                <b style="color: #ac3ee3;">70</b> seconds</li></ul>`;
                break;  
            case "wanEye":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Krasue/Wandering Eye.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Wandering Eye";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "13.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>start chasing a Survivor</b>, <i>Wandering Eye</i> triggers the following effect:
                <ul><li>The <b>Auras of all other injured Survivors</b> within <b>20 metres</b> of your location are revealed to you for <b>5 seconds</b></li></ul>
                <i>Wandering Eye</i> has a cooldown of 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">35</b>/
                <b style="color: #ac3ee3;">30</b> seconds`;
                break; 
        //First Perks
            case "hexHivMin":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/First/Hex_Hive Mind.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Hive Mind";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "8pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `The <b>first time</b> you hook any Survivor, a random <b>Dull Totem</b> becomes a <b>Hex Totem</b>, provided that a <b>Dull Totem</b> remains in the Trial Grounds.<br>
                <b>Generators</b> are highlighted; the <b>intensity of the generator's Auras</b> reveals their <b>repair progress</b>.<br>
                As soon as a total of <b>4 generators have been completed</b> in the Trial: 
                <ul><li>All remaining generators explode, lose 
                <b style="color: #e8c252;">6</b>/
                <b style="color: #199b1e;">8</b>/
                <b style="color: #ac3ee3;">10</b> % progess, and start regressing</li>
                <li>The <b>associated Hex Totem</b> becomes dull, and this perk becomes <b>disabled for the remainder of the trial</b></li></ul>
                <i>Hex: Hive Mind</i> persist until the <b>Hex Totem</b> is either <b>blessed or cleansed</b> by a Survivor, <b>disabling it for the remainder of the Trial</b>`;
                break;
            case "secPro":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/First/Secret Project.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Secret Project";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever a <b>Totem is blessed or cleansed</b>, a <b>random unblocked Generator becomes blocked</b> for 
                <b style="color: #e8c252;">20</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">30</b> seconds.<br>
                Whenever any number of <b>Generators become blocked</b>, you gain <b>Undetectable</b> Status Effect for <b>30 seconds</b>`;
                break;  
            case "turBacClo":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/First/Turn Back the Clock.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Turn Back the Clock";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `After <b>hooking a Survivor</b>, for 
                <b style="color: #e8c252;">40</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">60</b> seconds, press the <b>Active Ability button</b> to make a target <b>Generator within 20 meters</b> explode, lose <b>-10% progress</b>, and start <b>regressing</b>`;
                break; 
        //Slasher Perks
            case "hexScaToDea":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Slasher/Hex_Scared to Death.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Scared to Death";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you <b>Hook 3 different Survivors</b>, <i>Hex: Scared to Death</i> activates on a random Totem and triggers its effect:
                <ul><li><b>Basic-breaking a Pallet during a chase</b> causes all Survivors within <b>13 meters</b> to scream and gain 
                <b style="color: #e8c252;">11</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">13</b> % <b>Hindered</b> Status Effect for <b>3 seconds</b></li></ul>
                <i>Hex: Scared to Death</i> persist until the <b>Hex Totem</b> is either <b>blessed or cleansed</b> by a Survivor, <b>disabling it for the remainder of the Trial</b>`;
                break;
            case "ram":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Slasher/Rampage.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Rampage";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "12pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>basic-break a Pallet or a Breakable Wall</b>, gain <b>1 Token</b>, up to <b>13 Tokens</b> 
                <ul><li>Whenever you are <b>blinded or Pallet-stunned</b>, you are granted <b>1% Haste</b> Status Effect for each <b>Token</b> this perk has for <b>13 seconds</b></li></ul>
                This perk has a cooldown of <b style="color: #e8c252;">30</b>/
                <b style="color: #199b1e;">25</b>/
                <b style="color: #ac3ee3;">20</b> seconds <b>after being blinded or Pallet-stunned</b>`;
                break;  
            case "silSha":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Slasher/Silent Shadow.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Silent Shadow";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16.5pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When you <b>hook a Survivor</b>, you are granted <b>Undetectable</b> Status Effect for 
                <b style="color: #e8c252;">11</b>/
                <b style="color: #199b1e;">12</b>/
                <b style="color: #ac3ee3;">13</b> seconds<br><br>
                When the <b>Exit Gates are powered</b>, you are granted <b>Undetectable</b> for the <b>rest of the Trial</b>`;
                break; 
        //Judgment Perks
            case "celWit":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Judgment/Celestial Witness.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Celestial Witness";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "17pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Every 30 seconds</b>, if the <b>Obsession is at least 40 meters</b> away from you, you see <b>their Aura</b> for 
                <b style="color: #e8c252;">2</b>/
                <b style="color: #199b1e;">2.5</b>/
                <b style="color: #ac3ee3;">3</b> seconds.<br><br>
                Otherwise, the <b>farthest Survivor becomes the Obsession</b>`;
                break;
            case "hexUndYouThu":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Judgment/Hex_Under Your Thumb.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Hex: Under Your Thumb";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "11pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>Hook a Survivor for the first time</b>, <i>Hex: Under Your Thumb</i> activates on a random Totem and triggers its effect:
                <ul><li>Whenever a <b>running Survivor gains Haste within 32 meters of you</b>, you are <b>alerted</b>.</li>
                <li><b>Running Survivors</b> cannot gain more than <b style="color: #e8c252;">25</b>/
                <b style="color: #199b1e;">20</b>/
                <b style="color: #ac3ee3;">15</b> % Haste at a time</li></ul>
                <i>Hex: Under Your Thumb</i> persist until the <b>Hex Totem</b> is either <b>blessed or cleansed</b> by a Survivor, <b>disabling it for the remainder of the Trial</b>`;
                break;  
            case "layWas":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Judgment/Lay Waste.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Lay Waste";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "19pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Whenever you <b>damage a Generator</b>, <b>for each Charge</b> it has, it regresses <b>2% faster</b>.<br>
                <i>Lay Waste</i> has a cooldown of 
                <b style="color: #e8c252;">55</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">45</b> seconds.`;
                break; 
        //Terrifier Perks
            case "funBus":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Terrifier/Funny Business.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Funny Business";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "10pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `<b>Damaging a Generator</b> grants <b>+10% Haste Status Effect</b> for <b>10 seconds</b> and triggers <b>one random effect</b>: 
                <ul><li>Retain the <b>Haste</b> effect for <b>5 seconds longer</b></li>
                <li><b>Get stunned</b> for <b>2 seconds</b></li>
                <li><b>Block the Generator</b> for <b>30 seconds</b></li>
                <li><b>The Generator spews out confetti! But nothing actually happens</b></li></ul>
                The same effect cannot happen twice in a row<br><br>
                This perk then goes on a <b style="color: #e8c252;">60</b>/
                <b style="color: #199b1e;">50</b>/
                <b style="color: #ac3ee3;">40</b> seconds cooldown`;
                break;
            case "kilSpr":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Terrifier/Kill Spree.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Kill Spree";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "15pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `When <b>all Survivors have reached the second Hook Stage</b> and <b>all Generators have been completed</b>, you can <b>kill Survivors</b>.<br><br>
                <b>While killing a Survivor</b>, <b>Exit Gate Switches are blocked</b> by The Entity and for <b style="color: #e8c252;">12</b>/
                <b style="color: #199b1e;">18</b>/
                <b style="color: #ac3ee3;">20</b> seconds after`;
                break;  
            case "lau":
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Terrifier/Laughingstock.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Laughingstock";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "14pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `Survivors within <b>12 metres of a completed Generator</b> suffer from:
                <ul><li><b>Exhausted</b> and <b>Oblivious</b> Status Effects</li></ul>
                These effects linger for 
                <b style="color: #e8c252;">3</b>/
                <b style="color: #199b1e;">4</b>/
                <b style="color: #ac3ee3;">5</b> seconds.<br>
                You also see <b>Auras of completed Generators</b>.`;
                break;
    //End
            default: 
                document.getElementById("perk" + (i + 1) + "Img").src="DBD Website/Killer/Characters/Universal/Killer No Choice Perk.png";
                document.getElementById("perk" + (i + 1)).innerHTML = "Empty Slot";
                document.getElementById("perkTooltip" + (i + 1)).style.fontSize = "16pt";
                document.getElementById("perkTooltip" + (i + 1)).innerHTML = `This is an empty slot for a Perk.<br><br>Add another Perk?`;
        }

    }
    
}
//Add-ons
function fixedAddon(addon1,addon2){
    const addons = [addon1,addon2];
    for (let i = 0; i < 2;i++){
        switch(addons[i]){
            //Any Choice Addons
            case "any": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Universal/Killer Any Choice Addon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Any Addon Choice";
                break;
            //No Choice Addons
            case "none": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Universal/Killer No Choice Addon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "No Addon Choice";
                break;
        //Killer Addons Start Here
        //Trapper Addons
            //Commons
            case "bearOil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Bear Oil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bear Oil";
                break;
            case "makeWrap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Makeshift Wrap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Makeshift Wrap";
                break;
            case "padJaws": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Padded Jaws.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Padded Jaws";
                break;
            case "trapGloves": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Trapper Gloves.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trapper Gloves";
                break;
            //Uncommons
            case "fourSpringKit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/4 Coil Spring Kit.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "4-Coil Spring Kit";
                break;
            case "coffeeGrounds": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Coffee Grounds.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Coffee Grounds";
                break;
            case "lenJaws": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Lengthened Jaws.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lengthened Jaws";
                break;
            case "serrJaws": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Serrated Jaws.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Serrated Jaws";
                break;
            case "waxBrick": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Wax Brick.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wax Brick";
                break;
            //Rares
            case "fastTools": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Fastening Tools.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fastening Tools";
                break;
            case "rustJaws": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Rusted Jaws.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusted Jaws";
                break;
            case "secCoil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Secondary Coil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Secondary Coil";
                break;
            case "tarBottle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Tar Bottle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tar Bottle";
                break;
            case "trapBag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Trapper Bag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trapper Bag";
                break;
            //Very Rares
            case "honStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Honing Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Honing Stone";
                break;
            case "oilyCoil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Oily Coil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Oily Coil";
                break;
            case "tensSpring": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Tension Spring.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tension Spring";
                break;
            case "trapSack": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Trapper Sack.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trapper Sack";
                break;
            //Ultra Rares
            case "bloodCoil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Bloody Coil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Coil";
                break;
            case "iridStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trapper/Addons/Iridescent Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Stone";
                break;
        //Wraith Addons
            //Commons
            case "beastSoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/The Beast Soot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"The Beast" - Soot';
                break;
            case "ghostSoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/The Ghost Soot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"The Ghost" - Soot';
                break;
            case "houndSoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/The Hound Soot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"The Hound" - Soot';
                break;
            case "serpentSoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/The Serpent Soot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"The Serpent" - Soot';
                break;
            //Uncommons
            case "warMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Blind Warrior Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Blind Warrior" - Mud';
                break;
            case "blinkMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Blink Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Blink" - Mud';
                break;
            case "swiftMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Swift Hunt Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Swift Hunt" - Mud';
                break;
            case "windstormMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Windstorm Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Windstorm" - Mud';
                break;
            case "boneClapper": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Bone Clapper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bone Clapper";
                break;
            //Rares
            case "warWhite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Blind Warrior White.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Blind Warrior" - White';
                break;
            case "blinkWhite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Blink White.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Blink" - White';
                break;
            case "shadowWhite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Shadow Dance White.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Shadow Dance" - White';
                break;
            case "swiftWhite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Swift Hunt White.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Swift Hunt" - White';
                break;
            case "windstormWhite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Windstorm White.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Windstorm" - White';
                break;
            //Very Rares
            case "allBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/All Seeing Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"All Seeing" - Blood';
                break;
            case "shadowBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Shadow Dance Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Shadow Dance" - Blood';
                break;
            case "swiftBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Swift Hunt Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Swift Hunt" - Blood';
                break;
            case "windstormBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Windstorm Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Windstorm" - Blood';
                break;
            //Ultra Rares
            case "allSpirit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/All Seeing Spirit.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"All Seeing" - Spirit';
                break;
            case "coxClapper": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Wraith/Addons/Coxcombed Clapper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Coxcombed Clapper";
                break;
        //Hillbilly Addons
            //Commons
            case "counterweight": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Counterweight.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Counterweight";
                break;
            case "crackPrimeBulb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Cracked Primer Bulb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cracked Primer Bulb";
                break;
            case "discardAirFilter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Discarded Air Filter.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Discarded Air Filter";
                break;
            case "steelBoots": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Steel Toe Boots.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Steel Toe Boots";
                break;
            //Uncommons
            case "clogIntake": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Clogged Intake.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Clogged Intake";
                break;
            case "greasedThrottle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Greased Throttle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Greased Throttle";
                break;
            case "highSpeedScrew": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/High-Speed Idler Screw.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "High-Speed Idler Screw";
                break;
            case "offMotorOil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Off-Brand Motor Oil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Off-Brand Motor Oil";
                break;
            case "thermalCasing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Thermal Casing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thermal Casing";
                break;
            //Rares
            case "begrimeChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Begrimed Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Begrimed Chains";
                break;
            case "dadBoots": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Dad Boots.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dad's Boots";
                break;
            case "lowKickChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Low Kickback Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Low Kickback Chains";
                break;
            case "ragEngine": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Ragged Engine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ragged Engine";
                break;
            case "thompsonMix": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/The Thompsons Mix.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Thompson's Mix";
                break;
            //Very Rares
            case "apexMuffler": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Apex Muffler.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Apex Muffler";
                break;
            case "filthySlippers": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Filthy Slippers.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Filthy Slippers";
                break;
            case "loproChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/LoPro Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "LoPro Chains";
                break;
            case "spikedBoots": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Spiked Boots.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spiked Boots";
                break;
            //Ultra Rares
            case "iridEngrave": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Iridescent Engravings.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Engravings";
                break;
            case "tunedCar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hillbilly/Addons/Tuned Carburettor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tuned Carburettor";
                break;
        //Nurse Addons
            //Commons
            case "metalSpoon": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Metal Spoon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Metal Spoon";
                break;
            case "plaidFlannel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Plaid Flannel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Plaid Flannel";
                break;
            case "whiteComb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/White Nit Comb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "White Nit Comb";
                break;
            case "woodHorse": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Wooden Horse.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wooden Horse";
                break;
            //Uncommons
            case "badManKeepsake": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Bad Man Keepsake.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bad Man Keepsake";
                break;
            case "catBoyTreasure": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Catatonic Boys Treasure.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Catatonic Boy's Treasure";
                break;
            case "darkCincture": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Dark Cincture.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dark Cincture";
                break;
            case "dullBracelet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Dull Bracelet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dull Bracelet";
                break;
            case "pocketWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Pocket Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pocket Watch";
                break;
            //Rares
            case "anxiousGasp": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Anxious Gasp.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Anxious Gasp";
                break;
            case "ataxRes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Ataxic Respiration.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ataxic Respiration";
                break;
            case "fragWheeze": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Fragile Wheeze.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fragile Wheeze";
                break;
            case "heavyPanting": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Heavy Panting.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Heavy Panting";
                break;
            case "spasBreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Spasmodic Breath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spasmodic Breath";
                break;
            //Very Rares
            case "badManBreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Bad Mans Last Breath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = `"Bad Man's" Last Breath`;
                break;
            case "campbellBreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Campbells Last Breath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Campbell's Last Breath";
                break;
            case "jennerBreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Jenners Last Breath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jenner's Last Breath";
                break;
            case "kavBreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Kavanaghs Last Breath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kavanagh's Last Breath";
                break;
            //Ultra Rares
            case "matchbox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Matchbox.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Matchbox";
                break;
            case "tornBookmark": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nurse/Addons/Torn Bookmark.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Torn Bookmark";
                break;
        //Shape Addons
            //Commons
            case "blondHair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Blond Hair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blond Hair";
                break;
            case "bfMemo": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Boyfriends Memo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Boyfriend's Memo";
                break;
            case "memoFlower": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Memorial Flowers.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Memorial Flower";
                break;
            case "tackyEar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Tacky Earrings.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tacky Earrings";
                break;
            //Uncommons
            case "deadRabbit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Dead Rabbit.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dead Rabbit";
                break;
            case "fragTuftHair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Fragrant Tuft of Hair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fragrant Tuft of Hair";
                break;
            case "glassFrag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Glass Fragment.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Glass Fragment";
                break;
            case "hairBrush": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Hair Brush.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hair Brush";
                break;
            case "jewellery": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Jewellery.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jewellery";
                break;
            //Rares
            case "hairBow": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Hair Bow.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hair Bow";
                break;
            case "jMyersMemo": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/J Myers Memorial.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "J. Myers Memorial";
                break;
            case "jewelBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Jewellery Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jewellery Box";
                break;
            case "judithJournal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Judiths Journal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Judith's Journal";
                break;
            case "mirrorShard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Mirror Shard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mirror Shard";
                break;
            //Very Rares
            case "lockHair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Lock of Hair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lock of Hair";
                break;
            case "reflectFrag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Reflective Fragment.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Reflective Fragment";
                break;
            case "tombPiece": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Tombstone Piece.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tombstone Piece";
                break;
            case "vanityMirror": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Vanity Mirror.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vanity Mirror";
                break;
            //Ultra Rares           
            case "judithTomb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Judiths Tombstone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Judith's Tombstone";
                break;
            case "scratchMirror": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Shape/Addons/Scratched Mirror.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scratched Mirror";
                break;
        //Hag Addons
            //Commons
            case "bogWater": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Bog Water.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bog Water";
                break;
            case "deadFlyMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Dead Fly Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dead Fly Mud";
                break;
            case "powderEggshell": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Powdered Eggshell.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Powdered Eggshell";
                break;
            case "ropeNecklet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Rope Necklet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rope Necklet";
                break;
            //Uncommons
            case "bloodWater": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Bloodied Water.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloodied Water";
                break;
            case "cypressNecklet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Cypress Necklet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cypress Necklet";
                break;
            case "dragonflyWings": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Dragonfly Wings.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dragonfly Wings";
                break;
            case "halfEggshell": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Half Eggshell.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Half Eggshell";
                break;
            case "pussyWillowCat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Pussy Willow Catkins.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pussy Willow Catkins";
                break;
            //Rares
            case "bloodiedMud": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Bloodied Mud.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloodied Mud";
                break;
            case "crackTurtleEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Cracked Turtle Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cracked Turtle Egg";
                break;
            case "driedCicada": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Dried Cicada.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dried Cicada";
                break;
            case "swampOrchidNecklet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Swamp Orchid Necklet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Swamp Orchid Necklet";
                break;
            case "willowWreath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Willow Wreath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Willow Wreath";
                break;
            //Very Rares
            case "disfigEar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Disfigured Ear.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Disfigured Ear";
                break;
            case "grandmaHeart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Grandmas Heart.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Grandma's Heart";
                break;
            case "rustyShackles": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Rusty Shackles.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusty Shackles";
                break;
            case "scarHand": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Scarred Hand.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scarred Hand";
                break;
            //Ultra Rares
            case "mintRag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Mint Rag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mint Rag";
                break;
            case "waterlogShoe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Hag/Addons/Waterlogged Shoe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Waterlogged Shoe";
                break;
        //Doctor Addons
            //Commons
            case "calmClass1": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Calm Class I.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Calm" - Class I';
                break;
            case "orderClass1": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Order Class I.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Order" - Class I';
                break;
            case "mapleKnight": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Maple Knight.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Maple Knight";
                break;
            case "mouldyElectrode": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Mouldy Electrode.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mouldy Electrode";
                break;
            //Uncommons
            case "calmClass2": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Calm Class II.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Calm" - Class II';
                break;
            case "disClass2": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Discipline Class II.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Discipline" - Class II';
                break;
            case "orderClass2": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Order Class II.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Order" - Class II';
                break;
            case "resClass2": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Restraint Class II.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Restraint" - Class II';
                break;
            case "polishElectrode": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Polished Electrode.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Polished Electrode";
                break;
            //Rares
            case "disClass3": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Discipline Class III.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Discipline" - Class III';
                break;
            case "resClass3": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Restraint Class III.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Restraint" - Class III';
                break;
            case "highStimElectrode": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/High Stimulus Electrode.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "High Stimulus Electrode";
                break;
            case "interviewTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Interview Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Interview Tape";
                break;
            case "scrapTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Scrapped Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scrapped Tape";
                break;
            //Very Rares
            case "calmCarter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Calm Carters Notes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = `"Calm" - Carter's Notes`;
                break;
            case "disCarter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Discipline Carters Notes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = `"Discipline" - Carter's Notes`;
                break;
            case "orderCarter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Order Carters Notes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = `"Order" - Carter's Notes`;
                break;
            case "resCarter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Restraint Carters Notes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = `"Restraint" - Carter's Notes`;
                break;
            //Ultra Rares
            case "iridKing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Iridescent King.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent King";
                break;
            case "iridQueen": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Doctor/Addons/Iridescent Queen.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Queen";
                break;
        //Huntress Addons
            //Commons
            case "amanToxin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Amanita Toxin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Amanita Toxin";
                break;
            case "bandageHaft": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Bandaged Haft.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bandaged Haft";
                break;
            case "coarseStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Coarse Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Coarse Stone";
                break;
            case "yellowedCloth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Yellowed Cloth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yellowed Cloth";
                break;
            //Uncommons
            case "leatherLoop": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Leather Loop.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leather Loop";
                break;
            case "mannaGrassBraid": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Manna Grass Braid.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Manna Grass Braid";
                break;
            case "oakHaft": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Oak Haft.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Oak Haft";
                break;
            case "shinyPin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Shiny Pin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shiny Pin";
                break;
            case "weightedHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Weighted Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Weighted Head";
                break;
            //Rares
            case "deerskinGloves": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Deerskin Gloves.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Deerskin Gloves";
                break;
            case "flowerBabu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Flower Babushka.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Flower Babushka";
                break;
            case "roseRoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Rose Root.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rose Root";
                break;
            case "rustyHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Rusty Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusty Head";
                break;
            case "venomConcoct": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Venomous Concoction.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Venomous Concoction";
                break;
            //Very Rares
            case "begrimedHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Begrimed Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Begrimed Head";
                break;
            case "glowingConcoct": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Glowing Concoction.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Glowing Concoction";
                break;
            case "infantryBelt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Infantry Belt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Infantry Belt";
                break;
            case "woodFox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Wooden Fox.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wooden Fox";
                break;
            //Ultra Rares
            case "iridHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Iridescent Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Head";
                break;
            case "soldierPuttee": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Huntress/Addons/Soldiers Puttee.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Soldier's Puttee";
                break;
        //Cannibal Addons
            //Commons
            case "chainsawFile": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Chainsaw File.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chainsaw File";
                break;
            case "sparkPlug": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Spark Plug.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spark Plug";
                break;
            case "speedLimiter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Speed Limiter.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Speed Limiter";
                break;
            case "vegeOil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Vegetable Oil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vegetable Oil";
                break;
            //Uncommons
            case "chilli": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Chilli.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chilli";
                break;
            case "homemadeMuffler": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Homemade Muffler.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Homemade Muffler";
                break;
            case "knifeScratch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Knife Scratches.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Knife Scratches";
                break;
            case "longGuideBar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Long Guide Bar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Long Guide Bar";
                break;
            case "primerBulb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Primer Bulb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Primer Bulb";
                break;
            //Rares
            case "begrimedChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Begrimed Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Begrimed Chains";
                break;
            case "grislyChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Grisly Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Grisly Chains";
                break;
            case "shopLube": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Shop Lubricant.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shop Lubricant";
                break;
            case "beastMarks": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/The Beasts Marks.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Beast's Marks";
                break;
            case "theGrease": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/The Grease.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Grease";
                break;
            //Very Rares
            case "awardChilli": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Award-winning Chilli.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Award-winning Chilli";
                break;
            case "depthGaugeRake": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Depth Gauge Rake.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Depth Gauge Rake";
                break;
            case "lightChassis": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Light Chassis.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Light Chassis";
                break;
            case "rustChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Rusted Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusted Chains";
                break;
            //Ultra Rares
            case "carTuneGuide": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Carburettor Tuning Guide.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Carburettor Tuning Guide";
                break;
            case "iridFlesh": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cannibal/Addons/Iridescent Flesh.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Flesh";
                break;
        //Nightmare Addons
            //Commons
            case "gardenRake": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Garden Rake.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Garden Rake";
                break;
            case "kidDrawing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Kids Drawing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kid's Drawing";
                break;
            case "sheepBlock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Sheep Block.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sheep Block";
                break;
            case "woolShirt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Wool Shirt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wool Shirt";
                break;
            //Uncommons
            case "catBlock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Cat Block.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cat Block";
                break;
            case "greenDress": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Green Dress.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Green Dress";
                break;
            case "nancySketch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Nancys Sketch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Nancy's Sketch";
                break;
            case "outdoorRope": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Outdoor Rope.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Outdoor Rope";
                break;
            case "protoClaws": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Prototype Claws.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prototype Claws";
                break;
            //Rares
            case "blueDress": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Blue Dress.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blue Dress";
                break;
            case "jumpRope": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Jump Rope.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jump Rope";
                break;
            case "nancyMasterpiece": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Nancys Masterpiece.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Nancy's Masterpiece";
                break;
            case "paintThinner": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Paint Thinner.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Paint Thinner";
                break;
            case "unicornBlock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Unicorn Block.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Unicorn Block";
                break;
            //Very Rares
            case "zBlock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Z Block.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Z" Block';
                break;
            case "classPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Class Photo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Class Photo";
                break;
            case "pillBottle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Pill Bottle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pill Bottle";
                break;
            case "swingChains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Swing Chains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Swing Chains";
                break;
            //Ultra Rares
            case "blackBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Black Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Black Box";
                break;
            case "redPaintBrush": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nightmare/Addons/Red Paint Brush.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Red Paint Brush";
                break;
        //Pig Addons
            //Commons
            case "combatStraps": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Combat Straps.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Combat Straps";
                break;
            case "interRazor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Interlocking Razor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Interlocking Razor";
                break;
            case "johnMedFile": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Johns Medical File.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "John's Medical File";
                break;
            case "shatterSyringe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Shattered Syringe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shattered Syringe";
                break;
            //Uncommons
            case "faceMask": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Face Mask.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Face Mask";
                break;
            case "lastWill": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Last Will.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Last Will";
                break;
            case "razorWires": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Razor Wires.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Razor Wires";
                break;
            case "utilBlades": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Utility Blades.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Utility Blades";
                break;
            case "workshopGrease": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Workshop Grease.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Workshop Grease";
                break;
            //Rares
            case "bagGears": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Bag of Gears.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bag of Gears";
                break;
            case "jigsawAnnoPlan": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Jigsaws Annotated Plan.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jigsaw's Annotated Plan";
                break;
            case "rulesSet2": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Rule Set No 2.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rules Set No.2";
                break;
            case "rustyAttach": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Rusty Attachments.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusty Attachments";
                break;
            case "slowReleaseTox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Slow-Release Toxin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Slow-Release Toxin";
                break;
            //Very Rares
            case "amandaSecret": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Amandas Secret.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Amanda's Secret";
                break;
            case "crateGears": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Crate of Gears.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crate of Gears";
                break;
            case "jigsawSketch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Jigsaws Sketch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jigsaw's Sketch";
                break;
            case "tamperTimer": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Tampered Timer.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tampered Timer";
                break;
            //Ultra Rares
            case "amandaLetter": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Amandas Letter.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Amanda's Letter";
                break;
            case "videoTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Pig/Addons/Video Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Video Tape";
                break;
        //Clown Addons
            //Commons
            case "fingerlessParadeGloves": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Fingerless Parade Gloves.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fingerless Parade Gloves";
                break;
            case "partyBottle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Party Bottle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Party Bottle";
                break;
            case "robinFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Robin Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Robin Feather";
                break;
            case "vhsPorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/VHS Porn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "VHS Porn";
                break;
            //Uncommons
            case "keroseneCan": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Kerosene Can.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kerosene Can";
                break;
            case "solventJug": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Solvent Jug.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Solvent Jug";
                break;
            case "starlingFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Starling Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Starling Feather";
                break;
            case "stickySodaBottle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Sticky Soda Bottle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sticky Soda Bottle";
                break;
            case "thickCorkStop": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Thick Cork Stopper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thick Cork Stopper";
                break;
            //Rares
            case "botChloro": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Bottle of Chloroform.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bottle of Chloroform";
                break;
            case "flaskBleach": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Flask of Bleach.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Flask of Bleach";
                break;
            case "smellyInnerSoles": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Smelly Inner Soles.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Smelly Inner Soles";
                break;
            case "spiritHartshorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Spirit of Hartshorn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spirit of Hartshorn";
                break;
            case "sulphAcidVial": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Sulphuric Acid Vial.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sulphuric Acid Vial";
                break;
            //Very Rares
            case "cheapGinBot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Cheap Gin Bottle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cheap Gin Bottle";
                break;
            case "cigarBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Cigar Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cigar Box";
                break;
            case "ether15": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Ether 15 Vol.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ether 15 Vol%";
                break;
            case "garishMakeupKit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Garish Make-Up Kit.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Garish Make-Up Kit";
                break;
            //Ultra Rares
            case "redheadPinkFinger": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Redheads Pinkie Finger.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Redhead's Pinkie Finger";
                break;
            case "tattooMidFinger": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Clown/Addons/Tattoos Middle Finger.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tattoo's Middle Finger";
                break;
        //Spirit Addons
            //Commons
            case "giftBambooComb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Gifted Bamboo Comb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Gifted Bamboo Comb";
                break;
            case "origamiCrane": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Origami Crane.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Origami Crane";
                break;
            case "shiaAmulet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Shiawase Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shiawase Amulet";
                break;
            case "zori": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Zori.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Zōri";
                break;
            //Uncommons
            case "juniBonsai": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Juniper Bonsai.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Juniper Bonsai";
                break;
            case "kaiunTali": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Kaiun Talisman.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kaiun Talisman";
                break;
            case "mudSportDayCap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Muddy Sports Day Cap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Muddy Sports Day Cap";
                break;
            case "rinBrokeWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Rins Broken Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rin's Broken Watch";
                break;
            case "whiteHairRib": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/White Hair Ribbon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "White Hair Ribbon";
                break;
            //Rares
            case "katanaTsuba": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Katana Tsuba.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Katana Tsuba";
                break;
            case "motherGlasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Mothers Glasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mother's Glasses";
                break;
            case "rustyFlute": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Rusty Flute.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusty Flute";
                break;
            case "senkoHanabi": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Senko Hanabi.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Senko Hanabi";
                break;
            case "uchiwa": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Uchiwa.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Uchiwa";
                break;
            //Very Rares
            case "driedCherBlos": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Dried Cherry Blossom.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dried Cherry Blossom";
                break;
            case "furin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Furin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Furin";
                break;
            case "wakiSaya": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Wakizashi Saya.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wakizashi Saya";
                break;
            case "yakuAmu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Yakuyoke Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yakuyoke Amulet";
                break;
            //Ultra Rares
            case "kintsugiTea": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Kintsugi Teacup.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kintsugi Teacup";
                break;
            case "motDauRing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Spirit/Addons/Mother-Daughter Ring.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mother-Daughter Ring";
                break;
        //Legion Addons
            //Commons
            case "friendshipBrace": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Friendship Bracelet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Friendship Bracelet";
                break;
            case "mischiefList": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Mischief List.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mischief List";
                break;
            case "scratchRuler": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Scratched Ruler.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scratched Ruler";
                break;
            case "smileFacePin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Smiley Face Pin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Smiley Face Pin";
                break;
            //Uncommons
            case "defaceSmilePin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Defaced Smiley Pin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Defaced Smiley Pin";
                break;
            case "etchRuler": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Etched Ruler.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Etched Ruler";
                break;
            case "julieMixTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Julies Mix Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Julie's Mix Tape";
                break;
            case "muralSketch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Mural Sketch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mural Sketch";
                break;
            case "neverSleepPills": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Never-Sleep Pills.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Never-Sleep Pills";
                break;
            //Rares
            case "joeyMixTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Joeys Mix Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Joey's Mix Tape";
                break;
            case "stolenSketchBook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Stolen Sketch Book.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stolen Sketch Book";
                break;
            case "stylishGlasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Stylish Sunglasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stylish Sunglasses";
                break;
            case "susieMixTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Susies Mix Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Susie's Mix Tape";
                break;
            case "legionPin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/The Legion Pin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Legion Pin";
                break;
            //Very Rares
            case "bffs": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/BFFs.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "BFFs";
                break;
            case "filthBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Filthy Knife.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Filthy Blade";
                break;
            case "frankMixTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Franks Mix Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Frank's Mix Tape";
                break;
            case "stabWoundStudy": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Stab Wounds Study.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stab Wounds Study";
                break;
            //Ultra Rares
            case "fumingMixTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Fuming Mix Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fuming Mix Tape";
                break;
            case "iridButton": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Legion/Addons/Iridescent Button.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Button";
                break;
        //Plague Addons
            //Commons
            case "healingSalve": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Healing Salve.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Healing Salve";
                break;
            case "limestoneSeal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Limestone Seal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Limestone Seal";
                break;
            case "oliIncense": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Olibanum Incense.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Olibanum Incense";
                break;
            case "prayTabFrag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Prayer Tablet Fragment.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prayer Tablet Fragment";
                break;
            //Uncommons
            case "blessApple": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Blessed Apple.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blessed Apple";
                break;
            case "emeticPot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Emetic Potion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Emetic Potion";
                break;
            case "haemSeal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Haematite Seal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Haematite Seal";
                break;
            case "potentTinct": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Potent Tincture.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Potent Tincture";
                break;
            case "prophyAmu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Prophylactic Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prophylactic Amulet";
                break;
            //Rares
            case "ashApple": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Ashen Apple.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ashen Apple";
                break;
            case "exorAmu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Exorcism Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Exorcism Amulet";
                break;
            case "incenseOint": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Incensed Ointment.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Incensed Ointment";
                break;
            case "infectEme": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Infected Emetic.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Infected Emetic";
                break;
            case "rubbingOil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Rubbing Oil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rubbing Oil";
                break;
            //Very Rares
            case "devotAmu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Devotees Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Devotee's Amulet";
                break;
            case "severToe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Severed Toe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Severed Toe";
                break;
            case "vileEme": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Vile Emetic.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vile Emetic";
                break;
            case "worshipTab": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Worship Tablet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Worship Tablet";
                break;
            //Ultra Rares
            case "blackIncense": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Black Incense.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Black Incense";
                break;
            case "iridSeal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Plague/Addons/Iridescent Seal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Seal";
                break;
        //Ghostface Addons
            //Commons
            case "philly": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Philly.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Philly"';
                break;
            case "cheapCologne": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Cheap Cologne.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cheap Cologne";
                break;
            case "headlineCutouts": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Headline Cut-Outs.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Headline Cut-Outs";
                break;
            case "walleyeMatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Walleyes Matchbook.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Walleye's Matchbook";
                break;
            //Uncommons
            case "cinchStraps": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Cinch Straps.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cinch Straps";
                break;
            case "markedMap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Marked Map.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Marked Map";
                break;
            case "olsenAddressBook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Olsens Address Book.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Olsen's Address Book";
                break;
            case "olsenJournal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Olsens Journal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Olsen's Journal";
                break;
            case "teleLens": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Telephoto Lens.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Telephoto Lens";
                break;
            //Rares
            case "chewedPen": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Chewed Pen.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chewed Pen";
                break;
            case "knifeBeltClip": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Knife Belt Clip.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Knife Belt Clip";
                break;
            case "lastingPerf": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Lasting Perfume.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lasting Perfume";
                break;
            case "leatherKnifeSheath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Leather Knife Sheath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leather Knife Sheath";
                break;
            case "olsenWallet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Olsens Wallet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Olsen's Wallet";
                break;
            //Very Rares
            case "driverLicense": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Drivers License.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Driver's License";
                break;
            case "droplegKnifeSheath": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Drop-Leg Knife Sheath.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Drop-Leg Knife Sheath";
                break;
            case "nightVisMono": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Night Vision Monocular.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Night Vision Monocular";
                break;
            case "victDetailRout": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Victims Detailed Routine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Victim's Detailed Routine";
                break;
            //Ultra Rares
            case "ghostfaceTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Ghost Face Caught on Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = '"Ghost Face Caught on Tape"';
                break;
            case "outdoorSecCam": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghost Face/Addons/Outdoor Security Camera.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Outdoor Security Camera";
                break;
        //Demogorgon Addons
            //Commons
            case "blackHeart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Black Heart.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Black Heart";
                break;
            case "ratLiver": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Rat Liver.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rat Liver";
                break;
            case "ratTail": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Rat Tail.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rat Tail";
                break;
            case "rotPumpkin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Rotten Pumpkin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rotten Pumpkin";
                break;
            //Uncommons
            case "barbGlasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Barbs Glasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Barb's Glasses";
                break;
            case "mewGuts": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Mews Guts.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mew's Guts";
                break;
            case "rotGreenTripe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Rotten Green Tripe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rotten Green Tripe";
                break;
            case "stickLining": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Sticky Lining.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sticky Lining";
                break;
            case "viscWebbing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Viscous Webbing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Viscous Webbing";
                break;
            //Rares
            case "brassCaseLight": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Brass Case Lighter.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Brass Case Lighter";
                break;
            case "deerLung": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Deer Lung.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Deer Lung";
                break;
            case "elevenSoda": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Elevens Soda.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Eleven's Soda";
                break;
            case "thornyVines": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Thorny Vines.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thorny Vines";
                break;
            case "violetWaxcap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Violet Waxcap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Violet Waxcap";
                break;
            //Very Rares
            case "lifeguardWhis": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Lifeguard Whistle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lifeguard Whistle";
                break;
            case "unknownEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Unknown Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Unknown Egg";
                break;
            case "upDownResin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Upside Down Resin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Upside Down Resin";
                break;
            case "vermWebcap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Vermilion Webcap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vermilion Webcap";
                break;
            //Ultra Rares
            case "lepLichen": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Leprose Lichen.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leprose Lichen";
                break;
            case "redMoss": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Demogorgon/Addons/Red Moss.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Red Moss";
                break;
        //Oni Addons
            //Commons
            case "blackenToenail": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Blackened Toenail.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blackened Toenail";
                break;
            case "crackSaka": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Cracked Sakazuki.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cracked Sakazuki";
                break;
            case "paperLant": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Paper Lantern.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Paper Lantern";
                break;
            case "rotRope": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Rotting Rope.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rotting Rope";
                break;
            //Uncommons
            case "bloodSash": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Bloody Sash.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Sash";
                break;
            case "childWoodSword": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Childs Wooden Sword.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Child's Wooden Sword";
                break;
            case "chipSaihai": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Chipped Saihai.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chipped Saihai";
                break;
            case "inkLion": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Ink Lion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ink Lion";
                break;
            case "polishMae": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Polished Maedate.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Polished Maedate";
                break;
            //Rares
            case "kanaiTali": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Kanai-Anzen Talisman.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kanai-Anzen Talisman";
                break;
            case "scalpTopknot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Scalped Topknot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scalped Topknot";
                break;
            case "shatterWaki": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Shattered Wakizashi.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shattered Wakizashi";
                break;
            case "woodOniMask": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Wooden Oni Mask.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wooden Oni Mask";
                break;
            case "yamaSashi": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Yamaoka Sashimono.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yamaoka Sashimono";
                break;
            //Very Rares
            case "akitoCrutch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Akitos Crutch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Akito's Crutch";
                break;
            case "lionFang": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Lion Fang.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lion Fang";
                break;
            case "splintHull": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Splintered Hull.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Splintered Hull";
                break;
            case "tearTenu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Tear-Soaked Tenugui.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tear-Soaked Tenugui";
                break;
            //Ultra Rares
            case "iridCrest": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Iridescent Family Crest.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Family Crest";
                break;
            case "renjiroBloodGlove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Oni/Addons/Renjiros Bloody Glove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Renjro's Bloody Glove";
                break;
        //Deathslinger Addons
            //Commons
            case "modAmmoBelt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Modified Ammo Belt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Modified Ammo Belt";
                break;
            case "rickChain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Rickety Chain.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rickety Chain";
                break;
            case "snakeOil": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Snake Oil.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Snake Oil";
                break;
            case "spitPolishRag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Spit Polish Rag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spit Polish Ring";
                break;
            //Uncommons
            case "chewTobacco": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Chewing Tobacco.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chewing Tobacco";
                break;
            case "jawSmash": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Jaw Smasher.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jaw Smasher";
                break;
            case "marshalBadge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Marshalls Badge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Marshal's Badge";
                break;
            case "poisonOakLeaves": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Poison Oak Leaves.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Poison Oak Leaves";
                break;
            case "rustedSpike": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Rusted Spike.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusted Spike";
                break;
            //Rares
            case "bayshoreGoldTooth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Bayshores Gold Tooth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bayshore's Gold Tooth";
                break;
            case "honeyLocustThorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Honey Locust Thorn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Honey Locust Thorn";
                break;
            case "tinOilCan": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Tin Oil Can.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tin Oil Can";
                break;
            case "wantedPost": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Wanted Poster.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wanted Poster";
                break;
            case "wardenKeys": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Wardens Keys.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Warden's Keys";
                break;
            //Very Rares
            case "barbedWire": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Barbed Wire.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Barbed Wire";
                break;
            case "bayshoreCig": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Bayshores Cigar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bayshore's Cigar";
                break;
            case "goldCreekWhis": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Gold Creek Whiskey.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Gold Creek Whiskey";
                break;
            case "prisonChain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Prison Chain.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prison Chain";
                break;
            //Ultra Rares
            case "hellshireIron": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Hellshire Iron.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hellshire Iron";
                break;
            case "iridCoin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Deathslinger/Addons/Iridescent Coin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Coin";
                break;
        //Executioner Addons
            //Commons
            case "blackStrap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Black Strap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Black Strap";
                break;
            case "copperRing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Copper Ring.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Copper Ring";
                break;
            case "deadButterfly": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Dead Butterfly.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dead Butterfly";
                break;
            case "leadRing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Lead Ring.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lead Ring";
                break;
            //Uncommons
            case "cinderMusicBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Cinderella Music Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cinderella Music box";
                break;
            case "forgotVideo": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Forgotten Videotape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Forgotten Videotape";
                break;
            case "leopardFabric": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Leopard-Print Fabric.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leopard-Print Fabric";
                break;
            case "spearhead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Spearhead.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spearhead";
                break;
            case "waxDoll": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Wax Doll.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wax Doll";
                break;
            //Rares
            case "burnManPaint": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Burning Man Painting.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Burning Man Painting";
                break;
            case "mannequinFoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Mannequin Foot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mannequin Foot";
                break;
            case "mistDayRemainJudge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Misty Day Remains of Judgement.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Misty Day, Remains of Judgement";
                break;
            case "tabOppress": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Tablet of the Oppressor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tablet of the Oppressor";
                break;
            case "valSectPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Valtiel Sect Photograph.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Valtiel Sect Photograph";
                break;
            //Very Rares
            case "crimCereBook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Crimson Ceremony Book.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crimson Ceremony Book";
                break;
            case "lostMemoBook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Lost Memories Book.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lost Memories Book";
                break;
            case "rustColorEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Rust-Coloured Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rust-Coloured Egg";
                break;
            case "scarletEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Scarlet Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Scarlet Egg";
                break;
            //Ultra Rares
            case "iridSealMeta": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Iridescent Seal of Metatron.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Seal of Metatron";
                break;
            case "obsidGoblet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Executioner/Addons/Obsidian Goblet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Obsidian Goblet";
                break;
        //Blight Addons
            //Commons
            case "chipMono": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Chipped Monocle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chipped Monocle";
                break;
            case "comp7": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Compound Seven.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Compound Seven";
                break;
            case "foxglove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Foxglove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Foxglove";
                break;
            case "placeboTab": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Placebo Tablet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Placebo Tablet";
                break;
            //Uncommons
            case "blightRat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Blighted Rat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blighted Rat";
                break;
            case "cankerThorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Canker Thorn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Canker Thorn";
                break;
            case "plagBile": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Plague Bile.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Plague Bile";
                break;
            case "pustDust": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Pustula Dust.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pustula Dust";
                break;
            case "shredNotes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Shredded Notes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shredded Notes";
                break;
            //Rares
            case "adrenVial": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Adrenaline Vial.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Adrenaline Vial";
                break;
            case "blightCrow": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Blighted Crow.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blighted Crow";
                break;
            case "comp21": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Compound Twenty-One.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Compound Twenty-One";
                break;
            case "roseTonic": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Rose Tonic.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rose Tonic";
                break;
            case "umbraSalt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Umbra Salts.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Umbra Salts";
                break;
            //Very Rares
            case "alchemRing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Alchemists Ring.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Alchemist's Ring";
                break;
            case "soulChem": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Soul Chemical.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Soul Chemical";
                break;
            case "summonStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Summoning Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Summoning Stone";
                break;
            case "vigoJourn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Vigos Journal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vigo's Journal";
                break;
            //Ultra Rares
            case "comp33": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Compound Thirty-Three.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Compound Thirty-Three";
                break;
            case "iridBlightTag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Blight/Addons/Iridescent Blight Tag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Blight Tag";
                break;
        //Twins Addons
            //Commons
            case "catFig": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Cat Figurine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cat Figurine";
                break;
            case "sourMilk": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Soured Milk.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Soured Milk";
                break;
            case "tinyFingernail": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Tiny Fingernail.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tiny Fingernail";
                break;
            case "toySword": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Toy Sword.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Toy Sword";
                break;
            //Uncommons
            case "babyTeeth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Baby Teeth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Baby Teeth";
                break;
            case "bloodBlackHood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Bloody Black Hood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Black Hood";
                break;
            case "catEye": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Cats Eye.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cat's Eye";
                break;
            case "cereCandela": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Ceremonial Candelabrum.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ceremonial Candelabrum";
                break;
            case "madeleineGlove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Madeleines Glove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Madeleine's Glove";
                break;
            //Rares
            case "madeleineScarf": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Madeleines Scarf.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Madeleine's Scarf";
                break;
            case "rustedNeedle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Rusted Needle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rusted Needle";
                break;
            case "sewerSludge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Sewer Sludge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sewer Sludge";
                break;
            case "staleBiscuit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Stale Biscuit.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stale Biscuit";
                break;
            case "weightRattle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Weighty Rattle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Weighty Rattle";
                break;
            //Very Rares
            case "dropPerf": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Drop of Perfume.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Drop of Perfume";
                break;
            case "forestStew": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Forest Stew.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Forest Stew";
                break;
            case "spinTop": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Spinning Top.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spinning Top";
                break;
            case "victorSoldier": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Victors Soldier.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Victor's Soldier";
                break;
            //Ultra Rares
            case "iridPendant": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Iridescent Pendant.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Pendant";
                break;
            case "silencingCloth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Twins/Addons/Silencing Cloth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Silencing Cloth";
                break;
        //Trickster Addons
            //Commons
            case "infernoWire": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Inferno Wires.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Inferno Wires";
                break;
            case "killPartChords": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Killing Part Chords.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Killing Part Chords";
                break;
            case "mementoBlades": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Memento Blades.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Memento Blades";
                break;
            case "trickPouch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Trick Pouch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trick Pouch";
                break;
            //Uncommons
            case "cageHeartShoe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Caged Heart Shoes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Caged Heart Shoes";
                break;
            case "jiwoonAuto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Ji-Woons Autograph.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ji-Woon's Autograph";
                break;
            case "luckyBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Lucky Blade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lucky Blade";
                break;
            case "onTargSing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/On Target Single.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "On Target Single";
                break;
            case "teqMoonrock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Tequila Moonrock.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tequila Moonrock";
                break;
            //Rares
            case "bloodBoa": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Bloody Boa.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Boa";
                break;
            case "fizzSoda": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Fizz-Spin Soda.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fizz-Spin Soda";
                break;
            case "melodiMurder": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Melodious Murder.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Melodious Murder";
                break;
            case "ripperBrace": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Ripper Brace.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ripper Brace";
                break;
            case "waitYouWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Waiting For You Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Waiting For You Watch";
                break;
            //Very Rares
            case "cutThruSing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Cut Thru U Single.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cut Thru U Single";
                break;
            case "diaCuff": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Diamond Cufflinks.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Diamond Cufflinks";
                break;
            case "edgeRevAlbum": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Edge of Revival Album.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Edge of Revival Album";
                break;
            case "trickBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Trick Blades.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trick Blades";
                break;
            //Ultra Rares
            case "deathThroesComp": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Death THroes Compilation.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Death Throes Compilation";
                break;
            case "iridPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Trickster/Addons/Iridescent Photocard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Photocard";
                break;
        //Nemesis Addons
            //Commons
            case "brianIntestine": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Brians Intestine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Brian's Intestine";
                break;
            case "damageSyringe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Damaged Syringe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Damaged Syringe";
                break;
            case "starsFieldComMan": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/STARS Field Combat Manual.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "S.T.A.R.S. Field Combat Manual";
                break;
            case "visitWrist": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Visitor Wristband.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Visitor Wristband";
                break;
            //Uncommons
            case "adminWrist": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Admin Wristband.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Admin Wristband";
                break;
            case "adrenInject": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Adrenaline Injector.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Adrenaline Injector";
                break;
            case "marvBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Marvins Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Marvin's Blood";
                break;
            case "mikhailEye": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Mikhails Eye.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mikhail's Eye";
                break;
            case "zomHeart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Zombie Heart.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Zombie Heart";
                break;
            //Rares
            case "lickTongue": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Licker Tongue.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Licker Tongue";
                break;
            case "plant43Vines": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Plant 43 Vines.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Plant 43 Vines";
                break;
            case "seroInject": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Serotonin Injector.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Serotonin Injector";
                break;
            case "tVirusSamp": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/T-Virus Sample.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "T-Virus Sample";
                break;
            case "tyrantGore": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Tyrant Gore.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tyrant Gore";
                break;
            //Very Rares
            case "brokeRecCoin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Broken Recovery Coin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Recovery Coin";
                break;
            case "depleteInkRib": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Depleted Ink Ribbon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Depleted Ink Ribbon";
                break;
            case "jillSand": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Jills Sandwich.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jill's Sandwich";
                break;
            case "neaPara": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Ne-a Parasite.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ne-α Parasite";
                break;
            //Ultra Rares
            case "iridUmbBadge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Iridescent Umbrella Badge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Umbrella Badge";
                break;
            case "shatterStarsBadge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Nemesis/Addons/Shattered STARS Badge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shattered S.T.A.R.S. Badge";
                break;
        //Cenobite Addons
            //Commons
            case "bentNail": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Bent Nail.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bent Nail";
                break;
            case "burnCandle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Burning Candle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Burning Candle";
                break;
            case "leatherStrip": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Leather Strip.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leather Strip";
                break;
            case "livelyCrickets": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Lively Crickets.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lively Crickets";
                break;
            //Uncommons
            case "flickerTele": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Flickering Television.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Flickering Television";
                break;
            case "liquiGore": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Liquified Gore.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Liquified Gore";
                break;
            case "skewerRat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Skewered Rat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Skewered Rat";
                break;
            case "spoilMeal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Spoiled Meal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spoiled Meal";
                break;
            case "wrigMaggots": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Wriggling Maggots.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wriggling Maggots";
                break;
            //Rares
            case "frankHeart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Franks Heart.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Frank's Heart";
                break;
            case "larryBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Larrys Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Larry's Blood";
                break;
            case "larryRemains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Larrys Remains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Larry's Remains";
                break;
            case "sliceFrank": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Slice of Frank.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Slice of Frank";
                break;
            case "torturePillar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Torture Pillar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Torture Pillar";
                break;
            //Very Rares
            case "chattererTooth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Chatterers Tooth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chatterer's Tooth";
                break;
            case "greasyBlackLens": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Greasy Black Lens.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Greasy Black Lens";
                break;
            case "impalingWire": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Impaling Wire.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Impaling Wire";
                break;
            case "origPain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Original Pain.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Original Pain";
                break;
            //Ultra Rares
            case "engineerFang": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Engineers Fang.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Engineer's Fang";
                break;
            case "iridLamentConfig": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Cenobite/Addons/Iridescent Lament Configuration.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Lament Configuration";
                break;
        //Artist Addons
            //Commons
            case "chocloCorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Choclo Corn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Choclo Corn";
                break;
            case "oilPaints": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Oil Paints.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Oil Paints";
                break;
            case "thickTar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Thick Tar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thick Tar";
                break;
            case "vibObit": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Vibrant Obituary.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vibrant Obituary";
                break;
            //Uncommons
            case "autoDraw": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Automatic Drawing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Automatic Drawing";
                break;
            case "festerCarrion": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Festering Carrion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Festering Carrion";
                break;
            case "stillLifeCrow": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Still Life Crow.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Still Life Crow";
                break;
            case "untitledAgony": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Untitled Agony.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Untitled Agony";
                break;
            case "velvetFab": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Velvet Fabric.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Velvet Fabric";
                break;
            //Rares
            case "charcoalStick": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Charcoal Stick.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Charcoal Stick";
                break;
            case "darkInk": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Darkest Ink.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Darkest Ink";
                break;
            case "oGriefLover": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/O Grief O Lover.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "O Grief, O Lover";
                break;
            case "silverBell": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Silver Bell.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Silver Bell";
                break;
            case "thornyNest": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Thorny Nest.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thorny Nest";
                break;
            //Very Rares
            case "inkEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Ink Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ink Egg";
                break;
            case "matiasBabyShoes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Matias Baby Shoes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Matias' Baby Shoes";
                break;
            case "severHands": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Severed Hands.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Severed Hands";
                break;
            case "severTongue": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Severed Tongue.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Severed Tongue";
                break;
            //Ultra Rares
            case "gardenRot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Garden of Rot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Garden of Rot";
                break;
            case "iridFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Artist/Addons/Iridescent Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Feather";
                break;
        //Onryo Addons
            //Commons
            case "cabinSign": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Cabin Sign.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cabin Sign";
                break;
            case "motherMirror": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Mothers Mirror.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mother's Mirror";
                break;
            case "oldNews": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Old Newspaper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Old Newspaper";
                break;
            case "videoCopy": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Videotape Copy.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Videotape Copy";
                break;
            //Uncommons
            case "clumpHair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Clump of Hair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Clump of Hair";
                break;
            case "reikoWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Reikos Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Reiko's Watch";
                break;
            case "seaSoakCloth": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Sea-Soaked Cloth.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sea-Soaked Cloth";
                break;
            case "wellStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Well Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Well Stone";
                break;
            case "yoichiFishNet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Yoichis Fishing Net.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yoichi's Fishing Net";
                break;
            //Rares
            case "bloodFingernails": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Bloody Fingernails.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Fingernails";
                break;
            case "motherComb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Mothers Comb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mother's Comb";
                break;
            case "rickPinwheel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Rickety Pinwheel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rickety Pinwheel";
                break;
            case "ringDraw": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Ring Drawing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ring Drawing";
                break;
            case "wellWater": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Well Water.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Well Water";
                break;
            //Very Rares
            case "distortPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Distorted Photo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Distorted Photo";
                break;
            case "tapeEditDeck": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Tape Editing Deck.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tape Editing Deck";
                break;
            case "telephone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Telephone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Telephone";
                break;
            case "vcr": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/VCR.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "VCR";
                break;
            //Ultra Rares
            case "iridVideo": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Iridescent Videotape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Videotape";
                break;
            case "remoteControl": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Onryo/Addons/Remote Control.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Remote Control";
                break;
        //Dredge Addons
            //Commons
            case "caffeineTab": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Caffiene Tablets.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Caffeine Tablets";
                break;
            case "followCowl": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Followers Cowl.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Follower's Cowl";
                break;
            case "mortarPestle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Mortar and Pestle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mortar and Pestle";
                break;
            case "woodPlank": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Wooden Plank.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wooden Plank";
                break;
            //Uncommons
            case "airFreshener": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Air Freshener.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Air Freshener";
                break;
            case "burntLetters": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Burnt Letters.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Burnt Letters";
                break;
            case "fallShingle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Fallen Shingle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fallen Shingle";
                break;
            case "haddieCalendar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Haddies Calendar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Haddie's Calendar";
                break;
            case "malthinkSkull": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Malthinkers Skull.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Malthinker's Skull";
                break;
            //Rares
            case "brokeDoll": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Broken Doll.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Doll";
                break;
            case "destroyPillow": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Destroyed Pillow.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Destroyed Pillow";
                break;
            case "ottomaWriting": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Ottomarian Writing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ottomarian Writing";
                break;
            case "warHelmet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/War Helmet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "War Helmet";
                break;
            case "worryStone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Worry Stone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Worry Stone";
                break;
            //Very Rares
            case "boatKey": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Boat Key.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Boat Key";
                break;
            case "fieldRecord": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Field Recorder.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Field Recorder";
                break;
            case "lavaMic": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Lavalier Microphone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lavalier Microphone";
                break;
            case "tillBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Tilling Blade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tilling Blade";
                break;
            //Ultra Rares
            case "iridWoodPlank": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Iridescent Wooden Plank.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Wooden Plank";
                break;
            case "sacKnife": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dredge/Addons/Sacrificial Knife.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sacrificial Knife";
                break;
        //Mastermind Addons
            //Commons
            case "jewelBeetle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Jewel Beetle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jewel Beetle";
                break;
            case "rpdShoWalkie": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/RPD Shoulder Walkie.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "R.P.D. Shoulder Walkie";
                break;
            case "unicornMedal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Unicorn Medallion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Unicorn Medallion";
                break;
            case "uroTendril": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Uroboros Tendril.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Uroboros Tendril";
                break;
            //Uncommons
            case "bullhorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Bullhorn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bullhorn";
                break;
            case "chaliceGold": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Chalice Gold.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chalice (Gold)";
                break;
            case "leatherGloves": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Leather Gloves.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leather Gloves";
                break;
            case "lionMedal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Lion Medallion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lion Medallion";
                break;
            case "looseCrank": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Loose Crank.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Loose Crank";
                break;
            //Rares
            case "eggGold": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Egg Gold.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Egg (Gold)";
                break;
            case "maidenMedal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Maiden Medallion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Maiden Medallion";
                break;
            case "portSafe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Portable Safe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Portable Safe";
                break;
            case "redHerb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Red Herb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Red Herb";
                break;
            case "videoConDev": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Video Conference Device.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Video Conference Device";
                break;
            //Very Rares
            case "darkSunglasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Dark Sunglasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dark Sunglasses";
                break;
            case "greenHerb": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Green Herb.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Green Herb";
                break;
            case "heliStick": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Helicopter Stick.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Helicopter Stick";
                break;
            case "uroVirus": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Uroboros Virus.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Uroboros Virus";
                break;
            //Ultra Rares
            case "iridUroVial": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Iridescent Uroboros Vial.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Uroboros Vial";
                break;
            case "labPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Mastermind/Addons/Lab Photo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lab Photo";
                break;
        //Knight Addons
            //Commons
            case "grittyLump": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Gritty Lump.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Gritty Lump";
                break;
            case "mapRealm": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Map of the Realm.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Map of the Realm";
                break;
            case "pillageMead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Pillaged Mead.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pillaged Mead";
                break;
            case "tatterTabard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Tattered Tabard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tattered Tabard";
                break;
            //Uncommons
            case "battleAxeHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Battle Axe Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Battle Axe Head";
                break;
            case "callArms": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Call to Arms.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Call to Arms";
                break;
            case "coldSteelMana": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Cold Steel Manacles.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cold Steel Manacles";
                break;
            case "driedHorsemeat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Dried Horsemeat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dried Horsemeat";
                break;
            case "treatedBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Treated Blade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Treated Blade";
                break;
            //Rares
            case "brokeHilt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Broken Hilt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Hilt";
                break;
            case "grimIronMask": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Grim Iron Mask.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Grim Iron Mask";
                break;
            case "ironworkTongs": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Ironworkers Tongs.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ironworker's Tongs";
                break;
            case "sharpMount": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Sharpened Mount.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sharpened Mount";
                break;
            case "townWatchTorch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Town Watchs Torch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Town Watch's Torch";
                break;
            //Very Rares
            case "blacksmithHammer": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Blacksmiths Hammer.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blacksmith's Hammer";
                break;
            case "flintSteel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Flint and Steel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Flint and Steel";
                break;
            case "healingPoul": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Healing Poultice.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Healing Poultice";
                break;
            case "jailerChime": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Jailers Chimes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jailer's Chimes";
                break;
            //Ultra Rares
            case "iridComBan": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Iridescent Company Banner.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Company Banner";
                break;
            case "knightCont": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Knight/Addons/Knights Contract.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Knight's Contract";
                break;
        //Skull Merchant Addons
            //Commons
            case "adiValIssue": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Adi Valente Issue 1.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Adi Valente Issue 1";
                break;
            case "highCurrUpgrade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/High-Current Upgrade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "High-Current Upgrade";
                break;
            case "highPowFlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/High-Power Floodlight.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "High-Power Floodlight";
                break;
            case "ultraSpeak": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Ultrasonic Speaker.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ultrasonic Speaker";
                break;
            //Uncommons
            case "adaptLight": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Adaptive Lighting.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Adaptive Lighting";
                break;
            case "lowPowMode": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Low-Power Mode.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Low-Power Mode";
                break;
            case "shotgunSpeak": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Shotgun Speakers.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shotgun Speakers";
                break;
            case "stereoRemMic": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Stereo Remote Mic.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stereo Remote Mic";
                break;
            case "supercharge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Supercharge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Supercharge";
                break;
            //Rares
            case "brownNoiseGen": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Brown Noise Generator.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Brown Noise Generator";
                break;
            case "infraUpgrade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Infrared Upgrade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Infrared Upgrade";
                break;
            case "looseScrew": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Loose Screw.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Loose Screw";
                break;
            case "powderGlass": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Powdered Glass.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Powdered Glass";
                break;
            case "vitTarProcess": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Vital Targeting Processor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vital Targeting Processor";
                break;
            //Very Rares
            case "advMovePred": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Advanced Movement Prediction.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Advanced Movement Prediction";
                break;
            case "geographRead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Geographical Readout.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Geographical Readout";
                break;
            case "protoRotor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Prototype Rotor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prototype Rotor";
                break;
            case "randomStorbe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Randomised Strobes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Randomised Strobes";
                break;
            //Ultra Rares
            case "expireBatt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Expired Batteries.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Expired Batteries";
                break;
            case "iridUnpubManu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Skull Merchant/Addons/Iridescent Unpublished Manuscript.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Unpublished Manuscript";
                break;
        //Singularity Addons
            //Commons
            case "brokeSecKey": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Broken Security Key.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Security Key";
                break;
            case "diagToolRepair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Diagnostic Tool Repair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Diagnostic Tool (Repair)";
                break;
            case "heavyWater": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Heavy Water.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Heavy Water";
                break;
            case "nutSlurry": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Nutritional Slurry.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Nutritional Slurry";
                break;
            //Uncommons
            case "androidArm": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Android Arm.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Android Arm";
                break;
            case "cremateRemain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Cremated Remains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cremated Remains";
                break;
            case "cryoGel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Cryo Gel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cryo Gel";
                break;
            case "kidBallGlove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Kids Ball Glove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kid's Ball Glove";
                break;
            case "ultraSensor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Ultrasonic Sensor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ultrasonic Sensor";
                break;
            //Rares
            case "holoGen": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Hologram Generator.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hologram Generator";
                break;
            case "hyperSpray": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Hyperawareness Spray.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hyperawareness Spray";
                break;
            case "liveWire": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Live Wires.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Live Wires";
                break;
            case "nanoGel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Nanomachine Gel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Nanomachine Gel";
                break;
            case "spentOxyTank": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Spent Oxygen Tank.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spent Oxygen Tank";
                break;
            //Very Rares
            case "crewMani": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Crew Manifest.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crew Manifest";
                break;
            case "diagToolConstruct": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Diagnostic Tool Construction.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Diagnostic Tool (Construction)";
                break;
            case "foreignPlantFib": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Foreign Plant Fibres.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Foreign Plant Fibres";
                break;
            case "somaFamPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Soma Family Photo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Soma Family Photo";
                break;
            //Ultra Rares
            case "deniRequisForm": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Denied Requisition Form.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Denied Requisition Form";
                break;
            case "iridCrystalShard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Singularity/Addons/Iridescent Crystal Shard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Crystal Shard";
                break;
        //Xenomorph Addons
            //Commons
            case "cerealRation": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Cereal Rations.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cereal Rations";
                break;
            case "drinkBird": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Drinking Bird.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Drinking Bird";
                break;
            case "ovomorph": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Ovomorph.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ovomorph";
                break;
            case "ripleyWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Ripleys Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ripley's Watch";
                break;
            //Uncommons
            case "ashInnards": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Ashs Innards.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ash's Innards";
                break;
            case "brettCap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Bretts Cap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Brett's Cap";
                break;
            case "crewHeadset": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Crew Headset.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crew Headset";
                break;
            case "lambertStarMap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Lamberts Star Map.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lambert's Star Map";
                break;
            case "lightWand": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Light Wand.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Light Wand";
                break;
            //Rares
            case "emergHelmet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Emergency Helmet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Emergency Helmet";
                break;
            case "kaneHelmet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Kanes Helmet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kane's Helmet";
                break;
            case "moultSkin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Moulted Skin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Moulted Skin";
                break;
            case "multiHatchet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Multipurpose Hatchet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Multipurpose Hatchet";
                break;
            case "parkerHeadband": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Parkers Headband.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Parker's Headband";
                break;
            //Very Rares
            case "catCarrier": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Cat Carrier.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cat Carrier";
                break;
            case "harpoonGun": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Harpoon Gun.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Harpoon Gun";
                break;
            case "selfDestBolt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Self-Destruct Bolt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Self-Destruct Bolt";
                break;
            case "semiKeyBoard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Semiotic Keyboard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Semiotic Keyboard";
                break;
            //Ultra Rares
            case "acidicBlood": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Acidic Blood.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Acidic Blood";
                break;
            case "improvCattleProd": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Xenomorph/Addons/Improvised Cattle Prod.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Improvised Cattle Prod";
                break;
        //Good Guy Addons
            //Commons
            case "dollEyes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Doll Eyes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Doll Eyes";
                break;
            case "goodGuyBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Good Guy Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Good Guy Box";
                break;
            case "strobLight": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Strobing Light.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Strobing Light";
                break;
            case "tinyScalpel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Tiny Scapel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tiny Scalpel";
                break;
            //Uncommons
            case "autoScrewdriver": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Automatic Screwdriver.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Automatic Screwdriver";
                break;
            case "electricCarvKnife": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Electric Carving Knife.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Electric Carving Knife";
                break;
            case "hairSprayCandle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Hair Spray and Candle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hair Spray & Candle";
                break;
            case "jumpRope": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Jump Rope.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jump Rope";
                break;
            case "powerDrill": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Power Drill.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Power Drill";
                break;
            //Rares
            case "portTv": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Portable TV.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Portable TV";
                break;
            case "ratPoison": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Rat Poison.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rat Poison";
                break;
            case "runningShoes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Running Shoes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Running Shoes";
                break;
            case "silkPillow": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Silk Pillow.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Silk Pillow";
                break;
            case "yardstick": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Yardstick.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yardstick";
                break;
            //Very Rares
            case "mirrorShards": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Mirror Shards.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mirror Shards";
                break;
            case "pileNails": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Pile of Nails.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pile of Nails";
                break;
            case "plasticBag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Plastic Bag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Plastic Bag";
                break;
            case "straightRazor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Straight Razor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Straight Razor";
                break;
            //Ultra Rares
            case "hardHat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Hard Hat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hard Hat";
                break;
            case "iridAmu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Good Guy/Addons/Iridescent Amulet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Amulet";
                break;
        //Unknown Addons
            //Commons
            case "blurryPhoto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Blurry Photo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blurry Photo";
                break;
            case "punctEyeball": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Punctured Eyeball.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Punctured Eyeball";
                break;
            case "rabbitFoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Rabbits Foot.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rabbit's Foot";
                break;
            case "sketchAttempt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Sketch Attempt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sketch Attempt";
                break;
            //Uncommons
            case "devUndisOrigin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Device of Undisclosed Origin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Device of Undisclosed Origin";
                break;
            case "lastKnownRecord": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Last Known Recording.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Last Known Recording";
                break;
            case "noteTheories": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Notebook of Theories.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Notebook of Theories";
                break;
            case "slashBackpack": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Slashed Backpack.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Slashed Backpack";
                break;
            case "victimMap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Victims Map.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Victim's Map";
                break;
            //Rares
            case "bMoviePoster": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/B-Movie Poster.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "B-Movie Poster";
                break;
            case "footprintCast": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Footprint Cast.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Footprint Cast";
                break;
            case "frontPageArticle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Front-Page Article.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Front-Page Article";
                break;
            case "hypnoWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Hypnotists Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hypnotist's Watch";
                break;
            case "vanishBox": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Vanishing Box.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vanishing Box";
                break;
            //Very Rares
            case "discardMilkCart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Discarded Milk Carton.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Discarded Milk Carton";
                break;
            case "homemadeMask": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Homemade Mask.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Homemade Mask";
                break;
            case "obscureGameCart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Obscure Game Cartridge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Obscure Game Cartridge";
                break;
            case "serumVial": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Serum Vial.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Serum Vial";
                break;
            //Ultra Rares
            case "capDark": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Captured by the Dark.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Captured by the Dark";
                break;
            case "iridOssRep": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Unknown/Addons/Iridescent OSS Report.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent OSS Report";
                break;
        //Lich Addons
            //Commons
            case "crystalBall": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Crystal Ball.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crystal Ball";
                break;
            case "ravenFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Ravens Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Raven's Feather";
                break;
            case "tatterHeadband": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Tattered Headband.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Tattered Headband";
                break;
            case "trickGlove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Tricksters Glove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trickster's Glove";
                break;
            //Uncommons
            case "glassEye": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Glass Eye.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Glass Eye";
                break;
            case "lantReveal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Lantern of Revealing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lantern of Revealing";
                break;
            case "potSpeed": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Potion of Speed.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Potion of Speed";
                break;
            case "ringSpellStor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Ring of Spell Storing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ring of Spell Storing";
                break;
            case "ringTelekin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Ring of Telekinesis.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ring of Telekinesis";
                break;
            //Rares
            case "bootSpeed": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Boots of Speed.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Boots of Speed";
                break;
            case "cloakElven": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Cloak of Elvenkind.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cloak of Elvenkind";
                break;
            case "ornateHorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Ornate Horn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ornate Horn";
                break;
            case "pearlPower": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Pearl of Power.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pearl of Power";
                break;
            case "staffWither": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Staff of Withering.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Staff of Withering";
                break;
            //Very Rares
            case "bagHold": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Bag of Holding.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bag of Holding";
                break;
            case "cloakInvis": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Cloak of Invisibility.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cloak of Invisibility";
                break;
            case "dragonDagger": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Dragontooth Dagger.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dragontooth Dagger";
                break;
            case "robeEyes": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Robe of Eyes.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Robe of Eyes";
                break;
            //Ultra Rares
            case "iridBookVileDark": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Iridescent Book of Vile Darkness.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Book of Vile Darkness";
                break;
            case "vorpalSword": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Lich/Addons/Vorpal Sword.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Vorpal Sword";
                break;
        //Dark Lord Addons
            //Commons
            case "cerbTalon": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Cerberus Talon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cerburus Talon";
                break;
            case "clockTowerGear": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Clock Tower Gear.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Clock Tower Gear";
                break;
            case "rubyCirclet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Ruby Circlet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ruby Circlet";
                break;
            case "travHat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Travellers Hat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Traveller's Hat";
                break;
            //Uncommons
            case "bloodFillGob": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Blood-Filled Goblet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blood-Filled Goblet";
                break;
            case "magicTicket": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Magical Ticket.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Magical Ticket";
                break;
            case "moonstoneNeck": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Moonstone Necklace.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Moonstone Necklace";
                break;
            case "whiteWolfMedal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/White Wolf Medallion.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "White Wolf Medallion";
                break;
            case "wingedBoot": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Winged Boots.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Winged Boots";
                break;
            //Rares
            case "forceEcho": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Force of Echo.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Force of Echo";
                break;
            case "killDoll": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Killer Doll.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Killer Doll";
                break;
            case "pocketWatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Pocket Watch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pocket Watch";
                break;
            case "sunglasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Sunglasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sunglasses";
                break;
            case "sylphFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Sylph Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sylph Feather";
                break;
            //Very Rares
            case "cubeZoe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Cube of Zoe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Cube of Zoe";
                break;
            case "lapisLazuli": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Lapis Lazuli.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lapis Lazuli";
                break;
            case "medusaHair": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Medusas Hair.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Medusa's Hair";
                break;
            case "wargFang": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Wargs Fang.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Warg's Fang";
                break;
            //Ultra Rares
            case "alucardShield": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Alucards Shield.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Alucard's Shield";
                break;
            case "iridRingVlad": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Dark Lord/Addons/Iridescent Ring of Vlad.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Ring of Vlad";
                break;
        //Houndmaster Addons
            //Commons
            case "creatureBone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Creatures Bone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Creature's Bone";
                break;
            case "stickyPitch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Sticky Pitch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sticky Pitch";
                break;
            case "trainerBook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Trainers Book.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Trainer's Book";
                break;
            case "youngCoconut": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Young Coconut.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Young Coconut";
                break;
            //Uncommons
            case "barleyMeal": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Barley Meal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Barley Meal";
                break;
            case "belayingPins": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Belaying Pins.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Belaying Pins";
                break;
            case "knottedRope": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Knotted Rope.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Knotted Rope";
                break;
            case "smokedSnapper": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Smoked Snapper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Smoked Snapper";
                break;
            case "spyglass": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Spyglass.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spyglass";
                break;
            //Rares
            case "fattyMeat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Fatty Meal.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fatty Meat";
                break;
            case "spikedCollar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Spiked Collar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spiked Collar";
                break;
            case "trainingBell": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Training Bell.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Training Bell";
                break;
            case "unfinishMap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Unfinished Map.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Unfinished Map";
                break;
            case "waterskin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Waterskin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Waterskin";
                break;
            //Very Rares
            case "gunpowderTin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Gunpowder Tin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Gunpowder Tin";
                break;
            case "leatherHarness": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Leather Harness.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Leather Harness";
                break;
            case "marlinspike": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Marlinspike.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Marlinspike";
                break;
            case "shipFigurehead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Ship Figurehead.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ship Figurehead";
                break;
            //Ultra Rares
            case "iridWheelHandle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Iridescent Wheel Handle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Wheel Handle";
                break;
            case "tornNovel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Houndmaster/Addons/Torn Novel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Torn Novel";
                break;
        //Ghoul Addons
            //Commons
            case "anteikuApron": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Anteiku Apron.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Anteiku Apron";
                break;
            case "freshCoffee": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Fresh Coffee.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Fresh Coffee";
                break;
            case "kanekiWallet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Kanekis Wallet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kaneki's Wallet";
                break;
            case "blackGoatEgg": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/The Black Goats Egg.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Black Goat's Egg";
                break;
            //Uncommons
            case "bloodStainedHandkerchief": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Blood-Stained Handkerchief.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blood-Stained Handkerchief";
                break;
            case "brokenChain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Broken Chain.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Chain";
                break;
            case "hideHeadphones": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Hides Headphones.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hide's Headphones";
                break;
            case "kanekiSatchel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Kanekis Satchel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Kaneki's Satchel";
                break;
            case "taiyaki": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Taiyaki.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Taiyaki";
                break;
            //Rares
            case "amonNecktie": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Amons Necktie.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Amon's Necktie";
                break;
            case "aogiriTreeRobe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Aogiri Tree Robe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Aogiri Tree Robe";
                break;
            case "madoGlove": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Mados Glove.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mado's Glove";
                break;
            case "redSpiderLily": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Red Spider Lily.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Red Spider Lily";
                break;
            case "rizeGlasses": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Rizes Glasses.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rize's Glasses";
                break;
            //Very Rares
            case "ccgIDCard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/CCG ID Card.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "CCG ID Card";
                break;
            case "hinamiUmbrella": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Hinamis Umbrella.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Hinami's Umbrella";
                break;
            case "redHeadedCentipede": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Red-Headed Centipede.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Red-Headed Centipede";
                break;
            case "tortureApparatus": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Torture Apparatus.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Torture Apparatus";
                break;
            //Ultra Rares
            case "iridEyePatch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Iridescent Eye Patch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Eye Patch";
                break;
            case "yamoriMask": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Ghoul/Addons/Yamoris Mask.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Yamori's Mask";
                break;
        //Animatronic Addons
            //Commons
            case "greasyPaperPlate": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Greasy Paper Plate.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Greasy Paper Plate";
                break;
            case "helpWantedAd": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Help Wanted Ad.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Help Wanted Ad";
                break;
            case "restaurantMenu": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Restaurant Menu.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Restaurant Menu";
                break;
            case "rottenPizza": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Rotten Pizza.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rotten Pizza";
                break;
            //Uncommons
            case "officePhone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Office Phone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Office Phone";
                break;
            case "partyHat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Party Hat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Party Hat";
                break;
            case "rippedCurtain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Ripped Curtain.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Ripped Curtain";
                break;
            case "securityGuardBadge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Security Guards Badge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Security Guard's Badge";
                break;
            case "streamers": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Streamers.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Streamers";
                break;
            //Rares
            case "bonnieGuitarStrings": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Bonnies Guitar Strings.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bonnie's Guitar Strings";
                break;
            case "chicaBib": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Chicas Bib.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chica's Bib";
                break;
            case "foxyHook": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Foxys Hook.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Foxy's Hook";
                break;
            case "freddyHat": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Freddys Hat.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Freddy's Hat";
                break;
            case "purpleGuyDrawing": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Purple Guy Drawing.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Purple Guy Drawing";
                break;
            //Very Rares
            case "accessPanel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Access Panel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Access Panel";
                break;
            case "celebratePoster": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Celebrate Poster.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Celebrate! Poster";
                break;
            case "endoCPU": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Endo CPU.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Endo CPU";
                break;
            case "lootBag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Loot Bag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Loot Bag";
                break;
            //Ultra Rares
            case "fazCoin": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Faz-Coin.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Faz-Coin";
                break;
            case "iridRemnant": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Animatronic/Addons/Iridescent Remnant.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Remnant";
                break;
        //Krasue Addons
            //Commons
            case "brokenTiara": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Broken Tiara.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Tiara";
                break;
            case "firstLibretto": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/First Libretto.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "First Libretto";
                break;
            case "lucklessMouse": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Luckless Mouse.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Luckless Mouse";
                break;
            case "stickyLozenge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Sticky Lozenge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sticky Lozenge";
                break;
            //Uncommons
            case "chunkMalai": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Chunk of Malai.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chunk of Malai";
                break;
            case "crumpledSheetMusic": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Crumpled Sheet Music.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crumpled Sheet Music";
                break;
            case "defectiveMetronome": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Defective Metronome.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Defective Metronome";
                break;
            case "pigsEye": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Pigs Eye.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pig's Eye";
                break;
            case "wrigglingParasite": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Wriggling Parasite.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wriggling Parasite";
                break;
            //Rares
            case "dulledKnife": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Dulled Knife.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dulled Knife";
                break;
            case "framedNewspaper": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Framed Newspaper.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Framed Newspaper";
                break;
            case "janjiraHand": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Janjiras Hand.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Janjira's Hand";
                break;
            case "spatteredHandkerchief": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Spattered Handkerchief.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Spattered Handkerchief";
                break;
            case "theatreBinoculars": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Theatre Binoculars.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Theatre Binoculars";
                break;
            //Very Rares
            case "lorenzaRemain": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Lorenzas Remains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Lorenza's Remains";
                break;
            case "mysteriousElixir": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Mysterious Elixir.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mysterious Elixir";
                break;
            case "queenSceptre": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Queens Sceptre.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Queen's Sceptre";
                break;
            case "rottenSwine": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Rotten Swine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rotten Swine";
                break;
            //Ultra Rares
            case "chickenHead": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Chicken Head.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chicken Head";
                break;
            case "shreddedGown": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Krasue/Addons/Shredded Gown.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shredded Gown";
                break;
        //First Addons
            //Commons
            case "beadMaze": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Bead Maze.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bead Maze";
                break;
            case "orderlyID": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Orderly ID.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Orderly ID";
                break;
            case "shatteredWristRocket": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Shattered Wrist Rocket.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shattered Wrist Rocket";
                break;
            case "stainedGlassMural": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Stained Glass Mural.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Stained Glass Mural";
                break;
            //Uncommons
            case "bloodyRollerSkate": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Bloody Roller Skate.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Roller Skate";
                break;
            case "clockHands": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Clock Hands.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Clock Hands";
                break;
            case "guttedSupercom": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Gutted Supercom.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Gutted Supercom";
                break;
            case "midCenturyRadio": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Mid-Century Radio.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mid-Century Radio";
                break;
            case "smashedCassetteDeck": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Smashed Cassette Deck.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Smashed Cassette Deck";
                break;
            //Rares
            case "electrodeCap": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Electrode Cap.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Electrode Cap";
                break;
            case "forgedDeathCertificate": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Forged Death Certificate.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Forged Death Certificate";
                break;
            case "neckTendril": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Neck Tendril.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Neck Tendril";
                break;
            case "rabbitRemains": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Rabbit Remains.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Rabbit Remains";
                break;
            case "victorsRazorBlade": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Victors Razor Blade.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Victor's Razor Blade";
                break;
            //Very Rares
            case "blackWidowSpider": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Black Widow Spider.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Black Widow Spider";
                break;
            case "brokenSkateboard": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Broken Skateboard.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Broken Skateboard";
                break;
            case "electroshockCollar": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Electroshock Collar.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Electroshock Collar";
                break;
            case "pizzaGoggles": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Pizza Goggles.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Pizza Goggles";
                break;
            //Ultra Rares
            case "chessPiece": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Chess Piece.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chess Piece";
                break;
            case "iridSoteriaChip": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/First/Addons/Iridescent Soteria Chip.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Soteria Chip";
                break;
        //Slasher Addons
            //Commons
            case "bentWheel": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Bent Wheel.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bent Wheel";
                break;
            case "gardenClaw": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Garden Claw.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Garden Claw";
                break;
            case "knittingNeedle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Knitting Needle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Knitting Needle";
                break;
            case "orderlysShoe": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Orderlys Shoe.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Orderly's Shoe";
                break;
            //Uncommons
            case "bloodySmile": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Bloody Smile.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Smile";
                break;
            case "coronersCoffee": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Coroners Coffee.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Coroner's Coffee";
                break;
            case "partyNoisemaker": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Party Noisemaker.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Party Noisemaker";
                break;
            case "sleepingBag": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Sleeping Bag.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sleeping Bag";
                break;
            case "toxicWaste": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Toxic Waste.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Toxic Waste";
                break;
            //Rares
            case "eyeGoop": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Eye Goop.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Eye Goop";
                break;
            case "imprintedAluminum": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Imprinted Aluminum.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Imprinted Aluminum";
                break;
            case "mirrorShardsSlasher": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Mirror Shards.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mirror Shards";
                break;
            case "saunaRock": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Sauna Rock.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sauna Rock";
                break;
            case "twoNails": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Two Nails.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Two Nails";
                break;
            //Very Rares
            case "bloodyMagazine": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Bloody Magazine.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloody Magazine";
                break;
            case "burntFuse": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Burnt Fuse.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Burnt Fuse";
                break;
            case "deputysBadge": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Deputys Badge.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Deputy's Badge";
                break;
            case "missingCorkscrew": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Missing Corkscrew.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Missing Corkscrew";
                break;
            //Ultra Rares
            case "dirtyMoney": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Dirty Money.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dirty Money";
                break;
            case "iridBoatMotor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Slasher/Addons/Iridescent Boat Motor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Iridescent Boat Motor";
                break;
        //Judgment Addons
            //Commons
            case "hereticsMark": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Heretics Mark.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Heretic's Mark";
                break;
            case "koenradsGauntlet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Koenrads Gauntlet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Koenrad's Gauntlet";
                break;
            case "prayerKneeler": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Prayer Kneeler.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Prayer Kneeler";
                break;
            case "searchersSkull": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Searchers Skull.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Searcher's Skull";
                break;
            //Uncommons
            case "aurorasTelereceptor": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Auroras Telereceptor.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Aurora's Telereceptor";
                break;
            case "confessorsWarHorn": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Confessors War Horn.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Confessor's War Horn";
                break;
            case "magnetisedManacles": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Magnetised Manacles.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Magnetised Manacles";
                break;
            case "markOfTheAdherent": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Mark of the Adherent.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mark of the Adherent";
                break;
            case "undyingFlame": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Undying Flame.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Undying Flame";
                break;
            //Rares
            case "blindfoldOfTheDevoted": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Blindfold of the Devoted.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blindfold of the Devoted";
                break;
            case "electricTorch": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Electric Torch.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Electric Torch";
                break;
            case "holyWingedIcon": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Holy Winged Icon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Holy Winged Icon";
                break;
            case "orderOfInquisition": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Order of Inquisition.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Order of Inquistion";
                break;
            case "superheatedGlass": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Superheated Glass.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Superheated Glass";
                break;
            //Very Rares
            case "chainsOfTheHeretic": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Chains of the Heretic.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Chains of the Heretic";
                break;
            case "crownOfTheDestroyer": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Crown of the Destroyer.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Crown of the Destroyer";
                break;
            case "eyesOfGerhardt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Eyes of Gerhardt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Eyes of Gerhardt";
                break;
            case "improvisedDetonators": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Improvised Detonators.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Improvised Detonators";
                break;
            //Ultra Rares
            case "mirrorOfTheCreators": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Mirror of the Creators.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mirror of the Creators";
                break;
            case "obsidianFeather": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Judgment/Addons/Obsidian Feather.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Obsidian Feather";
                break;
        //Terrifier Addons
            //Commons
            case "alliesScalp": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Allie's Scalp.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Allie's Scalp";
                break;
            case "blackenedHeart": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Blackened Heart.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Blackened Heart";
                break;
            case "bottleOfBleach": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Bottle of Bleach.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bottle of Bleach";
                break;
            case "mikesPhone": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Mike's Phone.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Mike's Phone";
                break;
            //Uncommons
            case "bloodstainedBullet": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Bloodstained Bullet.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Bloodstained Bullet";
                break;
            case "brookesPustule": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Brooke's Pustule.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Brooke's Pustule";
                break;
            case "burntWings": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Burnt Wings.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Burnt Wings";
                break;
            case "shinyTricycle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Shiny Tricycle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Shiny Tricycle";
                break;
            case "siennasFlesh": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Sienna's Flesh.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Sienna's Flesh";
                break;
            //Rares
            case "candyHeadBowl": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Candy Head Bowl.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Candy Head Bowl";
                break;
            case "deadOpossum": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Dead Opossum.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Dead Opossum";
                break;
            case "emily": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Emily.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Emily";
                break;
            case "thortonSalt": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Thornton Salt.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Thornton Salt";
                break;
            case "victoriasEye": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Victoria's Eye.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Victoria's Eye";
                break;
            //Very Rares
            case "artCrispies": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Art Crispies.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Art Crispies";
                break;
            case "explosiveGift": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Explosive Gift.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Explosive Gift";
                break;
            case "jonathansSkull": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Jonathan's Skull.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Jonathan's Skull";
                break;
            case "wackyJacks": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Wacky Jacks.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Wacky Jacks";
                break;
            //Ultra Rares
            case "ductTape": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/Duct Tape.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Duct Tape";
                break;
            case "ninthCircle": 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Terrifier/The Ninth Circle.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "The Ninth Circle";
                break;
            default: 
                document.getElementById("addonImg" + (i + 1)).src = "DBD Website/Killer/Powers/Universal/Killer No Choice Addon.png";
                document.getElementById("addonName" + (i + 1)).innerHTML = "Error: Not Found!";
        }
    }
}
//Offerings
function fixedOffering(offering){
    switch(offering){
        case "none": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Killer No Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "No Offering Choice";
            break;
        case "anyOffering": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Killer Any Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "Any Offering Choice";
            break;
//Bloodpoints
    //All Categories
        case "hollowShell": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Hollow Shell.png";
            document.getElementById("offeringName").innerHTML = "Hollow Shell";
            break;
        case "survPudding": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Survivor Pudding.png";
            document.getElementById("offeringName").innerHTML = "Survivor Pudding";
            break;
        case "bloPartStre": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Bloody Party Streamers.png";
            document.getElementById("offeringName").innerHTML = "Bloody Party Streamers";
            break;
    //Brutality
        case "tanager": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Tanager Wreath.png";
            document.getElementById("offeringName").innerHTML = "Tanager Wreath";
            break;
        case "devTanager": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Devout Tanager Wreath.png";
            document.getElementById("offeringName").innerHTML = "Devout Tanager Wreath";
            break;
        case "ardTanager": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Ardent Tanager Wreath.png";
            document.getElementById("offeringName").innerHTML = "Ardent Tanager Wreath";
            break;
    //Deviousness
        case "raven": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Raven Wreath.png";
            document.getElementById("offeringName").innerHTML = "Raven Wreath";
            break;
        case "devRaven": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Devout Raven Wreath.png";
            document.getElementById("offeringName").innerHTML = "Devout Raven Wreath";
            break;
        case "ardRaven": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Ardent Raven Wreath.png";
            document.getElementById("offeringName").innerHTML = "Ardent Raven Wreath";
            break;
    //Hunter
        case "spotOwl": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Spotted Owl Wreath.png";
            document.getElementById("offeringName").innerHTML = "Spotted Owl Wreath";
            break;
        case "devSpotOwl": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Devout Spotted Owl Wreath.png";
            document.getElementById("offeringName").innerHTML = "Devout Spotted Owl Wreath";
            break;
        case "ardSpotOwl": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Ardent Spotted Owl Wreath.png";
            document.getElementById("offeringName").innerHTML = "Ardent Spotted Owl Wreath";
            break;
    //Sacrifice
        case "shrike": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Shrike Wreath.png";
            document.getElementById("offeringName").innerHTML = "Shrike Wreath";
            break;
        case "devShrike": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Devout Shrike Wreath.png";
            document.getElementById("offeringName").innerHTML = "Devout Shrike Wreath";
            break;
        case "ardShrike": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Bloodpoints/Ardent Shrike Wreath.png";
            document.getElementById("offeringName").innerHTML = "Ardent Shrike Wreath";
            break;
//Map Modifications
    //Basement
        case "bloodBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Bloodied Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Bloodied Blueprint";
            break;
        case "tornBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Torn Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Torn Blueprint";
            break;
    //Chests
        case "scratchCoin": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Scrathed Coin.png";
            document.getElementById("offeringName").innerHTML = "Scratched Coin";
            break;
        case "cutCoin": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Cut Coin.png";
            document.getElementById("offeringName").innerHTML = "Cut Coin";
            break;
    //Fog Thickness
        case "clearRea": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Clear Reagent.png";
            document.getElementById("offeringName").innerHTML = "Clear Reagent";
            break;
        case "faintRea": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Faint Reagent.png";
            document.getElementById("offeringName").innerHTML = "Faint Reagent";
            break;
        case "hazyRea": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Hazy Reagent.png";
            document.getElementById("offeringName").innerHTML = "Hazy Reagent";
            break;
        case "murkyRea": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Murky Reagent.png";
            document.getElementById("offeringName").innerHTML = "Murky Reagent";
            break;
    //Hatch
        case "annoBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Annotated Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Annotated Blueprint";
            break;
        case "vigoBlue": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Vigos Blueprint.png";
            document.getElementById("offeringName").innerHTML = "Vigo's Blueprint";
            break;
    //Hook
        case "mouldyOak": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Mouldy Oak.png";
            document.getElementById("offeringName").innerHTML = "Mouldy Oak";
            break;
        case "rotOak": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Rotten Oak.png";
            document.getElementById("offeringName").innerHTML = "Rotten Oak";
            break;
        case "putrOak": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Map Mods/Putrid Oak.png";
            document.getElementById("offeringName").innerHTML = "Putrid Oak";
            break;
//Realm
    //Azarov's Key (Autohaven)
        case "azaKey": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Azarovs Key.png";
            document.getElementById("offeringName").innerHTML = "Azarov's Key";
            break;
    //Grandma's Cookbook (Swamp)
        case "grandmaCook": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Grandmas Cookbook.png";
            document.getElementById("offeringName").innerHTML = "Grandma's Cookbook";
            break;
    //Heart Locket (Coldwind Farm)   
        case "heartLock": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Heart Locket.png";
            document.getElementById("offeringName").innerHTML = "Heart Locket";
            break;
    //Charred Wedding Photo (Crotus Prenn Asylum)    
        case "charWedPhoto": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Charred Wedding Photograph.png";
            document.getElementById("offeringName").innerHTML = "Charred Wedding Photograph";
            break;
    //Beef Tallow Mixture (Decimated Borgo)    
        case "beefTallow": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Beef Tallow Mixture.png";
            document.getElementById("offeringName").innerHTML = "Beef Tallow Mixture";
            break;
    //Airlock Doors (Nostromo)    
        case "airlockDoors": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Airlock Doors.png";
            document.getElementById("offeringName").innerHTML = "Airlock Doors";
            break;
    //Alien Flora (Toba Landing)    
        case "alienFlora": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Alien Flora.png";
            document.getElementById("offeringName").innerHTML = "Alien Flora";
            break;
    //Crow's Eye (Forsaken Boneyard)    
        case "crowEye": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Crows Eye.png";
            document.getElementById("offeringName").innerHTML = "Crow's Eye";
            break;
    //Jigsaw Piece (Gideon Meat Plant)
        case "jigsawPiece": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Jigsaw Piece.png";
            document.getElementById("offeringName").innerHTML = "Jigsaw Piece";
            break;
    //Shattered Bottle (Glenvale)
        case "shatteredBottle": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Shattered Bottle.png";
            document.getElementById("offeringName").innerHTML = "Shattered Bottle";
            break;
    //Strode Realty Key (Haddonfield)
        case "strodeKey": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Strode Realty Key.png";
            document.getElementById("offeringName").innerHTML = "Strode Realty Key";
            break;
    //Hawkins National Labatory ID
        case "hawkinsID": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Hawkins National Laboratory ID.png";
            document.getElementById("offeringName").innerHTML = "Hawkins National Labatory ID";
            break;
    //Shattered Glasses (Lery's)
        case "shatteredGlasses": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Shattered Glasses.png";
            document.getElementById("offeringName").innerHTML = "Shattered Glasses";
            break;
    //MacMillan's Phalanx Bone (MacMillan Estate)
        case "macmillanBone": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/MacMillans Phalanx Bone.png";
            document.getElementById("offeringName").innerHTML = "MacMillan's Phalanx Bone";
            break;
    //Damaged Photo (Ormond)
        case "damagedPhoto": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Damaged Photo.png";
            document.getElementById("offeringName").innerHTML = "Damaged Photo";
            break;
    //RPD Badge (Raccoon City)
        case "rpdBadge": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/RPD Badge.png";
            document.getElementById("offeringName").innerHTML = "RPD Badge";
            break;
    //The Last Mask (Red Forest)
        case "lastMask": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/The Last Mask.png";
            document.getElementById("offeringName").innerHTML = "The Last Mask";
            break;
    //Mary's Letter (Silent Hill)
        case "marysLetter": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Marys Letter.png";
            document.getElementById("offeringName").innerHTML = "Mary's Letter";
            break;
    //The Pied Piper (Springwood)
        case "piedPiper": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/The Pied Piper.png";
            document.getElementById("offeringName").innerHTML = "The Pied Piper";
            break;
    //Ichorous Loam (Withered Isle)
        case "ichorousLoam": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Ichorous Loam.png";
            document.getElementById("offeringName").innerHTML = "Ichorous Loam";
            break;
    //Yamaoka Family Crest
        case "yamaokaCrest": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Realms/Yamaoka Family Crest.png";
            document.getElementById("offeringName").innerHTML = "Yamaoka Family Crest";
            break;
//Secrets/Wards
    //Shroud of Vanishing
        case "sepShroud": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Secrets_Wards/Shroud of Vanishing.png";
            document.getElementById("offeringName").innerHTML = "Shroud of Vanishing";
            break;
    //Mori
        case "ivoryMori": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Secrets_Wards/Ivory Memento Mori.png";
            document.getElementById("offeringName").innerHTML = "Ivory Memento Mori";
            break;
        case "ebonyMori": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Secrets_Wards/Ebony Memento Mori.png";
            document.getElementById("offeringName").innerHTML = "Ebony Memento Mori";
            break;
    //Wards
        case "sacWard": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Secrets_Wards/Sacrificial Ward.png";
            document.getElementById("offeringName").innerHTML = "Sacrificial Ward";
            break;
        case "blackWard": 
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Secrets_Wards/Black Ward.png";
            document.getElementById("offeringName").innerHTML = "Black Ward";
            break;
        default:  
            document.getElementById("offeringImg").src = "DBD Website/Killer/Offerings/Killer No Choice Offering.png";
            document.getElementById("offeringName").innerHTML = "Error: No Offering Found!";
            
    }
}