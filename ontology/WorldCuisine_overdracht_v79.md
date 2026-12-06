# World Cuisine — overdracht v79 (WC-S01 versie 1.0)

V79 is leidend. De acht stappen van de eindcontrole zijn behandeld. De ontologieontwikkeling is afgerond voor deze release; de volgende projectfase is het ontwerp van de ingrediëntenzoekfunctie. Geen GitHub-wijzigingen.

## Geaccordeerde wijzigingen

- Vier bronbewijzen letterlijk hersteld: Fenegriekzaad–Doro Wat en –Shiro Wot: `1 tl gemalen fenegriek`; Fenegriekblad–Palak Paneer: `1 tl gedroogde fenegriekbladeren (kasuri methi)`; Palmkool–Feijoada: `200 g bladkool of cavolo nero`.
- Regio's Blini, Borsjtsj en Kugelis naar `noord-oost-europa`; Pelmeni naar `siberie`. 82 CSV-regiocellen aangepast. Alle vier bronregels en vier regio's geverifieerd tegen recept-ZIP van 2 december 2026.
- Beide conceptschema's: `owl:versionInfo` 1.0, `dct:modified` 2026-12-06 (xsd:date), `dct:language` nl, `dct:source` World Cuisine-website, Nederlandstalige beschrijving. Historische versie 0.32 verwijderd uit beschrijving. JSON schemaVersie 1 behouden; bronverwijzing en status geactualiseerd. Historische bewijsmethoden en inventarisstatistieken behouden.
- Geen wijzigingen in concepten, labels, scopeNotes, taxonomie, individuele functies, functie-unies of receptkoppelingen.

## Definitieve validatie van de gegenereerde bestanden

524 SKOS-concepten (421 ingrediënten, 66 ingrediëntcategorieën, 37 functieconcepten inclusief vier categorieën), 5464 RDF-triples (+8, −3 uitsluitend schemametadata), 196 recepten, 3405 koppelingen, 3934 bewijsregels, 3967 individuele functietoekenningen, 882 unieke ingrediënt-functieparen. Alle 3934 bewijsregels exact teruggevonden in de ZIP: 3905 in ingrediëntenlijsten, 29 in bereidingsstappen. Alle recepttitels, regio's en URL's gelijk aan de ZIP. RDF- en JSON-roundtrip geslaagd; CSV/JSON-consistentie van alle tien kolommen als multiset bevestigd, geen dubbele CSV-rijen; functie-unies en wederkerigheid related gecontroleerd. De historische statistieken ingredientregels (3725) en controleregels (903) zijn behouden als bron-/procescijfers, niet opnieuw afgeleid uit de actuele index.

## Beperkingen

Geen nieuwe vergelijking met actuele GitHub-versie. De exacte aanwezigheid van bewijsregels bewijst niet de volledige semantische dekking van alle ingrediënten en bereidingsstappen, noch de culinaire juistheid van iedere functie. Geen volledige automatische indexherbouw, geen uitputtende retrospectieve herbeoordeling van alle historische voorlopige functies of Marinadebasis. Historische beslislogboeken hieronder behouden; eerdere gerapporteerde controles zijn niet allemaal onafhankelijk herhaald bij het genereren van v79. Geen externe SKOS-validator of HTTP-bereikbaarheidstest. Geen licentie of auteursvermelding toegevoegd.

## Volgende fase: zoekfunctie

De voorstellen uit 8.7.5–8.7.6 (generatiescript, compacte zoekindex, autocompletion, taxonomische zoekuitbreiding, functiefilters en resultaatdeduplicatie) zijn uitdrukkelijk **niet definitief geaccordeerd**. Rustig bespreken bij het definitieve ontwerp van de zoekfunctie. Geen implementatie uitgevoerd. Bestaande datamodelprincipes blijven gelden: onderscheid []/null, geen automatische functieovererving in de ontologie, geen categorie-functies of directe categoriekoppelingen, geen zelf samengestelde tussenproducten zonder zelfstandig ingrediënt.

---

# World Cuisine — overdracht v78 (stap 7 afgerond)

V78 is leidend. Hervat bij stap 8: definitieve technische validatie. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten

- 7.3.1: negen nieuwe koppelingen voor Gebakken uitjes en Verse chilipeper.
- 7.3.2: Gedroogde sorghumbladscheden (Kleurgever), Varkensbouillon en Kippenbouillon bij Xiaolongbao (Vulling); Bananenblad niet opnemen. ScopeNotes volgens laatste akkoord.
- 7.3.3: vijf Rendang-bewijsregels geactualiseerd; Kroepoek behouden.
- 7.4: algemene en specifiekere concepten beide behouden indien expliciet als voorbeeld of alternatief vermeld; deduplicatie op recept-ID in zoekfunctie. Geen automatische functieovererving.
- 7.5: Merguez–Shakshuka verwijderd (variatietip); Octopus–Kari Zourit één bewijsregel verwijderd; Komkommer en Tomaat bij Pastilla niet toevoegen (vrijblijvende serveersuggestie). Expliciete serveerinstructies en optionele ingrediënten tijdens bereiding wel opnemen.
- 7.6: Meiraap bij Couscous en Thiéboudienne blijft []; Aubergine–Thiéboudienne Bijgerecht verwijderd; Zuurkool–Sarmale Bijgerecht hersteld.
- 7.7: Merguez volledig verwijderd; Ají limo toegevoegd onder Verse chilipeper, hiddenLabel Aji limo, Ceviche (Pittigheidsgever, Smaakopbouwer).

## Validatie en beperkingen

487 ingrediënt- en categorieconcepten, 421 ingrediënten, 66 categorieën, 37 functieconcepten inclusief categorieën, 524 SKOS-concepten. 5459 triples (+32, −12), 3405 koppelingen, 3934 bewijsregels, 3967 individuele functietoekenningen, 196 recepten. 13 nieuwe koppelingen letterlijk geverifieerd tegen recept-ZIP en oorspronkelijke inventaris; vijf nieuwe Rendang-bewijzen letterlijk geverifieerd tegen ZIP. RDF/JSON/CSV-roundtrip, categorievoorwaarden, functie-unies, wederkerige broader/narrower en related, unieke CSV-rijen en afwezigheid van null-functies gecontroleerd. De geaccordeerde semantische besluiten zijn verwerkt, niet alle historische analyses onafhankelijk herhaald. Geen volledige semantische doorzoeking van alle bereidingsstappen bewezen; geen actuele GitHub-vergelijking. Historische interne schemaversie en datum ongewijzigd. Geen GitHub-wijzigingen.

## Vervolg

Stap 8: definitieve technische validatie, inclusief volledige bronbewijscontrole en verificatie van historische openstaande punten voor zover niet expliciet afgehandeld. Behoud onderscheid []/null, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten zonder zelfstandig ingrediënt.

---

# World Cuisine — overdracht v77 (labels en scopeNotes afgerond)

V77 is leidend. Hervat bij stap 7: volledigheid van ingrediënten-receptenkoppelingen. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten verwerkt

- 6.1: redundant altLabel `crème fraîche` bij Crème fraîche verwijderd.
- 6.2: acht prefLabel-wijzigingen, met behoud van URI: Donker deens roggebrood → Donker Deens roggebrood; Bonitovlok → Bonitovlokken; Arctic char → Arctische riddervis; Yellowtail kingfish → Geelstaartmakreel; Habanero → Habaneropeper; Locoto → Locotopeper; Scotch bonnet → Scotch bonnet-peper; Piripiripeper → Gemalen piripiripeper. Oude namen als altLabel behouden behalve de zuivere hoofdlettercorrectie. Vier reeds aanwezige altLabels die tot prefLabel zijn gepromoveerd, uit de altLabels verwijderd om duplicatie te voorkomen. JSON en CSV bijgewerkt op URI.
- 6.3.1: zeven receptspecifieke altLabels verwijderd: borlottibonen van 400 g; entrecotes van 150 g per stuk; fijngeknipte bieslook; fijngeknipte verse bieslook; koud bruisend mineraalwater; edamamebonen uit blik of pak; vellen filodeeg.
- 6.3.2: Biefstuk of runderreepje en Biefstuk of runderreepjes verwijderd.
- 6.3.3: Bier (Engelse ale), Kokos (Geraspte kokos) en Tortilla (Maïstortilla) volledig verwijderd, niet naar hiddenLabel verplaatst.
- 6.3.4: Gruyere van altLabel naar hiddenLabel. Nieuwe hiddenLabels Attieke, Maiszetmeel, Maismeel, Maisgries, Maistortilla, Palmnotencreme, Creme fraiche, Nar eksisi, Corek otu en Maiz pozolero. Kielbasa blijft prefLabel.
- 6.3.5: Witte rammenas en Japanse radijs als altLabel bij Daikon.
- 6.3.6: drie hoofdlettercorrecties (Duitse braadworsten, Poolse gerookte kielbasa, Dutch yellowtail kingfish-filet); Ćurekot van altLabel naar hiddenLabel en Curekot als nieuw hiddenLabel bij Nigellazaad. In totaal elf nieuwe hiddenLabels (tien toetsenbordvarianten plus Curekot), niet tien zoals voorlopig geteld.
- 6.3.7–8: historische altLabels en alle 32 bestaande hiddenLabels behouden.
- 6.4: alle tien geaccordeerde batches verwerkt; 196 ontbrekende scopeNotes aangevuld, zeven bestaande scopeNotes herzien (Koolgroenten, Avocado, Melk, Bruine boon, Favaboon, Bakbanaan, Geraspte kokos). Leefmilieu explicieter opgenomen bij Barramundi, Meerval en Haring in hun nieuwe scopeNotes en bij Zalm en Zeebaars in hun bestaande scopeNotes. Geen nieuwe viscategorieën. In totaal negen bestaande scopeNotes gewijzigd. ScopeNote Ei beperkt tot het kippenei met de laatst geaccordeerde formulering. ScopeNote Ingrediënten vermeldt de World Cuisine-website en afbakening door het receptencorpus. `dcterms:source` op ingrediëntenconceptschema verwijst naar https://casnickoke.github.io/worldcuisine/.
- 6.5: alle labels en scopeNotes verwerkt; stap 6 formeel afgerond.

## Validatie en beperkingen

485 ingrediënt- en categorieconcepten (419 ingrediënten, 66 categorieën), 37 functieconcepten inclusief categorieën, 522 SKOS-concepten in totaal. 5439 triples (+239, −39), 522 prefLabels, 498 altLabels, 45 hiddenLabels, 522 scopeNotes (precies één per concept). 3393 receptkoppelingen, 3923 bewijsregels, 3944 individuele functietoekenningen, 196 recepten. Geen wijzigingen in URI's, taxonomie, individuele functies, bewijsregels of receptmetadata. Negen CSV-rijen hebben een gewijzigd ingrediëntlabel; alle andere kolommen zijn identiek aan v76. RDF/JSON/CSV-roundtrip, volledige CSV/JSON-consistentie inclusief receptmetadata, functie-unies, wederkerige broader/narrower en related, acycliciteit, enkelvoudige ouders, categorievoorwaarden en afwezigheid van null-functies gecontroleerd. De RDF-diff bevat uitsluitend label-, scopeNote- en bronverwijzingstriples. Geen labelconflicten tussen concepten na hoofdletter-, Unicode-, diakritiek-, spatie- en leestekennormalisatie. Bestaande schrijfvarianten binnen hetzelfde concept behouden, waaronder Arctic-charfilet/arctic char-filet. Vier gepromoveerde altLabels niet dubbel opgenomen. Alle voorgestelde 196 nieuwe definities corresponderen exact met de 196 werkelijk ontbrekende scopeNotes in v76. De oorspronkelijke inventaris en volledige recept-ZIP zijn bij deze stap niet opnieuw geraadpleegd; inhoudelijke definities, biologische namen en websitebereikbaarheid niet onafhankelijk extern geverifieerd. Historische interne schemaversie en datum in TTL ongewijzigd. Geen GitHub-wijzigingen.

## Vervolg

- Stap 7: integrale volledigheidscontrole tegen oorspronkelijke ingrediënteninventaris en volledige recept-ZIP. Expliciete twijfelgevallen: dubbele Biefstuk/Kogelbiefstuk–Suqaar; Pompoen/Hokkaidopompoen–Ghapama; Meiraap–Couscous/Thiéboudienne; Komkommer–Pastilla (optionele serveersuggestie); Zuurkool–Sarma (eerdere tegenstrijdigheid). Alle overige historische openstaande punten blijven gelden voor zover niet expliciet afgehandeld.
- Stap 8: definitieve technische validatie.

## Startprompt

Gebruik v77 TTL, JSON, CSV en overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij stap 7. Controleer ingrediëntenlijsten en bereidingsstappen en vergelijk de volledige oorspronkelijke inventaris met de huidige koppelingen; behoud historische besluiten en openstaande punten. Geen automatische functieovererving, geen categorie-functies of statusvelden, onderscheid null en []; geen zelf samengestelde tussenproducten zonder zelfstandig ingrediënt. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v76 (taxonomische controle afgerond)

V76 is leidend. Hervat bij stap 6: labels en scopeNotes. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten

- 5.4: nevengeschikte concepten behouden, behalve Bruiswater: onder Water in plaats van Dranken. Water blijft ingrediëntconcept met eigen functies en receptkoppelingen; geen automatische functieovererving.
- 5.5: geen aanvullende taxonomische wijzigingen. Stap 5 afgerond.
- Stap 6: scopeNotes van Gele paprika, Groene paprika en Groene Turkse puntpaprika harmoniseren; Daikon afbakenen ten opzichte van Radijs. Overige historische label- en scopeNote-punten behouden.

## Validatie en beperkingen

485 ingrediënt- en categorieconcepten (419 ingrediënten, 66 categorieën), 37 functieconcepten inclusief categorieën, 5239 triples (+2, −2), 3393 receptkoppelingen, 3923 bewijsregels, 3944 individuele functietoekenningen, 196 recepten. RDF/JSON-roundtrip, CSV byte-identiek, volledige CSV/JSON-consistentie, functie-unies, wederkerige broader/narrower en related, acycliciteit, enkelvoudige ouders en categorievoorwaarden gecontroleerd. De enige RDF-wijziging is de geaccordeerde verplaatsing. Geen bronrecepten of oorspronkelijke inventaris opnieuw gecontroleerd; eerdere semantische conclusies niet onafhankelijk herbeoordeeld. Historische schema-metadata in TTL ongewijzigd. Geen GitHub-wijzigingen.

## Vervolg

- Stap 6: labels en scopeNotes, inclusief bovenstaande aandachtspunten en historische labels.
- Stap 7: volledigheid, inclusief dubbele Biefstuk/Kogelbiefstuk–Suqaar, Pompoen/Hokkaidopompoen–Ghapama, Meiraap–Couscous/Thiéboudienne, Komkommer–Pastilla, Zuurkool–Sarma en integrale toets tegen oorspronkelijke inventaris en volledige recept-ZIP.
- Stap 8: definitieve technische validatie.

## Startprompt

Gebruik v76 TTL, JSON, CSV, overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij stap 6. Behoud historische besluiten en openstaande punten, geen automatische functieovererving, geen categorie-functies of statusvelden, onderscheid null en []; geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v75 (taxonomische controle 5.1–5.3 afgerond)

V75 is leidend. Hervat bij 5.4: consistentie van nevengeschikte concepten. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten verwerkt

- 5.1: geen technische hiërarchiewijzigingen.
- 5.2: Bladkool verwijderd; Boerenkool en Palmkool rechtstreeks onder Koolgroenten. Schaaldieren (Garnaal, Krab) en Weekdieren (Groenlipmossel, Inktvis, Mossel, Octopus, Sint-jakobsschelp, Venusschelp) onder Vis en zeevruchten; altLabels Crustacea en Mollusca.
- 5.3.1: categorienaam Rijst, granen en couscous behouden, geen hernoeming of verplaatsing Attiéké.
- 5.3.2: Gefermenteerde groenten rechtstreeks onder Ingrediënten; Zuurkool en Gefermenteerd koolblad verplaatst.
- 5.3.3: Bonitovlok en Gedroogde limoen behouden bij Enkelvoudige specerijen en aromaten; Chilipeper gesplitst (zie hieronder).
- 5.3.4: zuivelstructuur behouden. 5.3.5: Geraspte kokos onder Kokosbereidingen. 5.3.6: hartige pasta's en condimenten ongewijzigd.
- 5.3.7: Bewerkte vleesproducten (bestaande URI behouden); nieuwe categorieën Worsten (7) en Bewerkte vleesdelen (5); alle twaalf producten verplaatst.
- 5.3.8: Bakbanaan categorie (URI-migratie ingredient/bakbanaan → categorie/bakbanaan); Groene bakbanaan scopeNote, Rijpe bakbanaan altLabel Gele bakbanaan. Kogelbiefstuk onder Biefstuk; beide geaccordeerde scopeNotes toegevoegd.
- Chilipeper: bestaande URI ingredient/chilipeper behouden, prefLabel Verse chilipeper, altLabel Chilipeper toegevoegd, onder Vruchtgroenten. Nieuw ingredient/gedroogde-chilipeper onder Enkelvoudige specerijen en aromaten; Anchopeper, Guajillopeper, Pasillapeper daaronder. Chilipoeder en Chilivlokken en hun kinderen ongewijzigd. Geaccordeerde labels en scopeNotes toegevoegd. 49 verse en 4 gedroogde koppelingen (Amok, Plov, Tavče Gravče, Tieguo Dun Ji); functie-unies afzonderlijk afgeleid uit bestaande individuele functies. Geen automatische overerving.

## Validatie en beperkingen

485 ingrediënt- en categorieconcepten (419 ingrediënten, 66 categorieën), 37 functieconcepten inclusief categorieën, 5239 triples (+122, −78), 3393 receptkoppelingen, 3923 bewijsregels, 3944 individuele functietoekenningen, 419 concepten met matches, 196 recepten. RDF/JSON/CSV-roundtrip, volledige CSV/JSON-consistentie, functie-unies, wederkerige broader/narrower en related, bereikbaarheid, acycliciteit en enkelvoudige ouders gecontroleerd. Alle categorieën hebben minstens twee kinderen en geen directe functies of receptkoppelingen. Alle oorspronkelijke bewijsregels en individuele functielijsten behouden, inclusief vier verplaatste chilipeperkoppelingen. 196 unieke recept-JSON's ingelezen; 54 chilipeperbewijsregels vergeleken met ingrediëntenlijsten en bereidingsstappen; afwijkingen: []. De 49 niet expliciet gedroogde koppelingen als vers beschouwd op grond van ingrediëntenregels; geen onafhankelijke semantische herbeoordeling van alle bereidingsstappen. Oorspronkelijke inventaris niet afzonderlijk geraadpleegd; ZIP niet opnieuw met GitHub vergeleken. Nieuwe categorie-scopeNotes zelf geformuleerd waar niet letterlijk afgesproken; oude altLabel Worsten en vleeswaren behouden. Geen GitHub-wijzigingen.

## Openstaande punten en vervolg

- 5.4 consistentie van nevengeschikte concepten, daarna 5.5 eindbalans.
- 6 labels en scopeNotes, inclusief Daikon en eventuele herbeoordeling historische labels.
- 7 volledigheid: dubbele Biefstuk/Kogelbiefstuk–Suqaar, Pompoen/Hokkaidopompoen–Ghapama, Meiraap–Couscous/Thiéboudienne, Komkommer–Pastilla; oorspronkelijke inventaris integraal toetsen. Zuurkool–Sarma eerdere tegenstrijdigheid behouden voor herbeoordeling. Alle overige historische openstaande punten blijven gelden.
- 8 definitieve technische validatie.

## Startprompt

Gebruik v75 TTL, JSON, CSV, overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 5.4, lees historische beslissingen en openstaande punten. Geen automatische functieovererving, geen categorie-functies of statusvelden, onderscheid null en []; geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v74 (integrale eindcontrole stap 3 en 4 afgerond)

V74 is leidend. Hervat bij stap 5: taxonomische consistentie. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten

- Stap 3: Vochtabsorbeerder, Vochtonttrekker, Fermentatiestarter niet opnemen.
- Stap 4.1: Bittergever verwijderd; Rijsmiddel en Tinteling behouden als uitzonderingen op toelatingscriterium; overige functies behouden.
- Stap 4.2–4.4: onderstaande individuele wijzigingen verwerkt.

- Barramundi–barramundi: nieuwe koppeling → ['Maaltijdbasis'].
- Culantro–sancochoGallina: ['Smaakaccent'] → ['Smaakaccent', 'Smaakopbouwer'].
- Limoen–amiwo: ['Zuurgever', 'Marinadebasis', 'Dressingbasis'] → ['Zuurgever', 'Marinadebasis', 'Dressingbasis', 'Sausbasis'].
- Sesamolie–bibimbap: ['Marinadebasis', 'Dressingbasis', 'Smaakaccent'] → ['Marinadebasis', 'Dressingbasis', 'Smaakaccent', 'Sausbasis'].
- Feta–tavceGravce: ['Garnering', 'Bijgerecht'] → ['Garnering', 'Smaakaccent'].
- Feta–spanakopita: ['Vulling', 'Bijgerecht'] → ['Vulling'].
- Peterselie–kebabTabouleh: ['Smaakopbouwer', 'Bijgerecht'] → ['Smaakopbouwer'].
- Zuurkool–sarma: ['Bijgerecht'] → [].
- Italiaanse bol–bunnyChow: ['Omhulling'] → ['Drager van beleg of vulling'].
- Hartig taartdeeg–meatPie: ['Drager van beleg of vulling'] → ['Omhulling'].
- Kwark–tarteFlambee: ['Romigheidsgever'] → ['Romigheidsgever', 'Bestrijkmiddel'].
- Zonnebloemolie–galinhaZambeziana: [] → ['Bestrijkmiddel'].
- Zonnebloemolie–sate-ayam: ['Bak- en frituurvet'] → ['Bak- en frituurvet', 'Bestrijkmiddel'].
- Rozijn–ghapama: ['Verzoeter'] → ['Verzoeter', 'Vulling'].
- Gerookte spekblokjes–tarteFlambee: ['Smaakaccent'] → ['Smaakaccent', 'Vulling'].
- Rode ui–tarteFlambee: ['Smaakaccent'] → ['Smaakaccent', 'Vulling'].
- Maïszetmeel–gingerBeef: ['Paneermiddel', 'Verdikkingsmiddel'] → ['Verdikkingsmiddel', 'Deeg- en beslagbasis'].
- Gebakken uitjes–smorrebrod: ['Garnering', 'Smaakaccent'] → ['Garnering', 'Smaakaccent', 'Krokantgever'].
- Radijs–ghormehSabzi: ['Bijgerecht'] → ['Bijgerecht', 'Krokantgever'].
- Aardappel–bacalhau: ['Maaltijdbasis'] → ['Maaltijdbasis', 'Krokantgever'].
- Cheddar–shrimpAndGrits: ['Romigheidsgever', 'Smaakopbouwer'] → ['Romigheidsgever', 'Smaakopbouwer', 'Smelt- en gratineercomponent'].
- Roomboter–mandi: ['Romigheidsgever'] → ['Smaakopbouwer'].

## Gewijzigde functie-scopeNotes

- Paneermiddel: Ingrediënt dat wordt gebruikt om vóór de bereiding een voedingsmiddel geheel of gedeeltelijk te bekleden, bijvoorbeeld om tijdens het bakken of frituren een korst te vormen.
- Smaakopbouwer: Ingrediënt dat tijdens de bereiding wordt gebruikt om de dragende smaak- of aromabasis van een gerecht of gerechtsonderdeel op te bouwen.
- Zoutgever: Wordt bewust toegevoegd om een gerecht een zoute smaak te geven.
- Bijgerecht: Ingrediënt dat als afzonderlijke begeleidende component van een maaltijd wordt geserveerd, of dat een dragend bestanddeel vormt van een afzonderlijk bereid bijgerecht. De functie wordt niet automatisch toegekend aan alle ingrediënten van een samengesteld bijgerecht.
- Beleg: Ingrediënt dat na de bereiding op brood of een andere eetbare drager wordt aangebracht als herkenbaar onderdeel van een gerecht, zonder geheel of grotendeels te worden omsloten.
- Vulling: Ingrediënt dat een substantieel bestanddeel vormt van de inhoud van een omhullend of uitgehold voedingsmiddel, of van een gerechtsonderdeel dat samen met zijn eetbare drager wordt gegaard. Ingrediënten die uitsluitend bijdragen aan smaak, binding of kruiding vallen hier niet automatisch onder.

AltLabel Vochtbinder verwijderd bij Paneermiddel. Functie-unies en wederkerige related-relaties aangepast op basis van individuele receptfuncties.

## Validatie en beperkingen

480 ingrediënt- en categorieconcepten; 37 functieconcepten inclusief vier overkoepelende categorieën; 5195 triples (+28, −19); 3393 receptkoppelingen, 3923 bewijsregels, 418 concepten met matches, 3944 individuele functietoekenningen. 22 gewijzigde receptkoppelingen. RDF-, CSV- en JSON-roundtrip, volledige CSV/JSON-consistentie, functie-unies en wederkerigheid related gecontroleerd. Geen null-functies of directe categoriekoppelingen. 196 unieke recept-JSON’s ingelezen. 28 bewijsregels bij gewijzigde koppelingen letterlijk getoetst aan bron; afwijkingen: [].

De geaccordeerde wijzigingen zijn overgenomen, niet alle historische semantische conclusies onafhankelijk herbeoordeeld. De oorspronkelijke inventaris niet afzonderlijk geraadpleegd; nieuw Barramundi-bewijs daarom alleen tekstmatch. ZIP niet opnieuw met GitHub vergeleken. JSON onderscheidt null en [] waar CSV lege cellen gebruikt. Geen GitHub-wijzigingen.

Afwijking van eerdere prognose: de expliciet geaccordeerde Feta–Tavče Gravče-toevoeging Smaakaccent is meegenomen. Werkelijk aantal functietoekenningen is 3944; dit is leidend boven eerdere prognose van 3943.

## Openstaande punten

- Herbeoordeling Zuurkool–Sarma: geaccordeerde verwijdering Bijgerecht verwerkt, maar de bron vermeldt expliciet dat gestoofde zuurkool op de borden wordt verdeeld. Bij de volgende inhoudelijke controle opnieuw voorleggen; niet stilzwijgend herstellen.
- Stap 5: taxonomische consistentie; eventuele categorie Schaaldieren.
- Stap 6: Daikon-labels en scopeNotes en overige labels/definities.
- Stap 7: Meiraap bij Couscous en Thiéboudienne; mogelijk redundante Pompoen/Hokkaidopompoen bij Ghapama; Komkommer–Pastilla optionele serveersuggestie; integrale volledigheidscontrole tegen oorspronkelijke inventaris en volledige recept-ZIP.
- Stap 8: definitieve technische validatie.
- Historische openstaande punten blijven gelden voor zover niet expliciet afgehandeld in v74.

## Startprompt

Gebruik v74 TTL, JSON, CSV en overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij stap 5. Behoud onderscheid []/null, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten zonder zelfstandig ingrediënt. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v73 (integrale eindcontrole stap 1 en 2 afgerond)

V73 is leidend. Hervat bij stap 3: functieconcepten in beraad. Geen GitHub-wijzigingen.

## Besluiten verwerkt

- 1.090 Komkommer: khachapuri, amiwo, meatPie, bacalhau, bolani, kelaguen, damaGurasa, cookUpRice, hawawshi, keshiYena, kugelis, mandi, musakhan, oshingali, pelmeni, pilau, pyanse, qabiliPalaw, shiroWot, shuwa, sobaWakame, spanakopita, tavceGravce, telnoye, ukaeb: telkens [] (beoordeeld zonder specifieke functie). 24 recepten met komkommer als bestanddeel van een begeleidende salade, sobaWakame als bestanddeel van de hoofdmaaltijd. Het saladebestanddeel is niet zelf een zelfstandig bijgerecht; geen nieuw functieconcept. Eerder beoordeelde koppelingen ongewijzigd.
- 1.091 Mayonaise: aussieBBQ: Dressingbasis, Romigheidsgever; barbecueRibs: Dressingbasis, Romigheidsgever; jerkChicken: Dressingbasis, Romigheidsgever; okonomiyaki: Garnering, Smaakaccent; smorrebrod: Sausbasis, Garnering, Romigheidsgever. Functie-unie: Dressingbasis, Sausbasis, Romigheidsgever, Garnering, Smaakaccent.
- Stap 2: Azijn–smorrebrod verwijderd (azijn is onderdeel van de gemarineerde haring); Bouillons en fonds–caldeiradaDeTambaqui verwijderd (zelf bereid tussenproduct, Visbouillon reeds aanwezig); Bouillons en fonds–okonomiyaki verwijderd (Dashi reeds gekoppeld). Categorieën behouden, geen categorie-functies.

## Validatie en beperkingen

480 concepten, 5186 triples (+6, −0), 3392 receptkoppelingen, 3922 bewijsregels, 417 concepten met matches. Alle 196 unieke recept-JSON's en 3725 oorspronkelijke inventarisregels ingelezen. Alle 34 bewijsregels van de 33 behandelde koppelingen letterlijk aangetroffen in de receptbron én oorspronkelijke inventaris. Alle 30 null-ingrediëntkoppelingen beoordeeld; drie categoriekoppelingen verwijderd; geen null-koppelingen of directe categoriekoppelingen over. RDF-, JSON- en CSV-roundtrip gecontroleerd; volledige CSV/JSON-consistentie van bewijsregels, functies en receptmetadata gecontroleerd, wederkerigheid van skos:related gecontroleerd. De volledige functie-uniecontrole laat twee bestaande afwijkingen zien: Barramundi heeft Maaltijdbasis in TTL maar geen receptfunctie; Culantro heeft Smaakopbouwer en Smaakaccent in TTL maar alleen Smaakaccent in index. Beide behouden voor stap 4 (retrospectieve functiecontrole); geen stilzwijgende wijzigingen. Nieuwe beslissingen zelfstandig genomen op verzoek om de rest in één keer af te ronden; eerdere besluiten niet semantisch herbeoordeeld. ZIP niet opnieuw met GitHub vergeleken. JSON onderscheidt null en [] waar CSV lege cellen gebruikt. Geen GitHub-wijzigingen.

## Openstaande punten

- Stap 7: Pastilla — komkommer uitsluitend in optionele serveersuggestie in bereidingsstap, geen zelfstandige ingrediëntenregel, geen koppeling toegevoegd. Bij volledigheidscontrole expliciet toetsen aan beleid voor serveersuggesties. Letterlijke doorzoeking van ingrediëntenlijsten en bereidingsstappen van alle 196 unieke recepten op komkommer en mayonaise levert verder geen ongekoppelde recepten op; dit is geen uitputtende synoniemencontrole.
- Stap 4: Barramundi en Culantro, functie-unieverschillen zoals hierboven.
- Alle historische openstaande punten blijven gelden.

## Acht stappen

1. Resterende onbeoordeelde receptkoppelingen — afgerond.
2. Directe receptkoppelingen aan categorieconcepten — afgerond.
3. Functieconcepten in beraad — eerstvolgende stap.
4. Retrospectieve functiecontrole.
5. Taxonomische consistentie.
6. Labels en scopeNotes.
7. Volledigheid ingrediënten-receptenkoppelingen.
8. Definitieve technische validatie.

## Startprompt

Gebruik v73 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij stap 3 (functieconcepten in beraad), lees alle historische beslissingen en openstaande punten. Behoud onderscheid tussen [] en null; geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v72 (integrale eindcontrole stap 1, na 1.089)

V72 is leidend. Hervat bij 1.090 Komkommer (25), daarna 1.091 Mayonaise (5). Geen GitHub-wijzigingen.

## Besluiten verwerkt

- Gerookt paprikapoeder: aussieBBQ: Smaakopbouwer; hangi: Smaakopbouwer; molePoblano: Smaakopbouwer; pozole: Smaakopbouwer, Kleurgever; tamales: Smaakopbouwer, Kleurgever
- Ingelegd wijnblad: dolma: Omhulling
- Kemirinoot: rendang: Smaakopbouwer, Verdikkingsmiddel
- Kerriepoeder: braai: Smaakopbouwer; bunnyChow: koppeling verwijderd; dhollPuri: Smaakopbouwer; fishVegetableCurrySoup: Smaakopbouwer; gangPitMockNut: Smaakopbouwer, Pittigheidsgever; jollofRice: Smaakopbouwer; kariZourit: Smaakopbouwer; katogo: Smaakopbouwer; oshingali: Smaakopbouwer; sadzaNyama: Smaakopbouwer
- Knoflook: acaraje: Smaakopbouwer; adobo: Smaakopbouwer; amiwo: Smaakopbouwer; amok: Smaakopbouwer; aussieBBQ: Smaakopbouwer; bacalao: Smaakopbouwer; bacalhau: Smaakopbouwer; bibimbap: Smaakopbouwer, Smaakaccent; blaffDePoisson: Smaakopbouwer; braai: Smaakopbouwer; bunnyChow: Smaakopbouwer; caldeiradaDeTambaqui: Smaakopbouwer; calulu: Smaakopbouwer; caribouStew: Smaakopbouwer; ceviche: Smaakopbouwer; chambo: Smaakopbouwer; chicagoDeepDishPizza: Smaakopbouwer; coqAuVin: Smaakopbouwer; corderoPatagonico: Smaakopbouwer, Smaakaccent; curantoEnOlla: Smaakopbouwer; damaGurasa: Smaakopbouwer; dambou: Smaakopbouwer; daraba: Smaakopbouwer; dhollPuri: Smaakopbouwer, Smaakaccent; di-san-xian: Smaakopbouwer; dimlama: Smaakopbouwer; doroWat: Smaakopbouwer; feijoada: Smaakopbouwer; fishVegetableCurrySoup: Smaakopbouwer; fulMedames: Smaakopbouwer; gadoGado: Smaakopbouwer; galinhaZambeziana: Smaakopbouwer; galinhada: Smaakopbouwer; gangPitMockNut: Smaakopbouwer; gegrildeVisBanke: Smaakopbouwer; arcticCharBannock: Smaakopbouwer; gingerBeef: Smaakopbouwer; greenLippedMussels: Smaakopbouwer; groenlandseLamsschouder: Smaakopbouwer; goulash: Smaakopbouwer; gumbo: Smaakopbouwer; cookUpRice: Smaakopbouwer; hamsiBugulama: Smaakopbouwer; hawawshi: Smaakopbouwer, Smaakaccent; hyderabadiBiryani: Smaakopbouwer; ibihaza: Smaakopbouwer; ifisashi: Smaakopbouwer; inchicapiDeGallina: Smaakopbouwer; jerkChicken: Smaakopbouwer; jollofRice: Smaakopbouwer; juaneDeGallina: Smaakopbouwer; kabsa: Smaakopbouwer, Smaakaccent; kangarooStew: Smaakopbouwer; kareKare: Smaakopbouwer, Smaakaccent; kariZourit: Smaakopbouwer; katogo: Smaakopbouwer; kedjenou: Smaakopbouwer; keshiYena: Smaakopbouwer; khinkali: Smaakopbouwer; khorkhog: Smaakopbouwer; koahpnoairKoakihr: Smaakopbouwer; koshari: Smaakopbouwer, Smaakaccent; kottuRoti: Smaakopbouwer; lagman: Smaakopbouwer; lahmacun: Smaakopbouwer; liboke: Smaakopbouwer; llapingachos: Smaakopbouwer; mandi: Smaakopbouwer, Smaakaccent; manti: Smaakaccent; mapoTofu: Smaakopbouwer; meenMoilee: Smaakopbouwer; mofongo: Smaakopbouwer; mogatla: Smaakopbouwer; moqueca: Smaakopbouwer; mumu: Smaakopbouwer; nasiGoreng: Smaakopbouwer; ndole: Smaakopbouwer; nyamaChoma: Smaakopbouwer; pabellonCriollo: Smaakopbouwer; padThai: Smaakopbouwer; paella: Smaakopbouwer; palakPaneer: Smaakopbouwer; pancitBihon: Smaakopbouwer; pascualina: Smaakopbouwer; pastelDeChoclo: Smaakopbouwer; pastilla: Smaakopbouwer; pescadoTikinXic: Smaakopbouwer; pilau: Smaakopbouwer; falafel: Smaakopbouwer, Smaakaccent; plov: Smaakopbouwer, Garnering; molePoblano: Smaakopbouwer; porotosGranados: Smaakopbouwer; moambe: Smaakopbouwer; pozole: Smaakopbouwer, Bouillongrondstof; pupusas: Smaakopbouwer, Smaakaccent; pyanse: Smaakopbouwer; qabiliPalaw: Smaakopbouwer; rendang: Smaakopbouwer; romazava: Smaakopbouwer; ropaVieja: Smaakopbouwer; rougailSaucisses: Smaakopbouwer; runderstoofKaasscones: Smaakopbouwer; sadzaNyama: Smaakopbouwer; saloonaSamak: Smaakopbouwer; sancochoGallina: Smaakopbouwer; santoBeef: Smaakopbouwer; sapasui: Smaakopbouwer; sate-ayam: Smaakopbouwer; shiroWot: Smaakopbouwer; shrimpAndGrits: Smaakopbouwer; shuwa: Smaakopbouwer; silpancho: Smaakopbouwer; skoudehkaris: Smaakopbouwer; sobaWakame: Smaakopbouwer; sobrebarriga: Smaakopbouwer, Bouillongrondstof; southlandCheeseRolls: Smaakopbouwer; steakAlePie: Smaakopbouwer; suqaar: Smaakopbouwer; rotiKipMasala: Smaakopbouwer; tacachoConCecina: Smaakopbouwer; tacos: Smaakopbouwer; tamales: Smaakopbouwer; taveKosi: Smaakopbouwer; tavceGravce: Smaakopbouwer; telnoye: Smaakopbouwer; thieboudienne: Smaakopbouwer; tieguo-dun-ji: Smaakopbouwer; maafe: Smaakopbouwer; tourtiere: Smaakopbouwer; ukaeb: Smaakopbouwer; vigoron: Smaakopbouwer; voriVori: Smaakopbouwer, Bouillongrondstof; waakye: Smaakopbouwer, Smaakaccent; westCoastSeafoodChowder: Smaakopbouwer; cevapi: Smaakopbouwer, Smaakaccent

Kemirinoot–Rendang: bewijsregel gewijzigd van 2–3 naar 3 kemirinoten, methode tekstmatch (oude inventaris wijkt af).

## Validatie en beperkingen

480 concepten, 5180 triples (+12, −2), 3395 receptkoppelingen, 3925 bewijsregels. Exacte overeenkomst van geaccordeerde recept-ID’s met oorspronkelijke null-koppelingen voor alle vijf ingrediënten. 196 unieke recept-JSON’s ingelezen; 3725 inventarisregels ingelezen; 175 behouden bewijsregels letterlijk getoetst aan ingrediëntenlijsten of bereidingsstappen. Receptafwijkingen: []. Inventarisafwijkingen voor bewijsregels met methode inventaris: []. RDF-, JSON- en CSV-roundtrip en volledige CSV/JSON-bewijs- en functieconsistentie gecontroleerd, evenals wederkerigheid en functie-unie van gewijzigde concepten. Geaccordeerde semantische functietoekenningen overgenomen, niet onafhankelijk opnieuw beoordeeld. Eerdere claims van volledige semantische doorzoeking niet onafhankelijk bevestigd; ZIP niet opnieuw met GitHub vergeleken. JSON onderscheidt null en []; CSV niet. Knoflook functies: {'Smaakopbouwer': 135, 'Smaakaccent': 18, 'Garnering': 1, 'Bouillongrondstof': 3}. Geen nieuwe concepten of taxonomische wijzigingen.

## Voortgang

30 resterende null-koppelingen over twee ingrediënten; drie directe categoriekoppelingen apart.

## Startprompt

Gebruik v72 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.090 Komkommer, daarna 1.091 Mayonaise. Alleen null-koppelingen, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Daarna afzonderlijke categoriekoppelingen en afronding stap 1. Historische openstaande punten en acht stappen blijven gelden. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v71 (integrale eindcontrole stap 1, na 1.084)

V71 is leidend. Hervat bij 1.085: Gerookt paprikapoeder, samen met volgende concepten tot minimaal tien onbeoordeelde koppelingen. Geen GitHub-wijzigingen.

## Besluiten verwerkt

- Cranberry: groenlandseLamsschouder: Sausbasis, Zuurgever
- Cranberrycompote: svickova: Garnering, Smaakaccent; wienerSchnitzel: Smaakaccent
- Crème fraîche: ibihaza: Romigheidsgever, Garnering; sarma: Romigheidsgever, Bijgerecht; smorrebrod: Romigheidsgever, Sausbasis; tacos: Romigheidsgever, Bijgerecht; tarteFlambee: Romigheidsgever, Bestrijkmiddel; cevapi: Romigheidsgever
- Curryblad: bunnyChow: Smaakopbouwer; kariZourit: Smaakopbouwer; kottuRoti: Smaakopbouwer; meenMoilee: Smaakopbouwer
- Daikon: sinigang: []
- Dashi: okonomiyaki: Smaakopbouwer, Umamigever, Deeg- en beslagbasis
- Dille: aardappelenBospaddenstoelen: Smaakaccent, Garnering; blini: Smaakaccent; borsjtsj: Smaakaccent, Garnering; dimlama: Smaakaccent, Garnering; lohikeitto: Smaakaccent; pelmeni: Smaakaccent; rybnik: Smaakopbouwer; sarma: Smaakopbouwer; smorrebrod: Smaakaccent, Garnering; spanakopita: Smaakopbouwer; tarteFlambee: Smaakaccent, Garnering; telnoye: Smaakaccent; dolma: Smaakopbouwer
- Doperwt: meatPie: Bijgerecht; kottbullar: Bijgerecht; paella: []; shepherdsPie: []
- Dorade: gegrildeVisBanke: Maaltijdbasis; pescadoTikinXic: Maaltijdbasis
- Doubanjiang: mapoTofu: Smaakopbouwer, Pittigheidsgever, Kleurgever, Umamigever, Sausbasis
- Dragon: ibihaza: Smaakopbouwer
- Droge uiensoepmix: southlandCheeseRolls: Smaakopbouwer, Verdikkingsmiddel, Zoutgever
- Duitse braadworst: bratwurst: Maaltijdbasis
- Edamame: poke: []
- Edammer kaas: keshiYena: Omhulling, Smelt- en gratineercomponent
- Eend: pekingEend: Vulling
- Ei: khachapuri: Vulling, Romigheidsgever; meatPie: Bestrijkmiddel; bacalhau: Maaltijdbasis, Romigheidsgever; barbecueRibs: Deeg- en beslagbasis; bibimbap: Maaltijdbasis; blini: Deeg- en beslagbasis; caldeiradaDeTambaqui: Garnering; doroWat: Maaltijdbasis; empanadasTucumanas: Vulling, Bestrijkmiddel; fulMedames: Bijgerecht; gadoGado: Maaltijdbasis; gingerBeef: Deeg- en beslagbasis; goulash: Deeg- en beslagbasis; juaneDeGallina: Vulling, Verdikkingsmiddel; kottuRoti: Maaltijdbasis; kugelis: Verdikkingsmiddel; kottbullar: Verdikkingsmiddel; llapingachos: Bijgerecht; manti: Deeg- en beslagbasis; menemen: Maaltijdbasis, Romigheidsgever; nasiGoreng: Bijgerecht; okonomiyaki: Deeg- en beslagbasis; padThai: Maaltijdbasis; pascualina: Verdikkingsmiddel, Vulling, Bestrijkmiddel; pastelDeChoclo: Vulling; pastilla: Bestrijkmiddel; pelmeni: Deeg- en beslagbasis; rybnik: Bestrijkmiddel; salmonPerok: Bestrijkmiddel; shakshuka: Maaltijdbasis; shulen: Deeg- en beslagbasis; silpancho: Paneermiddel, Maaltijdbasis; smorrebrod: Beleg; spanakopita: Verdikkingsmiddel; steakAlePie: Bestrijkmiddel; rotiKipMasala: Bijgerecht; svickova: Deeg- en beslagbasis; tajine: Maaltijdbasis; taveKosi: Verdikkingsmiddel; telnoye: Verdikkingsmiddel; tonkatsu: Paneermiddel; tourtiere: Bestrijkmiddel; waakye: Bijgerecht; wienerSchnitzel: Paneermiddel
- Emmentaler: fondue: Maaltijdbasis, Smelt- en gratineercomponent
- Engelse ale: steakAlePie: Kook- en stoofvocht, Smaakopbouwer
- Entrecote: santoBeef: Maaltijdbasis
- Gedroogde abrikoos: ghapama: Vulling
- Gedroogde berberisbes: plov: Zuurgever, Smaakopbouwer
- Gedroogde pruim: ghapama: Vulling
- Gember: amiwo: Smaakopbouwer; bunnyChow: Smaakopbouwer; chambo: Smaakopbouwer; dambou: Smaakopbouwer; dhollPuri: Smaakopbouwer; di-san-xian: Smaakopbouwer; doroWat: Smaakopbouwer; gadoGado: Smaakopbouwer; gangPitMockNut: Smaakopbouwer; gegrildeVisBanke: Smaakopbouwer; gingerBeef: Smaakopbouwer; greenLippedMussels: Smaakopbouwer; hyderabadiBiryani: Smaakopbouwer; jerkChicken: Smaakopbouwer; jollofRice: Smaakopbouwer; kariZourit: Smaakopbouwer; kedjenou: Smaakopbouwer; koahpnoairKoakihr: Smaakopbouwer; kottuRoti: Smaakopbouwer; lagman: Smaakopbouwer; liboke: Smaakopbouwer; mapoTofu: Smaakopbouwer; meenMoilee: Smaakopbouwer; ndole: Smaakopbouwer; palakPaneer: Smaakopbouwer; pekingEend: Smaakopbouwer; pilau: Smaakopbouwer; moambe: Smaakopbouwer; rendang: Smaakopbouwer; romazava: Smaakopbouwer; rougailSaucisses: Smaakopbouwer; saloonaSamak: Smaakopbouwer; sapasui: Smaakopbouwer; sate-ayam: Smaakopbouwer; shiroWot: Smaakopbouwer; skoudehkaris: Smaakopbouwer; tieguo-dun-ji: Smaakopbouwer; waakye: Smaakopbouwer

## Validatie en beperkingen

480 concepten, 5170 triples (+18, −18), 3396 receptkoppelingen, 3926 bewijsregels. 129 eerder null-koppelingen beoordeeld over 24 ingrediënten. Alle 196 unieke recept-JSON's ingelezen; 136 bestaande bewijsregels bij gewijzigde koppelingen letterlijk gecontroleerd tegen ingrediëntenlijsten of bereidingsstappen; afwijkingen: []. Alle geaccordeerde recept-ID's komen exact overeen met de oorspronkelijke null-koppelingen per concept. RDF-, JSON- en CSV-roundtrip en CSV/JSON-functieconsistentie gecontroleerd, evenals wederkerigheid en functie-unie van gewijzigde concepten. Geen onafhankelijke semantische herbeoordeling van de geaccordeerde functies of eerder beschreven bereidingsstappen; eerdere claims van doorzoeking niet onafhankelijk bevestigd. Oorspronkelijke inventaris niet afzonderlijk geraadpleegd; ZIP niet opnieuw met GitHub vergeleken. JSON onderscheidt null en []; CSV niet. Geen nieuwe koppelingen of taxonomische wijzigingen. Daikon-labels en scopeNotes uit 1.061–1.084 blijven open voor stap 6.

## Voortgang

182 resterende null-koppelingen over 7 ingrediënten; drie directe categorie-koppelingen apart. Volgende kandidaten: [('Gerookt paprikapoeder', 5), ('Ingelegd wijnblad', 1), ('Kemirinoot', 1), ('Kerriepoeder', 10), ('Knoflook', 135), ('Komkommer', 25), ('Mayonaise', 5)].

## Startprompt

Gebruik v71 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.085. Minimaal tien onbeoordeelde receptkoppelingen per beurt, zo nodig meerdere concepten, bij grote concepten circa 25 per batch; checkpoint na circa 50 koppelingen, nieuwe versie na circa 100, bij voorkeur na afronding lopend concept. Alleen null-koppelingen, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Geen GitHub-wijzigingen. Historische openstaande punten en acht stappen blijven gelden.

---

# World Cuisine — overdracht v70 (integrale eindcontrole stap 1, na 1.060)

V70 is leidend. Tussentijdse bouw op verzoek. Hervat bij 1.061: Cranberry. Geen GitHub-wijzigingen.

## Besluiten verwerkt

- Chilivlokken: asado: Pittigheidsgever, Smaakaccent; empanadasTucumanas: Pittigheidsgever, Smaakopbouwer; gingerBeef: Pittigheidsgever, Smaakopbouwer; khinkali: Pittigheidsgever, Smaakopbouwer; koshari: Pittigheidsgever, Smaakopbouwer; mapoTofu: Pittigheidsgever, Smaakopbouwer; padThai: Pittigheidsgever, Smaakopbouwer, Smaakaccent; falafel: Pittigheidsgever, Smaakopbouwer; poke: Pittigheidsgever, Smaakaccent; shuwa: Pittigheidsgever, Smaakopbouwer
- Chinees vijfkruidenpoeder: pekingEend: Smaakopbouwer
- Chinese gelebonenpasta: tieguo-dun-ji: Smaakopbouwer, Umamigever, Sausbasis
- Chinese zwarte rijstazijn: xiaolongbao: Zuurgever, Sausbasis, Smaakaccent
- Chorizo: curantoEnOlla: Maaltijdbasis, Smaakopbouwer; paella: Smaakopbouwer, Kleurgever
- Chorizo criollo: asado: Maaltijdbasis
- Citroen: khachapuri: Zuurgever, Dressingbasis; asado: Zuurgever, Dressingbasis; aussieBBQ: Zuurgever, Marinadebasis, Smaakopbouwer; meatPie: Zuurgever, Smaakaccent, Dressingbasis; barramundi: Zuurgever, Smaakopbouwer, Smaakaccent; bolani: Zuurgever, Dressingbasis; chambo: Zuurgever, Marinadebasis, Smaakaccent; kelaguen: Zuurgever, Smaakopbouwer, Dressingbasis; corderoPatagonico: Zuurgever, Dressingbasis; curantoEnOlla: Zuurgever, Smaakaccent; damaGurasa: Zuurgever, Dressingbasis; dambou: Zuurgever, Marinadebasis; doroWat: Zuurgever, Marinadebasis; empanadasTucumanas: Zuurgever, Dressingbasis; fulMedames: Zuurgever, Smaakaccent; galinhaZambeziana: Zuurgever, Marinadebasis, Smaakaccent; hamsiBugulama: Zuurgever, Smaakopbouwer; harira: Zuurgever, Smaakaccent; hawawshi: Zuurgever, Smaakopbouwer; hyderabadiBiryani: Zuurgever, Marinadebasis; kebabTabouleh: Zuurgever, Dressingbasis; jollofRice: Zuurgever, Marinadebasis; kabsa: Zuurgever, Smaakopbouwer; kariZourit: Zuurgever, Smaakaccent; koshari: Zuurgever, Sausbasis; kugelis: Zuurgever, Dressingbasis; lahmacun: Zuurgever, Smaakaccent; mandi: Zuurgever, Dressingbasis; menemen: Zuurgever, Dressingbasis; musakhan: Zuurgever, Dressingbasis, Smaakaccent; oshingali: Zuurgever, Dressingbasis; paella: Zuurgever, Smaakaccent; palakPaneer: Zuurgever, Smaakaccent; pascualina: Zuurgever, Dressingbasis; pastelDeChoclo: Zuurgever, Dressingbasis; pastilla: Zuurgever, Smaakopbouwer; pierogi: Zuurgever, Dressingbasis; falafel: Zuurgever, Smaakopbouwer; qabiliPalaw: Zuurgever, Dressingbasis; sate-ayam: Zuurgever, Marinadebasis; shiroWot: Zuurgever, Dressingbasis; shrimpAndGrits: Zuurgever, Smaakaccent; shuwa: Zuurgever, Dressingbasis; smorrebrod: Zuurgever, Smaakopbouwer, Smaakaccent; svickova: Zuurgever, Smaakaccent, Garnering; tarteFlambee: Zuurgever, Smaakaccent; telnoye: Zuurgever, Dressingbasis; tonkatsu: Zuurgever, Smaakaccent; westCoastSeafoodChowder: Zuurgever, Smaakaccent; wienerSchnitzel: Zuurgever, Smaakaccent
- Citroengras: amok: Smaakopbouwer; gangPitMockNut: Smaakopbouwer; rendang: Smaakopbouwer
- Courgette: bibimbap: []; couscous: []; saloonaSamak: []
- Couscous: couscous: Maaltijdbasis; kedjenou: Bijgerecht

- Pul biber onder Chilivlokken; bestaande functies behouden. Chorizo en Chorizo criollo blijven nevengeschikt; beide overeengekomen scopeNotes toegevoegd. Chorizo–Asado verwijderd.

## Validatie en beperkingen

480 concepten, 5170 triples (+18, −2), 3396 receptkoppelingen, 3926 bewijsregels. 196 recept-JSON’s ingelezen. 81 bewijsregels van gewijzigde behouden koppelingen exact vergeleken met ingrediëntenlijsten en stappen. Afwijkingen: []. RDF- en JSON-roundtrip en CSV/JSON-consistentie gecontroleerd. De geaccordeerde individuele functies zijn overgenomen, niet onafhankelijk semantisch herbeoordeeld; eerdere claims van integrale doorzoeking zijn niet onafhankelijk bevestigd. Oorspronkelijke inventaris niet afzonderlijk geraadpleegd; ZIP niet opnieuw met GitHub vergeleken. JSON onderscheidt null en []; CSV niet.

Citroen herteld: {'Zuurgever': 50, 'Dressingbasis': 21, 'Marinadebasis': 8, 'Smaakopbouwer': 9, 'Smaakaccent': 19, 'Sausbasis': 1, 'Garnering': 1}.

## Voortgang

311 resterende null-koppelingen over 31 ingrediënten. Volgende kandidaten: [('Cranberry', 1), ('Cranberrycompote', 2), ('Crème fraîche', 6), ('Curryblad', 4), ('Daikon', 1), ('Dashi', 1), ('Dille', 13), ('Doperwt', 4), ('Dorade', 2), ('Doubanjiang', 1), ('Dragon', 1), ('Droge uiensoepmix', 1), ('Duitse braadworst', 1), ('Edamame', 1), ('Edammer kaas', 1), ('Eend', 1), ('Ei', 44), ('Emmentaler', 1), ('Engelse ale', 1), ('Entrecote', 1)].

## Startprompt

Gebruik v70 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.061 Cranberry. Eén concept per beurt; uitsluitend null-koppelingen, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Checkpoint na 10 concepten, nieuwe versie na 20 tenzij anders gevraagd. Geen GitHub-wijzigingen. Openstaande punten v69 en acht stappen blijven gelden.

---

# World Cuisine — overdracht v69 (integrale eindcontrole stap 1, na 1.050a)

V69 is leidend. Hervat bij 1.051: Chilivlokken. Checkpoint na 10 concepten, nieuwe versie na 20. Geen GitHub-wijzigingen.

## Besluiten verwerkt

- Bleekselderij: blaffDePoisson: Smaakopbouwer; coqAuVin: Smaakopbouwer; gumbo: Smaakopbouwer; irishStew: Smaakopbouwer; runderstoofKaasscones: []
- Boerenkaas: voriVori: Deeg- en beslagbasis
- Boerewors: braai: Maaltijdbasis
- Bonenkruid: chickenFricot: Smaakopbouwer; tourtiere: Smaakopbouwer
- Bonitovlok: okonomiyaki: Garnering, Umamigever, Smaakaccent
- Borlottiboon: porotosGranados: Maaltijdbasis
- Broccoli: gadoGado: []; gingerBeef: Bijgerecht; fondue: Bijgerecht
- Brood: greenLippedMussels: Bijgerecht; fondue: Bijgerecht
- Bruine boon: ibihaza: Maaltijdbasis
- Bruiswater: cevapi: []
- Bulgur: kebabTabouleh: []
- Cashewnoot: acaraje: Romigheidsgever, Verdikkingsmiddel
- Cassave: inchicapiDeGallina: Maaltijdbasis; vigoron: Maaltijdbasis
- Cassave-fufumeel: moambe: Bijgerecht, Papbasis
- Cassavemeel: caldeiradaDeTambaqui: Papbasis, Verdikkingsmiddel; feijoada: Bijgerecht
- Cayennepeper: barbecueRibs: Pittigheidsgever, Smaakopbouwer; doroWat: Pittigheidsgever, Smaakopbouwer; gumbo: Pittigheidsgever, Smaakopbouwer; molePoblano: Pittigheidsgever; pozole: Pittigheidsgever; shakshuka: Pittigheidsgever, Smaakopbouwer; shiroWot: Pittigheidsgever, Smaakopbouwer; shrimpAndGrits: Pittigheidsgever, Smaakopbouwer; tacos: Pittigheidsgever; tamales: Pittigheidsgever
- Champignon: coqAuVin: []; fondue: Bijgerecht
- Cheddar: runderstoofKaasscones: Smaakopbouwer, Smelt- en gratineercomponent; shepherdsPie: Smelt- en gratineercomponent; shrimpAndGrits: Romigheidsgever, Smaakopbouwer; southlandCheeseRolls: Vulling, Smelt- en gratineercomponent
- Cherrytomaat: meatPie: []; fettuccineAlfredo: []; pascualina: Bijgerecht; pelmeni: []
- Chilipeper: amiwo: Pittigheidsgever, Smaakaccent; amok: Pittigheidsgever, Smaakopbouwer; bacalao: Pittigheidsgever, Smaakopbouwer; bolani: Pittigheidsgever, Smaakopbouwer; braai: Pittigheidsgever, Smaakopbouwer; caldeiradaDeTambaqui: Pittigheidsgever, Smaakopbouwer; calulu: Pittigheidsgever, Smaakopbouwer; ceviche: Pittigheidsgever, Smaakopbouwer; chambo: Pittigheidsgever, Smaakopbouwer; corderoPatagonico: Pittigheidsgever, Smaakaccent; dambou: Pittigheidsgever, Smaakopbouwer; daraba: Pittigheidsgever, Smaakopbouwer; dhollPuri: Pittigheidsgever, Smaakaccent; fishVegetableCurrySoup: Pittigheidsgever, Smaakopbouwer; fulMedames: Pittigheidsgever, Smaakaccent, Garnering; galinhaZambeziana: Pittigheidsgever, Smaakopbouwer; greenLippedMussels: Pittigheidsgever, Smaakopbouwer; cookUpRice: Pittigheidsgever, Smaakopbouwer; hawawshi: Pittigheidsgever, Smaakopbouwer; hyderabadiBiryani: Pittigheidsgever, Smaakopbouwer; ifisashi: Pittigheidsgever, Smaakopbouwer; jollofRice: Pittigheidsgever, Smaakopbouwer; kabsa: Pittigheidsgever, Smaakaccent; kariZourit: Pittigheidsgever, Smaakopbouwer, Smaakaccent; kedjenou: Pittigheidsgever, Smaakopbouwer; kokoda: Pittigheidsgever, Smaakaccent; kottuRoti: Pittigheidsgever, Smaakopbouwer; lagman: Pittigheidsgever, Smaakopbouwer; liboke: Pittigheidsgever, Smaakopbouwer; mandi: Pittigheidsgever, Smaakaccent; meenMoilee: Pittigheidsgever, Smaakopbouwer; ndole: Pittigheidsgever, Smaakopbouwer; nyamaChoma: Pittigheidsgever, Smaakaccent; palakPaneer: Pittigheidsgever, Smaakopbouwer; phoBo: Pittigheidsgever, Smaakaccent; pilau: Pittigheidsgever, Smaakaccent; falafel: Pittigheidsgever, Smaakopbouwer; plov: Pittigheidsgever, Smaakopbouwer; moambe: Pittigheidsgever, Smaakopbouwer; rougailSaucisses: Pittigheidsgever, Smaakopbouwer; saloonaSamak: Pittigheidsgever, Smaakopbouwer; sarma: Pittigheidsgever, Smaakaccent; shiroWot: Pittigheidsgever, Smaakopbouwer; silpancho: Pittigheidsgever, Smaakaccent; sinigang: Pittigheidsgever, Smaakopbouwer; skoudehkaris: Pittigheidsgever, Smaakopbouwer; sobaWakame: Pittigheidsgever, Smaakaccent; suqaar: Pittigheidsgever, Smaakopbouwer; tacachoConCecina: Pittigheidsgever, Smaakaccent; tavceGravce: Pittigheidsgever, Smaakopbouwer; thieboudienne: Pittigheidsgever, Smaakopbouwer; tieguo-dun-ji: Pittigheidsgever, Smaakopbouwer; maafe: Pittigheidsgever, Smaakopbouwer
- Chilipoeder: bunnyChow: Pittigheidsgever, Smaakopbouwer; dambou: Pittigheidsgever, Smaakopbouwer; hyderabadiBiryani: Pittigheidsgever, Smaakopbouwer; kottuRoti: Pittigheidsgever, Smaakopbouwer; lagman: Pittigheidsgever, Smaakopbouwer; palakPaneer: Pittigheidsgever, Smaakopbouwer; waakye: Pittigheidsgever, Smaakopbouwer
- Habanero: jerkChicken: Pittigheidsgever, Smaakopbouwer
- Injera: doroWat: Drager van beleg of vulling, Bijgerecht; shiroWot: Drager van beleg of vulling, Bijgerecht
- Locoto: silpancho: Pittigheidsgever, Smaakaccent
- Piripiripeper: bunnyChow: Pittigheidsgever, Smaakopbouwer
- Rawit: gangPitMockNut: Pittigheidsgever, Smaakopbouwer
- Scotch bonnet: jollofRice: Pittigheidsgever, Smaakopbouwer; jerkChicken: Pittigheidsgever, Smaakopbouwer
- Turks brood: menemen: Bijgerecht

- Brood en tortilla’s verwijderd; Brood rechtstreeks onder Ingrediënten, voormalige kinderen onder Brood; Injera en Turks brood onder Platbrood. Twee redundante Brood-koppelingen verwijderd, drie overgezet.
- Cassave-fufumeel onder Cassavemeel; Moambe overgezet. Rawit onder Chilipeper, Gang Pit Mock Nut overgezet. Scotch bonnet, Locoto, Habanero en Piripiripeper toegevoegd; alternatieven behouden. Rode en Groene chilipeper hiddenLabels. Cayennepeper scopeNote toegevoegd.

## Validatie en beperkingen

480 concepten, 5154 triples (+113, −29), 3397 receptkoppelingen, 3927 bewijsregels. 196 recept-JSON’s ingelezen, 4191 ingrediëntenlijstregels, 3300 bereidingsstappen, 3725 inventarisregels. 115 bewijsregels gewijzigde concepten gecontroleerd; afwijkingen: []. Geaccordeerde functies verwerkt; geen onafhankelijke integrale semantische herbeoordeling van alle stappen of eerdere claims van doorzoeking. RDF/JSON/CSV-roundtrip, indexlabels en gewijzigde functierelaties gecontroleerd. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken.

## Voortgang

386 resterende null-koppelingen over 41 ingrediënten. Volgende kandidaten: [('Chilivlokken', 10), ('Chinees vijfkruidenpoeder', 1), ('Chinese gelebonenpasta', 1), ('Chinese zwarte rijstazijn', 1), ('Chorizo', 3), ('Chorizo criollo', 1), ('Citroen', 50), ('Citroengras', 3), ('Courgette', 3), ('Couscous', 2), ('Cranberry', 1), ('Cranberrycompote', 2), ('Crème fraîche', 6), ('Curryblad', 4), ('Daikon', 1), ('Dashi', 1), ('Dille', 13), ('Doperwt', 4), ('Dorade', 2), ('Doubanjiang', 1)].

## Openstaande punten

- Stap 5: Bonitovlok taxonomische positie; Chilipeper positie; overige historische punten.
- Stap 6: Borlottiboon hoeveelheidlabel; Bruine boon scopeNote; Bruiswater labels; Bulgur, Cashewnoot, Cassave (Maniok, Yuca), Cassavemeel (farinha de mandioca), Champignon, Cheddar, Cherrytomaat, Chilipoeder scopeNotes/labels.
- Stap 7: ají limo bij Ceviche en overige mogelijke ontbrekende koppelingen uit broncontrole; controleer afwijkingen in bewijsherkomst.

## Startprompt

Gebruik v69 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.051 Chilivlokken. Eén concept per beurt; uitsluitend null-koppelingen, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Checkpoint na 10 concepten, v70 na 20. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v68 (integrale eindcontrole stap 1, na 1.030)

V68 is leidend. Hervat bij 1.031: Bleekselderij. Checkpoint na 10 concepten, nieuwe versie na 20. Geen GitHub-wijzigingen.

## Besluiten verwerkt

- 1.011 Appelmoes: sauerbraten: Bijgerecht

- 1.012 Arachideolie: amiwo: Dressingbasis; dambou: Marinadebasis, Bak- en frituurvet; daraba: Bak- en frituurvet; gangPitMockNut: Bak- en frituurvet; kedjenou: []; sobaWakame: Dressingbasis; thieboudienne: Bak- en frituurvet; maafe: Bak- en frituurvet

- 1.013 Arctic char: arcticCharBannock: Maaltijdbasis

- 1.014 Asado de tira: asado: Maaltijdbasis

- 1.015 Atjar: rendang: Bijgerecht

- 1.016 Attiéké: kedjenou: Bijgerecht

- 1.017 Aubergine: calulu: Verdikkingsmiddel; daraba: Maaltijdbasis; di-san-xian: Maaltijdbasis; dimlama: []; kareKare: []; kariZourit: []; kedjenou: []; sinigang: []; thieboudienne: Bijgerecht; cevapi: Sausbasis

- 1.018 Avocado: amiwo: []; katogo: Bijgerecht; llapingachos: Bijgerecht; sushi: Vulling; nyamaChoma: []; poke: []; sobrebarriga: Bijgerecht; ukaeb: []

- 1.019 Bakbanaan: drie redundante koppelingen verwijderd; Groene bakbanaan behouden.

- 1.020 Bakkeljauw: bacalao: Maaltijdbasis; bacalhau: Maaltijdbasis

- 1.021 Bakpoeder: barbecueRibs: Rijsmiddel; caribouStew: Rijsmiddel; chickenFricot: Rijsmiddel; kelaguen: Rijsmiddel; arcticCharBannock: Rijsmiddel; okonomiyaki: Rijsmiddel; falafel: Rijsmiddel; rotiKipMasala: Rijsmiddel

- 1.022 Balsamicoazijn: fettuccineAlfredo: Dressingbasis, Zuurgever

- 1.023 Basilicum: gangPitMockNut: Smaakaccent, Garnering; cookUpRice: Smaakopbouwer; pastelDeChoclo: Smaakopbouwer; phoBo: Smaakaccent; porotosGranados: Smaakopbouwer, Smaakaccent, Garnering

- 1.024 Basmatirijst: calulu: Bijgerecht; fesenjan: Bijgerecht; ghapama: Vulling; ghormehSabzi: Bijgerecht; hyderabadiBiryani: Maaltijdbasis; kabsa: Maaltijdbasis; kariZourit: Bijgerecht; liboke: Bijgerecht; mandi: Maaltijdbasis; meenMoilee: Bijgerecht; palakPaneer: Bijgerecht; pilau: Maaltijdbasis; plov: Maaltijdbasis; qabiliPalaw: Maaltijdbasis; shuwa: Bijgerecht; skoudehkaris: Maaltijdbasis; maafe: Bijgerecht

- 1.025 Bavette: asado: Maaltijdbasis; gingerBeef: Maaltijdbasis; nyamaChoma: Maaltijdbasis

- 1.026 Biber salçası: lahmacun: Smaakopbouwer

- 1.027 Biefstuk: bibimbap: Maaltijdbasis; sapasui: Maaltijdbasis; silpancho: Maaltijdbasis; suqaar: Maaltijdbasis

- 1.028 Bieslook: aussieBBQ: Smaakaccent; kariZourit: Smaakaccent; kugelis: Smaakaccent, Garnering; smorrebrod: Smaakaccent, Garnering; strapacky: Smaakaccent, Garnering

- 1.029 Bladerdeeg: meatPie: Omhulling; steakAlePie: Omhulling

- 1.030 Bladselderij: rotiKipMasala: Smaakopbouwer

- Atjar: bewijsregel Rendang geactualiseerd naar ZIP; oorspronkelijke inventaris niet gewijzigd.

- Biber salçası: hiddenLabel Biber salcasi toegevoegd.

- Biefstuk: Suqaar toegevoegd met Maaltijdbasis; Kogelbiefstuk behouden.

## Validatie en beperkingen

473 concepten, 5070 RDF-triples (+11, −2), 3394 receptkoppelingen, 3924 bewijsregels. 196 recept-JSON’s ingelezen, 4191 ingrediëntenlijstregels, 3300 stappen, 3725 inventarisregels. 85 oorspronkelijke bewijsregels van gewijzigde concepten gecontroleerd. Afwijkingen (inventaris, ZIP): [('Atjar', 'rendang', 'Voor erbij: gestoomde rijst, komkommer, atjar en cassavekroepoek', True, False)]. Atjar aangepast conform ZIP. Geaccordeerde functies verwerkt, geen onafhankelijke integrale semantische herbeoordeling van alle stappen of eerdere claims van doorzoeking. RDF/JSON/CSV-roundtrip en gewijzigde functierelaties gecontroleerd. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken.

## Voortgang

82 oorspronkelijke null-koppelingen afgehandeld, waarvan 3 verwijderd; één nieuwe beoordeelde koppeling. Resterend 497 null-koppelingen over 61 ingrediënten. Volgende kandidaten: [('Bleekselderij', 5), ('Boerenkaas', 1), ('Boerewors', 1), ('Bonenkruid', 2), ('Bonitovlok', 1), ('Borlottiboon', 1), ('Broccoli', 3), ('Brood', 7), ('Bruine boon', 1), ('Bruiswater', 1), ('Bulgur', 1), ('Cashewnoot', 1), ('Cassave', 3), ('Cassavemeel', 2), ('Cayennepeper', 10), ('Champignon', 2), ('Cheddar', 4), ('Cherrytomaat', 4), ('Chilipeper', 54), ('Chilipoeder', 7)].

## Openstaande punten

- Stap 5: Attiéké taxonomische positie; Bakbanaan categorie; Kogelbiefstuk onder Biefstuk overwegen.

- Stap 6: Arctic char, Bakkeljauw, Balsamicoazijn, Bieslook, Bladselderij en overige label-/scopeNote-voorstellen.

- Historische punten en acht stappen blijven gelden.

## Startprompt

Gebruik v68 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.031. Eén concept per beurt; uitsluitend null-koppelingen, geen automatische functieovererving, geen categorie-functies of statusvelden, geen zelf samengestelde tussenproducten indien geen zelfstandig ingrediënt. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Checkpoint na 10 concepten, v69 na 20. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v67 (integrale eindcontrole stap 1, na 1.010)

V67 is leidend. Hervat bij 1.011: Appelmoes (1 onbeoordeelde koppelingen). Werk alfabetisch uitsluitend ingrediënten met functies=null af; [] is bewust geen specifieke functie. Categorieën apart in stap 2. Geen GitHub-wijzigingen.

## Besluiten verwerkt
- 1.001 Aardappel: 48 individuele functies conform geaccordeerde tabellen, zoutbewijs Mulgikapsad verwijderd; Coq au vin behouden onder voorbehoud samengestelde begeleiding. Werkelijke functietelling {'Maaltijdbasis': 26, 'Bijgerecht': 12, 'Vulling': 4, 'Deeg- en beslagbasis': 2, 'Verdikkingsmiddel': 2, 'Beleg': 1}, drie lege beoordelingen.
- 1.002 Achiotepasta: drie Kleurgever en Smaakopbouwer.
- 1.003 Achiotezaad: Llapingachos Kleurgever en Smaakopbouwer; scopeNote toegevoegd. Achiotepoeder, annatto en annattozaad waren al aanwezig; geen dubbele labels toegevoegd.
- 1.004 Amandel: beide Garnering en Krokantgever.
- 1.005 Ananas: Gang Pit Mock Nut en Mumu Smaakopbouwer; Tacos Marinadebasis en Vulling; Smaakaccent verwijderd.
- 1.006 Anchopeper: drie Smaakopbouwer, Mole tevens Sausbasis.
- 1.007 Ansjovis: Hamsi Maaltijdbasis.
- 1.008 Aonori: Okonomiyaki Garnering en Smaakaccent, scopeNote.
- 1.009 Appel: Ghapama Vulling, Limburgs zuurvlees en Bratwurst Verzoeter, Pierogi [], Tonkatsu Smaakopbouwer. Barbecue Ribs verwijderd; appelsapbewijs Limburgs zuurvlees overgezet.
- 1.009a Appelsap nieuw onder Dranken; Barbecue Ribs Kook- en stoofvocht; Limburgs zuurvlees tevens Verzoeter. Twee bewijsregels overgezet.
- 1.010 Appelazijn: alle acht Zuurgever, Shuwa tevens Marinadebasis, Tourtière en Vigorón tevens Dressingbasis.

## Validatie
473 concepten, 5061 RDF-triples (+22, −2), 3396 receptkoppelingen, 3926 bewijsregels. 196 recept-JSON's daadwerkelijk ingelezen, 4191 ingrediëntenlijstregels inclusief kopjes, 3300 stappen, 3725 inventarisregels. 78 bewijsregels van gewijzigde concepten gecontroleerd tegen inventaris en receptingrediënten; afwijkingen: []. RDF/JSON-roundtrip, CSV-regeltelling en gewijzigde concept-functierelaties gecontroleerd. De geaccordeerde tabellen zijn verwerkt, niet onafhankelijk integraal semantisch herbeoordeeld; eerdere claims van doorzoeking per beurt niet onafhankelijk bevestigd. ZIP niet opnieuw met GitHub vergeleken. Aardappel: brede zoekactie op ingrediënten en stappen uitgevoerd; buiten bestaande koppelingen zoete aardappel en hertoginnenaardappeltjes, geen evidente extra zelfstandige aardappelingrediënten; eventuele indirecte/optionele stapvermeldingen nader controleren bij stap 7. CSV onderscheidt null en [] niet; JSON leidend.

## Voortgang
76 oorspronkelijke onbeoordeelde koppelingen afgehandeld (inclusief één verwijderde), twee Appelsap-koppelingen beoordeeld. 579 resterende null-koppelingen over 81 ingrediënten. Drie categorie-koppelingen apart. Volgende kandidaten: [('Appelmoes', 1), ('Arachideolie', 8), ('Arctic char', 1), ('Asado de tira', 1), ('Atjar', 1), ('Attiéké', 1), ('Aubergine', 10), ('Avocado', 8), ('Bakbanaan', 3), ('Bakkeljauw', 2), ('Bakpoeder', 8), ('Balsamicoazijn', 1), ('Basilicum', 5), ('Basmatirijst', 17), ('Bavette', 3)].

## Acht stappen
1. Resterende onbeoordeelde receptkoppelingen (bezig).
2. Directe receptkoppelingen aan categorieconcepten.
3. Functieconcepten in beraad.
4. Retrospectieve functiecontrole.
5. Taxonomische consistentie.
6. Labels en scopeNotes.
7. Volledigheid ingrediënten-receptenkoppelingen.
8. Definitieve technische validatie.

## Startprompt
Gebruik v67 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 1.011 Appelmoes. Eén concept per beurt; batches bij veel koppelingen, checkpoint na vijf concepten, nieuwe versie na tien. Doorzoek werkelijk ingrediëntenlijsten en bereidingsstappen en vergelijk inventaris en index. Geen automatische functieovererving, geen statusvelden, geen categorie-functies; zelf samengestelde tussenproducten niet opnemen indien geen zelfstandig ingrediënt. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v66 (na 429)

V66 is leidend. De alfabetische beoordelingsronde is afgerond. Hervat met de integrale eindcontrole; geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 426 Zwart mosterdzaad: altLabel Zwarte mosterdzaadjes, hiddenLabel Black mustard seeds, scopeNote; Meen Moilee Smaakopbouwer.
- 427 Zwarte boon: scopeNote; Feijoada en Pabellón Criollo Maaltijdbasis en Verdikkingsmiddel, Pupusas Vulling, Ropa Vieja Bijgerecht en Verdikkingsmiddel.
- 428 Zwarte peper: scopeNote, bestaand altLabel `peper` behouden (letterlijke schrijfwijze in v65). Gado Gado en Pupusas verwijderd; zeven andere onjuiste bewijsregels verwijderd bij Chicken Kelaguen, Jerk Chicken, Keshi Yená, Pescado Tikin Xic, Saté ayam, Ukaeb en Vigorón. 171 koppelingen: 168 Smaakopbouwer, 9 Smaakaccent; uitsluitend Smaakaccent bij Arctic char, Phở Bò en Tarte flambée; beide functies bij Khinkali, Llapingachos, Shakshuka, Silpancho, Smørrebrød en Spanakopita. Pittigheidsgever verwijderd. Negen bewijsregels verwijderd, 225 behouden.
- 429 Zwarteoogboon: altLabels Zwartoogboon en Black-eyed peas toegevoegd, Black-eyed beans behouden, scopeNote; Acarajé Deeg- en beslagbasis, Cook-up Rice, Oshingali en Waakye Maaltijdbasis; Bijgerecht verwijderd.

## Validatie en beperkingen
472 concepten (410 ingrediënten, 62 categorieën), 38 functieconcepten, 5041 RDF-triples (+12, −4), 411 concepten met matches, 3395 receptkoppelingen, 3927 bewijsregels. Werkelijk 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen), 3725 inventarisregels. Alle 243 oorspronkelijke bewijsregels voor 426–429 exact bevestigd in inventaris en receptingrediënten; negen semantisch onjuiste regels volgens geaccordeerde besluiten verwijderd. Zoekpatronen ingrediënten/stappen: mosterdzaad 1/1, zwarte boon 6/10, zwarteoogboon 4/5, brede peperzoekterm 238/287; geen nieuwe expliciete koppelingen gevonden. De brede zoekpatronen verschillen van eerdere tussentellingen; geen onafhankelijke integrale herbeoordeling van alle individuele functies of eerdere geciteerde stapteksten. RDF-, JSON- en CSV-roundtrip en wederkerigheid en functieconsistentie van vier gewijzigde concepten gecontroleerd. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken. 903 historische controleregels behouden.

## Openstaande punten voor eindcontrole
- Historische onbeoordeelde receptkoppelingen (functies null) onderscheiden van expliciet lege functies ([]); categorieën zonder functies en directe categoriekoppelingen nalopen.
- Vochtonttrekker, Fermentatiestarter, Vochtabsorbeerder en eerdere voorlopige functies in beraad; drempel van drie ingrediënten respecteren.
- Taxonomie, labels, scopeNotes, duplicaten, weesconcepten, volledige dekking en consistentie van receptkoppelingen en functies controleren. Historische openstaande punten hieronder behouden.

## Startprompt
Gebruik v66 TTL, JSON, CSV, overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Begin met een integrale diagnose van resterende onbeoordeelde koppelingen en andere inconsistenties, zonder stilzwijgende wijzigingen. Leg voorstellen ter akkoord voor. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Zelf samengestelde tussenproducten niet opnemen indien geen zelfstandig ingrediënt. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v65 (na 425)

V65 is leidend. Op expliciet verzoek tussentijds gebouwd na 425. Hervat bij 426 Zwart mosterdzaad, indien nog niet eerder individueel beoordeeld. Daarna Zwarte boon, Zwarte peper, Zwarteoogboon (controleer eerdere beoordelingen). Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 421 Zout: Keukenzout, Tafelzout, Zeezout, scopeNote inclusief KCl; alle 186 koppelingen Zoutgever, vier nieuwe met volledige letterlijke stapbewijzen (fondue 6, gadoGado 2, mapoTofu 2, greenLippedMussels 10). Vochtonttrekker in beraad: Di San Xian, Pierogi, Pyanse, Vigorón; slechts één ingrediënt. Geen Conserveringsmiddel.
- 422 Zuivel: scopeNote, taxonomie behouden.
- 422a Roomkaas nieuw onder Kaas, altLabel Cream cheese, scopeNote; Ćevapi Romigheidsgever, bewijs gekopieerd uit Kajmak, koppeling Kajmak behouden.
- 423 Zure room: Sour cream, scopeNote; Aardappelen met bospaddenstoelen Sausbasis en Romigheidsgever; Blini, Pelmeni, Pierogi Bijgerecht en Romigheidsgever; Borsjtsj, Kugelis Garnering en Romigheidsgever; Sarmale verwijderd.
- 424 Zure zuivel: scopeNote, taxonomie behouden.
- 425 Zuurkool: Sauerkraut, scopeNote; Mulgikapsad en Strapačky Maaltijdbasis; Sarmale en Bratwurst Bijgerecht.

## Validatie en beperkingen
472 concepten (410 ingrediënten, 62 categorieën), 38 functieconcepten, 5033 RDF-triples (+25, −0), 411 concepten met matches, 3397 receptkoppelingen, 3936 bewijsregels. Werkelijk 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen), 3725 inventarisregels. Alle 186 unieke Zout-ID's bevestigd in index/receptcorpus; vier nieuwe stapbewijzen letterlijk overgenomen inclusief volledige staptekst. Bewijscontrole gewijzigde ingrediënten: 366 regels, 362 exact in inventaris en ingrediëntenlijst, 4 exact in bereidingsstap, 0 afwijkingen. Afwijkingen (niet stilzwijgend gecorrigeerd): []. RDF- en JSON-roundtrip, CSV-roundtrip, indexlabels en wederkerigheid gewijzigde concepten gecontroleerd. De individuele geaccordeerde beoordelingen zijn verwerkt, niet onafhankelijk integraal semantisch herbeoordeeld; eerdere claims van doorzoeking per beurt niet onafhankelijk bevestigd. Kaas is in v64 een ingrediënt met kinderen en drie directe koppelingen; status ongewijzigd gelaten. ZIP niet opnieuw met GitHub vergeleken. CSV onderscheidt null en [] niet; JSON leidend. 903 historische controleregels behouden.

## Openstaande punten
- Vier voorlopig resterende alfabetische kandidaten (426–429); controleer historie vóór nummering. Zuurdesembrood al behandeld.
- Vochtonttrekker, Fermentatiestarter, Vochtabsorbeerder en eerdere voorlopige functies in beraad.
- Integrale eindcontrole na de alfabetische ronde, waaronder historische onbeoordeelde koppelingen en categorieën.

## Startprompt
Gebruik v65 TTL, JSON, CSV, overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 426. Eén concept per beurt, wacht op akkoord. Doorzoek werkelijk per concept alle ingrediëntenlijsten én bereidingsstappen, vergelijk inventaris en index; rapporteer feitelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Zelf samengestelde tussenproducten niet opnemen indien geen zelfstandig ingrediënt. Geen GitHub-wijzigingen. Bouw v66 na afronding resterende concepten tenzij anders afgesproken.

---

# World Cuisine — overdracht v64 (na 420)

V64 is leidend. Hervat bij 421 Zout. Zuurdesembrood is al behandeld bij 170; sla dat over. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 410 Xawaash verwijderd: zelf samengesteld, geen zelfstandige toepassing.
- 411 Yam: Ñame, hiddenLabel Name, scopeNote; Koahpnoair Koakihr Maaltijdbasis, Sancocho Gallina tevens Verdikkingsmiddel.
- 412 Yellowtail kingfish: bestaande altLabels behouden, Geelstaartmakreel toegevoegd, hiddenLabel Dutch Yellowtail Kingfish, scopeNote; Poke Maaltijdbasis. Biologische en Nederlandse naam niet extern geverifieerd.
- 413 Yoghurt: Volle yoghurt altLabel, Yogurt hiddenLabel, scopeNote; individuele functies volgens geaccordeerde tabel. Daraba []; Fermentatiestarter kandidaat, niet toegevoegd.
- 414 Zaden en pitten: scopeNote, taxonomie behouden.
- 415 Zalm: scopeNote; Lohikeitto en Telnoye Maaltijdbasis, Sushi, Rybnik en Salmon Perok Vulling. Geen Omhulling bij Telnoye.
- 415a Gerookte zalm nieuw onder Vis, altLabel Gerookte zalmfilet, scopeNote; Tarte flambée Beleg, bewijs overgezet vanuit Zalm.
- 415b Berbere en 415c Kroeung verwijderd; zelf samengestelde mengsels. Badapu thuna paha behouden. Geen redirects.
- 416 Zeebaars: scopeNote; alle veertien koppelingen Maaltijdbasis.
- 417 Zeegroenten: scopeNote, labels en taxonomie behouden.
- 418 Zoete aardappel: Bataat, Kūmara, hiddenLabel Kumara, scopeNote; Barramundi, Blaff de Poisson, Ceviche en Umu overgezet vanuit Aardappel. Individuele functies: vier Bijgerecht, vijf Maaltijdbasis, vier [].
- 419 Zoete chilisaus: Sweet chili sauce, scopeNote; Soba Wakame Pittigheidsgever, Verzoeter, Smaakopbouwer.
- 420 Zonnebloemolie: scopeNote, alle 120 individuele beoordelingen verwerkt volgens de vijf geaccordeerde tabellen. 107 Bak- en frituurvet (batch 3 telt 18, niet 17; eerdere eindbalans 106 gecorrigeerd), 14 Deegvet, 11 Marinadebasis, 9 Dressingbasis, 5 Bestrijkmiddel, één [] (Galinha Zambeziana). Bestrijkmiddel bij Borsjtsj, Kabsa, Kottu Roti, Nyama Choma, Peking-eend.

## Validatie en beperkingen
471 concepten (409 ingrediënten, 62 categorieën), 38 functieconcepten, 5008 RDF-triples (+41, −26), 410 concepten met matches, 3393 receptkoppelingen, 3932 bewijsregels, 196 recepten. Bij bouw daadwerkelijk alle 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen) en 3725 inventarisregels. Gecombineerd zoekpatroon 267 ingrediëntenlijsttreffers en 341 staptreffers inclusief niet-relevante treffers. Alle 240 bewijsregels van gewijzigde/behouden ingrediënten inclusief Badapu thuna paha exact bevestigd in inventaris op recept-ID, onderdeel en tekst en in receptingrediënten op tekst. Zelf samengestelde Xawaash, Berbere en Kroeung en zelfstandig toegevoegd Badapu thuna paha expliciet bevestigd. RDF- en JSON-roundtrip, CSV-regeltelling, alle indexlabels en wederkerigheid broader/narrower en related van gewijzigde ingrediënten gecontroleerd. De geaccordeerde tabellen zijn verwerkt, niet onafhankelijk integraal semantisch herbeoordeeld; eerdere claims van doorzoeking per beurt niet onafhankelijk bevestigd. ZIP niet opnieuw met GitHub vergeleken. CSV onderscheidt null en [] niet; JSON leidend. 903 historische controleregels behouden.

## Openstaande punten
- Negen alfabetisch resterende kandidaten: Zout, Zuivel, Zure room, Zure zuivel, Zuurkool, Zwart mosterdzaad, Zwarte boon, Zwarte peper, Zwarteoogboon. Controleer eerdere beoordelingen per concept. Zuurdesembrood al bij 170 behandeld.
- Historische openstaande punten behouden, waaronder Vochtabsorbeerder en voorlopige functies; Fermentatiestarter nieuw in beraad.

## Startprompt
Gebruik v64 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 421 Zout; één concept per beurt, checkpoint na 425, v65 na laatste resterende concept tenzij anders afgesproken. Lees alle bronnen lokaal in en doorzoek per concept daadwerkelijk alle ingrediëntenlijsten én bereidingsstappen; vergelijk met inventaris en index; beoordeel toepassingen per recept en rapporteer werkelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Zelf samengestelde tussenproducten niet opnemen indien geen zelfstandig ingrediënt. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v63 (na 409)

V63 is leidend. Op expliciet verzoek gebouwd na 409, dus hervat bij 410: eerstvolgende alfabetisch nog niet individueel beoordeelde concept na Wortel- en knolgroenten. Controleer eerdere beoordelingen (onder meer Yam, Yellowtail kingfish en Yoghurt) alvorens een nummer toe te kennen. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 401 Witte kool: altLabel Wittekool, scopeNote; Okonomiyaki Maaltijdbasis, Pyanse en Salmon Perok Vulling, Pozole Garnering, Tonkatsu Bijgerecht; overige 15 [].
- 402 Witte peper: scopeNote; Lohikeitto Smaakaccent; overige drie Smaakopbouwer; Pittigheidsgever verwijderd.
- 403 Wittewijnazijn: scopeNote; alle vier Zuurgever, Acarajé ook Dressingbasis, Kari Zourit en Ćevapi ook Smaakaccent, Khinkali ook Smaakopbouwer; inventaris-methode Acarajé bevestigd en behouden/toegevoegd.
- 404 Witvis: altLabel Witte vis naast Witvisfilet, scopeNote, URI behouden; Gegrilde vis met Banke nieuw, Pastilla Vulling, overige zeven Maaltijdbasis.
- 404a Koolvis: nieuw onder Vis, scopeNote; Saloona Samak Maaltijdbasis; Bacalao geen koppeling wegens bakkeljauw.
- 404b Schelvis: nieuw onder Vis, scopeNote; West Coast Seafood Chowder Maaltijdbasis; alternatieve koppelingen behouden.
- 405 Worcestersaus: altLabel Worcestershire sauce, hiddenLabels Worcestershiresaus en Worchestersaus, scopeNote; alle zes Umamigever, Okonomiyaki en Tonkatsu tevens Sausbasis, overige vier tevens Smaakopbouwer.
- 406 Worsten en overige bewerkte vleesproducten: prefLabel gewijzigd, oude prefLabel als altLabel, scopeNote, URI behouden; Gerookte speklap en Gerookte varkensrib verplaatst vanuit Varkensvlees; functies en receptkoppelingen behouden.
- 407 Worst verwijderd inclusief redundante Gumbo-koppeling; Kielbasa behouden; geen redirect.
- 407a Merguez: nieuw onder Worsten en overige bewerkte vleesproducten, altLabel Merguezworst, scopeNote; Shakshuka Maaltijdbasis, letterlijk bewijs uit bereidingsstap 10 (optionele toepassing).
- 408 Wortel: altLabel Peen, scopeNote, Winterpeen als kind behouden; 36 koppelingen volgens geaccordeerde tabel, acht Smaakopbouwer, twee Bouillongrondstof, één Bijgerecht, één Garnering, 25 [].
- 409 Wortel- en knolgroenten: scopeNote inclusief afbakening tegenover Knollen en maaltijdvruchten; taxonomie behouden.

## Validatie en beperkingen
473 concepten (411 ingrediënten, 62 categorieën), 38 functieconcepten, 4993 RDF-triples (+67, −15), 410 concepten met matches, 3394 receptkoppelingen, 3933 bewijsregels, 196 recepten. Bij bouw daadwerkelijk 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen), 3725 inventarisregels. Gecombineerd zoekpatroon 98 ingrediëntenlijsttreffers en 159 staptreffers inclusief niet-relevante treffers. Alle 85 bewijsregels van gewijzigde/behouden concepten gecontroleerd: 84 in inventaris op recept-ID, onderdeel en tekst en in receptingrediënten op tekst; één optionele bereidingsstap letterlijk bevestigd. Geen afwijkingen bij deze bewijscontrole. RDF- en JSON-roundtrip, CSV-regeltelling, alle indexlabels, wederkerigheid broader/narrower en related voor gewijzigde concepten en functieconsistentie daarvan gecontroleerd. De geaccordeerde individuele tabellen zijn verwerkt; geen onafhankelijke integrale semantische herbeoordeling van alle zoektreffers of bereidingsstappen, eerdere claims van doorzoeking per beurt niet onafhankelijk bevestigd. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken. 903 historische controleregels behouden.

## Openstaande punten
- Witvis, Koolvis, Schelvis en herstructurering Worsten en vleeswaren afgerond.
- Historische openstaande punten behouden, waaronder Vochtabsorbeerder en voorlopige functies.
- Concept 410 nog niet behandeld.

## Startprompt
Gebruik v63 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat alfabetisch bij eerstvolgende nog niet behandelde concept na Wortel- en knolgroenten (410). Eén concept per beurt; checkpoint na 415 en v64 na 420 tenzij anders afgesproken. Lees alle bronnen lokaal in en doorzoek per concept werkelijk alle ingrediëntenlijsten én bereidingsstappen; vergelijk met inventaris en index; beoordeel toepassingen per recept en rapporteer werkelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Behoud eerdere afspraken uit overdracht. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v62 (na 400)

V62 is leidend. Hervat alfabetisch bij eerstvolgende onbehandelde concept na Witte boon (controleer Witvis en eerdere beoordelingen). Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 391 Wasabipasta: Wasabi altLabel, scopeNote, Sushi Pittigheidsgever en Smaakaccent.
- 392 Water: rechtstreeks onder Ingrediënten, scopeNote, 132 bestaande individuele beoordelingen en 23 nieuwe koppelingen met letterlijke stapbewijzen, Rendang bewijs geactualiseerd. Functies volgens individuele tabellen, telling: {'Kook- en stoofvocht': 115, 'Geen specifieke functie': 19, 'Deeg- en beslagbasis': 36, 'Papbasis': 9, 'Soepbasis': 9, 'Marinadebasis': 1}.
- 393 Waterkers: Beekkers, scopeNote, Bladgroenten, drie koppelingen [].
- 394 Wijn categorie (URI-migratie), Strapačky verwijderd. 394a Rode wijn en 394b Witte wijn nieuwe ingrediënten; vijf koppelingen overgezet; Witte wijn hiddenLabel Droge witte wijn.
- 395 Wild: Wildvlees en scopeNote. 395a Hertenvlees nieuw onder Wild, Hertenstoofvlees altLabel, Caribou Stew Maaltijdbasis; scopeNote redactioneel aangescherpt.
- 396 Wildbouillon: scopeNote, Kangaroo Stew Kook- en stoofvocht en Sausbasis.
- 397 Winterpeen: Winterwortel altLabel, scopeNote en elf individuele functies volgens tabel.
- 398 Wit casinobrood: onder Witbrood, scopeNote, Omhulling.
- 399 Witbrood: scopeNote, Acarajé Verdikkingsmiddel, Irish Stew Bijgerecht.
- 400 Witte boon: hiddenLabel Cannelliniboon, scopeNote, vier overgehevelde koppelingen (Braai [], overige Maaltijdbasis); Bonen vijf directe koppelingen verwijderd, Bruine boon–Ibihaza behouden.

## Validatie en beperkingen
{'recepten': 196, 'ingredientregels': 3725, 'concepten': 471, 'conceptenMetMatches': 408, 'koppelingen': 3391, 'controleregels': 903}; {'categorie': 62, 'ingredient': 409}; 3930 bewijsregels; 4941 RDF-triples (+82, −24). Alle 196 recept-JSON's, 4191 ingrediëntenlijstregels, 3300 bereidingsstappen en 3725 inventarisregels ingelezen. Alle 23 nieuwe Water-koppelingen bevestigd met letterlijke bereidingsstappen. 230 bewijsregels van gewijzigde concepten gecontroleerd; 23 stapbewijzen. Afwijkingen: [('Water', 'rendang', 'inventaris', 'water, naar behoefte')]. ['Rendang: bewijsregel aangepast aan ZIP; oorspronkelijke inventaris niet gewijzigd.']. RDF-, JSON- en CSV-roundtrip en gewijzigde concepten op wederkerigheid en functieconsistentie gecontroleerd. De geaccordeerde individuele tabellen zijn verwerkt; geen onafhankelijke volledige semantische herbeoordeling van alle 132 Water-toepassingen of andere eerdere claims van doorzoeking per beurt. Werkelijke telling Water op basis van de individuele tabellen kan afwijken van eerdere tussentellingen. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken. Historische 903 controleregels behouden.

## Openstaande punten
- Witvis inclusief overgehevelde koppelingen; Koolvis en Schelvis kandidaten.
- Worsten en vleeswaren: mogelijke hernoeming en positie Gerookte speklap en Gerookte varkensrib.
- Historische openstaande punten waaronder Vochtabsorbeerder en voorlopige functies behouden.

## Startprompt
Gebruik v62 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat alfabetisch bij eerstvolgende onbehandelde concept na Witte boon; één concept per beurt, checkpoint na 405, v63 na 410 tenzij anders afgesproken. Lees alle bronnen lokaal in en doorzoek per concept daadwerkelijk alle ingrediëntenlijsten én bereidingsstappen; vergelijk met inventaris en index; beoordeel toepassingen per recept en rapporteer werkelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v61 (na 390)

V61 is leidend. Hervat alfabetisch bij 391 Wasabipasta, indien nog niet eerder behandeld; sla reeds behandelde concepten over. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 381 Vis en zeevruchten: scopeNote toegevoegd, taxonomie behouden.
- 382 Visbouillon: scopeNote; alle zes Kook- en stoofvocht, Lohikeitto en West Coast Seafood Chowder tevens Soepbasis, Mofongo tevens Sausbasis.
- 383 Vissaus: Fish sauce als altLabel, scopeNote; alle tien Umamigever en Zoutgever, Amok, Gang Pit Mock Nut, Green-Lipped Mussels, Nasi Goreng, Thieboudienne en Waakye tevens Smaakopbouwer; Pad Thai tevens Sausbasis.
- 384 Vlees en gevogelte: scopeNote met ruimere term vleesproducten; Kalfsschnitzel naar Rundvlees verplaatst, bestaande functie en receptkoppeling behouden.
- 385 Vloeibare hartige condimenten: scopeNote aangescherpt, taxonomie behouden.
- 386 Vossenbessenjam: altLabel Lingonsylt, scopeNote; Köttbullar Bijgerecht en Smaakaccent, Svíčková Garnering en Smaakaccent.
- 387 Vruchtgroenten: scopeNote, taxonomie behouden.
- 388 Wakame: scopeNote; Soba Wakame expliciet [] (geen specifieke functie).
- 389 Walnoot: altLabels vervangen door Okkernoot, scopeNote; Fesenjan Sausbasis, Verdikkingsmiddel en Romigheidsgever; Ghapama Vulling; Khinkali Verdikkingsmiddel.
- 390 Walnootolie: altLabels Walnotenolie en Okkernootolie, scopeNote; Oshingali Smaakaccent; Dressingbasis verwijderd.

## Validatie en beperkingen
468 concepten in ingrediëntenschema (407 ingrediënten, 61 categorieën), 38 functieconcepten, 4883 RDF-triples (+27, −7), 406 concepten met matches, 3369 receptkoppelingen, 3909 bewijsregels, 196 recepten. Geen receptkoppelingen of URI's gewijzigd. 23 individuele koppelingen voorzien van functies (inclusief Wakame []); Kalfsschnitzel alleen taxonomisch verplaatst. Alle 196 recept-JSON's en 3725 oorspronkelijke inventarisregels ingelezen; 4191 ingrediëntenlijstregels inclusief kopjes en 3300 bereidingsstappen. Gecombineerd zoekpatroon over receptingrediënten en stappen leverde 28 respectievelijk 42 treffers op (inclusief verwijzingen); niet alle eerdere afzonderlijke zoekpatronen herhaald. Alle 24 bewijsregels van de gewijzigde ingrediënten inclusief Kalfsschnitzel exact bevestigd in inventaris op recept-ID, onderdeel en tekst en in receptingrediënten op tekst. RDF- en JSON-roundtrip, CSV-regeltelling, wederkerigheid broader/narrower en related vanuit ingrediënten, indexlabels en overeenstemming functies van de zes individueel beoordeelde ingrediënten gecontroleerd. De geaccordeerde individuele tabellen zijn verwerkt; geen onafhankelijke volledige semantische herbeoordeling van alle bereidingsstappen of eerdere claims van doorzoeking per beurt. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw met GitHub vergeleken. 903 historische controleregels behouden.

## Openstaande punten
- Bij Worsten en vleeswaren mogelijke hernoeming naar Worsten en overige bewerkte vleesproducten beoordelen, inclusief positie Gerookte speklap en Gerookte varkensrib.
- Witvis individueel beoordelen, inclusief overgehevelde koppelingen uit Vis.
- Koolvis en Schelvis blijven kandidaten, nog geen nieuwe concepten gemaakt.
- Historische openstaande punten behouden, waaronder Vochtabsorbeerder en voorlopige functies.

## Startprompt
Gebruik v61 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat alfabetisch bij 391 Wasabipasta indien nog niet behandeld; één concept per beurt; checkpoint na 395, v62 na 400 tenzij anders afgesproken. Lees alle bronnen lokaal in en doorzoek per concept werkelijk alle ingrediëntenlijsten én bereidingsstappen; vergelijk met inventaris en index; beoordeel toepassingen per recept en rapporteer werkelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Behoud eerdere afspraken uit overdracht. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v60 (na 380)

V60 is leidend. Hervat alfabetisch bij 381 Vis en zeevruchten (indien nog niet behandeld), daarna Visbouillon en Vissaus; sla reeds behandelde concepten over. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 370a Sjalot: vier bestaande koppelingen Smaakopbouwer; labels en scopeNote behouden.
- 370b Bosui: 35 koppelingen, individuele tabel uit chat verwerkt; Smaakopbouwer 18, Smaakaccent 22, Garnering 15, Bouillongrondstof 2; Amiwo en Kebab Tabouleh expliciet []. Labels en taxonomie behouden.
- 371 Varkensfilet: altLabels Varkensfiletlapje en Filetlapje, scopeNote; Tonkatsu Maaltijdbasis.
- 372 Varkensgehakt: scopeNote; Köttbullar Maaltijdbasis, Mapo Tofu Smaakopbouwer, overige zeven Vulling.
- 373 Procureur: URI behouden, prefLabel gewijzigd; altLabels Varkensprocureur, Varkensnek, Procureurslapje; scopeNote; rechtstreeks onder Varkensvlees. Mumu en Mulgikapsad Maaltijdbasis, Tacos al Pastor Vulling; Mulgikapsad overgezet vanuit Varkensschouder, Tacos behoudt beide koppelingen.
- 374 Varkensschouder: scopeNote; Feijoada, Hāngī Maaltijdbasis; Māori Boil-Up en Pozole Maaltijdbasis en Bouillongrondstof; Tacos Vulling.
- 375 Spareribs: URI behouden, altLabel Varkensspareribs, hiddenLabel Spare ribs, scopeNote; Barbecue Ribs nieuwe koppeling Maaltijdbasis.
- 375a Gerookte varkensrib: nieuw onder Varkensvlees; altLabel Gerookte ribbetjes, scopeNote; Sarmale Smaakopbouwer; Gerookte speklap als alternatief behouden.
- 376 Varkensvlees: categorie, URI-migratie naar categorie/varkensvlees; scopeNote, acht kinderen, geen directe koppelingen of functies.
- 377 Venkelknol: verplaatst naar Stengelgroenten; altLabels Venkel en Knolvenkel, scopeNote; West Coast Seafood Chowder Smaakopbouwer.
- 378 Venkelzaad: scopeNote; drie bestaande koppelingen Smaakopbouwer.
- 379 Venusschelp: altLabel Vongole, scopeNote; Curanto en Olla Maaltijdbasis.
- 380 Vis: categorie, URI-migratie naar categorie/vis; scopeNote, vijftien kinderen; drie directe koppelingen verwijderd, waarvan Pastilla en West Coast Seafood Chowder overgezet naar Witvis (dit is het werkelijke prefLabel bij URI ingredient/witvisfilet). Functies voor Witvis nog individueel beoordelen; bestaande specifieke viskoppelingen behouden.

## Validatie en beperkingen
468 concepten in ingrediëntenschema (407 ingrediënten, 61 categorieën volgens JSON), 38 functieconcepten, 4863 RDF-triples (+96, −64), 406 concepten met matches, 3369 receptkoppelingen, 3909 bewijsregels, 196 recepten. Definitieve telling wijkt af van tussentijds checkpoint door verlies van directe Vis-koppelingen en netto één minder receptkoppeling bij Vis. Bij bouw alle 3725 inventarisregels en 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes en 3300 bereidingsstappen). Gecombineerd zoekpatroon 87 ingrediëntenlijsttreffers en 231 staptreffers inclusief verwijzingen; alle 74 bewijsregels van gewijzigde concepten exact teruggevonden in inventaris en receptingrediënten. RDF-, JSON-roundtrip en CSV-regeltelling gecontroleerd; alle indexlabels en wederkerigheid broader/narrower en related vanuit ingrediënten gecontroleerd. De geaccordeerde individuele tabellen zijn verwerkt; geen onafhankelijke integrale semantische herbeoordeling van alle zoektreffers en bereidingsstappen, en eerdere claims van doorzoeking per beurt zijn niet onafhankelijk bevestigd. 903 controleregels als historische statistiek behouden. CSV onderscheidt null en [] niet; JSON leidend. Geen redirects bij URI-migraties. ZIP niet opnieuw met GitHub vergeleken.

## Openstaande punten
- Witvis individueel beoordelen, inclusief beide overgehevelde koppelingen.
- Koolvis: kandidaat, expliciet in Saloona Samak en Bacalao (in laatste geval als mogelijke vissoort van bakkeljauw). Schelvis: kandidaat, alternatief in West Coast Seafood Chowder. Nog geen nieuwe concepten gemaakt.
- Historische openstaande punten behouden, waaronder Vochtabsorbeerder en voorlopige functies.

## Startprompt
Gebruik v60 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij eerstvolgende onbehandelde concept na Vis; één concept per beurt; checkpoint na 385, v61 na 390 tenzij anders afgesproken. Lees alle bronnen lokaal in en doorzoek per concept werkelijk alle ingrediëntenlijsten én bereidingsstappen; vergelijk met inventaris en index; beoordeel toepassingen per recept en rapporteer werkelijke controles. Geen automatische functieovererving, geen statusvelden op receptkoppelingen, categorieën zonder functies. Behoud eerdere afspraken uit overdracht. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v59 (na 370)

V59 is leidend. Hervat alfabetisch bij het eerstvolgende nog niet behandelde concept na Uienpoeder (371). Sjalot bleek niet aanwezig in v58: nieuw concept, individuele functies nog beoordelen als 370a; Bosui-overhevelingen eveneens nog individueel beoordelen (370b), tenzij anders afgesproken. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 361 Tomatenblokjes: labels, scopeNote, elf nieuwe koppelingen; Bacalao Kook- en stoofvocht, Maafe Smaakopbouwer, overige negen Sausbasis.
- 362 Tomatenpassata: labels en scopeNote; Harira en Sarmale Kook- en stoofvocht, Koshari en Pupusas Sausbasis.
- 363 Tomatenpuree: 28 koppelingen Smaakopbouwer, Kabsa en Thieboudienne tevens Bouillongrondstof, Jollof Rice Kleurgever; Sausbasis verwijderd.
- 364 Tostada: labels en scopeNote; Pozole Bijgerecht; Drager van beleg of vulling verwijderd.
- 365 Trassi: labels en scopeNote; Kare-kare Umamigever, Sausbasis, Zoutgever; overige drie Umamigever en Smaakopbouwer.
- 366 Tuinkers: Sterrenkers, scopeNote; Smørrebrød Garnering en Smaakaccent.
- 366a Roomboter: 19 individuele herzieningen, overige bestaande functietoekenningen behouden; verruimde scopeNote Bestrijkmiddel. Zie JSON voor individuele functies.
- 367 Tropisch fruit verwijderd, drie kinderen rechtstreeks onder Fruit.
- 368 Twaróg: labels en scopeNote, Pierogi Vulling.
- 369 Gewone ui: URI behouden; altLabels Gele ui, Bruine ui, Ajuin; hiddenLabel Ui; Rode ui, Sjalot, Gewone ui rechtstreeks onder Ui- en lookgroenten. Zes batches functies verwerkt op recept-ID; Beleg verwijderd. Bosui labels en scopeNote herzien, gevonden bewijsregels overgezet. Sjalot bleek afwezig en daarom nieuw gemaakt met vier koppelingen zonder individuele functies.
- 369a Witte ui nieuw; acht koppelingen conform geaccordeerde tabel.
- 370 Uienpoeder: Uipoeder, scopeNote, twee koppelingen Smaakopbouwer.

## Validatie en beperkingen
{'recepten': 196, 'ingredientregels': 3725, 'concepten': 467, 'conceptenMetMatches': 405, 'koppelingen': 3367, 'controleregels': 903}; 3907 bewijsregels; 4831 RDF-triples (+97, −25). Alle 3725 inventarisregels en 196 recepten ingelezen; zoekpatronen toegepast op ingrediënten en stappen. RDF-, JSON- en CSV-roundtrip en wederkerigheid gecontroleerd. De geaccordeerde tabellen zijn verwerkt, niet opnieuw integraal semantisch beoordeeld. Bij Roomboter zijn uitsluitend de 19 expliciet gewijzigde beoordelingen verwerkt; eerdere niet-gewijzigde functies uit v58 behouden (de samenvattende tabel noemde 35 recepten maar somde er minder op). ZIP niet opnieuw met GitHub vergeleken. CSV onderscheidt null en [] niet; JSON leidend.

### Afwijkingen en zoekkandidaten
- Sjalot ontbrak geheel in v58; nieuw concept gemaakt om geaccordeerde overhevelingen mogelijk te maken. Functies nog niet individueel geaccordeerd.

## Startprompt
Gebruik v59 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Lees alle bronnen lokaal in en doorzoek bij elk concept ingrediënten én bereidingsstappen; beoordeel toepassingen per recept, rapporteer werkelijke controles. Eén concept per beurt; checkpoint na 375, v60 na 380 tenzij anders afgesproken. Behoud historische openstaande punten (Vochtabsorbeerder, voorlopige functies); Roomboter retrospectieve beoordeling uitgevoerd maar niet opnieuw integraal semantisch geverifieerd bij bouw. Geen GitHub-wijzigingen.

---

# World Cuisine — overdracht v58 (na 360)

V58 is leidend. Concepten 351–360 en 352a–b geaccordeerd en verwerkt. Hervat bij 361 Tomatenblokjes; daarna Tomatenpassata en Tomatenpuree volgens actuele labels. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 351 Tamarindepasta: altLabel Tamarindepuree, hiddenLabel Thaise tamarindepuree; scopeNote met Tamarindus indica en concentratieverschillen; Pad Thai Zuurgever en Sausbasis, Shuwa Zuurgever en Marinadebasis, Sinigang Zuurgever.
- 352 Tarwebloem: altLabels Patentbloem en Bloem, scopeNote; 59 koppelingen, functies volgens individuele geaccordeerde tabel in JSON. Falafel nieuw optioneel vanuit bereidingsstap (geen verzonnen inventarisregel). Volkoren tarwemeel en zelfrijzend bakmeel afzonderlijk.
- 352a Volkoren tarwemeel nieuw onder Meel en bloem, altLabel Volkorenmeel, scopeNote; Dama Gurasa Deeg- en beslagbasis, bewijs overgezet.
- 352b Zelfrijzend bakmeel nieuw onder Meel en bloem, altLabel Zelfrijzende bloem, scopeNote; Kangaroo Stew, Māori Boil-Up en Runderstoofschotel met kaasscones Deeg- en beslagbasis; bewijs overgezet, geen Rijsmiddel.
- 353 Tarwenoedel: scopeNote; Lagman nieuwe koppeling Maaltijdbasis, Tarwevermicelli blijft kind.
- 354 Tarwevermicelli: hiddenLabel Vermicelli, scopeNote; Koshari Maaltijdbasis.
- 355 Badapu thuna paha: URI behouden, prefLabel gewijzigd; altLabels Bathapu thuna paha en Sri Lankaans geroosterd currypoeder; hiddenLabels Thuna paha en Thunapaha; scopeNote, editorialNote verwijderd; Kottu Roti Smaakopbouwer.
- 356 Tijm: altLabels Verse tijm en Gedroogde tijm, scopeNote met Thymus vulgaris; alle 23 Smaakopbouwer, Blaff de Poisson tevens Bouillongrondstof.
- 357 Tilapia: URI behouden, altLabel Tilapiafilet behouden, tilapiafilet zonder graten verwijderd; scopeNote; Chambo en Liboké Maaltijdbasis.
- 358 Tofu: Tahoe en Tahu altLabels, Zachte tofu hiddenLabel, scopeNote; Zachte tofu samengevoegd, URI verwijderd zonder redirect; Mapo Tofu Maaltijdbasis, Gado Gado expliciet [] en twee verwijzingsbewijsregels verwijderd.
- 359 Tomaat: triviaal meervoud verwijderd, scopeNote; Harira, Koshari, Pupusas en Sarmale verwijderd wegens passata; overige 77 koppelingen functies volgens geaccordeerde tabel in JSON.
- 360 Tomatenbereidingen: scopeNote, categorie behouden zonder functies of directe koppelingen. Receptkoppelingen van Tomatenblokjes, Tomatenpassata en Tomatenpuree nog individueel beoordelen; eerdere aantallen niet zonder controle overnemen.

## Validatie en beperkingen
466 concepten (406 ingrediënten, 60 categorieën), 38 functieconcepten, 4759 RDF-triples (+64, −11), 3342 receptkoppelingen, 3895 bewijsregels, 196 recepten. Bij bouw daadwerkelijk alle 3725 inventarisregels en 196 recept-JSON's ingelezen; 4191 ingrediëntenlijstregels inclusief kopjes en 3300 bereidingsstappen. Gecombineerd zoekpatroon: 277 ingrediëntenlijsttreffers en 424 stap-treffers (inclusief niet-relevante treffers). 191 bewijsregels van gewijzigde concepten exact bevestigd in inventaris en receptingrediënten; 1 optionele bereidingsstap bevestigd. Afwijkingen: geen. RDF-, JSON- en CSV-roundtrip en label-, broader/narrower- en functieconsistentie gecontroleerd. Geen volledige semantische herbeoordeling van alle zoektreffers of eerder goedgekeurde functies; individuele tabellen leidend. Eerdere claims over integrale controles per beurt niet onafhankelijk bevestigd. CSV onderscheidt null en [] niet; JSON leidend. ZIP niet opnieuw vergeleken met GitHub. Historische openstaande punten en 903 controleregels behouden.

## Startprompt
Gebruik v58 TTL, JSON, CSV, overdracht, oorspronkelijke inventaris en volledige recept-ZIP uit bibliotheek. Hervat bij 361 Tomatenblokjes; één concept per beurt, wacht op akkoord; checkpoint na 365, v59 na 370. Doorzoek werkelijk per concept alle ingrediëntenlijsten én bereidingsstappen, vergelijk met inventaris en index; rapporteer feitelijke beperkingen. Geen statusvelden op receptkoppelingen, geen automatische functieovererving, categorieën zonder functies. Bestanddeel krijgt niet automatisch de functie van samengesteld onderdeel. Beleg wordt niet meegebakken; boter onder beleg is Bestrijkmiddel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Maaltijdbasis op culinaire, niet nutritionele grond. Behoud alle historische openstaande punten (Vochtabsorbeerder, voorlopige functies, onbeoordeelde Roomboter-koppelingen). Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v57 (na 350)

V57 is leidend. Concepten 341–350 en 345a–c geaccordeerd en verwerkt. Hervat alfabetisch bij 351 Tamarindepasta; Tambaqui is al bij 220a beoordeeld, dus daarna eerstvolgende nog niet behandelde concept. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 341 Sperzieboon: altLabels Slaboon en Prinsessenboon vervangen triviaal meervoud; scopeNote met Phaseolus vulgaris. Barramundi, Roti Kip Masala en Tourtière Bijgerecht; overige acht [].
- 342 Spliterwt verwijderd (geen directe koppelingen); Gele spliterwt rechtstreeks onder Peulvruchten; Dholl Puri en Roti Kip Masala Vulling. Geen redirect voor verwijderde URI.
- 343 Steranijs: scopeNote met Illicium verum; Bunny Chow en Tieguo Dun Ji Smaakopbouwer, Phở Bò daarnaast Bouillongrondstof.
- 344 Stevig roggebrood hernoemd tot Roggebrood, URI behouden, scopeNote met Secale cereale; Lohikeitto Bijgerecht in plaats van Drager van beleg of vulling. Donker deens roggebrood onder Roggebrood geplaatst, Smørrebrød Drager van beleg of vulling.
- 345 Suiker: scopeNote, Verzoeter en Kleurgever; 26 directe koppelingen na opschoning, waarvan negen [] (Braai, Ćevapi, Dama Gurasa, Khachapuri, Lahmacun, Mogatla, Rybnik, Suqaar, Tieguo Dun Ji), Pastel de Choclo Verzoeter en Kleurgever, overige zestien Verzoeter. Drie bewijsregels over pindakaas zonder toegevoegde suiker verwijderd; vier honingregels, zes basterdsuikerregels en drie palmsuikerregels overgezet naar specifieke concepten. Barbecue Ribs behoudt twee gewone suikerregels. Kandijsuiker en Ruwe rietsuiker blijven subingrediënten.
- 345a Honing nieuw rechtstreeks onder Ingrediënten, scopeNote; Ghapama Verzoeter en Bestrijkmiddel, Peking-eend Verzoeter en Kleurgever, Groenlandse lamsschouder en Smørrebrød Verzoeter.
- 345b Basterdsuiker nieuw onder Suiker, altLabels Bruine basterdsuiker, Donkere basterdsuiker, Donkerbruine basterdsuiker; scopeNote; Barbecue Ribs en Jerk Chicken Verzoeter en Kleurgever, Adobo, Ginger Beef, Kare-kare en Santo Beef Verzoeter.
- 345c Palmsuiker nieuw onder Suiker, scopeNote; Amok en Soba Wakame Verzoeter, Pad Thai tevens Smaakopbouwer. Karamelliseermiddel niet introduceren.
- 346 Sukadelap: triviaal meervoud verwijderd, scopeNote. Empanadas Tucumanas Vulling en Bouillongrondstof; Gulyásleves (goulash), Phở Bò, Sobrebarriga Maaltijdbasis en Bouillongrondstof; Limburgs zuurvlees (sauerbraten), Rendang en Runderstoofschotel met kaasscones Maaltijdbasis; Steak & Ale Pie Vulling. Historisch uitgesteld beoordelingspunt afgesloten. Functieaantallen uit individuele tabel: zes Maaltijdbasis, vier Bouillongrondstof, twee Vulling.
- 347 Sukadestuk: ongewijzigd; Svíčková Maaltijdbasis.
- 348 Surinaams-Hindoestaanse masala: altLabel Surinaamse masala, scopeNote; Roti Kip Masala Smaakopbouwer en Kleurgever.
- 349 Sumak: altLabel Sumac, scopeNote met Rhus coriaria; Kebab Tabouleh Smaakopbouwer en Zuurgever; Lahmacun Smaakaccent en Zuurgever; Mantı Garnering, Smaakaccent en Zuurgever; Musakhan Smaakopbouwer, Smaakaccent en Zuurgever.
- 350 Tahin: altLabels Tahini en Sesampasta, scopeNote met Sesamum indicum; Falafel en Hawawshi Sausbasis en Romigheidsgever; Verdikkingsmiddel-relatie verwijderd.

## Validatie en beperkingen
465 concepten (405 ingrediënten, 60 categorieën), 38 functieconcepten, 4706 RDF-triples (+68, −16), 398 concepten met matches, 3342 receptkoppelingen, 3899 bewijsregels, 196 recepten. Bij bouw daadwerkelijk alle 3725 oorspronkelijke inventarisregels en 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen). Gecombineerd zoekpatroon voor behandelde begrippen over volledige receptbestanden: 95 ingrediëntenlijstregels en 129 bereidingsstappen met treffers (inclusief verwijzingen en niet-relevante treffers). Alle 79 bewijsregels van de 14 gecontroleerde behouden/nieuwe concepten exact bevestigd in inventaris op recept-ID, onderdeel en tekst en in receptingrediënten op tekst. RDF-roundtrip, wederkerigheid broader/narrower en related voor ingrediënten, overeenstemming indexlabels en functies behandelde concepten, JSON- en CSV-roundtrip gecontroleerd. 903 controleregels overgenomen. CSV onderscheidt null en [] niet; JSON leidend. Geen volledige semantische herbeoordeling van alle eerder geaccordeerde functies of van alle treffers; individuele geaccordeerde tabellen leidend. Eerdere claims over integrale controles per beurt zijn niet onafhankelijk bevestigd door deze bouw. ZIP is momentopname, niet opnieuw vergeleken met actuele GitHub-versie. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v57 TTL, JSON, CSV, overdracht, de oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek) en volledige actuele recept-ZIP (worldcuisine-main(1).zip of nieuwere versie indien recepten gewijzigd zijn). Hervat bij 351 Tamarindepasta; sla reeds behandelde concepten over (waaronder Tambaqui). Eén concept per beurt, wacht op akkoord; checkpoint na 355, v58 na 360 tenzij anders afgesproken. Lees bij begin van sessie alle recept-JSON's uit ZIP en oorspronkelijke inventaris lokaal in; doorzoek bij ELK concept de volledige ingrediëntenlijsten én bereidingsstappen op relevante labels en varianten en vergelijk met oorspronkelijke inventaris en index. Beoordeel alle gevonden toepassingen afzonderlijk; signaleer ontbrekende en onterechte koppelingen en maak onderscheid tussen echte ingrediënten, alternatieven, verwijzingen en hulpmiddelen. Meld werkelijk uitgevoerde controles en beperkingen; vraag een nieuwe ZIP wanneer recepten gewijzigd zijn. Geen statusvelden op receptkoppelingen, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Boter als bestrijklaag onder het eigenlijke beleg is Bestrijkmiddel. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten, inclusief Vochtabsorbeerder, voorlopige functies en onbeoordeelde Roomboter-koppelingen; Sukadelap inmiddels behandeld bij 346. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v56 (na 340)

V56 is leidend. Concepten 331–340 en 338a geaccordeerd en verwerkt. Hervat bij 341 Sperzieboon (overgeslagen tussen Speklap en Spinazie; geen eerdere individuele beoordeling gevonden in overdracht v55), daarna Spliterwt. Eén nog niet behandeld concept per beurt; geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 331 Snijbiet: altLabel Warmoes, scopeNote; Mumu [], Sadza Nyama Bijgerecht.
- 332 Snijboon: triviaal meervoud verwijderd, scopeNote; Blote billetjes Maaltijdbasis.
- 333 Sobanoedel: altLabels Soba en Japanse boekweitnoedel, scopeNote; ontbrekende koppeling sobaWakame toegevoegd met Maaltijdbasis.
- 334 Sojasaus: scopeNote; bestaande taxonomie behouden. Adobo Marinadebasis, Kook- en stoofvocht, Sausbasis, Umamigever, Zoutgever; Bibimbap, Gegrilde vis Banke, Jerk Chicken, Poke, Santo Beef Marinadebasis, Umamigever, Zoutgever; Kelaguen, Köttbullar, Peking-eend Smaakopbouwer en Umamigever; Di San Xian, Ginger Beef, Sapasui, Tieguo Dun Ji Sausbasis, Umamigever, Zoutgever; Lagman, Pancit Bihon, Pyanse, Tonkatsu, Xiaolongbao Smaakopbouwer, Umamigever, Zoutgever; Sushi Smaakaccent, Umamigever, Zoutgever. Alle 19 koppelingen behouden.
- 335 Sorghummeel: altLabel Jowarmeel, scopeNote; Daraba en Suqaar Deeg- en beslagbasis; Papbasis-relatie verwijderd (functieconcept zelf behouden).
- 336 Specerijen en aromaten: scopeNote, taxonomie behouden, geen directe koppelingen of functies.
- 337 Gerookte spekblokjes: Spek samengevoegd met Gerookt spek, URI ingredient/gerookt-spek behouden; altLabels Spekblokjes, Spekreepjes, Gerookte spekreepjes; hiddenLabels Spek en Gerookt spek; scopeNote. Onder Worsten en vleeswaren; Ontbijtspek afzonderlijk en ongewijzigd. Blote billetjes, Mofongo, Tacacho con Cecina Krokantgever en Smaakaccent; Coq au vin, Feijoada, Kugelis, Runderstoofschotel met kaasscones, Steak & Ale Pie, West Coast Seafood Chowder Smaakopbouwer; Nasi Goreng Maaltijdbasis en Smaakopbouwer; Shrimp and Grits Smaakopbouwer, Garnering, Krokantgever, Smaakaccent; Strapačky Garnering, Krokantgever, Smaakaccent; Tarte Flambée Smaakaccent. Sarmale overgezet naar Gerookte speklap conform 338a. Geen Bak- en frituurvet. Oude URI ingredient/spek verwijderd; geen redirect toegevoegd.
- 338 Speklap: altLabel Speklap met zwoerd, scopeNote; Vigorón Maaltijdbasis; Curanto en Olla overgezet naar Gerookte speklap. URI behouden.
- 338a Gerookte speklap: nieuw ingredient/gerookte-speklap, onder Varkensvlees naast Speklap; altLabel Gerookt buikspek, scopeNote; Curanto en Olla Maaltijdbasis, Smaakopbouwer en Bouillongrondstof; Sarmale (recept-ID sarma) Smaakopbouwer als culinair geschikt alternatief voor de algemene vermelding gerookt spek aan één stuk, niet letterlijk als speklap gespecificeerd. Beide oorspronkelijke bewijsregels behouden.
- 339 Spinazie: altLabel Bladspinazie behouden; scopeNote inclusief Spinacia oleracea. Dambou, Ifisashi, Ndolé Maaltijdbasis; Khinkali, Mogatla, Sadza Nyama, Santo Beef, Umu Bijgerecht; Palak Paneer Sausbasis en Kleurgever; Pascualina en Spanakopita Vulling; overige negen []. Hulpmiddelregel Umu verwijderd, receptkoppeling behouden.
- 340 Spitskool: altLabel Spitskolen verwijderd; scopeNote inclusief Brassica oleracea var. capitata; Chambo Bijgerecht, Bolani en Ifisashi [].

## Validatie en beperkingen
463 concepten (403 ingrediënten, 60 categorieën), 38 functieconcepten, 4654 RDF-triples (+56, −18), 395 concepten met matches, 3344 receptkoppelingen, 3902 bewijsregels, 196 recepten. Bij bouw daadwerkelijk alle 3725 oorspronkelijke inventarisregels en 196 recept-JSON's ingelezen (4191 ingrediëntenlijstregels inclusief kopjes, 3300 bereidingsstappen). Zoekpatroon over alle ingrediëntenlijsten en bereidingsstappen toegepast (241 treffers); geen volledige semantische herbeoordeling van alle treffers of alle eerder geaccordeerde functies. Alle 67 bewijsregels van de 64 behandelde receptkoppelingen exact bevestigd tegen inventaris (recept-ID, onderdeel en oorspronkelijke tekst) en ingrediëntenlijsten in ZIP. RDF-roundtrip, wederkerigheid broader/narrower en related voor ingrediënten, indexlabels, overeenstemming functies van behandelde concepten, JSON- en CSV-roundtrip gecontroleerd. 903 controleregels overgenomen. CSV onderscheidt null en [] niet; JSON leidend. ZIP is momentopname, niet opnieuw vergeleken met actuele GitHub-versie. Eerdere voorlopige beoordelingen behouden. Geen GitHub-wijzigingen. Functieaantallen afgeleid uit de geaccordeerde individuele tabellen, niet uit eventueel afwijkende eerdere samenvattingen.

## Startprompt
Gebruik v56 TTL, JSON, CSV, overdracht, de oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek) en volledige actuele recept-ZIP (worldcuisine-main(1).zip of nieuwere versie indien recepten gewijzigd zijn). Hervat bij 341 Sperzieboon, vervolgens alfabetisch bij Spliterwt, één concept per beurt, wacht op akkoord; checkpoint na 345, v57 na 350 tenzij anders afgesproken. Lees bij begin van sessie alle recept-JSON's uit ZIP en oorspronkelijke inventaris lokaal in; doorzoek bij ELK concept de volledige ingrediëntenlijsten én bereidingsstappen op relevante labels en varianten en vergelijk met oorspronkelijke inventaris en index. Beoordeel alle gevonden toepassingen afzonderlijk; signaleer ontbrekende en onterechte koppelingen en maak onderscheid tussen echte ingrediënten, alternatieven, verwijzingen en hulpmiddelen. Meld werkelijk uitgevoerde controles en beperkingen; vraag een nieuwe ZIP wanneer recepten gewijzigd zijn. Geen statusvelden op receptkoppelingen, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Boter als bestrijklaag onder het eigenlijke beleg is Bestrijkmiddel. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten, inclusief Vochtabsorbeerder, voorlopige functies en onbeoordeelde Roomboter-koppelingen. Sukadelap later afzonderlijk beoordelen. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v55 (na 330)

V55 is leidend. Concepten 321–330 en 328a besproken en geaccordeerd. Hervat alfabetisch bij Snijbiet (331), één nog niet behandeld concept per beurt. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 321 Sesamzaad: scopeNote; Bibimbap Garnering en Smaakaccent; Mole Poblano Verdikkingsmiddel, Smaakopbouwer, Garnering, Smaakaccent; Poke en Soba Wakame Garnering, Krokantgever, Smaakaccent; Tamales Verdikkingsmiddel en Smaakopbouwer.
- 322 Shaoxing rijstwijn: altLabels Shaoxing wijn en Shaoxing kookwijn, scopeNote; Tieguo Dun Ji en Xiaolongbao Smaakopbouwer.
- 323 Shiitake: altLabel shiitakes verwijderd, shiitakepaddenstoel behouden; hiddenLabel Shitake, scopeNote; Bibimbap en Tieguo Dun Ji Umamigever (culinaire interpretatie).
- 324 Sichuanpeper: altLabels Szechuanpeper en Sechuanpeper, scopeNote vervangen; Mapo Tofu Tinteling, Smaakopbouwer en Smaakaccent.
- 325 Sinaasappel: altLabel Appelsien, scopeNote; Feijoada Bijgerecht en Smaakaccent.
- 326 Sinaasappelsap: altLabel vers sinaasappelsap vervangen door Jus d'orange en Appelsiensap, scopeNote; Pescado Tikin Xic en Tacos al Pastor Verzoeter, Zuurgever, Marinadebasis. Vier bewijsregels behouden (alternatieve achiotepasta gebruikt sap uit dezelfde hoeveelheid).
- 327 Sint-jakobsschelp: altLabels Coquille, Sint-jacobsschelp, Scallop, scopeNote; Gang Pit Mock Nut nieuwe koppeling met Maaltijdbasis.
- 328 Sla hernoemd tot Kropsla, URI behouden, altLabels Sla en Botersla, scopeNote. Taxonomisch naast Gemengde bladsla, Romainesla en Rucola. Amiwo expliciet geen functie ([]), Ceviche Drager van beleg of vulling, Gang Pit Mock Nut Bijgerecht. Zeven koppelingen overgezet naar Gemengde bladsla.
- 328a Gemengde bladsla: altLabel Slamelange toegevoegd naast Gemengde sla, scopeNote; Cordero Patagónico en Llapingachos Bijgerecht; Asado, Bacalhau, Empanadas Tucumanas, Keshi Yená, Meat Pie en Oshingali expliciet geen functie ([]). Eerdere individuele Bijgerecht-functie Oshingali verwijderd.
- 329 Sla- en rauwkostgroenten hernoemd tot Slagroenten; URI en zes kinderen behouden, scopeNote, geen directe koppelingen of functies.
- 330 Smântână: hiddenLabel Smantana, scopeNote; Sarmale Romigheidsgever, Bijgerecht en Smaakaccent; Garnering verwijderd.

## Validatie en beperkingen
463 concepten (403 ingrediënten, 60 categorieën), 38 functieconcepten, 4616 RDF-triples (+52, −7), 394 concepten met matches, 3343 receptkoppelingen, 3902 bewijsregels, 196 recepten. Bij bouw: volledige oorspronkelijke inventaris (3725 regels) ingelezen; 29 bewijsregels van 26 behandelde receptkoppelingen exact bevestigd tegen inventaris (recept-ID, onderdeel en oorspronkelijke tekst) én ingrediëntenlijsten in ZIP. Alle 196 JSON-recepten uit worldcuisine-main(1).zip ingelezen, 4191 ingrediëntenlijstregels inclusief kopjes en 3300 bereidingsstappen; zoekcontrole op behandelde begrippen (geen volledige semantische herbouw van index). RDF-roundtrip, wederkerigheid broader/narrower en related voor ingrediënten, indexlabels, JSON- en CSV-roundtrip gecontroleerd. 903 controleregels overgenomen. CSV onderscheidt null en [] niet; JSON leidend. ZIP is momentopname, niet opnieuw vergeleken met actuele GitHub-versie. Eerdere voorlopige beoordelingen behouden. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v55 TTL, JSON, CSV, overdracht, de oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek) en volledige actuele recept-ZIP (worldcuisine-main(1).zip of nieuwere versie indien recepten gewijzigd zijn). Hervat alfabetisch bij 331 Snijbiet, één concept per beurt, wacht op akkoord; checkpoint na 335, v56 na 340 tenzij anders afgesproken. Lees bij begin van sessie alle recept-JSON's uit ZIP lokaal in; doorzoek bij ELK concept de volledige ingrediëntenlijsten én bereidingsstappen op relevante labels en varianten en vergelijk met oorspronkelijke inventaris en index. Beoordeel alle gevonden toepassingen afzonderlijk; signaleer ontbrekende en onterechte koppelingen en maak onderscheid tussen echte ingrediënten, alternatieven, verwijzingen en hulpmiddelen. Meld werkelijk uitgevoerde controles en beperkingen; vraag een nieuwe ZIP wanneer recepten gewijzigd zijn. Geen statusvelden op receptkoppelingen, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Boter als bestrijklaag onder het eigenlijke beleg is Bestrijkmiddel. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten, inclusief Vochtabsorbeerder, voorlopige functies en onbeoordeelde Roomboter-koppelingen. Sukadelap later afzonderlijk beoordelen. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v54 (na 320)

V54 is leidend. Concepten 311–320 en 313a–c besproken en geaccordeerd. Hervat alfabetisch bij Sesamzaad (321), één nog niet behandeld concept per beurt. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 311 Runderriblap: altLabel Riblap vervangt Runderriblappen; scopeNote. Alle 13 koppelingen behouden; Empanadas Tucumanas Vulling, overige 12 Maaltijdbasis. Daarnaast Bouillongrondstof bij Borsjtsj, Empanadas Tucumanas, Kare-kare, Pilau ya Nyama, Romazava, Shulen en Sobrebarriga. Bouillongrondstof omvat ook doelgericht geproduceerd smaakvol kookvocht voor een ander gerechtsonderdeel; gewoon meestoven onvoldoende.
- 312 Rundersoepbot: altLabel verwijderd; scopeNote; Phở Bò Bouillongrondstof.
- 313 Rundvlees: categorie met URI-migratie naar categorie/rundvlees, alle bestaande kinderen behouden, scopeNote; Maaltijdbasis verwijderd. Couscous en Harira overgezet naar Runderschouder; twee foutieve koppelingen (Empanadas Tucumanas en Pilau) verwijderd.
- 313a Runderschouder: nieuw rechtstreeks onder Rundvlees, altLabel Schoudervlees van rund, scopeNote; Couscous en Harira Maaltijdbasis en Bouillongrondstof.
- 313b Runderborst: nieuw rechtstreeks onder Rundvlees, altLabel Brisket, scopeNote; Phở Bò Maaltijdbasis en Bouillongrondstof. Koppeling Sukadelap behouden.
- 313c Sukadestuk: nieuw rechtstreeks onder Rundvlees, scopeNote, geen altLabel; Svíčková overgezet vanuit Sukadelap, Maaltijdbasis. Sukadestuk als altLabel van Sukadelap verwijderd; overige acht koppelingen en bestaande RDF-functies Sukadelap behouden tot individuele beoordeling.
- 314 Saffraan: scopeNote; Fesenjan, Hyderabadi Biryani en Mandi Kleurgever en Smaakaccent; Paella Kleurgever en Smaakopbouwer; Shakshuka Smaakopbouwer. Twee water-bewijsregels verwijderd.
- 315 Ruwe rietsuiker: scopeNote, Shakshuka Verzoeter.
- 316 Sambal oelek: altLabel Sambal ulek, scopeNote; alle vier Pittigheidsgever, Nasi Goreng en Rendang ook Smaakopbouwer.
- 317 Santen: altLabels Geconcentreerde kokos en Kokosblok, scopeNote; Rendang Sausbasis en Romigheidsgever. Oorspronkelijke bewijsregel behouden ondanks kortere actuele ingrediëntregel.
- 318 Sauzen: scopeNote; categorie en vier kinderen behouden, geen functies of directe koppelingen.
- 319 Sauzen en condimenten: scopeNote; categorie en vier subcategorieën behouden, geen functies of directe koppelingen.
- 320 Sesamolie: scopeNote; Bibimbap Marinadebasis, Dressingbasis, Smaakaccent; Poke Marinadebasis, Smaakaccent; Pyanse en Xiaolongbao Smaakopbouwer; Soba Wakame Dressingbasis en Smaakaccent. Bak- en frituurvet verwijderd.

## Validatie en beperkingen
463 concepten (403 ingrediënten, 60 categorieën), 38 functieconcepten, 4571 RDF-triples (+79, −32), 393 concepten met matches, 3342 receptkoppelingen, 3901 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels daadwerkelijk ingelezen en zoekpatronen toegepast; 43 bewijsregels van gewijzigde concepten inclusief resterende Sukadelap exact bevestigd op recept-ID, onderdeel en oorspronkelijke tekst. RDF-roundtrip, wederkerigheid broader/narrower en related voor ingrediënten, indexlabels, functies van behandelde concepten en CSV/JSON-roundtrip gecontroleerd. Geen integrale indexherbouw; 903 controleregels overgenomen. CSV onderscheidt null en [] niet; JSON leidend. Actuele gekoppelde recepten eerder in deze chat opgehaald voor meerdere concepten, maar niet opnieuw opgehaald bij de bouw; geen integrale controle van alle actuele GitHub-recepten. Eerdere voorlopige beoordelingen behouden. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v54 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek). Hervat alfabetisch bij 321 Sesamzaad, één concept per beurt, wacht op akkoord; checkpoint na 325, v55 na 330 tenzij anders afgesproken. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden op receptkoppelingen, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Boter als bestrijklaag onder het eigenlijke beleg is Bestrijkmiddel. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten, inclusief Vochtabsorbeerder, voorlopige functies en onbeoordeelde Roomboter-koppelingen. Sukadelap later afzonderlijk beoordelen. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v53 (na 310)

V53 is leidend. Concepten 301–310 besproken en geaccordeerd. Hervat alfabetisch bij Runderriblap (311), één nog niet behandeld concept per beurt. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 301 Room: altLabels Kookroom en Slagroom; scopeNote. Alle zes Romigheidsgever; Köttbullar en Svíčková aanvullend Sausbasis; Svíčková ook Garnering. Voorlopig.
- 302 Roomboter: altLabels Boter, Gezouten roomboter, Ongezouten roomboter; scopeNote. Functies volgens geaccordeerde tabel, met Bestrijkmiddel in plaats van Beleg bij Lohikeitto, Smørrebrød en West Coast Seafood Chowder. Sausbasis en Smaakaccent toegevoegd. Kugelis [] (invetten bakvorm); Cordero Patagónico, Ghapama en Southland Cheese Rolls niet afzonderlijk beoordeeld: null behouden. Overige voorlopige functies behouden; zie JSON.
- 303 Rozemarijn: altLabels Verse rozemarijn en Gedroogde rozemarijn; scopeNote. Aussie BBQ en Shepherd’s Pie Smaakopbouwer.
- 304 Rozijn: scopeNote, geen altLabels. Ghapama Verzoeter; Kabsa en Qabili Palaw Garnering en Smaakaccent; Keshi Yená, Pastel de Choclo en Tamales Smaakaccent; Mole Poblano Verzoeter en Smaakopbouwer. Pastel de Choclo voorlopig.
- 305 Rucola: altLabels Raketsla en Rucolasla; scopeNote. Fettuccine Alfredo [], geen functie.
- 306 Runderbouillon: altLabel Rundvleesbouillon; scopeNote; Kangaroo Stew toegevoegd op basis van exacte inventarisregel (alternatief voor wildbouillon), Kook- en stoofvocht en Sausbasis. Soepbasis verwijderd. Functies volgens JSON, overige beoordelingen voorlopig.
- 307 Runderfond: altLabel Rundvleesfond; scopeNote; Irish Stew Kook- en stoofvocht en Umamigever; Sausbasis verwijderd.
- 308 Rundergehakt: altLabel Rundgehakt; scopeNote; acht Vulling, vier Maaltijdbasis volgens geaccordeerde tabel. Voorlopig.
- 309 Runderlap: beide altLabels verwijderd conform laatste akkoord; scopeNote; Silpancho Maaltijdbasis. Runderriblap en Sukadelap blijven subingrediënten; geen automatische functieovererving. De gebruiker noemde Runderriblapje, maar de directe context en bevestiging betroffen Runderlapje; Runderriblap niet gewijzigd.
- 310 Rundermergpijp: altLabel Mergpijp; scopeNote; Phở Bò Bouillongrondstof. Voorlopig.

## Validatie en beperkingen
460 concepten (401 ingrediënten, 59 categorieën), 38 functieconcepten, 4524 RDF-triples (+34, −8), 391 concepten met matches, 3343 receptkoppelingen, 3905 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels ingelezen; alle 123 bewijsregels van de 101 behandelde koppelingen exact bevestigd (recept-ID, onderdeel en oorspronkelijke tekst). Geen onafhankelijke integrale zoekcontrole op ontbrekende koppelingen uitgevoerd tijdens de bouw. RDF-roundtrip, wederkerigheid broader/narrower en related voor ingrediënten, indexlabels, functies van behandelde concepten en CSV-roundtrip gecontroleerd. Geen integrale indexherbouw; 903 controleregels overgenomen. CSV onderscheidt null en [] niet; JSON leidend. Actuele GitHub-recepten niet opnieuw opgehaald; eerdere verificatieclaims niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v53 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek). Hervat alfabetisch bij 311 Runderriblap, één concept per beurt, wacht op akkoord; checkpoint na 315, v54 na 320 tenzij anders afgesproken. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Boter als bestrijklaag onder het eigenlijke beleg is Bestrijkmiddel. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten, inclusief Vochtabsorbeerder, voorlopige functies en onbeoordeelde Roomboter-koppelingen. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v52 (na 300)

V52 is leidend. Concepten 291–300 afgerond. Hervat alfabetisch bij Room (301), één nog niet behandeld concept per beurt. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 291 Rode biet: altLabels Biet, Kroot; scopeNote; Borsjtsj Kleurgever en Maaltijdbasis.
- 292 Rode kool: altLabel Rodekool; scopeNote; Sauerbraten en Pierogi Bijgerecht.
- 293 Rode palmolie: altLabels Dendê-olie en Ongeraffineerde palmolie, hiddenLabel Dende-olie; scopeNote behouden. Acarajé en Calulu Bak- en frituurvet, Kleurgever, Smaakopbouwer; Moqueca Kleurgever, Smaakaccent. Hiermee het uitgestelde beoordelingspunt uit v47 afgehandeld, onder voorbehoud van onafhankelijke verificatie van bereidingsstappen.
- 294 Rode paprika: altLabel verwijderd, scopeNote; Jollof Rice en Ćevapi Sausbasis en Kleurgever; Keshi Yená, Pabellón Criollo, Ropa Vieja en Tavče Gravče Smaakopbouwer; Shakshuka Sausbasis en Smaakopbouwer; Tamales Sausbasis en Garnering; Vori Vori Bouillongrondstof; overige 18 recepten []. Voorlopige beoordelingen behouden zoals geaccordeerd.
- 295 Rode puntpaprika: altLabel Rode zoete puntpaprika, scopeNote; Inchicapi de Gallina en Lahmacun Smaakopbouwer.
- 296 Rode ui: altLabel verwijderd, scopeNote; 40 koppelingen volgens geaccordeerde tabel: Smaakaccent 10, Smaakopbouwer 8, Garnering 3, Sausbasis 1, Maaltijdbasis 1; overige zonder specifieke functie []. Zie JSON voor individuele toekenning. Voorlopige beoordelingen behouden.
- 297 Rodewijnazijn: scopeNote; Asado en Cordero Patagónico Zuurgever en Sausbasis; Bacalhau en Tavče Gravče Zuurgever en Dressingbasis.
- 298 Romainesla: altLabels Romeinse sla, Bindsla, Romaine; scopeNote; Falafel Krokantgever.
- 299 Rondkorrelrijst: scopeNote; Bibimbap, Sushi en Poke Maaltijdbasis; Salmon Perok Vulling; Tonkatsu Bijgerecht; Dolma en Sarma []; Koshari blijft uitsluitend generieke Rijst wegens optionele rondkorrelrijst.
- 300 Rookworst: altLabel verwijderd (Gerookte worst te breed), scopeNote; Feijoada Maaltijdbasis en Smaakopbouwer; Hutspot Maaltijdbasis. Gumbo niet toegevoegd.

## Validatie en beperkingen
460 concepten (401 ingrediënten, 59 categorieën), 38 functieconcepten ongewijzigd, 4498 RDF-triples (+52, −11), 391 concepten met matches, 3342 receptkoppelingen, 3904 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels daadwerkelijk ingelezen; 94 bewijsregels van 89 behandelde koppelingen exact bevestigd tegen recept-ID, onderdeel en oorspronkelijke tekst. Zoekpatronen voor tien ingrediënten toegepast; Koshari optioneel, geen nieuwe koppelingen nodig. RDF-roundtrip, wederkerigheid broader/narrower (ingrediëntentaxonomie) en related, indexlabels, receptfuncties en CSV-roundtrip gecontroleerd. Geen integrale indexherbouw; controleregels 903 overgenomen. CSV onderscheidt null en [] niet; JSON leidend. Actuele GitHub-recepten bij bouw niet opnieuw opgehaald; eerdere claims over verificatie van bereidingsstappen niet onafhankelijk bevestigd. Alle geaccordeerde functies verwerkt, ook voorlopige beoordelingen (met name Rode paprika en Rode ui); zo nodig later opnieuw toetsen tegen actuele recepten. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v52 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek). Hervat alfabetisch bij 301 Room, één concept per beurt, wacht op akkoord; checkpoint na 305, v53 na 310 tenzij anders afgesproken. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud historische openstaande punten (onder meer Vochtabsorbeerder, eerdere voorlopige functies en specifieke rijstconcepten). Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v51 (na 290)

V51 is leidend. Concepten 281–290 afgerond. Hervat alfabetisch bij het eerstvolgende nog niet behandelde concept na Rijstvermicelli (291). Geen onderzoek naar oorspronkelijke nummering meer. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 281 Reuzel: altLabel Varkensreuzel, scopeNote; Tamales uitsluitend Deegvet, Bak- en frituurvet verwijderd.
- 282 Ricotta: scopeNote; Pascualina Vulling en Romigheidsgever.
- 283 Rijpe bakbanaan: scopeNote; Ndolé, Pabellón Criollo en Waakye overgezet vanuit Bakbanaan; Ropa Vieja toegevoegd. Alle vier Bijgerecht.
- 284 Rijsmiddelen: scopeNote; categorie ongewijzigd.
- 285 Rijst: scopeNote; 26 directe koppelingen, 9 Maaltijdbasis en 17 Bijgerecht (zie JSON). Bibimbap, Sushi, Poke, Tonkatsu en Dolma aan Rondkorrelrijst gekoppeld met functies null; Salmon Perok had al correcte Rondkorrelrijst-koppeling. Ginger Beef en Poisson Cru reeds correct gekoppeld aan Jasmijnrijst (functies behouden); Kabsa en Skoudehkaris reeds gekoppeld aan Basmatirijst (null behouden). Alle tien generieke koppelingen verwijderd, evenals foutieve Paella-koppeling. Bij de overgezette recepten uitsluitend bewijsregels van de daadwerkelijke rijst behouden, geen waterregels; ook waterregel Koshari verwijderd (rijstkoppeling behouden). Dit laatste is een technische bewijsopschoning buiten het expliciete besluit, geen functiewijziging.
- 286 Rijst, granen en couscous: naam en altLabel Graan en gries behouden; scopeNote exact: Granen en daarvan afgeleide korrelige voedingsmiddelen, evenals vergelijkbare voedingsmiddelen uit andere plantaardige grondstoffen.
- 287 Rijstazijn: altLabel Rijstwijnazijn, scopeNote; alle negen Zuurgever, Pyanse en Soba Wakame ook Dressingbasis, Adobo ook Marinadebasis en Kook- en stoofvocht.
- 288 Rijstmeel: scopeNote; Kare-kare Verdikkingsmiddel en Smaakopbouwer, Deeg- en beslagbasis verwijderd.
- 289 Rijstnoedel: scopeNote; Pad Thai toegevoegd met Maaltijdbasis.
- 290 Rijstvermicelli: altLabels Mihoen en Bihon, scopeNote; Pancit Bihon Maaltijdbasis, foutieve Sapasui-koppeling verwijderd. Geen andere mihoenrecepten vastgesteld in oorspronkelijke inventaris.

## Validatie en beperkingen
460 concepten (401 ingrediënten, 59 categorieën), 38 functieconcepten ongewijzigd, 4457 RDF-triples (+24, −4), 391 concepten met matches, 3342 receptkoppelingen, 3904 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels daadwerkelijk ingelezen; bewijsregels van alle behandelde ingrediënten met receptkoppelingen en drie specifieke rijstconcepten exact vergeleken, geen afwijkingen gevonden. RDF-roundtrip, wederkerigheid broader/narrower (ingrediëntentaxonomie) en related, indexlabels, receptfuncties en CSV/JSON-roundtrip gecontroleerd. Geen integrale indexherbouw; controleregels 903 overgenomen. CSV onderscheidt null en [] niet; JSON leidend. Actuele GitHub-recepten bij bouw niet opnieuw opgehaald; eerdere claims over verificatie niet onafhankelijk bevestigd. Voorlopige beoordelingen verwerkt zoals geaccordeerd: 21 van 26 Rijst-koppelingen, vier Rijstazijn-koppelingen (Adobo, Lagman, Peking-eend, Sushi) en Pancit Bihon. Specifieke rijstconcepten met nieuwe of nog onbeoordeelde koppelingen later individueel controleren. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v51 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris. Hervat alfabetisch bij 291, één concept per beurt, wacht op akkoord; checkpoint na 295, v52 na 300 tenzij anders afgesproken. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. HiddenLabels zonder diakritische tekens waar relevant. Beleg wordt niet meegebakken. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Behoud alle historische openstaande punten (onder meer Rode palmolie, Vochtabsorbeerder, eerdere voorlopige functies). Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v50 (na 280)

V50 is leidend. Concepten 271–280 afgerond. Hervat alfabetisch bij het eerstvolgende nog niet behandelde concept na Radijs (281). Hernoemde of eerder behandelde concepten niet opnieuw in de alfabetische reeks opnemen. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 271 Platbrood: scopeNote; Drager van beleg of vulling vervangen door Bijgerecht. Harira, Tajine, Ful medames, Dolma, Shakshuka alle Bijgerecht; laatste drie nieuw in index. Dolma voorlopig.
- 272 Platte Vietnamese rijstnoedel: altLabel Bánh phở, hiddenLabel Banh pho, scopeNote; Phở Bò nieuw met Maaltijdbasis (voorlopig).
- 273 Pommes duchesse: scopeNote vervangen; Limburgs zuurvlees Bijgerecht; labels behouden.
- 274 Pompoen: triviaal meervoud verwijderd; scopeNote; Couscous en Kangaroo Stew [], Ghapama Omhulling en Maaltijdbasis. Drager van beleg of vulling verwijderd; bestaande specifieke subingrediëntkoppelingen behouden.
- 275 Pompoenpit: altLabels Pompoenzaad, Pepita, scopeNote; Mole Poblano en Tamales nieuw, beide Verdikkingsmiddel en Smaakopbouwer.
- 276 Prei: triviaal meervoud verwijderd, scopeNote; Bolani, Harira, Lohikeitto, Ndolé, Shepherd’s Pie, West Coast Seafood Chowder Smaakopbouwer; Ghormeh sabzi Maaltijdbasis; Kottu Roti, Runderstoofschotel met kaasscones, Steak & Ale Pie [].
- 277 Preiselbeerencompote: prefLabel Vossenbessencompote, oude naam altLabel, URI behouden, scopeNote; Wiener schnitzel Bijgerecht en Smaakaccent.
- 278 Pul biber: altLabel Turkse pepervlokken, scopeNote; Lahmacun, Mantı, Menemen Pittigheidsgever en Smaakopbouwer.
- 279 Pure chocolade: altLabel Chocolade vervangen door Donkere chocolade, definitie aangescherpt; Mole Poblano Smaakopbouwer en Kleurgever, Smaakaccent verwijderd.
- 280 Radijs: altLabel Radijsjes vervangt Radijzen, scopeNote; Ghormeh sabzi Bijgerecht, Kugelis [], Pozole en Soba Wakame Garnering en Krokantgever, Smørrebrød Garnering en Smaakaccent.

## Validatie en beperkingen
460 concepten (401 ingrediënten, 59 categorieën), 38 functieconcepten ongewijzigd, 4437 RDF-triples (+41, −13), 389 concepten met matches, 3347 receptkoppelingen, 3910 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels ingelezen; alle bewijsregels van de 32 receptkoppelingen van de tien behandelde concepten exact bevestigd. RDF-roundtrip, wederkerigheid broader/narrower (ingrediëntentaxonomie) en related, indexlabels, receptfuncties en CSV/JSON-roundtrip gecontroleerd. Geen integrale indexherbouw; controleregels 903 overgenomen. Actuele GitHub-recepten bij bouw niet opnieuw opgehaald; eerdere claims over verificatie niet onafhankelijk bevestigd. Voorlopige beoordelingen verwerkt zoals geaccordeerd, met name Dolma, Phở Bò, Ndolé, West Coast Seafood Chowder en Radijs. CSV onderscheidt null en [] niet; JSON leidend. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v50 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris (worldcuisine_ingredientregels.csv in bibliotheek). Hervat alfabetisch na Radijs, één nog niet behandeld concept per beurt, wacht op akkoord; checkpoint na 285, v51 na 290. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. Anderstalige labels waar relevant aanvullen met hiddenLabels zonder diakritische tekens. Beleg wordt niet meegebakken. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Rode palmolie individueel beoordelen inclusief Calulu, Acarajé, Moqueca. Vochtabsorbeerder in beraad tot drie verschillende ingrediënten (nu Paneermeel); behoud overige historische openstaande punten. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v49 (na 270)

V49 is leidend. Concepten 266–270 afgerond. Hervat bij 271; oorspronkelijke nummering niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten 266–270
- 266 Pijnboompit: scopeNote; Musakhan toegevoegd met Garnering, Krokantgever, Smaakaccent.
- 267 Piment: altLabels Hele pimentkorrels, Allspice, Jamaicapeper, Gemalen piment; scopeNote. Keshi Yená en Ropa Vieja verwijderd (piment in olijven betekent paprika). Acht resterende koppelingen Smaakopbouwer, Blaff de Poisson aanvullend Bouillongrondstof. Bereidingsstappen niet alle volledig geverifieerd.
- 268 Pinda: onder Noten behouden; altLabel Aardnoot, scopeNote. Daraba, Kare-Kare, Maafe verwijderd (pindakaas). Acarajé Verdikkingsmiddel en Romigheidsgever; Dambou Garnering, Krokantgever, Smaakaccent; Ifisashi en Ndolé Sausbasis en Romigheidsgever; Inchicapi de Gallina Verdikkingsmiddel en Romigheidsgever; Oshingali Smaakaccent; Mole Poblano Verdikkingsmiddel en Smaakopbouwer. Acarajé, Dambou en Mole Poblano voorlopig.
- 269 Pindakaas: scopeNote; Daraba Romigheidsgever en Verdikkingsmiddel; overige zes Sausbasis en Romigheidsgever. Taxonomisch verplaatst naar Hartige pasta's.
- 270 Pitabrood: altLabels Pitabroodje, Pita, scopeNote. Hawawshi Omhulling, Ful medames nieuw met Bijgerecht. Drager van beleg of vulling verwijderd. Bestaande definities van Drager en Omhulling behouden; wederzijdse uitsluiting per toepassing. Wijnblad, Edammer kaas en overige nog niet individueel beoordeelde relaties later toetsen.

## Geaccordeerde taxonomische herstructurering
- Bereidingssmaakmakers, Condimenten en garnituren, Sausbasis en Sausbasis romig opgeheven. Sausbasis tomaat vervangen door Tomatenbereidingen, nieuwe categorie-URI; bestaande ingrediënt-URI's behouden. Functie Sausbasis blijft bestaan.
- Nieuwe hoofdcategorie Sauzen en condimenten met vier subcategorieën:
  - Sauzen: Hoisinsaus, Ketchup, Mayonaise, Zoete chilisaus.
  - Vloeibare hartige condimenten: Azijn (met bestaande subingrediënten), Oestersaus, Shaoxing rijstwijn, Sojasaus (met bestaande subingrediënten), Vissaus, Worcestersaus. ScopeNote: Vloeibare of lichtstroperige, geconcentreerde smaakproducten met een overwegend hartig, zout of zuur smaakprofiel.
  - Hartige pasta's: Biber salçası, Chinese gelebonenpasta, Doubanjiang, Gochujang, Harissa, Mierikswortel, Mosterd, Palmnotencrème, Pindakaas, Sambal oelek, Tahin, Tamarindepasta, Trassi, Wasabipasta.
  - Ingelegde groentebereidingen: Atjar, Piccalilly.
- Fruitbereidingen blijft hoofdcategorie met Appelmoes, Appelstroop, Cranberrycompote, Granaatappelmelasse, Preiselbeerencompote, Vossenbessenjam.
- Nieuwe hoofdcategorie Kokosbereidingen: Kokosmelk, Kokosroom, Santen. Geraspte kokos blijft onder Noten en zaden, omdat de eventuele verplaatsing niet expliciet is besloten.
- Tomatenbereidingen: Tomatenblokjes (prefLabel meervoud, URI behouden, gelijkluidend altLabel verwijderd indien aanwezig), Tomatenpassata, Tomatenpuree.
- Gebakken uitjes, Droge uiensoepmix, Kroepoek, Pure chocolade, Suiker rechtstreeks onder Ingrediënten; Zout en Bonitovlok onder Enkelvoudige specerijen en aromaten. Subingrediënten behouden. Dranken en Ingelegde plantendelen blijven ongewijzigd.
- Geen functionele wijzigingen vanwege de herstructurering zelf. Achiotepasta en Laotiaanse currypasta behouden hun bestaande positie onder Kruiden- en specerijenmengsels. Geen automatische functieovererving.

## Validatie en beperkingen
460 concepten (401 ingrediënten, 59 categorieën), 38 functieconcepten ongewijzigd, 4409 RDF-triples (+143, −115), 387 concepten met matches, 3341 receptkoppelingen, 3904 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels gelezen; bewijsregels van de vijf behandelde ingrediënten na verwerking exact gecontroleerd. RDF-roundtrip, wederkerigheid broader/narrower (ingrediëntentaxonomie) en related, conceptURI/type, labels, receptfuncties en CSV/JSON-roundtrip gecontroleerd. Alle opgeheven categorieën waren leeg bij verwijdering. Geen integrale indexherbouw; controleregels 903 overgenomen. Actuele GitHub-recepten bij bouw niet opnieuw opgehaald; geaccordeerde beoordelingen inclusief voorlopige interpretaties verwerkt. CSV onderscheidt null en [] niet; JSON leidend. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v49 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris. Hervat bij 271, één concept per beurt, wacht op akkoord; checkpoint na 275, v50 na 280 (tenzij anders afgesproken). Controleer oorspronkelijke nummering indien mogelijk. Doorzoek volledige inventaris en actuele GitHub-JSON's (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. Beleg wordt niet meegebakken. Bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Rode palmolie individueel beoordelen inclusief Calulu, Acarajé, Moqueca. Vochtabsorbeerder in beraad tot drie verschillende ingrediënten (nu Paneermeel); behoud overige historische openstaande punten. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v48 (na 265)

V48 is leidend. 256–265 afgerond. Hervat bij 266; oorspronkelijke nummering niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 256 Paprika: categorie, URI gemigreerd naar categorie/paprika, vijf kinderen behouden, altLabel verwijderd, scopeNote aangepast. Geen directe receptkoppelingen of functies.
- 257 Paprikapoeder: blijft ingrediënt; altLabels Mild paprikapoeder, Zoet paprikapoeder; scopeNote. Llapingachos uitsluitend Kleurgever; goulash, doroWat, shiroWot, pescadoTikinXic, molePoblano, pozole, porotosGranados, tacos en tamales Smaakopbouwer en Kleurgever; overige 26 Smaakopbouwer. Exact 36 koppelingen en 39 bewijsregels, niet 41 zoals eerder vermeld. Negen overige inventarisregels betreffen gerookt paprikapoeder. Bereidingsstappen nog onafhankelijk verifiëren.
- 258 Parelgierstmeel: altLabels Mahangumeel, Bajrameel; scopeNote; Oshingali uitsluitend Deeg- en beslagbasis, Papbasis verwijderd.
- 259 Parelgort: altLabel Parelgerst, scopeNote; Caribou Stew en Mulgikapsad Maaltijdbasis.
- 260 Parmigiano Reggiano: hoofdlettercorrectie, URI en altLabel behouden; scopeNote; Fettuccine Alfredo Sausbasis en Romigheidsgever; Chicago Deep-Dish Pizza Smelt- en gratineercomponent en Smaakaccent; Pascualina Smaakopbouwer.
- 261 Pasillapeper: altLabel Pasilla in plaats van Pasillapepers; scopeNote; Mole Poblano Smaakopbouwer en Pittigheidsgever.
- 262 Pastinaak: triviaal meervoud verwijderd, scopeNote; Groenlandse lamsschouder Bijgerecht, Svíčková Sausbasis, Gulyásleves en Runderstoofschotel met kaasscones [].
- 263 Peterselie: altLabels Krulpeterselie en Verse peterselie toegevoegd; bestaande platte peterselie behouden; scopeNote; 44 koppelingen volgens geaccordeerde functietabel in JSON, waaronder Asado Sausbasis, Ghormeh Sabzi Maaltijdbasis, Kebab met tabouleh Smaakopbouwer en Bijgerecht. Groot deel bereidingsstappen voorlopig, zie eerdere bespreking.
- 264 Peulvruchten: categorie behouden, onterechte Meat Pie-koppeling verwijderd (blindbakbonen zijn hulpmiddel).
- 265 Piccalilly: altLabel Piccalilli, scopeNote; Blote billetjes Smaakaccent; Keshi Yená Smaakopbouwer en Zuurgever.

## Validatie en beperkingen
458 concepten (401 ingrediënten, 57 categorieën), 38 functieconcepten, 4381 RDF-triples (+56, −22), 386 concepten met matches, 3344 receptkoppelingen, 3907 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels ingelezen; alle 102 bewijsregels van de acht behandelde ingrediënten exact bevestigd. RDF-roundtrip, wederkerigheid ingredienten-broader/narrower en related, URI-type, indexlabels, receptfuncties en CSV-roundtrip gecontroleerd. Geen integrale indexherbouw; controleregels 903 overgenomen. Actuele GitHub-recepten tijdens bouw niet onafhankelijk opnieuw opgehaald; geaccordeerde voorstellen verwerkt, eerdere verificatieclaims niet onafhankelijk bevestigd. CSV onderscheidt null en [] niet; JSON leidend. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v48 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris. Hervat bij 266, één concept per beurt, na vijf checkpoint en na tien nieuwe gevalideerde versie. Controleer oorspronkelijke nummering indien mogelijk. Doorzoek volledige inventaris en actuele GitHub-JSON (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. Beleg wordt niet meegebakken; een bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Rode palmolie individueel beoordelen inclusief Calulu; Vochtabsorbeerder in beraad houden tot drie verschillende ingrediënten (nu alleen Paneermeel). Behoud historische openstaande punten. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v47 (na 255)

V47 is leidend. 246–255 en 255a afgerond. Hervat bij 256; oorspronkelijke nummering niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Geaccordeerde besluiten
- 246 Ossenstaart: altLabel Runderstaart, scopeNote; Mogatla Maaltijdbasis.
- 247 Oud wit bolletje: prefLabel Wit bolletje, altLabel Wit broodje vervangt Oude witte bolletjes, URI behouden, scopeNote; Svíčková [] (geen passende functie); Drager van beleg of vulling verwijderd.
- 248 Paddenstoelen: hiddenLabel Paddestoelen; categorie en kinderen behouden.
- 249 Paellarijst: scopeNote; Paella Maaltijdbasis.
- 250 Paksoi: altLabels Bok choy, Pak choi; scopeNote; naar Koolgroenten; Koahpnoair Koakihr Bijgerecht; Gado Gado, Kare-Kare en Romazava []. Gado Gado en Kare-Kare voorlopig, bereidingsstappen niet volledig geverifieerd.
- 251 Palmkool: Cavolo nero behouden, Zwarte kool toegevoegd, Palmkolen verwijderd; scopeNote; Feijoada Bijgerecht. Gecorrigeerde bewijsregel uit eerdere versie behouden; oorspronkelijke inventaris vermeldt 200 g bladkool of cavolo nero. Actuele wijziging naar palmkool op GitHub niet bevestigd.
- 252 Palmnotencrème: altLabels Palm nut cream, Sauce graine; scopeNote; Moambe Sausbasis. Bereidingsstappen niet onafhankelijk volledig geverifieerd.
- 253 Palmolie: verwijderd (alle toepassingen expliciet rode palmolie). Rode palmolie rechtstreeks onder Olie, scopeNote aangepast; Calulu-koppeling overgezet met ongewijzigde bewijsregel en functies null. Functies van Rode palmolie pas beoordelen bij dat concept, inclusief Calulu, Acarajé en Moqueca; bestaande RDF-functierelaties van Rode palmolie behouden tot die beoordeling.
- 254 Paneer: bestaande altLabel behouden, scopeNote; Palak Paneer Maaltijdbasis (GitHub eerder 404).
- 255 Paneermeel: rechtstreeks onder Ingrediënten, scopeNote; Köttbullar Verdikkingsmiddel; Silpancho en Wiener schnitzel Paneermiddel; Telnoye Verdikkingsmiddel en Paneermiddel. Pascualina, Pastilla, Rybnik, Salmon Perok en Tourtière [] zolang kandidaatfunctie Vochtabsorbeerder niet is opgenomen.
- 255a Panko: nieuw subingrediënt onder Paneermeel, scopeNote; Barramundi en Tonkatsu overgezet vanuit Paneermeel met Paneermiddel. Geen automatische functieovererving.

## Functies in beraad
- Vochtabsorbeerder: kandidaat onder Structuur en bereiding; ingrediënt dat overtollig vocht opneemt om de gewenste structuur van een gerecht of gerechtsonderdeel te behouden. Paneermeel in Pascualina, Pastilla, Rybnik, Salmon Perok en Tourtière (op deegbodem). 1 van minimaal 3 verschillende ingrediënten; pas toevoegen bij drie daadwerkelijk aangetoonde ingrediënten. Dan ook deze vijf koppelingen retrospectief aanpassen. Geen RDF-concept of functie in JSON nu.
- Overige eerdere kandidaten en openstaande retrospectieve beoordelingen behouden, zie historische overdracht.

## Validatie en beperkingen
458 concepten (402 ingrediënten, 56 categorieën), 38 functieconcepten, 4347 RDF-triples (+38, −19), 387 concepten met matches, 3345 receptkoppelingen, 3908 bewijsregels, 196 recepten. Alle 3725 inventarisregels ingelezen en 26 bewijsregels van de betrokken ingrediënten gecontroleerd; 25 exacte matches en één eerdere gedocumenteerde Feijoada-correctie. RDF-roundtrip, wederkerigheid broader/narrower van ingrediënten en related, URI-type, indexlabels, receptfuncties en CSV-roundtrip gecontroleerd. Geen integrale indexherbouw, controleregels 903 overgenomen. Actuele GitHub-recepten bij bouw niet onafhankelijk opnieuw opgehaald; geaccordeerde voorstellen inclusief voorlopige beoordelingen verwerkt. CSV onderscheidt null en [] niet; JSON leidend. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v47 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris. Hervat bij 256, één concept per beurt, na vijf checkpoint en na tien nieuwe gevalideerde versie. Controleer oorspronkelijke nummering indien mogelijk. Doorzoek volledige inventaris en actuele GitHub-JSON (ingrediënten én stappen); meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. Beleg wordt niet meegebakken; een bestanddeel krijgt niet automatisch de functie van het samengestelde onderdeel. Omhulling en Drager van beleg of vulling sluiten elkaar uit per toepassing. Rode palmolie individueel beoordelen inclusief Calulu; Vochtabsorbeerder in beraad houden tot drie ingrediënten. Behoud historische openstaande punten. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — overdracht v46 (na 245)

V46 is leidend. 236–245 afgerond. Hervat bij 246; oorspronkelijke nummering nog niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Besluiten 241–245
- 241 Olijf: taxonomie en scopeNote v45 behouden. Alle negen Smaakaccent, Bacalhau à Brás aanvullend Garnering. Geen Vulling: bestanddeel van een samengestelde vulling is niet automatisch zelf Vulling.
- 242 Olijfolie: altLabels Extra vierge olijfolie en Milde olijfolie; scopeNote toegevoegd. 41 koppelingen; Dressingbasis 22, Bak- en frituurvet 20, Smaakopbouwer 4, Deegvet 3, Bestrijkmiddel 3, Marinadebasis 2, Sausbasis 2, Smaakaccent 1. Bacalao Bak- en frituurvet en Smaakopbouwer, geen Kook- en stoofvocht (tomatenvocht is stoofmedium). Zie JSON voor individuele functies.
- 243 Ontbijtkoek: Peperkoek als altLabel, scopeNote toegevoegd, rechtstreeks onder Ingrediënten in plaats van Bindmiddelen. Limburgs zuurvlees (sauerbraten): Verdikkingsmiddel en Verzoeter.
- 244 Ontbijtspek: scopeNote toegevoegd, Okonomiyaki Maaltijdbasis. Geen Bacon als altLabel.
- 245 Oregano: altLabels Wilde marjolein, Gedroogde oregano, Verse oregano; scopeNote. Smaakopbouwer 16, Smaakaccent 2 (Pozole beide, Spanakopita uitsluitend Smaakaccent).

## Validatie en beperkingen
458 concepten, 38 functieconcepten, 4328 RDF-triples (+26, −2), 3345 receptkoppelingen, 3908 bewijsregels, 196 recepten. Alle 3725 inventarisregels ingelezen en alle bewijsregels van 68 behandelde koppelingen exact tegen inventaris getoetst. RDF-roundtrip, wederkerigheid ingredienten-broader/narrower en related, indexlabels en CSV-JSON-functies gecontroleerd. Geen integrale indexherbouw. Actuele GitHub-recepten niet onafhankelijk opnieuw opgehaald bij bouw; eerdere functievoorstellen verwerkt zoals geaccordeerd, inclusief voorlopige interpretaties. CSV onderscheidt null en [] niet; JSON leidend. Geen GitHub-wijzigingen.

## Startprompt
Gebruik v46 TTL, JSON, CSV, overdracht en oorspronkelijke inventaris. Hervat bij 246, één concept per beurt; na vijf checkpoint, na tien nieuwe gevalideerde versie. Controleer volledige inventaris en actuele recept-JSON’s (ingrediënten en stappen), meld verificatiebeperkingen. Geen statusvelden, geen automatische functieovererving, categorieën zonder functies. Beleg wordt niet meegebakken. Omhulling en Drager van beleg of vulling sluiten elkaar uit binnen dezelfde toepassing. Behoud openstaande retrospectieve beoordeling van verplaatste ingrediënten uit v45. Geen GitHub-wijzigingen zonder opdracht.

---

# World Cuisine — tussentijdse overdracht v45 (na 240, taxonomie bij 241)

V45 is leidend. 236–240 afgerond; 241 Olijf taxonomisch behandeld, functies nog te beoordelen. Hervat bij 241 Olijf. Nummering niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Besluiten
- 236 Octopus: scopeNote; Kari Zourit Maaltijdbasis.
- 237 Oestersaus: scopeNote; alle drie Umamigever en Zoutgever; Pad Thai en Pancit Bihon aanvullend Smaakopbouwer.
- 238 Oesterzwam: meervoud-altLabel verwijderd; scopeNote; Maaltijdbasis bij Aardappelen met bospaddenstoelen.
- 239 Olie: blijft ingrediënt met zeven subingrediënten; altLabels Plantaardige olie, Neutrale olie; elf receptkoppelingen Bak- en frituurvet; Pescado Tikin Xic en Tacos verwijderd. Geen nieuwe categorie of concept Neutrale olie. Generieke ingrediënten kunnen zelf functies hebben ook als zij kinderen hebben. Geen automatische functieovererving.
- 240 Oliën en vetten ongewijzigd.
- Bij 241: twee categorieën rechtstreeks onder Ingrediënten: Gedroogde vruchten (Gedroogde abrikoos, Gedroogde berberisbes, Gedroogde pruim, Rozijn) en Ingelegde plantendelen (Ingelegde gember, Ingelegd wijnblad, Kappertjes, Olijf). Acht bestaande URI's behouden. Vier prefLabels aangepast. Oude generieke altLabels Abrikozen en Wijnbladeren verwijderd, Wijnbladeren uit pot behouden; Zuurbes en Zereshk toegevoegd zoals voorgesteld. Olijf scopeNote toegevoegd. Jeneverbes en Gedroogde limoen blijven specerijen; gefermenteerde groenten en ingelegde groentemengsels niet verplaatst.
- 18 nieuwe receptkoppelingen: Olijf 9, Rozijn 7, Gedroogde pruim 1, Gedroogde berberisbes 1. Exacte inventarisregels opgenomen; functies null. Bestaande functies en koppelingen van alle acht verplaatste ingrediënten behouden; individueel later beoordelen. Ingelegd wijnblad bij Dolma is kandidaat Omhulling, nog niet definitief toegekend. Olijf Spanakopita Smaakaccent is kandidaat, nog niet verwerkt op receptniveau.

## Validatie
3725 inventarisregels ingelezen; alle 26 relevante regels voor de acht verplaatste ingrediënten vergeleken. 458 concepten (402 ingrediënten, 56 categorieën), 38 functieconcepten, 4304 RDF-triples, 387 concepten met matches, 3345 receptkoppelingen, 3908 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid van ingrediëntrelaties, URI-type, indexlabels, receptfuncties en CSV-rijtelling gecontroleerd. Actuele recept-JSON's tijdens bespreking gecontroleerd, niet opnieuw opgehaald bij bouw. Geen integrale indexherbouw; controleregels 903 overgenomen. CSV onderscheidt null en [] niet; JSON leidend. 

## Startprompt
Gebruik v45 TTL, JSON, CSV en oorspronkelijke inventaris. Hervat individuele functiebeoordeling bij Olijf (241), daarna resterende concepten; eerder behandelde verplaatste ingrediënten opnieuw toetsen waar nodig. Een concept per beurt. Geen statusvelden, geen automatische functieovererving, geen GitHub-wijzigingen zonder opdracht. Controleer actuele recepten en volledige inventaris; meld verificatiebeperkingen. Zie historische overdracht voor verdere afspraken.

---

# World Cuisine — overdracht na ingrediënt 235 / v44

Stand 29 november 2026. V44 is leidend. Volgende batch 236–245. Vermoedelijk 236 Octopus; oorspronkelijke nummering nog niet onafhankelijk bevestigd. Tussentijdse toevoegingen verschuiven nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v44.ttl
- ingredienten-index_v44.json
- ingredienten-recepten_v44.csv
- worldcuisine_ingredientregels.csv (bibliotheek; 3725 regels)

## Geaccordeerde besluiten
- 226 Mosterd: scopeNote toegevoegd; Aussie BBQ, Barbecue Ribs, Hutspot en Tourtière Smaakaccent; Southland Cheese Rolls en Svíčková Smaakopbouwer; Smørrebrød Sausbasis (hercontrole geaccordeerd).
- 227 Mozzarella: scopeNote; Khachapuri, Chicago Deep-Dish Pizza, Llapingachos, Pupusas Vulling en Smelt- en gratineercomponent; Vori Vori Smaakopbouwer (alternatief voor jonge boerenkaas).
- 228 Mungbonenglasnoedel: altLabel verwijderd, scopeNote toegevoegd; Sapasui Maaltijdbasis; Pastilla niet gekoppeld wegens onbekend type glasnoedel.
- 229 Munt: altLabels Verse munt en Gedroogde munt, scopeNote; Smaakaccent 9, Smaakopbouwer 3, Garnering 2, Bijgerecht 1 (Ghormeh Sabzi). Individuele functies zie index.
- 230 Natuurazijn: Witte natuurazijn als altLabel, scopeNote; Zuurgever 9, Marinadebasis 5, Dressingbasis 1, Sausbasis 1 (Koshari), Kook- en stoofvocht 1 (Limburgs zuurvlees).
- 231 Nigellazaad: altLabels Kalonji, Zwart uienzaad, Zwarte komijn, Ćurekot, Çörek otu; scopeNote; Ćevapi Smaakaccent en Garnering. Curet niet opnemen (autocorrectiefout).
- 232 Noedels en pasta: ongewijzigd.
- 233 Nootmuskaat: altLabels Muskaatnoot en Gemalen nootmuskaat; scopeNote; Smaakaccent 4, Smaakopbouwer 7.
- 234 Noten: scopeNote toegevoegd.
- 235 Noten en zaden: ongewijzigd.
- 235a Nori: altLabels Norivel en Norivellen; scopeNote; Sushi uitsluitend Omhulling, Poke Smaakaccent en Garnering. Drager van beleg of vulling verwijderd. Zeewier als altLabel van Zeegroenten toegevoegd. Zeegroenten heeft in de daadwerkelijke TTL drie kinderen (Aonori, Nori, Wakame), geen Kombu; eerdere weergave gecorrigeerd.

## Functieschema en retrospectieve controle
Omhulling bleek nog niet aanwezig in v43; toegevoegd onder Structuur en bereiding. Beide scopeNotes beschrijven wederzijdse uitsluiting met Drager van beleg of vulling binnen dezelfde toepassing. EditorialNote van Vulling aangepast voor consistentie. Alle negen eerder toegekende Drager-receptkoppelingen opnieuw op GitHub bekeken. Vijf herclassificaties: Filodeeg bij Pastilla en Spanakopita, Gefermenteerd koolblad bij Sarma, Hokkaidopompoen bij Ghapama (Maaltijdbasis behouden) en Italiaanse bol bij Bunny Chow. Hartig taartdeeg bij Meat Pie behoudt Drager omdat bladerdeeg een afzonderlijk deksel vormt. Overige bestaande toekenningen behouden. Nog niet individueel beoordeelde koppelingen (null) niet aangepast; later beoordelen, waaronder Wijnblad, Bladerdeeg en Wit casinobrood. De uitsluiting geldt per toepassing, niet globaal per ingrediënt. De huidige JSON bevat geen receptkoppeling met beide functies.

## Validatie en beperkingen
456 concepten (402 ingrediënten, 54 categorieën), 38 functieconcepten, 4283 RDF-triples (+60, −15), 383 concepten met matches, 3329 receptkoppelingen, 3892 bewijsregels, 196 recepten. Alle 3725 oorspronkelijke inventarisregels programmatisch gelezen; 50 bewijsregels van de acht behandelde ingrediënten exact bevestigd. RDF-roundtrip, wederkerigheid related, ingredienten-broader/narrower, labels en receptfunctieconsistentie en CSV-roundtrip gevalideerd. Geen nieuwe receptkoppelingen. Actuele GitHub-recepten eerder in de bespreking opgehaald; bij bouw negen retrospectieve recepten opnieuw opgehaald, overige niet onafhankelijk herhaald. Geen integrale indexherbouw; controlegetal 903 overgenomen. Geen GitHub-wijzigingen. CSV onderscheidt null en [] niet, JSON blijft leidend.

## Startprompt v44
Gebruik v44 TTL, JSON-index, CSV, overdracht en oorspronkelijke inventaris. Eén concept per beurt, wacht op akkoord; na vijf checkpoint en na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 236 indien mogelijk. Doorzoek de volledige inventaris daadwerkelijk vóór de receptbeoordeling en haal actuele GitHub-JSON's (ingrediënten én stappen) op. Meld mislukte verificaties. Geen statusvelden; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Beleg wordt niet meegebakken. Omhulling en Drager van beleg of vulling sluiten elkaar uit binnen dezelfde toepassing. Geen GitHub-wijzigingen zonder opdracht. Behoud overige openstaande punten uit eerdere overdrachten.

---

## Historische overdracht v43 (v44 gaat voor)

# World Cuisine — overdracht na ingrediënt 225 / v43

Stand 29 november 2026. V43 is leidend. Volgende batch 226–235. Oorspronkelijke nummering nog niet onafhankelijk bevestigd; tussentijdse toevoegingen/verwijderingen verschuiven nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v43.ttl
- ingredienten-index_v43.json
- ingredienten-recepten_v43.csv
- worldcuisine_ingredientregels.csv (bibliotheek; 3725 regels)

## Geaccordeerde besluiten (verwerkt)
- 216 Maïzena: prefLabel Maïszetmeel, altLabel Maïzena, URI behouden. ScopeNote: Zetmeel gewonnen uit maïskorrels. Niet te verwarren met maïsmeel. Zeven foutieve koppelingen verwijderd (amiwo, barbecueRibs, chambo, inchicapiDeGallina, pastelDeChoclo, tieguo-dun-ji, voriVori); de oorspronkelijke regels sluiten maïzena expliciet uit. Di San Xian en Ginger Beef Paneermiddel en Verdikkingsmiddel; Bunny Chow, Mapo Tofu, Steak and Ale Pie, Ukaeb en Fondue uitsluitend Verdikkingsmiddel. Bereidingsstappen niet onafhankelijk geverifieerd.
- 217 Mango: bestaande labels en taxonomie behouden. Sinigang Zuurgever; bereidingsstappen niet onafhankelijk bevestigd.
- 218 Marjolein: altLabels Majoraan en Echte marjolein; scopeNote over Origanum majorana en onderscheid met oregano. Calulu Smaakopbouwer.
- 219 Masa harina: altLabel Genixtamaliseerd maïsmeel, scopeNote over nixtamalisatie. Pupusas en Tamales Deeg- en beslagbasis. Bestaande taxonomische positie behouden.
- 220 Meerval: bestaande eigenschappen behouden, Caldeirada de Tambaqui Maaltijdbasis.
- 220a Tambaqui: nieuw ingrediënt onder Vis (bestaande URI ingredient/vis), scopeNote over Colossoma macropomum en Amazone- en Orinocogebied. Caldeirada de Tambaqui Maaltijdbasis; exacte inventarisregel bevestigd: '800 g stevige vis, traditioneel tambaqui; in Nederland meervalfilet'. Meerval-koppeling behouden als alternatief; geen nieuwe statusvelden.
- 221 Meiraap: altLabels Meiknol en Knolraap, triviaal meervoud verwijderd; scopeNote over Brassica rapa subsp. rapa en onderscheid met koolraap. Couscous en Thiéboudienne beide [] (geen passende functie, Couscous voorlopig op basis van inventaris).
- 222 Melk: altLabel Koemelk, scopeNote 'Melk van de koe, ongeacht het vetgehalte.' Zes functies: Romigheidsgever (12), Deeg- en beslagbasis (5), Kook- en stoofvocht (1), Sausbasis (1), Soepbasis (1), Bestrijkmiddel (1). Geen Vulling. Blini, Borsjtsj, Kangaroo Stew, Svíčková: Deeg- en beslagbasis; runderstoofKaasscones: Deeg- en beslagbasis en Bestrijkmiddel; Llapingachos: Sausbasis; Shrimp and Grits: Kook- en stoofvocht en Romigheidsgever; West Coast Seafood Chowder: Soepbasis en Romigheidsgever; Hyderabadi Biryani: []; overige tien koppelingen uitsluitend Romigheidsgever. Blini, Borsjtsj, Kugelis en Shepherd's Pie voorlopig beoordeeld zonder onafhankelijke verificatie bereidingsstappen. Recept-ID stamppot behouden (in de bespreking ook Hutspot genoemd).
- 223 Melk en room: categorie ongewijzigd.
- 224 Mierikswortel: altLabel Geraspte mierikswortel, scopeNote over Armoracia rusticana. Bratwurst Pittigheidsgever en Smaakaccent.
- 225 Mossel: scopeNote over Mytilus edulis en onderscheid met Groenlipmossel. Curanto en Olla: Maaltijdbasis en Bouillongrondstof; West Coast Seafood Chowder: beide en Garnering. Beide nieuwe bewijsregels rechtstreeks uit de oorspronkelijke inventaris; Groenlipmossel niet gewijzigd.

## Validatie en beperkingen
456 concepten (402 ingrediënten, 54 categorieën), 37 functieconcepten ongewijzigd, 4238 RDF-triples (+38, −2), 383 concepten met matches, 3329 receptkoppelingen, 3892 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid van broader/narrower voor de ingrediëntentaxonomie en related, URI-prefix versus conceptType, exacte labeldisjunctie, indexlabels en receptfunctieconsistentie, CSV-JSON-rijen gevalideerd. Alle 3725 oorspronkelijke inventarisregels ingelezen en iedere bewijsregel van de behandelde concepten rechtstreeks tegen deze inventaris gecontroleerd. Geen actuele GitHub-JSON's onafhankelijk opnieuw opgehaald tijdens bouw; eerdere claims over verificatie niet opnieuw bevestigd. Voorlopige maar geaccordeerde functievoorstellen verwerkt zoals besproken. Geen integrale indexherbouw; controlegetal 903 overgenomen. CSV onderscheidt null en [] niet, JSON blijft leidend. Geen GitHub-wijzigingen.

## Startprompt v43
Gebruik v43 TTL, JSON-index, CSV, overdracht en oorspronkelijke inventaris. Eén concept per beurt, wacht op akkoord; na vijf checkpoint en na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 226 indien mogelijk. Controleer volledige inventaris en actuele GitHub-JSON daadwerkelijk (ingrediënten én stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Beleg wordt niet meegebakken. Geen GitHub-wijzigingen zonder opdracht. Knoflookpoeder (172) afgerond; eventuele integrale onafhankelijke herbouw inventaris blijft uitgesteld. Behoud overige openstaande punten uit eerdere overdrachten.

---

## Historische overdracht v42 (v43 gaat voor)

# World Cuisine — overdracht na ingrediënt 215 / v42

Stand 29 november 2026. V42 is leidend. Volgende batch 216–225. Oorspronkelijke nummering nog niet onafhankelijk bevestigd; tussentijdse toevoegingen/verwijderingen verschuiven nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v42.ttl
- ingredienten-index_v42.json
- ingredienten-recepten_v42.csv
- worldcuisine_ingredientregels.csv (bibliotheek, 3725 regels, opnieuw beschikbaar)

## Besluiten (verwerkt)
- 172 Knoflookpoeder: altLabel Gemalen gedroogde knoflook; Barbecue Ribs: Smaakopbouwer, Smaakaccent. Uitgesteld concept afgehandeld.
- 206 Linzen: prefLabel Linzen in plaats van Linze; URI behouden, geen altLabels. Harira en Koshari toegevoegd vanuit oorspronkelijke inventaris, beide Maaltijdbasis.
- 207 Macadamianoot: altLabel Macadamia, hiddenLabel Macademia, oude altLabels verwijderd. Barramundi: Paneermiddel.
- 208 Macaroni: bestaande eigenschappen behouden; Koshari Maaltijdbasis.
- 209 Madame-jeanettepeper: altLabel Madame Jeanette, scopeNote over Capsicum chinense en Surinaamse keuken; Blaff de Poisson en Roti Kip Masala beide Smaakopbouwer en Pittigheidsgever.
- 210 Maïs: categorie, URI gemigreerd naar categorie/mais, alle drie directe receptkoppelingen verwijderd. Pozole-bewijs naar Maïskorrel en Hominy; bestaande Masa harina-koppelingen behouden.
- 210a Hominy: nieuw onder Maïs, altLabel Maíz pozolero; scopeNote over nixtamalisatie en gebruik van hele korrels; Pozole Maaltijdbasis.
- 211 Maïskolf: altLabels verwijderd, Aussie BBQ en Ceviche beide Bijgerecht. Ceviche-functie gebaseerd op inventaris; actuele bereidingsstappen niet onafhankelijk bevestigd.
- 212 Maïskorrel: altLabels verwijderd; Ceviche Bijgerecht; Galinhada []; Pastel de Choclo Maaltijdbasis; Porotos Granados Maaltijdbasis en Verdikkingsmiddel; Pozole Maaltijdbasis (alternatief voor Hominy samen met kikkererwten).
- 213 Maïsgries: altLabels Polenta en Grits; scopeNote over korrelige structuur en toepassingen. Sarma (ID sarma), Shrimp and Grits en Keshi Yená Papbasis; Barbecue Ribs en Chicago Deep-Dish Pizza Deeg- en beslagbasis; Pastel de Choclo Verdikkingsmiddel. Vijf nieuwe koppelingen met bewijs uit bestaande Maïsmeel-index.
- 214 Maïsmeel: scopeNote met onderscheid van maïszetmeel, maïsgries en masa harina. Pupusas, Tamales, Shrimp and Grits verwijderd. Amiwo, Chambo, Ifisashi, Keshi Yená, Nyama Choma en Sadza Papbasis; Barbecue Ribs, Chicago Deep-Dish Pizza, Tieguo Dun Ji en Vori Vori Deeg- en beslagbasis; Inchicapi de Gallina en Pastel de Choclo Verdikkingsmiddel.
- 215 Maïstortilla: oude altLabel verwijderd, Tortilla toegevoegd op basis van algemeen akkoord (term blijft ambigu met tarwetortilla); scopeNote over maïsdeeg. Mole Poblano Verdikkingsmiddel, Pozole Bijgerecht, Tacos Drager van beleg of vulling.

## Validatie en beperkingen
455 concepten (401 ingrediënten, 54 categorieën), 37 functieconcepten (ongewijzigd), 4202 RDF-triples (+50, −19), 381 concepten met matches, 3333 receptkoppelingen, 3896 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid related en ingredienten-broader/narrower, URI-prefix versus conceptType, labeldisjunctie (exact), indexlabels, receptfunctieconsistentie en CSV-JSON-rijen gecontroleerd. Alle 3725 oorspronkelijke inventarisregels ingelezen; Linzen rechtstreeks opnieuw gezocht en beide regels bevestigd. Overige geaccordeerde koppelingen verwerkt vanuit v41-index, niet onafhankelijk opnieuw gezocht in volledige inventaris tijdens bouw; eerdere claims van actuele GitHub-verificatie niet onafhankelijk herhaald. Geen integrale indexherbouw; controlegetal 903 overgenomen. CSV heeft lege functiecel zowel voor null als []; JSON blijft leidend voor onderscheid. Geen GitHub-wijzigingen.

## Startprompt v42
Gebruik v42 TTL, JSON-index, CSV, overdracht en oorspronkelijke inventaris. Eén concept per beurt, wacht op akkoord, na vijf checkpoint en na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 216 indien mogelijk. Controleer volledige inventaris en actuele GitHub-JSON daadwerkelijk (ingrediënten én stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Beleg wordt niet meegebakken. Geen GitHub-wijzigingen zonder opdracht. Knoflookpoeder (172) afgerond; eventuele integrale onafhankelijke herbouw inventaris blijft uitgesteld. Behoud overige openstaande punten uit eerdere overdrachten.

---

## Historische overdracht v41 (v42 gaat voor)

# World Cuisine — overdracht na ingrediënt 205 / v41

Stand 29 november 2026. V41 is leidend. Volgende batch 206–215. Oorspronkelijke nummering nog niet onafhankelijk bevestigd. Tussentijdse toevoegingen/verwijderingen verschuiven nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v41.ttl
- ingredienten-index_v41.json
- ingredienten-recepten_v41.csv

## Besluiten 196–205 (verwerkt)
- 196 Lamsschouder: AltLabel Ontbeende lamsschouder toegevoegd naast Lamsschouder zonder bot. Alle 12 bestaande koppelingen Maaltijdbasis.
- 197 Lamsvlees: categorie; URI ingredient/lamsvlees gemigreerd naar categorie/lamsvlees, inclusief alle RDF-verwijzingen. Maaltijdbasis verwijderd, drie onterechte koppelingen (groenlandseLamsschouder, mandi, qabiliPalaw) verwijderd, vier kinderen behouden.
- 198 Laos: Galangal toegevoegd; scopeNote over Alpinia galanga en onderscheid met gember; drie bestaande koppelingen Smaakopbouwer.
- 199 Laotiaanse currypasta: scopeNote met gebruikelijke ingrediënten chilipepers, citroengras, galanga, knoflook, sjalot, komijn, korianderzaad, kurkuma, soms garnalenpasta. Gang Pit Mock Nut: Smaakopbouwer en Pittigheidsgever.
- 200 Laurierblad: Laurier toegevoegd; scopeNote over Laurus nobilis en onderscheid met daun salam. Verplaatst van categorie/verse-kruiden (werkelijk label Bladkruiden) naar Enkelvoudige specerijen en aromaten. Smaakopbouwer bij alle 52 bestaande koppelingen. Tijdens bouw zes kandidaten opnieuw rechtstreeks gecontroleerd op GitHub: Blaff de Poisson, Empanadas Tucumanas, Pabellón Criollo, Sobrebarriga en Vori Vori aanvullend Bouillongrondstof, omdat een bouillon of afzonderlijk gebruikt kookvocht wordt getrokken. Thiéboudienne alleen Smaakopbouwer omdat bestaande visbouillon wordt gebruikt en laurier bij de verdere bereiding toegevoegd wordt. Dit is een interpretatieve beslissing op basis van het geaccordeerde criterium; overige 46 niet opnieuw getoetst op Bouillongrondstof.
- 201 Libanees platbrood: meervoud-altLabel weg. Bijgerecht bij kebabTabouleh en saloonaSamak, Drager van beleg of vulling bij musakhan en falafel.
- 202 Limaboon: altLabels Boterboon en Witte boterboon; triviale meervouden verwijderd. ScopeNote over Phaseolus lunatus. Bijgerecht verwijderd; dhollPuri Vulling en Verdikkingsmiddel.
- 203 Limburgse appelstroop: prefLabel Appelstroop, altLabel Limburgse appelstroop, URI behouden. Sauerbraten Verzoeter.
- 204 Limoen: geen altLabels (sap uitpersen is bereidingsstap), geen scopeNote. Vier gedroogde-limoenkoppelingen overgezet. Alle 50 resterende functies verwerkt volgens geaccordeerde tabellen: Zuurgever 39, Smaakaccent 20, Marinadebasis 14, Dressingbasis 13, Smaakopbouwer 2. Acarajé aanvullende bewijsregel rechtstreeks uit actuele JSON bevestigd: Voor de Bahiaanse salade, 1 el wittewijnazijn of limoensap. Zie index voor individuele functies.
- 204a Gedroogde limoen: nieuw ingrediënt onder Enkelvoudige specerijen en aromaten; geen is-a met Limoen; altLabels Loomi, Limoo amani, Zwarte limoen; scopeNote over drogen, herkomst en smaak. Vier overgezette koppelingen ghormehSabzi, kabsa, saloonaSamak, shuwa elk Zuurgever en Smaakopbouwer.
- 205 Limoenblad: altLabels Kaffirlimoenblad, Makrutlimoenblad, Djeroek poeroet, Djeruk purut; kunstmatig Dj(e)roek poeroet verwijderd. ScopeNote over Citrus hystrix; bestaande positie onder Bladkruiden (URI categorie/verse-kruiden) behouden. Kottu Roti foutieve match verwijderd, overige drie koppelingen Smaakopbouwer.

## Validatie en beperkingen
454 concepten (401 ingrediënten, 53 categorieën), 37 functieconcepten, 4171 RDF-triples (+54, −29), 380 concepten met matches, 3330 receptkoppelingen, 3893 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid broader/narrower en related, URI-prefix versus conceptType, labeldisjunctie, JSON-labels en receptfunctieconsistentie, CSV-JSON-rijen gecontroleerd. Zes laurierbladrecepten en Acarajé daadwerkelijk opnieuw geraadpleegd bij bouw. Overige eerdere receptverificaties niet onafhankelijk herhaald. Oorspronkelijke inventaris niet opnieuw doorzocht; controlegetallen 3725 en 903 overgenomen. Geen integrale indexherbouw. Geen GitHub-wijzigingen. Nummerlijst niet onafhankelijk bevestigd. Behoud openstaande punten uit eerdere overdrachten.

## Startprompt v41
Gebruik v41 TTL, JSON-index, CSV en deze overdracht. Eén concept per beurt, wacht op akkoord, na vijf checkpoint en na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 206 indien mogelijk. Controleer volledige inventaris indien beschikbaar, actuele GitHub-JSON daadwerkelijk (ingrediënten én stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Beleg wordt niet meegebakken. Geen GitHub-wijzigingen zonder opdracht. Knoflookpoeder (172) en eventuele integrale onafhankelijke herbouw inventaris blijven uitgesteld.

---

## Historische overdracht v40 (v41 gaat voor)

# World Cuisine — overdracht na ingrediënt 195 / v40

Stand 29 november 2026. V40 is leidend. Volgende batch 196–205. Oorspronkelijke nummering nog niet onafhankelijk bevestigd; vermoedelijk 196 Lamsschouder. Tussentijdse toevoegingen/verwijderingen verschuiven de nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v40.ttl
- ingredienten-index_v40.json
- ingredienten-recepten_v40.csv

## Besluiten 186–195 (verwerkt)
- 186 Krab: uitsluitend altLabel Krabvlees; Gekookt krabvlees verwijderd; Maaltijdbasis bij ukaeb.
- 187 Kroepoek: bestaande eigenschappen behouden; Bijgerecht bij nasiGoreng en rendang. Nieuwe koppeling rendang rechtstreeks bevestigd in actuele GitHub JSON, laatste bereidingsstap noemt cassavekroepoek. Niet in ingrediëntenlijst; bewijs expliciet als bereidingsstap opgenomen, geen altLabel Cassavekroepoek.
- 188 Kroeung: altLabel Zelfgemaakte kroeung verwijderd; scopeNote: Cambodjaanse aromatische kruidenpasta op basis van onder andere citroengras, galanga en kurkuma. Smaakopbouwer bij amok. Verplaatst naar Kruiden- en specerijenmengsels.
- 189 Kruiden- en specerijenmengsels: altLabels Kruidenmengsels en Specerijenmengsels; scopeNote: Mengsels van kruiden, specerijen en/of andere aromatische ingrediënten die gezamenlijk als smaakmaker worden gebruikt, zowel in droge vorm als in pastavorm. Kroeung, Laotiaanse currypasta en Achiotepasta verplaatst naar deze categorie, Harissa blijft op bestaande positie. Tien kinderen. Geen automatische functieovererving.
- 190 Kruidnagel: altLabels Gemalen kruidnagel en Kruidnagelpoeder; Smaakopbouwer bij alle 15 bestaande koppelingen; Bouillongrondstof aanvullend bij phoBo en blaffDePoisson. Recept-ID sauerbraten behouden (in bespreking Zuurvlees genoemd).
- 191 Kurkuma: altLabels Kurkumawortel, Gemalen kurkuma, Kurkumapoeder, Geelwortel, Koenjit, Palillo; Verse kurkumawortel verwijderd. ScopeNote: Specerij afkomstig van de wortelstok van Curcuma longa, zowel vers als gedroogd en gemalen gebruikt. Kleurgever uitsluitend bij llapingachos, pescadoTikinXic, tacos, tamales; beide functies bij dhollPuri, galinhada, juaneDeGallina, meenMoilee; overige 18 koppelingen uitsluitend Smaakopbouwer. Totaal 26 koppelingen, 22 Smaakopbouwer en 8 Kleurgever.
- 192 Kwark: bestaande altLabel volle kwark behouden, Quark niet toegevoegd; Romigheidsgever bij tarteFlambee.
- 193 Lamsbout: Ontbeende lamsbout toegevoegd naast Lamsbout zonder bot; Vulling verwijderd, Maaltijdbasis bij bunnyChow, damaGurasa, dambou.
- 194 Lamsgehakt: bestaande eigenschappen behouden. kebabTabouleh: Maaltijdbasis; lahmacun en dolma: Vulling; shepherdsPie: Maaltijdbasis en Vulling. Beleg niet toegevoegd. Nieuwe grondregel: Beleg wordt niet meegebakken; bij Lahmacun daarom Vulling behouden. Deze verduidelijking is in overdracht vastgelegd, scopeNote van Beleg in TTL niet aangepast. Eventuele retrospectieve controle later bespreken.
- 195 Lamskotelet: triviaal meervoud-altLabel verwijderd; URI behouden; Maaltijdbasis bij aussieBBQ.

## Validatie en beperkingen
453 concepten (401 ingrediënten, 52 categorieën), 37 functieconcepten, 4146 RDF-triples (+23, −12), 380 concepten met matches, 3334 receptkoppelingen, 3896 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid broader/narrower en related, URI-prefix versus conceptType, indexlabels, exacte labeldisjunctie en receptfunctieconsistentie gecontroleerd. Hoofdletterongevoelige labeldisjunctie is niet gegarandeerd (bestaande varianten in v39); geen ongevraagde opschoning. CSV rechtstreeks afgeleid uit JSON en teruggelezen. Alle besproken koppelingen gecontroleerd op bestaan in v39; 54 koppelingen in batch inclusief nieuwe Rendang-koppeling (zie JSON voor exacte gegevens). De oorspronkelijke inventaris en nummerlijst niet onafhankelijk gecontroleerd. Geen integrale indexherbouw; inventariscontrolegetallen 3725 en 903 overgenomen. Alleen actuele Rendang JSON bij bouw opnieuw opgehaald; overige eerdere claims van receptverificatie niet onafhankelijk herhaald. Geen GitHub-wijzigingen.

## Startprompt v40
Gebruik v40 TTL, JSON, CSV en deze overdracht. Eén concept per beurt, wacht op akkoord; na vijf checkpoint, na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 196 indien mogelijk. Controleer volledige inventaris indien beschikbaar en actuele GitHub-JSON daadwerkelijk (ingrediënten en stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Beleg wordt niet meegebakken. Geen GitHub-wijzigingen zonder opdracht. Knoflookpoeder (172) blijft uitgesteld, evenals eventuele integrale onafhankelijke herbouw van de inventaris. Openstaande Komkommer-koppelingen blijven null.

---

## Historische overdracht v39 (v40 gaat voor)

# World Cuisine — overdracht na ingrediënt 185 / v39

Stand 29 november 2026. V39 is leidend. Volgende batch 186–195; oorspronkelijke nummering nog niet onafhankelijk bevestigd. Tussentijdse toevoegingen/verwijderingen verschuiven de nummering niet.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v39.ttl
- ingredienten-index_v39.json
- ingredienten-recepten_v39.csv

## Besluiten 176–180 (verwerkt)
### 176 Kokosmelk
- Bovenliggend Sausbasis romig behouden. AltLabels coconut milk en Volle kokosmelk. Geen scopeNote.
- Sausbasis en Marinadebasis behouden; Kook- en stoofvocht, Deeg- en beslagbasis, Soepbasis, Bestrijkmiddel, Romigheidsgever en Dressingbasis toevoegen.
- Receptfuncties (index-ID's): acaraje: Romigheidsgever (correctie op eerste tabel); amok: Sausbasis; kelaguen: Deeg- en beslagbasis (titiyas); fishVegetableCurrySoup: Soepbasis; gadoGado: Sausbasis; galinhaZambeziana: Marinadebasis, Bestrijkmiddel, Kook- en stoofvocht; gangPitMockNut: Sausbasis; gegrildeVisBanke: Kook- en stoofvocht; greenLippedMussels: Kook- en stoofvocht (correctie op eerste tabel); cookUpRice: Kook- en stoofvocht; jerkChicken: Kook- en stoofvocht; kariZourit: Sausbasis; koahpnoairKoakihr: Romigheidsgever; kokoda: Dressingbasis; kottuRoti: Sausbasis; meenMoilee: Sausbasis; moqueca: Sausbasis; mumu: Kook- en stoofvocht; poissonCru: Dressingbasis; santoBeef: Marinadebasis en Sausbasis; sate-ayam: Sausbasis.
- 21 bestaande koppelingen, 23 bewijsregels. Chicken Kelaguen behoort tot Micronesië.

### 177 Kokosolie
- Olie behouden; altLabel Kokosvet toevoegen; geen scopeNote. Alleen Bak- en frituurvet; meenMoilee (2 el): Bak- en frituurvet. Eén koppeling.

### 178 Kokosroom
- Sausbasis romig behouden; altLabel Kokoscrème; geen scopeNote. Sausbasis behouden, Romigheidsgever toevoegen. ukaeb: Sausbasis; umu: Romigheidsgever. Twee koppelingen. Geen is-a met Kokosmelk.

### 179 Komijn
- Enkelvoudige specerijen en aromaten behouden. AltLabels Komijnzaad, Gemalen komijn, Komijnpoeder, Djira; komijnzaden verwijderen.
- ScopeNote: Specerij afkomstig van de gedroogde vruchten van Cuminum cyminum. Niet te verwarren met karwij.
- Uitsluitend Smaakopbouwer bij alle 51 bestaande koppelingen. rotiKipMasala expliciet besproken: djira in spliterwtenvulling, Smaakopbouwer, geen Vulling of Smaakaccent.

### 180 Komkommer
- Vruchtgroenten behouden; Komkommers verwijderen; geen scopeNote. Vulling behouden; Bijgerecht toevoegen.
- Vulling: sushi, pekingEend, falafel. Bijgerecht: adobo, juaneDeGallina, rendang, gangPitMockNut; fulMedames voorlopig Bijgerecht.
- Geen passende functie volgens bespreking: waakye, menemen, gadoGado, hyderabadiBiryani, kokoda, poissonCru, poke. Overige 25 koppelingen voorlopig geen functie: behoud null totdat individueel voldoende beoordeeld; niet stilzwijgend als definitief [] registreren. Controleer ook de voorlopige fulMedames-toekenning bij verwerking.
- sobaWakame: foutieve bewijsregel ‘1 tl zout, voor de komkommer’ verwijderen; ‘1 grote komkommer’ en receptkoppeling behouden. 40 bestaande koppelingen, 41 bewijsregels vóór correctie.


Aanvulling bij verwerking: Ful medames opnieuw rechtstreeks gecontroleerd in de actuele JSON; komkommer wordt afzonderlijk geserveerd, dus Bijgerecht definitief. De overige 25 niet individueel voldoende beoordeelde Komkommer-koppelingen blijven null. Zeven expliciet beoordeelde koppelingen zonder functie krijgen [].

## Besluiten 181–185 en 181a (verwerkt)
- 181 Kool: verwijderd, twee directe koppelingen verwijderd. Nyama Choma-bewijs overgezet naar Boerenkool; Pyanse-zoutregel verwijderd, bestaande Witte kool-koppeling blijft behouden.
- 182 Koolgroenten: categorie behouden; altLabel Kool; scopeNote: Groenten uit de koolgroep waarvan voornamelijk de bladeren of bloemknoppen worden gegeten, inclusief daarvan afgeleide gefermenteerde producten.
- Bladkool: omgezet naar categorie; URI gemigreerd naar categorie/bladkool conform bestaande conventie; Palmkool blijft kindconcept. Bestaande altLabel Bladkolen behouden.
- 181a Boerenkool: nieuw ingrediënt onder Bladkool, altLabel Krulkool, Bijgerecht; Nyama Choma (400 g): Bijgerecht; Mumu (100 g alternatief voor snijbiet): [] (geen passende functie). Geen scopeNote. Snijbiet-koppeling blijft.
- 183 Koolraap: meervoud-altLabel verwijderd; Wortel- en knolgroenten behouden; Vulling toegevoegd; caribouStew: []; salmonPerok: Vulling.
- 184 Korianderblad: altLabels Verse koriander en Korianderblaadjes; bestaande taxonomische positie behouden (werkelijke URI categorie/verse-kruiden). ScopeNote: De verse bladeren en zachte stengels van Coriandrum sativum. Niet te verwarren met korianderzaad. Vier bestaande functies behouden. Alle 48 receptfuncties verwerkt conform bespreking. Exacte verdeling uit de gebouwde JSON: Smaakaccent 33, Smaakopbouwer 18, Garnering 17, Sausbasis 3 (corrigeert eerdere handmatige telling). Zie JSON voor individuele toekenningen.
- 185 Korianderzaad: Enkelvoudige specerijen en aromaten behouden; altLabels Gemalen koriander, Gemalen korianderzaad, Korianderpoeder, Ketoembar; meervoud verwijderd. ScopeNote: Specerij afkomstig van de gedroogde vruchten van Coriandrum sativum. Niet te verwarren met korianderblad. Alle 30 koppelingen Smaakopbouwer.

## Validatie en beperkingen
453 ingrediënten/categorieën (401 ingrediënten, 52 categorieën), 37 functieconcepten, 4135 RDF-triples (+52, −22), 380 concepten met matches, 3333 receptkoppelingen, 3895 bewijsregels, 196 recepten. RDF-roundtrip, wederkerigheid related en broader/narrower, labeldisjunctie, URI-prefix versus conceptType, indexlabels, receptfunctieconsistentie en CSV-JSON-bewijsregels gecontroleerd. Boerenkool-bewijs gekopieerd uit bestaande Kool–Nyama Choma en Snijbiet–Mumu regels. Geen integrale indexherbouw. Oorspronkelijke inventaris niet opnieuw doorzocht; controlegetallen 3725 en 903 overgenomen. Actuele Ful medames JSON tijdens bouw gecontroleerd; andere receptverificaties uit de bespreking niet onafhankelijk herhaald tijdens bouw. Geen nieuwe claim van volledige verificatie. Geen GitHub-wijzigingen.

## Startprompt v39
Gebruik v39 TTL, JSON, CSV en deze overdracht. Eén concept per beurt, wacht op akkoord; na vijf checkpoint, na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 186 indien mogelijk. Controleer volledige inventaris indien beschikbaar en actuele GitHub-JSON daadwerkelijk (ingrediënten en stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Geen GitHub-wijzigingen zonder opdracht. Knoflookpoeder (172) blijft uitgesteld, evenals eventuele integrale onafhankelijke herbouw van de inventaris.

---

## Historische overdracht v38 (v39 gaat voor)

# World Cuisine — overdracht na ingrediënt 175 / v38

Stand 28 november 2026. V38 is leidend. Volgende batch 176–185. Oorspronkelijke nummering nog niet onafhankelijk bevestigd; geen verschuiving door tussentijdse toevoegingen of verwijderingen.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v38.ttl
- ingredienten-index_v38.json
- ingredienten-recepten_v38.csv

## Besluiten 166–170 (verwerkt)


- 166 Kippenbout: altLabel Kippenpoot vervangt Kippenbouten. ScopeNote: De volledige poot van de kip, bestaande uit de dij en de drumstick. Bovenliggend Kip; Maaltijdbasis behouden voor zes besproken recepten.
- 167 Kippendij: altLabels Kippendijfilet, Kipdij, Kipdijfilet. ScopeNote: Het bovenste deel van de kippenpoot. Zonder bot wordt dit doorgaans kippendijfilet genoemd. Bovenliggend Kip. Maaltijdbasis, Vulling, Bouillongrondstof. Keshi Yená: Maaltijdbasis en Vulling; Tamales Colorados: Vulling; Juane de Gallina: Maaltijdbasis en Vulling; Vori Vori: Maaltijdbasis en Bouillongrondstof; overige besproken koppelingen Maaltijdbasis. Coq au vin als aanvullende koppeling (alternatief voor kippenbout), Maaltijdbasis.
- 168 Kippenbouillon: bestaande taxonomie en functies behouden. Soepbasis: Chicken Fricot, Gumbo, Inchicapi de Gallina, Sancocho de Gallina. Sausbasis: Mapo Tofu, Mole Poblano, Shrimp and Grits. Tamales Colorados: Kook- en stoofvocht en Sausbasis. Mofongo en Vori Vori: [] (geen passende functie). Overige besproken koppelingen Kook- en stoofvocht. Geen altLabels of scopeNote.
- 169 Kirsch: altLabels Kirschwasser, Kersenbrandewijn. ScopeNote: Heldere, onzoete gedistilleerde drank vervaardigd uit vergiste kersen. Niet te verwarren met kersenlikeur. Dranken behouden. Uitsluitend Smaakaccent bij kaasfondue; geen Smaakopbouwer.
- 170 Klein rustiek zuurdesembrood: prefLabel Zuurdesembrood, altLabel Desembrood, bestaande URI en bovenliggend Brood behouden. Uitsluitend Bijgerecht bij West Coast Seafood Chowder; Drager van beleg of vulling verwijderen. Geen scopeNote.


## Besluiten 171–175
- 171 Knoflook: altLabels Knoflookteen en Verse knoflook; Ui- en lookgroenten behouden; Smaakopbouwer en Smaakaccent. Borsjtsj beide functies, Asado, Bolani, Dolma en Fondue Smaakaccent. Overige receptkoppelingen niet individueel beoordeeld, bestaande waarden behouden.
- 172 Knoflookpoeder: uitgesteld. Voorstel altLabel Gemalen gedroogde knoflook, Smaakopbouwer en Smaakaccent bij Barbecue Ribs; nog geen definitief akkoord. Eén bestaande koppeling in v37; volledigheid controleren. V38 behoudt bestaande eigenschappen en koppeling (functies null).
- 173 Knollen en maaltijdvruchten: categorie behouden, scopeNote: Zetmeelrijke knollen, wortels en vruchten die culinair doorgaans als basiscomponent van een maaltijd of als zetmeelrijk bijgerecht worden gebruikt. Geen functies.
- 174 Knolselderij: altLabel Knolselderie; Wortel- en knolgroenten behouden; Sausbasis en Smaakopbouwer bij svickova.
- 175 Kogelbiefstuk: bestaande eigenschappen behouden; Maaltijdbasis bij phoBo en suqaar.

## Openstaand actiepunt (op verzoek vastgelegd)
Eventueel volledige oorspronkelijke ingrediënteninventaris opnieuw opbouwen uit alle actuele recept-JSON's in GitHub-repository CasnicKoke/worldcuisine. Individuele GitHub-JSON's zijn toegankelijk, maar volledige download is in deze sessie niet gerealiseerd. Mogelijke aanpak: gebruiker downloadt repository als ZIP en uploadt deze; genereer inventaris onafhankelijk van ontologie en vergelijk met index. Zoek specifiek naar Knoflookpoeder, Gedroogde knoflook, Gemalen knoflook en Garlic powder; beoordeel gemiste koppelingen en controleer ook overige eerder behandelde concepten. Dit is uitgesteld, geen voorwaarde voor verdere conceptbeoordeling tenzij gebruiker anders beslist. Oorspronkelijke inventaris met 3725 regels ontbreekt in huidige runtime.

## Validatie en beperkingen
453 ingrediënten/categorieën (402 ingrediënten, 51 categorieën), 37 functieconcepten, 4105 RDF-triples (+24, −10), 380 concepten met matches, 3333 receptkoppelingen, 3896 bewijsregels, 196 recepten. RDF-roundtrip, wederkerige related en broader/narrower, labels en functieconsistentie met index, labeldisjunctie gecontroleerd. CSV rechtstreeks afgeleid uit JSON. Coq au vin–Kippendij toegevoegd met gekopieerde bestaande bewijsregel van Kippenbout; actuele Coq au vin JSON bevestigt deze alternatieve toepassing. Geen integrale indexherbouw. Controlegetallen 3725 en 903 overgenomen, niet opnieuw berekend. Overige actuele recept-JSON's niet onafhankelijk opnieuw opgehaald tijdens bouw; geaccordeerde besluiten verwerkt. Geen claim dat alle voorlopige koppelingen volledig zijn geverifieerd. Geen GitHub-wijzigingen.

## Startprompt v38
Gebruik v38 TTL, JSON, CSV en deze overdracht. Eén concept per beurt, wacht op akkoord; na vijf checkpoint, na tien gevalideerde versie en overdracht. Verifieer oorspronkelijke nummering vanaf 176 indien mogelijk. Controleer volledige inventaris indien beschikbaar en actuele GitHub-JSON daadwerkelijk (ingrediënten en stappen); meld mislukte verificaties. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels doorzoekbaar maar niet zichtbaar. Geen automatische functieovererving; categorieën zonder functies. Geen GitHub-wijzigingen zonder opdracht.

---

## Historische overdracht v37 (v38 gaat voor)

# World Cuisine — overdracht na ingrediënt 165 / v37

Stand 28 november 2026. V37 is leidend. Volgende batch 166–175. Oorspronkelijke nummerlijst nog niet onafhankelijk bevestigd; nummering vóór behandeling verifiëren. Geen verschuiving door tussentijdse aanvullingen of verwijderingen.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v37.ttl
- ingredienten-index_v37.json
- ingredienten-recepten_v37.csv
- worldcuisine_ingredientregels.csv (bibliotheek; 3725 regels)

## Besluiten 156–165 (verwerkt)
- 156 Ketchup: Smaakopbouwer bij keshiYena en meatPie; Sausbasis bij okonomiyaki en tonkatsu. Tomatenketchup en taxonomie behouden.
- 157 Ketjap asin: Umamigever, Zoutgever, Smaakopbouwer bij nasiGoreng; altLabels Kecap asin, Zoute ketjap. ScopeNote: Indonesische zoute sojasaus, in tegenstelling tot de zoete ketjap manis.
- 158 Ketjap manis: altLabels Kecap manis, Zoete ketjap, Zoete sojasaus; scopeNote: Indonesische, gezoete sojasaus met een stroperige consistentie. gadoGado: Smaakopbouwer (tofu), Umamigever, Verzoeter, Kleurgever (satésaus); sate-ayam: Marinadebasis, Umamigever, Verzoeter (eerste marinade), Bestrijkmiddel en Kleurgever (tweede marinade), Umamigever, Verzoeter, Kleurgever (satésaus). Index legt de unie per recept vast, niet per bewijsregel. Geen Sausbasis.
- 159 Kidneyboon: altLabel Kidneybonen vervangen door Nierboon en Rode kidneyboon. Maaltijdbasis bij ghormehSabzi en katogo; Bijgerecht bij jerkChicken.
- 160 Kielbasa: bestaand altLabel poolse gerookte kielbasa behouden; Kiełbasa toevoegen. ScopeNote: Poolse worst, in onze recepten specifiek de stevige, gerookte varkensworst. Maaltijdbasis en Smaakopbouwer bij gumbo en nieuwe koppeling rougailSaucisses. Werkelijk bovenliggend label: Worsten en vleeswaren.
- 161 Kikkererwt: altLabels Garbanzoboon en Garbanzo vervangen garbanzo-bonen. Nieuwe koppelingen falafel (Maaltijdbasis en Deeg- en beslagbasis), harira, koshari en pozole (Maaltijdbasis; pozole alternatief volgens bewijsregel).
- 162 Kikkererwtenmeel: Deeg- en beslagbasis verwijderd; Maaltijdbasis en Verdikkingsmiddel bij shiroWot. AltLabels Besan, Kikkererwtenbloem. Geen is-a met Kikkererwt.
- 163 Kip: categorie zonder functies of directe receptkoppelingen. AltLabel Kipdelen met bot verwijderd. URI gemigreerd van ingredient/kip naar categorie/kip om de URI-conventie van alle overige categorieën te volgen; alle RDF-verwijzingen en indexsleutel aangepast. Onderliggende concepten blijven Kipdrumstick, Kipfilet, Kippenbout en Kippendij. Verwijderde directe koppelingen kedjenou en musakhan (de laatste bevatte alleen foutieve tekstmatches); kedjenou nu bij Kipdrumstick en Kippendij, beide Maaltijdbasis, met dezelfde oorspronkelijke ingrediëntenregel die beide opties noemt. Kippenbout niet aan kedjenou gekoppeld. Kippendij en Kippenbout verder bij hun eigen beurt beoordelen.
- 164 Kipdrumstick: meervoud-altLabel vervangen door Drumstick; Maaltijdbasis bij curantoEnOlla en kedjenou.
- 165 Kipfilet: meervoud-altLabel vervangen door Kipborstfilet en Kippenborstfilet. ScopeNote: Ontbeend borstvlees van de kip, doorgaans zonder vel. Niet te verwarren met kippendijfilet. Maaltijdbasis bij sancochoGallina. Kippendijfilet blijft altLabel van Kippendij, geen subtype van Kipfilet.

## Validatie en beperkingen
453 ingrediënten/categorieën (402 ingrediënten, 51 categorieën); 4091 RDF-triples (+50, −22); 37 functieconcepten; 380 concepten met matches; 3332 receptkoppelingen; 3895 bewijsregels; 196 recepten. Zeven nieuwe koppelingen en twee verwijderde Kip-koppelingen; vijf oude bewijsregels verwijderd en zeven toegevoegd. RDF-roundtrip, wederkerige related en broader/narrower, labelconsistentie, URI-prefix versus conceptType, functieconsistentie, disjunctie pref/alt/hiddenLabel en CSV-JSON-bewijsregels gevalideerd. Volledige oorspronkelijke inventaris ingelezen en alle zeven nieuwe koppelingen rechtstreeks aan oorspronkelijke regels getoetst. Geen integrale indexherbouw; controlegetal 903 niet opnieuw berekend. Actuele GitHub-recepten in deze bouwronde niet onafhankelijk opnieuw opgehaald; geaccordeerde besluiten verwerkt, geen nieuwe verificatieclaim. Oorspronkelijke nummering niet onafhankelijk bevestigd. Geen GitHub-wijzigingen.

## Startprompt v37
Gebruik v37 TTL, JSON, CSV, deze overdracht en volledige oorspronkelijke inventaris. Verifieer oorspronkelijke nummering vanaf 166. Behandel één concept per beurt, wacht op akkoord; na vijf checkpoint, na tien gevalideerde versie en overdracht. Controleer volledige inventaris programmatisch en actuele GitHub-JSON daadwerkelijk (ingrediënten en stappen); meld mislukte verificatie. Geen statusvelden op receptkoppelingen; null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels wel doorzoekbaar, niet zichtbaar als benaming. Geen automatische functieovererving; categorieën zonder functies. Geen GitHub-wijzigingen zonder opdracht.

---

## Historische overdracht v36 (v37 gaat voor)

# World Cuisine — overdracht na ingrediënt 155 / v36

Stand 28 november 2026. V36 is leidend. Volgende batch 156–165. Oorspronkelijke nummerlijst nog niet onafhankelijk bevestigd; verifieer vóór behandeling. Geen verschuiving door aanvullingen of verwijderingen.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v36.ttl
- ingredienten-index_v36.json
- ingredienten-recepten_v36.csv
- worldcuisine_ingredientregels.csv (bibliotheek, 3725 regels)

## Besluiten 151–155 (verwerkt)
- 151 Kariboe: altLabels Kariboevlees, Caribou, Rendier, Rendiervlees toegevoegd; Kariboestoofvlees behouden. ScopeNote: Vlees van Rangifer tarandus, in Noord-Amerika kariboe genoemd en in Eurazië rendier. Wild en Maaltijdbasis behouden; caribouStew: Maaltijdbasis.
- 152 Karnemelk: altLabel Buttermilk, Deeg- en beslagbasis toegevoegd; barbecueRibs: Deeg- en beslagbasis. Zure zuivel behouden.
- 153 Karwijzaad: altLabels Karwij, Kummel (niet Kümmel); scopeNote: Aromatische gedroogde vruchten van Carum carvi. Niet te verwarren met komijnzaad. Smaakopbouwer bij goulash, mulgikapsad, bratwurst en strapacky.
- 154 Kasselerrib: altLabels Kasseler, Kassler; scopeNote: Gepekeld en gerookt varkensvlees, doorgaans afkomstig van de varkensrib of -lende. Maaltijdbasis bij tacachoConCecina. Cecina is geen synoniem.
- 155 Kastanjechampignon: meervoud-altLabel verwijderd, Bruine champignon toegevoegd. Vulling behouden en Maaltijdbasis toegevoegd. aardappelenBospaddenstoelen: Maaltijdbasis; blini, pastilla en steakAlePie: Vulling; tieguo-dun-ji: [] (beoordeeld zonder functie).

## Validatie en beperkingen
453 ingrediënten/categorieën, 37 functieconcepten (ongewijzigd), 4063 RDF-triples (+32, −4), 380 concepten met matches, 3327 receptkoppelingen, 3893 bewijsregels, 196 recepten. RDF-roundtrip, wederkerige related en broader/narrower, indexlabels, functieconsistentie, hiddenLabel-disjunctie en CSV-JSON-bewijsregels gecontroleerd. Vijf kappertjesregels rechtstreeks uit volledige inventaris toegevoegd. Controleregels 903 ongewijzigd, niet opnieuw berekend. Geen integrale indexherbouw. Actuele GitHub-recepten zijn in de bouwronde niet onafhankelijk opnieuw opgehaald; de geaccordeerde beslislog is verwerkt, geen nieuwe verificatieclaim. Geen GitHub-wijzigingen.

## Startprompt v36
Gebruik v36 TTL, JSON, CSV en deze overdracht plus volledige oorspronkelijke inventaris. Verifieer oorspronkelijke nummering vanaf 156. Eén concept per beurt, wacht op akkoord; na vijf checkpoint, na tien gevalideerde versie en overdracht. Controleer volledige inventaris programmatisch en actuele GitHub-JSON (ingrediënten en stappen); meld mislukte verificatie. Geen statusvelden op koppelingen. null = niet beoordeeld, [] = beoordeeld zonder functie. HiddenLabels meenemen in zoeken, niet tonen als benaming. Geen GitHub-wijzigingen zonder opdracht.

## Besluiten 146–150 en aanvullingen v35 (nu verwerkt)
# World Cuisine – checkpoint v36 (146–150)

28 november 2026. Basis: v35. Dit is een beslislog, nog geen gewijzigde TTL, JSON of CSV.

## Aanvullingen v35 (geaccordeerd)
- Jeneverbes – groenlandseLamsschouder: Smaakopbouwer.
- Jasmijnrijst – gingerBeef en poissonCru: Bijgerecht.

## Geaccordeerde besluiten
- 146 Kandijsuiker: altLabel Kandij; bovenliggend Suiker en Verzoeter behouden; phoBo: Verzoeter; geen scopeNote.
- 147 Kaneel: altLabels Gemalen kaneel, Kaneelpoeder, Kaneelstokje; Smaakaccent verwijderen; Smaakopbouwer bij alle 24 bestaande receptkoppelingen, aanvullend Bouillongrondstof bij phoBo. Taxonomie behouden; geen scopeNote.
- 148 Kangoeroe: altLabel Kangoeroevlees toevoegen naast Kangoeroestoofvlees; hiddenLabel Kangaroe toevoegen; Wild en Maaltijdbasis behouden; kangarooStew: Maaltijdbasis.
- 149 Kappertje: prefLabel Kappertjes, URI behouden; geen altLabels; Bereidingssmaakmakers behouden; scopeNote: Ingelegde, ongeopende bloemknoppen van de kappertjesstruik. Smaakaccent behouden, Garnering toevoegen. Nieuwe receptkoppelingen: keshiYena, ropaVieja, tamales, tarteFlambee: Smaakaccent; smorrebrod: Smaakaccent en Garnering.
- 150 Kardemom: altLabels Groene kardemom, Kardemompeul, Gemalen kardemom, Kardemompoeder; scopeNote: Specerij afkomstig van de zaden van Elettaria cardamomum (groene kardemom). Smaakopbouwer bij de 14 bestaande receptkoppelingen; taxonomie behouden. Zwarte kardemom eventueel afzonderlijk indien aantoonbaar gebruikt.

## Nieuwe grondregel
skos:hiddenLabel voor niet-geaccepteerde zoekvarianten en veelvoorkomende spelfouten. Zoekindex omvat prefLabel, altLabel en hiddenLabel; zichtbare benamingen en autocomplete tonen geen hiddenLabel, maar een verborgen zoekterm mag naar het voorkeurslabel leiden. Handhaaf SKOS-labeldisjunctie. Geen eigen eigenschap nodig.

## Controle en beperkingen
Bij dit checkpoint zijn de vijf concepten en hun huidige eigenschappen en aantallen receptkoppelingen daadwerkelijk gecontroleerd in v35 TTL/JSON. De vijf kappertjesregels zijn daadwerkelijk gevonden in de volledige oorspronkelijke CSV (3725 regels). De oorspronkelijke nummerlijst is niet onafhankelijk bevestigd. Eerdere claims over actuele GitHub-verificatie zijn niet onafhankelijk herhaald bij dit checkpoint; controleer de actuele recepten voor definitieve verwerking, in het bijzonder de nog niet geverifieerde kaneel- en kardemomtoepassingen. De beslislog legt gebruikersakkoord vast, geen nieuwe verificatieclaim. Geen bestanden op GitHub gewijzigd.

## Vervolg
151–155, één concept per beurt. Verifieer oorspronkelijke nummering. Daarna gevalideerde v36 TTL, JSON, CSV en overdracht volgens v35-protocol, inclusief deze besluiten. Geen statusvelden op koppelingen; null versus [] behouden.


---

## Historische overdracht v35 (v36 gaat voor)

# World Cuisine — overdracht na ingrediënt 145 / v35

Stand: 28 november 2026. V35 is leidend. Volgende batch 146–155. Nummering baseren op de oorspronkelijke conceptlijst, niet op de gewijzigde alfabetische lijst: Ingelegde gember en Beyaz peynir zijn ongenummerde aanvullingen (136a en 141a); Kalfsvlees (145) is verwijderd. Oorspronkelijke nummerlijst nog niet onafhankelijk bevestigd; verifieer vóór het volgende concept.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v35.ttl (leidend)
- ingredienten-index_v35.json
- ingredienten-recepten_v35.csv
- worldcuisine_ingredientregels.csv (bibliotheek; daadwerkelijk volledig gematerialiseerd en programmatisch doorzocht: 3725 regels, UTF-8 BOM, puntkomma)
- Repository https://github.com/CasnicKoke/worldcuisine ; actuele JSON: https://raw.githubusercontent.com/CasnicKoke/worldcuisine/refs/heads/main/data/recepten/<receptId>.json

## Werkprotocol
Behoud alle grondregels van v34 hieronder, met deze aanpassing: geen statusvelden op ingrediënt-receptkoppelingen (ook niet primair, alternatief of optioneel); de oorspronkelijke ingrediëntenregel blijft de bron voor zulke nuances. JSON functies null = niet beoordeeld, [] = beoordeeld zonder functie. CSV is een platte afleiding en onderscheidt null en [] niet. Eén concept per beurt, maximaal tien genummerde concepten per batch, na vijf checkpoint en uiterlijk na tien gevalideerde versie plus overdracht. Doorzoek altijd de volledige oorspronkelijke inventaris programmatisch; de tekstzoekfunctie ontsloot slechts 1003 van de 3725 regels. Controleer actuele JSON en bereidingsstappen daadwerkelijk en meld mislukte verificaties. Geen GitHub-wijzigingen zonder opdracht. Geen nieuwe functies zonder geaccordeerde onderbouwing. De top-level JSON-status is uitsluitend een versienotitie, geen koppelingstatus.

## Beslislog 136–145 (verwerkt)
| Nr | Concept | Geaccordeerd besluit |
|---|---|---|
| 136 | Ingrediënten | Geen wijziging. |
| 136a | Ingelegde gember | Smaakaccent, Gari, Condimenten en garnituren behouden; scopeNote toegevoegd; sushi. Geen is-a met Gember. |
| 137 | Inktvis | AltLabels Inktvisring en Calamari; oude altLabel weg; Vulling bij Pastilla. |
| 138 | Italiaanse bol | Alleen Drager van beleg of vulling; ontbrekende koppeling Bunny Chow toegevoegd. Geen Maaltijdbasis. |
| 139 | Jasmijnrijst | Maaltijdbasis verwijderd, Bijgerecht toegevoegd voor acht besproken recepten; altLabels Pandanrijst en Thaise geurige rijst. |
| 140 | Jeneverbes | Smaakopbouwer behouden; Bratwurst toegevoegd; geen meervoud-altLabel. |
| 141 | Kaas | Zelfstandig ingrediënt én bovenliggend concept; Smaakaccent en Smelt- en gratineercomponent. Blote billetjes: Smaakaccent; kaasscones: beide; Shepherd’s Pie: Smelt- en gratineercomponent. Chicago pizza en Pascualina naar Parmigiano reggiano (functies nog null; altLabel Parmezaanse kaas toegevoegd); Menemen naar Beyaz peynir; Feta-koppeling behouden. Cheddar later retrospectief controleren. |
| 141a | Beyaz peynir | Nieuw onder Kaas; altLabel Turkse witte kaas; scopeNote; Bijgerecht bij Menemen. |
| 142 | Kabeljauw | Maaltijdbasis behouden, Vulling bij Pastilla toegevoegd; Kabeljauwhaas als altLabel; Bacalao verwijderd (bestaande Bakkeljauw-koppeling behouden); Calulu toegevoegd. |
| 143 | Kajmak | Kaymak en scopeNote toegevoegd; Romigheidsgever behouden en Bijgerecht toegevoegd bij Ćevapi; geen Smaakaccent. |
| 144 | Kalfsschnitzel | Meervoud-altLabel verwijderd; Maaltijdbasis bij Wiener schnitzel. |
| 145 | Kalfsvlees | Concept verwijderd; Kalfsschnitzel rechtstreeks onder Vlees en gevogelte. |

## Aanvullende bevindingen tijdens bouw (nog te beoordelen)
Volledige inventaris bevat drie eerder gemiste receptkoppelingen: Groenlandse lamsschouder (5 jeneverbessen), Ginger Beef (300 g pandanrijst) en Poisson Cru (300 g pandanrijst). Toegevoegd als inventariskandidaten met functies null, niet als geaccordeerde functietoekenningen. Bevestig actuele ingrediënten en bereidingsstappen en vraag akkoord voor functies. Inventarisregel Kari Zourit noemt expliciet géén pijlstaartinktvis; niet als positieve Inktvis-koppeling toegevoegd. Kalfsvleeszoekactie in volledige inventaris leverde uitsluitend Wiener schnitzel op. De actuele volledige repository is niet onafhankelijk geverifieerd; eerdere gespreksclaims zijn geen bewijs van nieuwe verificatie in deze bouwronde.

## Validatie
453 ingrediënten/categorieën; 37 functieconcepten; 4035 RDF-triples (30 toegevoegd, 13 verwijderd); 379 concepten met matches; 3322 receptkoppelingen; 3888 bewijsregels; 196 recepten. RDF-roundtrip, wederkerigheid related en broader/narrower, URI/label-consistentie en CSV-JSON-bewijsregels gevalideerd. Geen koppelingstatus of statusToelichting meer. Controlegetal 903 uit v34 ongewijzigd, niet opnieuw berekend. Geen integrale indexherbouw. Bestaande inconsistenties tussen receptfuncties en ontologie: geen gevonden. Geen GitHub-wijzigingen.

## Startprompt v35
Gebruik v35 TTL, JSON-index, CSV, oorspronkelijke inventaris en deze overdracht. Beoordeel eerst de drie inventariskandidaten uit de bouwronde en verifieer daarna oorspronkelijke nummering vanaf 146. Behandel één concept per beurt; wacht op akkoord; geen statusveld; controleer de volledige inventaris en actuele GitHub-JSON daadwerkelijk. Maak na vijf een checkpoint en uiterlijk na tien een gevalideerde versie met overdracht. Geen GitHub-wijzigingen zonder opdracht.

---

# Historische overdracht v34 (als referentie; v35-besluiten hierboven gaan voor)

# World Cuisine — overdracht na ingrediënt 135 / v34

Stand: 27 november 2026. V34 is leidend. Volgende batch 136–145; één concept per beurt. Verifieer de oorspronkelijke nummering voordat nr. 136 wordt behandeld: Ingelegde gember is na de oorspronkelijke nummering toegevoegd en mag de reeks niet verschuiven. Het alfabetische vervolg zonder dit nieuwe concept begint vermoedelijk met Ingrediënten, gevolgd door Inktvis, Italiaanse bol, Jasmijnrijst, Jeneverbes, Kaas, Kabeljauw, Kajmak, Kalfsschnitzel en Kalfsvlees. Deze nummering is nog niet onafhankelijk bevestigd.

## Bestanden
- WorldCuisine_WC-S01_SKOS_ingredienten_herordend_v34.ttl (leidend)
- ingredienten-index_v34.json (gerichte bijwerking)
- ingredienten-recepten_v34.csv (platte afleiding)
- worldcuisine_ingredientregels.csv (bibliotheek; 3725 regels, UTF-8 BOM, puntkomma; in deze chat gematerialiseerd)
- Repository https://github.com/CasnicKoke/worldcuisine ; actuele JSON: https://raw.githubusercontent.com/CasnicKoke/worldcuisine/refs/heads/main/data/recepten/<receptId>.json

## Batchprotocol
Maximaal tien concepten per chat, één per beurt, steeds akkoord vragen. Na vijf een downloadbaar beslislog, uiterlijk na tien een gevalideerde TTL, JSON, CSV en overdracht; bij contextdruk eerder. Lees de hele inventaris programmatisch, de leidende TTL en volledige indexvermelding; controleer daadwerkelijk de relevante actuele GitHub-JSON (ingrediënten en stappen). Meld expliciet mislukte verificatie. Geen GitHub-wijzigingen zonder opdracht.

## Ontologiemodel en beoordeling

- Twee gescheiden SKOS-schema's: ingrediënten/categorieën en culinaire functies. Primaire taxonomische positie is een is-a-relatie, niet een functie. Expliciete wederkerige skos:related-relaties tussen ingrediënten en functies. Geen automatische overerving van functies. URI bij labelwijziging bij voorkeur behouden.
- Lees per ingrediënt de leidende TTL: prefLabel, altLabels, scopeNotes, taxonomie, functies. Lees de volledige relevante indexvermelding. Doorzoek altijd de oorspronkelijke inventaris op synoniemen, spellingvarianten en gemiste matches, niet alleen de automatische look-up. Controleer actuele ingrediëntenregels en bereidingsstappen van relevante recepten rechtstreeks via GitHub. Geef per recept hoeveelheid, toepassing en functie; onderscheid primair, optioneel en alternatief. Meld wat feitelijk niet gecontroleerd is. Gebruik alleen aantoonbare functies in eigen recepten; niet denkbare toepassingen elders.
- Maaltijdbasis = dragende hoofdcomponent; bijgerecht = afzonderlijk geserveerde component of duidelijk bestanddeel daarvan; garnering niet verwarren met beleg, vulling of maaltijdbasis. Smaakopbouwer geïntegreerd tijdens bereiding; smaakaccent aanvullend herkenbaar accent. Functie van een samengestelde saus, dressing of marinade niet automatisch aan afzonderlijke ingrediënten toekennen. Sausbasis en Marinadebasis zijn dragende basiscomponenten. Verdikkingsmiddel omvat gelvorming en binding. Geen nieuwe functie zonder ten minste drie aantoonbare ingrediënten tenzij gebruiker anders beslist.
- AltLabels alleen nuttige synoniemen/varianten; vermijd overbodige meervouden waar gebruiker dat niet nuttig vindt. Verwerkt product is niet automatisch subtype van grondstof. Gebruik specifieke ingrediënten waar recept dat vereist; categorieën krijgen geen functies. Generiek concept mag ingrediënt blijven als generieke naam daadwerkelijk voorkomt (Glasnoedel/Pastilla).
- Schrijf goedgekeurde besluiten in volgende versie; valideer RDF roundtrip, wederkerige relaties, concepten/index en aantallen. Pas geen GitHub-bestanden aan zonder opdracht. JSON functies null = nog niet beoordeeld; [] = beoordeeld zonder functie. Laat onbeoordeelde toepassingen zo staan.

### Nieuwe geaccordeerde grondregels
- Functie van een samengestelde gerechtcomponent (salade, saus, marinade, vulling, bijgerecht) wordt niet automatisch overgedragen op de ingrediënten. Geen functies Groentecomponent of Saladebestanddeel toevoegen.
- Smaakopbouwer uitsluitend als ingrediënt doelgericht de aromatische smaakbasis opbouwt; meestoven of meebakken alleen is onvoldoende.
- Vulling: Ingrediënt dat een substantieel bestanddeel vormt van de inhoud van een omhullend of uitgehold voedingsmiddel. Ingrediënten die uitsluitend bijdragen aan smaak, binding of kruiding van de vulling vallen hier niet automatisch onder.
- Bestrijkmiddel, Marinadebasis en Tinteling definitief geaccordeerd (niet meer in beraad).

## Beslislog 126–135 (verwerkt)

## 126 Groentebouillon
- Taxonomie, prefLabel en bestaande functies Kook- en stoofvocht en Soepbasis behouden. Geen altLabels of scopeNote toevoegen.
- JSON-index: Daraba (400 ml), Porotos Granados (500 ml), Bratwurst (150 ml): Kook- en stoofvocht; Southland Cheese Rolls (700 ml): Soepbasis. Alle vier primair volgens de bespreking.
- Geen Sausbasis of Smaakopbouwer toevoegen.

## 127 Groenten
- Categorie en bestaande taxonomische structuur behouden; geen functies of altLabels.
- scopeNote: Plantaardige voedingsmiddelen die culinair als groente worden gebruikt, inclusief paddenstoelen en eetbare algen.
- Foutieve Couscous-koppeling verwijderen (water voor het stoven van vlees en groenten).

## 128 Gruyère
- Taxonomie en functies Maaltijdbasis en Smelt- en gratineercomponent behouden.
- altLabels toevoegen: Gruyere, Le Gruyère. Geen scopeNote.
- Beide functies bij fondue vastleggen (300 g volgens bespreking, primair).

## 129 Guajillopeper
- Taxonomische positie behouden. altLabel Guajillopepers verwijderen; Guajillo en Chile guajillo toevoegen.
- scopeNote: Gedroogde mirasol-chilipeper met een fruitige, mild tot matig pittige smaak.
- Functies toevoegen: Smaakopbouwer, Pittigheidsgever, Sausbasis, Marinadebasis, Kleurgever.
- Mole Poblano: Smaakopbouwer, Pittigheidsgever, Sausbasis (2 pepers).
- Pozole Rojo: Smaakopbouwer, Pittigheidsgever, Kleurgever (3 pepers). Beide pepersoorten dragen bij aan de kleur; Guajillopeper is in de bespreking als primaire kleurgever aangemerkt. Geen automatische toevoeging Kleurgever aan Anchopeper op grond van dit recept.
- Tacos al Pastor: Smaakopbouwer, Pittigheidsgever, Marinadebasis (3 pepers).
- Tamales Colorados: Smaakopbouwer, Pittigheidsgever (2 pepers).
- Alle vier receptkoppelingen behouden, primair met alternatief volgens de bespreking. Geen Vulling of Smaakaccent toevoegen.

## 130 Haring
- Taxonomie, Beleg en altLabel Haringfilet behouden; Gemarineerde haring en Zure haring toevoegen.
- Geen afzonderlijk concept voor gemarineerde haring. Geen Maaltijdbasis of Smaakaccent.
- Smørrebrød: Beleg (4 gemarineerde filets, circa 200 g, primair volgens bespreking).
- Foutieve normalisatie naar azijn meenemen in latere integrale indexherbouw.

## 131 Harissa
- Taxonomie behouden; Pittigheidsgever en Smaakopbouwer behouden, Smaakaccent toegevoegd.
- AltLabel Harissapasta; scopeNote: Noord-Afrikaanse pittige smaakpasta op basis van chilipepers, knoflook en specerijen.
- Harira: Pittigheidsgever, Smaakaccent (optioneel); Pastilla: Pittigheidsgever, Smaakopbouwer (primair).

## 132 Hartig taartdeeg
- Taxonomie en Drager van beleg of vulling behouden; altLabel Shortcrust pastry toegevoegd.
- Meat Pie: Drager van beleg of vulling (primair). Geen Omhulling, Deeg- en beslagbasis of Krokantgever.

## 133 Hoisinsaus
- Bereidingssmaakmakers behouden; Smaakopbouwer verwijderd, Smaakaccent toegevoegd.
- AltLabel Hoisin; scopeNote: Dikke Chinese zoet-hartige saus op basis van gefermenteerde sojabonen en specerijen.
- Peking-eend: Smaakaccent (primair).

## 134 Hokkaidopompoen
- Taxonomie, Drager van beleg of vulling en Maaltijdbasis behouden; Verdikkingsmiddel toegevoegd.
- AltLabels Hokkaidopompoenen en hokkaido verwijderd; Hokkaido, Kastanjepompoen en Red Kuri toegevoegd.
- Ghapama: Drager van beleg of vulling, Maaltijdbasis; status alternatief met expliciete toelichting aanbevolen variant (geen verplicht ingrediënt). Ibihaza: Maaltijdbasis, Verdikkingsmiddel (primair).

## 135 Indonesisch laurierblad
- Verse kruiden en Smaakopbouwer behouden. AltLabel Indonesische laurierbladeren verwijderd; daun salam en salamblad behouden.
- scopeNote: Het aromatische blad van Syzygium polyanthum, gebruikt in de Indonesische keuken. Niet te verwarren met gewoon laurierblad (Laurus nobilis).
- Rendang: Smaakopbouwer (primair). Bij gewoon laurierblad taxonomische consistentie beoordelen; foutieve normalisatie meenemen in latere indexherbouw.

## Validatie en beperkingen
453 ingrediënten/categorieën, 37 functieconcepten, 591 unieke ingrediënt-functierelaties, 4018 RDF-triples (33 toegevoegd, 6 verwijderd), 376 concepten met matches, 3317 receptkoppelingen, 3883 bewijsregels. RDF-roundtrip, wederkerige related-relaties, labels index versus TTL, nieuwe positieve functietoekenningen en CSV-bewijsregels versus JSON gevalideerd. Geen volledige indexherbouw; controleregels 903 ongewijzigd en niet opnieuw berekend. De oorspronkelijke inventaris is beschikbaar, maar in deze bouwronde zijn de actuele GitHub-recepten en inventarismatches niet opnieuw onafhankelijk gecontroleerd. Goedgekeurde gespreksbesluiten zijn verwerkt; eerdere verificatieclaims zijn geen bewijs van nieuwe onafhankelijke verificatie. Geen wijzigingen op GitHub. Voor Ghapama is de bestaande statuswaarde alternatief gebruikt met een aanvullende toelichting voor aanbevolen variant.

## Openstaande aandachtspunten
- Varkensprocureur/Vulling bij latere beoordeling, inclusief Tacos al Pastor; Mumu rechtvaardigt die functie niet volgens bespreking.
- Herbeoordeel Bijgerecht retrospectief met de nieuwe regel over samengestelde componenten; wijzig eerdere relaties niet automatisch.
- Marinadebasis retrospectief beoordelen; Krokantgever bij Gebakken uitjes expliciet bespreken; eventuele categorie Schaaldieren later bespreken.
- Eerdere correcties (cassave-fufumeel en alternatieven) nog niet integraal verwerkt in een volledige indexherbouw; vier fenegriekreceptcorrecties zo nodig lokaal toepassen.

- Normalisatie Haring en Indonesisch laurierblad later corrigeren; gewone laurier taxonomisch vergelijken.

## Historische startprompt v34 (vervallen)
Gebruik v34 TTL, JSON-index, oorspronkelijke inventaris en deze overdracht. Verifieer de oorspronkelijke nummering van 136–145, sla later ingevoegde concepten niet als genummerde items in de oorspronkelijke reeks in. Behandel één concept per beurt, wacht op akkoord. Controleer de volledige inventaris en de actuele GitHub-JSON's daadwerkelijk. Maak na vijf een checkpoint en uiterlijk na tien een gevalideerde v35 en overdracht. Geen GitHub-wijzigingen zonder opdracht.

## Beslislog 121–125 (verwerkt)
|Nr|Concept|Besluit|
|---|---|---|
|121|Groene mungboon|+ Bijgerecht (Mucapata bij Galinha à Zambeziana); + altLabel Mungboon; overige eigenschappen behouden.|
|122|Groene paprika|Maaltijdbasis behouden (Di San Xian); + Smaakopbouwer (Gumbo, Gulyásleves, Cook-up Rice, Pabellón Criollo, Ropa Vieja, Shrimp and Grits); + Sausbasis (Mandi); + Vulling (Pastilla); geen Bijgerecht. AltLabel Groene paprika's verwijderd. Alle 24 receptkoppelingen behouden; overige 15 zonder toegekende functie.|
|123|Groene peulgroenten|Categorie behouden; scopeNote: Peuldragende gewassen waarvan de onrijpe zaden of jonge peulen als groente worden gegeten.|
|124|Groene Turkse puntpaprika|− Smaakopbouwer, + Maaltijdbasis (Menemen); Hamsi buğulama zonder functie; meervoud-altLabel weg, Sivri biber toegevoegd.|
|125|Groenlipmossel|Maaltijdbasis behouden; + altLabels Nieuw-Zeelandse groenlipmossel, Green-lipped mussel; ontbrekende greenLippedMussels-koppeling toegevoegd uit inventaris.|

### Retrospectieve Vulling-audit
37 oorspronkelijke relaties: Gerookt spek, Parmigiano reggiano en Runderlap verwijderd; Walnoot behouden; Varkensprocureur voorlopig behouden en bij latere beoordeling herzien; alle overige bestaande relaties behouden. Groene paprika toegevoegd (Pastilla), totaal nu 35. Nieuwe scopeNote in TTL. Gele spliterwt gekoppeld aan Dholl Puri (Vulling). Extra gevonden inventarisregel Roti Kip Masala eveneens als kandidaat toegevoegd, functies null totdat beoordeeld. Geen automatische wijzigingen aan andere functies of recepten.

## Eerdere besluiten 101–120 (reeds verwerkt in v32)

|Nr|Concept|Besluit|
|---|---|---|
|101|Geel mosterdzaad|+ Smaakaccent; alt Gemalen geel mosterdzaad.|
|102|Gefermenteerd koolblad|Drager van beleg of vulling behouden; alt Gefermenteerd wit koolblad. Sarmale in Balkan.|
|103|Gelatine|Hernoemd van Gelatinepoeder; URI behouden; alt Gelatinepoeder, Gelatineblaadjes, Bladgelatine; Verdikkingsmiddel.|
|104|Gele paprika|+ Smaakopbouwer, Sausbasis, Maaltijdbasis.|
|105|Gember|+ Smaakaccent; alt Verse gember, Gemberwortel. Nieuw Ingelegde gember onder Condimenten en garnituren, alt Gari, Smaakaccent, Sushi-koppeling verplaatst; geen is-a met Gember. Gemalen gember uit Doro Wat en Shiro Wot verplaatst naar Gemberpoeder.|
|106|Gemberpoeder|Alt Gemalen gember, Gedroogde gemalen gember; Smaakopbouwer.|
|107|Gemengde bladsla|+ Bijgerecht; alt Gemengde sla.|
|108|Geraspte kokos|+ Smaakaccent; alt Kokosrasp; Noten en zaden definitief, editorialNote verwijderd, scopeNote behouden; foutieve santen-bewijsregel verwijderd.|
|109|Gerookt paprikapoeder|Functies behouden; alt Pimentón ahumado; status optioneel/alternatief expliciet in index.|
|110|Gerookt spek|− Garnering; + Smaakaccent, Krokantgever, Vulling; Smaakopbouwer behouden; alt Gerookte spekblokjes, Gerookt buikspek. Sarmale alternatief.|
|111|Gerookte makreel|+ Maaltijdbasis; Smaakaccent behouden.|
|112|Gevogelte|Categorie behouden; geen functies.|
|113|Gierst|− Bijgerecht; Maaltijdbasis behouden; alt Millet.|
|114|Gist|Rijsmiddel behouden; alt Gedroogde gist, Instantgist, Bakkersgist.|
|115|Glasnoedel|Blijft ingrediënt; − Maaltijdbasis, + Vulling; alt Glasnoedels; Pastilla gekoppeld; Mungbonenglasnoedel blijft subtype, Sapasui gekoppeld.|
|116|Gochujang|Bereidingssmaakmakers behouden; + Sausbasis, geen Smaakaccent; Pittigheidsgever en Umamigever behouden; alt Koreaanse gefermenteerde chilipasta. Sausbasis pittig bestaat niet in v31/v32.|
|117|Granaatappel|− Zuurgever, + Smaakaccent; Garnering behouden; alt Granaatappelpitjes, Granaatappelpitten.|
|118|Granaatappelmelasse|+ Smaakopbouwer; Zuurgever behouden; alt Granaatappelsiroop, Nar ekşisi, Rob-e anar, Dibs rumman; scopeNote onderscheid grenadine.|
|119|Groene asperge|+ Bijgerecht; alt Groene asperges verwijderd op verzoek.|
|120|Groene bakbanaan|+ Bijgerecht; Maaltijdbasis, Verdikkingsmiddel behouden; alt Onrijpe bakbanaan; zes gemiste koppelingen toegevoegd (Calulu, Fish & Vegetable Curry Soup, Katogo, Mofongo, Tacacho, Umu).|

