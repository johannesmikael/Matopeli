# STEMA & ME | PWA final acceptance v1.0

Päiväys: 18.12.2026. Omistaja: Johannes-Mikael Mäki.

## Hyväksymispäätös

**Lähdekoodikorjaukset ja paikallinen tekninen varmennus ovat valmiit. Lopullinen hyväksyntä on avoin.** Korjattuja versioita ei ole julkaistu Cloudflareen tai nykyiseen GitHub Pages -osoitteeseen. Kirjautuneen pilviympäristön varmennus sekä fyysiset Android- ja iPad-testit puuttuvat.

Tuotantojulkaisuja, nykyisiä perhejulkaisuja, DNS-asetuksia, Cloudflare-projekteja tai päähaaroja ei muutettu. Uusia maksullisia palveluja ei aktivoitu. Claudea ei käytetty.

## Varmennetut lähteet ja julkaisut

| Sovellus | Kehityksen lähtökohta | Aktiivinen julkaisu 18.12.2026 | Havainto |
| --- | --- | --- | --- |
| MOKIA Snake | `d26af0bd2f020a367e0f007ada008e0d0d960f71`, main | https://johannesmikael.github.io/Matopeli/ | Manifesti, SVG ja service worker palautuvat oikeilla MIME-tyypeillä. Tarkastetun Cloudflare-tilin neljän sovelluksen luettelossa ei ollut MOKIA-projektia. Käyttäjän puhelinkuvakkeen täsmällistä URL-osoitetta ei ole varmennettu. |
| Mati & Me Guitar Academy | `f470cabc0d8f8556520753ae873f4016f18b4dbb`, aiempi PWA-korjaus. Sen pohjalla uusin kehityshaara `aaf0bc1ae13159c99bca08f8bbfb93f91568a5e4` | https://mati-me-family-test.mm-academy-43b965.workers.dev/ | Cloudflare Dashboard: Worker-versio `2129ebfa`, 100 %, julkaistu 4.12.2026 commitista `3f815a8`, sovellus 0.15.1-rc.1. Aiempi PWA-korjaus ei ole tässä julkaisussa. |
| Stella & Me Piano Academy | `aaacf035a489437dad9ebea0f8db26bfff2c38cb`, molemmat uusimmat kehityshaarat | https://mati-me-piano-family-test.mm-academy-43b965.workers.dev/ | Dashboard: `03363247-71b4-4734-b0a8-d23235ec2bfa`, 100 %, 11.12.2026, commit `2588654aca226188cfa98f9a4bc5da41d309f1c9`, sovellus 0.1.5-rc.1. Brändihaara eb4e026 on tämän historian osa, mutta 29 commitia vanhempi. |

Kehityshaarat luettiin GitHub-rajapinnasta. Aktiiviset Worker-versiot luettiin kirjautuneesta Cloudflare Dashboardista. Vanhojen STATUS-tiedostojen julkaisutietoja ei käytetty sellaisenaan nykytilan todisteena.

## Juurisyyt ja korjaukset

### Guitar Academy

1. Aiemmin tehty f470cabc-korjaus ei ole käytössä aktiivisessa Workerissa. Pelkkä GitHub-muutos ei päivitä tätä käsin julkaistua sovellusta.
2. Manifestilinkistä puuttui `crossOrigin: "use-credentials"`. Cloudflare Access suojaa myös manifestia. Ilman evästettä nykyinen etäpalvelu palauttaa manifestipolulle 302-ohjauksen ja HTML-vastauksen. Hallitussa Chromium-kokeessa vastaava puute jätti istuntoevästeen lähettämättä ja aiheutti manifestin syntaksivirheen. Samassa kokeessa korjattu linkki lähetti evästeen ja selain jäsensi manifestin ilman virheitä. Tämä on todennettu mekanismi, ei vielä kirjautuneen Cloudflare-asennuksen päästä päähän -testi.
3. Harmaan W-kuvakkeen tarkkaa alkuperää ei pystytty todentamaan fyysisestä asennuksesta. Manifestin latausvika, julkaisematon korjaus ja mahdollinen kirjautumissivulta luotu pikakuvake ovat perusteltuja selityksiä. Käyttäjän kuvakkeen kohde ja asennustyyppi jäävät varmennettaviksi.
4. Firefoxin osoiterivi ei yksin osoita, että Firefox ei tukisi PWA-asennusta. Se voi tarkoittaa tavallista selainpikakuvaketta, linkin avaamista selaimeen tai siirtymistä kirjautumisen ajaksi sovelluksen scopen ulkopuolelle.

Toteutus käyttää aiempaa korjausta suoraan. Alkuperäiset PNG-logot, Apple-kuvake ja PNG-favicon säilyivät. Lisäksi sivuvälimuisti sai nimen `guitar-pages`, Workbox oman cacheId:n, service workerin poistaminen rajattiin täsmälliseen scriptURL- ja scope-pariin ja rekisteröinti käyttää `updateViaCache: "none"`. Kirjautumiseen tai muuhun eri polkuun ohjautunutta vastausta ei tallenneta offline-sivuksi. Saman oppitunnin sallittu query-ohjaus voidaan edelleen tallentaa puhtaana vastauksena.

Safe area lisättiin. Tietoa-sivun asennusohje piiloutuu standalone-tilassa. Laajemman testin löytämät logolinkin ja kielipainikkeen kaksi saavutettavuusvirhettä korjattiin muuttamatta ulkoasua.

### Piano Academy

Omistajan toimivaksi ilmoittama Android-asennus säilytettiin lähtökohtana. Alkuperäiset logot, oppitunnit ja tallennustoteutus eivät muuttuneet.

Access-suojatun manifestin credential-asetus sekä workerin täsmällinen poistamisrajaus puuttuivat myös tästä lähteestä. Ne korjattiin. Olemassa oleva `piano-pages` säilyi ja Workbox sai oman cacheId:n. Offline-vastauksille lisättiin sama kirjautumisohjausten tarkistus.

Etusivun kahdeksan oppituntinumeron rivi ylitti 393 px:n puhelinnäkymän 24 pikselillä. Rivi saa nyt taittua. iPadin ulkoasua tai oppituntien sisältöä ei suunniteltu uudelleen. Safe area ja asennusohje täydennettiin.

### MOKIA Snake

Manifestissa oli vain SVG-kuvakkeita ja Apple touch icon osoitti SVG:hen. Alkuperäisistä SVG-tiedostoista rasteroitiin 192 x 192 ja 512 x 512 PNG, erillinen 512 x 512 maskable PNG sekä 180 x 180 Apple-kuvake. SVG-logoja ei muutettu eikä uusia logoja suunniteltu.

Vanha activate-käsittelijä poisti kaikki originin muut välimuistit. Korjattu worker poistaa vain oman, asennuksen scopeen sidotun välimuistiperheensä vanhoja versioita. Vanha geneerinen `mokia-snake-v4` jätetään koskemattomaksi. Myös cache-haku ja fetch-käsittely rajattiin omaan sovellukseen. Suojaus kattaa esimerkiksi samalla GitHub Pages -originilla olevat muut sovellukset.

Tunniste `./`, start_url `./`, scope `./`, tallennusavaimet `kaiku-snake-best` ja `kaiku-snake-muted` sekä portrait-orientaatio säilyivät.

## GitHub-toimitus

Kaikissa repositorioissa haara on `chatgpt/pwa-final-acceptance-v1`. Pull requestit ovat luonnoksia. Mitään ei yhdistetty.

| Sovellus | Korjauskoodi | Pull request ja vertailuhaara |
| --- | --- | --- |
| MOKIA | `63b42e5e14ec23adbcf2e9bf6ef3d47102e1c70a` | https://github.com/johannesmikael/Matopeli/pull/1, main |
| Guitar | `240959daa8ef937df923dda69072e2232c736c89`, edellinen PWA-commit `9a5472e3706d99deaee046c0414949c418bf48dd` | https://github.com/johannesmikael/guitar-studio-academy/pull/2, claude/confident-ptolemy-9t3lm0 |
| Piano | `36db911abff1d8a7aad1c44519c4f161681be159` | https://github.com/johannesmikael/piano-studio-academy/pull/2, claude/tender-ride-rv5th4 |

Kitaran PR sisältää myös aiemman f470cabc-korjauksen. Raportti ja tarkistuspiste lisätään erillisellä dokumentaatiocommitilla. Yllä olevat tunnisteet yksilöivät testatun sovelluskoodin.

## Testitulokset

| Tarkistus | MOKIA | Guitar | Piano |
| --- | --- | --- | --- |
| Manifestin ja PNG-tiedostojen automaattinen tarkistus | Läpi | Läpi | Läpi |
| Build | Staattinen sovellus, ei build-vaihetta. JavaScriptin syntaksi tarkistettu. | Läpi, lukittu riippuvuusjoukko | Läpi, lukittu riippuvuusjoukko |
| Lint ja TypeScript | Ei projektissa | Läpi | Läpi |
| Nykyiset yksikkötestit | Ei projektissa | 161 / 161 | 215 / 215 |
| Olemassa olevat Chromium-julkaisuportit | Ei projektissa | 135 tarkistusta, seitsemän sarjaa | 379 tarkistusta, kuusi sarjaa |
| PWA-sarja kolmella selainmoottorilla | 16 / 16 | 22 / 22 | 22 / 22 |
| Todellinen kahden version päivitystesti | Vanha v4 -> korjattu v5, kolme moottoria | f470cabc-lähdepohja -> korjattu build, kolme moottoria | aaacf035-lähdepohja -> korjattu build, kolme moottoria |
| Käyttäjätiedot ja vieras välimuisti | Säilyivät | Säilyivät | Säilyivät |
| Fyysinen Android tai iPad | Ei tehty | Ei tehty | Ei tehty |
| Korjatun version etäjulkaisu | Ei tehty | Ei tehty | Ei tehty |

Selainmoottorit: Chromium 158.0.8127.0, Firefox 144.0.2 ja WebKit 26.0 Linuxissa. Nämä eivät ole fyysinen Android Chrome, Android Firefox tai iPad Safari. Standalone-ohjeen piilottaminen testattiin simuloimalla display-mode. Käyttöjärjestelmän asennusdialogia tai kotinäytön lopullista kuvaketta ei simulaatiolla hyväksytty.

PWA-sarja tarkisti rakennetusta palvelusta manifestin, oikeat PNG-mitat, MIME-tyypit, Apple-kuvakkeen, workerin rekisteröitymisen, scopen, tietojen säilymisen workerin uudelleenaktivoinnissa sekä offline-käynnistyksen. Musiikkisovelluksista testattiin myös asennusohjeen näkyminen selaimessa ja piiloutuminen standalone-tilassa. Näkymäleveydet olivat 393, 820 ja 1180 px.

Varsinaisessa päivitystestissä vanha ja uusi rakennettu sovellus palveltiin saman paikallisen originin kautta. Vanhaan versioon tallennettiin profiili, suoritusmerkintä ja harjoitteluhistoria. Sen jälkeen vaihdettiin uuteen buildiin ja annettiin oikean service workerin päivittyä. Kaikki sovellusten tallennusavaimet ja arvot säilyivät identtisinä kolmessa moottorissa. MOKIAssa testattiin erikseen ennätystä, ääniasetusta ja piano-pages-välimuistin säilymistä.

Lisäksi localStorage- ja IndexedDB-koetiedot säilyivät workerin uudelleenaktivoinnissa. Musiikkisovellusten alkuperäisten kuvakkeiden sekä profiles-, progress- ja history-lähdetiedostojen muuttumattomuus tarkistettiin tavuvertailulla.

WebKitin offline-testissä paikallinen HTTP-välipalvelin katkaisi verkkoyhteydet. Tämä koski myös service workerin verkkopyyntöjä. Playwrightin navigaation estävää route-abort-toimintoa ei käytetty lopullisen offline-tuloksen perusteena. Videot eivät muutu offline-sisällöksi. Nykyiset musiikin offline-portit varmistivat myös harjoittelun ja näyteäänet.

Kitaran ensimmäinen saavutettavuusajo löysi kaksi kaikkialla toistuvaa nimivirhettä. Korjauksen jälkeen kaikki kymmenen axe-sivua sekä offline-portti menivät läpi. Pianon lisätesti child-retest käynnistettiin ensin puutteellisilla komentoriviargumenteilla. Oikeilla argumenteilla suoritetut pysty- ja vaakasuuntaiset uusinta-ajot läpäisivät yhteensä 68 tarkistusta. Tämä lisätesti ei kuulu kuuden julkaisuportin 379 tarkistukseen eikä osoita lapsen oppimistulosta.

## Etäympäristö ja testijulkaisun este

GitHub Pages palautti MOKIAn nykyisen manifestin HTTP 200 / application/manifest+json, workerin 200 / application/javascript ja SVG-logon 200 / image/svg+xml. Käytössä ovat yhä vanhat tiedostot.

Molempien musiikkisovellusten etäosoitteiden `/`, manifesti, sw.js, kolme PNG-kuvaketta, Apple-kuvake ja favicon palauttivat kirjautumattomalle HTTP 302 / text/html. Tämä on Access-suojaus, eikä sitä saa raportoida oikean manifestin tai kuvan onnistuneeksi toimitukseksi. Rakennettuja nykyistä julkaisutapaa vastaavia Worker-paketteja testattiin paikallisesti niiden oman embed_assets.py-paketoinnin jälkeen. Ne palauttivat manifestin ja kuvat oikeina tiedostoina ja oikeilla sisältötyypeillä.

Kirjautuneen etäympäristön tiedostotyyppejä ja asennettavuutta ei ole varmennettu. Cloudflare API palautti puuttuvan Authorization-valtuutuksen virheen. Työympäristössä ei ollut julkaisukelpoista API-tunnistetta. Dashboardin kirjautunutta istuntoa käytettiin vain lukutarkistukseen.

Uutta pilvitestiosoitetta ei luotu. Nykyiset musiikkijulkaisuskriptit kohdistuvat olemassa oleviin perhe-Workereihin, joten niitä ei ajettu eristetyn testijulkaisun oletuksella. Nykyisiä osoitteita, Access-käytäntöjä ja preview-asetuksia ei muutettu. Ei ulkoisia kustannuksia aiheuttavia toimia.

## Fyysisen hyväksynnän tehtävät

Tee seuraavat jokaiselle sovellukselle korjatun suojatun testijulkaisun valmistuttua. Testaa musiikkisovellusten kertakoodikirjautuminen myös uudelleen käynnistetystä kotinäytön sovelluksesta.

1. Android Chrome: oikea logo asennusdialogissa ja kotinäytöllä. Käynnistys kuvakkeesta ilman osoiteriviä. Erota Asenna sovellus tavallisesta pikakuvakkeesta.
2. Android Firefox: tarkista Asenna-vaihtoehto, oikea kuvake ja käynnistystila. Jos selain tarjoaa vain pikakuvakkeen, kirjaa tämä tulokseksi. Älä ilmoita sitä standalone-hyväksynnäksi.
3. iPad Safari: oikea Apple-kuvake, käynnistys kotinäytöltä ilman osoiteriviä, ylä- ja alareunan säätimien saavutettavuus sekä pysty- ja vaakakäyttö nykyisen suunnittelun mukaisesti. MOKIAn portrait-valinta voi rajoittaa orientaatiota käyttöjärjestelmän tuen mukaan.
4. Tallenna oikea harjoittelumerkintä tai ennätys. Sulje sovellus, avaa uudelleen ja varmista tieto.
5. Avaa sovellus verkossa ja odota offline-sisällön valmistumista. Katkaise verkko ja käynnistä kotinäytöltä. Tarkista musiikkisovellusten harjoitus ja ääni.
6. Päivitä testijulkaisu samassa originissa. Varmista aiempien profiilien, historian, suoritusmerkintöjen ja ennätysten säilyminen. Tee myös uudelleenkirjautumiskoe istunnon päätyttyä.

Lopullinen hyväksyntä voidaan kirjata vasta näiden ja kirjautuneen etä-HTTP-varmennuksen jälkeen.

## Asennusohjeet

### Android Chrome

1. Käytä sitä selainta ja täsmälleen sitä osoitetta, jossa nykyiset tiedot ovat. Tee musiikkisovelluksessa oma varmuuskopio ennen selaimen tai asennustavan vaihtamista.
2. Avaa sovelluksen oma osoite, kirjaudu tarvittaessa ja odota sovelluksen etusivua. Älä asenna Cloudflaren kirjautumissivulta, GitHubin sivulta tai upotetusta esikatselusta.
3. Avaa kolmen pisteen valikko. Valitse Asenna sovellus tai Lisää aloitusnäytölle ja sen jälkeen Asenna, jos selain tarjoaa vaihtoehdon. Jos tarjolla on vain pikakuvake, itsenäistä sovellusta ei ole vielä varmennettu.
4. Avaa uusi kuvake kotinäytöltä. Tarkista logo ja osoiterivin puuttuminen.

### Android Firefox

Avaa sama sovellusosoite ja kirjaudu etusivulle. Valitse valikosta Asenna, jos se on saatavilla. Lisää aloitusnäytölle voi luoda vain selainpikakuvakkeen. Firefoxin ja Chromen paikalliset harjoittelutiedot eivät siirry automaattisesti keskenään.

### iPad Safari

Avaa sovellus Safarissa ja kirjaudu etusivulle. Valitse Jaa, Lisää Koti-valikkoon ja Lisää. Pidä Avaa verkkoappina käytössä, jos valinta näytetään. Käynnistä kuvakkeesta ja tarkista logo ja itsenäinen näkymä.

Älä tyhjennä sivuston tietoja tai poista asennetun sovelluksen tietoja kuvakkeen korjaamiseksi. Vanha toimiva asennus kannattaa säilyttää varmuuskopioon ja uuden asennuksen varmennukseen asti. MOKIAn tietojen automaattista siirtämistä eri selaimeen ei ole toteutettu tässä työssä.

## Julkaisu ja palautus

1. Tarkista PR ja sen viimeisin commit. Omistajan erillinen hyväksyntä tarvitaan yhdistämiseen ja nykyisen julkaisun muuttamiseen.
2. Tee ensin erillinen suojattu testijulkaisu sovelluskohtaisella Cloudflare API -valtuutuksella. Varmenna Access ennen sisällön julkaisua. Älä muuta nykyisiä Worker-nimiä tai sovellusten origineja. Uuden testi-originin tiedot eivät ole vanhan asennuksen tiedot.
3. Aja lähdehaarasta lukitut riippuvuudet, lint, TypeScript, yksikkötestit, build, `.agents/pwa/check-assets.cjs` ja olemassa olevat selainportit. Musiikkisovellusten nykyinen `tools/deploy-test/deploy.sh <commit>` tekee julkaisun nykyiseen perhe-Workeriin. Sitä saa käyttää siihen vasta erillisen hyväksynnän jälkeen.
4. Kirjaa julkaisu-ID, tarkka commit, aiempi julkaisu-ID ja Access-suojauksen tila. Varmenna kirjautuneena manifestin ja kaikkien kuvakkeiden 200-vastaukset, sisältötyypit ja tavut. Tarkista, ettei pyydetyn tiedoston tilalla ole HTML:ää. Tarkista sw.js:n JavaScript, scope ja ohjaus sekä kirjautumaton suojaus erikseen.
5. Päivitä hyväksytty versio olemassa olevaan originiin. Säilytä manifestin id ja kaikki tallennusavaimet. Älä yhdistä käyttöön eri originin harjoittelutietoja automaattisesti.
6. Palautuksessa valitse Cloudflare Dashboardista nykyistä muutosta edeltänyt Worker-versio samaan sovellukseen. Tämän työn lähtöpalautuspisteet ovat Guitar `2129ebfa` / `3f815a8` ja Piano `03363247-71b4-4734-b0a8-d23235ec2bfa` / `2588654`. Älä palauta vanhempaan sovellusskeemaan tarpeettomasti. Tee varmuuskopio ennen palautusta.
7. MOKIAn GitHub Pages julkaisee main-haaran pushista. Vasta hyväksytyn yhdistämisen jälkeen tämä tapahtuu. Tarvittaessa tee uusi palautuscommit historiankirjoituksen sijasta. **Älä palauta vanhaa kaikkien originin välimuistien poistavaa service workeria.** Säilytä korjattu välimuistirajaus myös palautuksessa.

Tässä työssä ei suoritettu julkaisu- tai palautustoimenpiteitä pilvessä.

## Lähteet ja todisteet

Ensisijainen tekninen näyttö on GitHub-lähdekoodi, Cloudflare Dashboardin aktiiviset julkaisut ja toimitetun testipaketin raakalogit sekä JSON-tulokset. Päiväyksessä käytetään Europe/Helsinki-aikaa. Testityökalujen omat aikaleimat ovat niiden ympäristön aikaleimoja.

- W3C Web Application Manifest: https://www.w3.org/TR/appmanifest/
- MDN, manifestin tunnistautuminen: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest
- MDN, crossorigin ja use-credentials: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin
- MDN, asennettavuus: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- Cloudflare Access Workersissa: https://developers.cloudflare.com/workers/configuration/cloudflare-access/

Keskeiset todisteet: `manifest-credentials-reproduction.json`, sovelluskohtaiset `*-pwa-browser-results.json`, `*-real-upgrade.json`, `browser-gate-summary.json`, lint-, TypeScript-, build- ja yksikkötestilokit, `live-curl-http.json` sekä `preservation-source-proof.json`. Ensimmäinen urllib-pyyntökierros sai 403-vastauksia. Myöhempi toistettava curl-kierros sai kaikille 16 musiikkisovellusten polulle 302. Aikaisempia 403-vastauksia ei tulkita sovelluksen tiedostotyypeiksi tai asennettavuustuloksiksi.
