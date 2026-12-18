# PWA checkpoint v1.0

Päiväys: 18.12.2026. Tehtävä: STEMA & ME PWA & INSTALLATION FINAL ACCEPTANCE.

## Tilanne

Korjaukset on tallennettu GitHubiin, kolme luonnos-PR:ää avattu. Paikallinen tekninen varmennus läpäisty. Lopullinen hyväksyntä avoin, koska korjattuja versioita ei julkaistu pilveen ja fyysiset Android- ja iPad-testit puuttuvat.

Ei tuotanto- tai perhejulkaisumuutoksia, päähaarayhdistämisiä, DNS-muutoksia, Access-muutoksia, uusia Cloudflare-projekteja, maksullisia palveluja tai Claude-käyttöä.

## GitHub on jatkamisen ensisijainen lähde

Yhteinen kehityshaara: `chatgpt/pwa-final-acceptance-v1`.

| Repositorio | Testatun koodin commit | PR | Lähtöcommit |
| --- | --- | --- | --- |
| johannesmikael/Matopeli | 63b42e5e14ec23adbcf2e9bf6ef3d47102e1c70a | https://github.com/johannesmikael/Matopeli/pull/1 | d26af0bd2f020a367e0f007ada008e0d0d960f71 |
| johannesmikael/guitar-studio-academy | 240959daa8ef937df923dda69072e2232c736c89 | https://github.com/johannesmikael/guitar-studio-academy/pull/2 | f470cabc0d8f8556520753ae873f4016f18b4dbb |
| johannesmikael/piano-studio-academy | 36db911abff1d8a7aad1c44519c4f161681be159 | https://github.com/johannesmikael/piano-studio-academy/pull/2 | aaacf035a489437dad9ebea0f8db26bfff2c38cb |

Dokumentaatiocommitit voivat olla näiden jälkeen. Lue haaran ajantasainen kärki. Älä siirrä sitä taaksepäin. Älä yhdistä PR:iä ilman omistajan hyväksyntää.

Kitaran aiempi f470cabc on säilytetty sellaisenaan historian osana. Pianossa ei saa jatkaa vanhasta eb4e026-brändihaarasta. Se on 29 commitia uusinta kehitystä jäljessä, ja sen sisältö sisältyy jo aaacf035:een.

## Aktiiviset julkaisut ja palautuspisteet

- MOKIA: https://johannesmikael.github.io/Matopeli/, vanha main d26af0bd. GitHub Pages -workflow laukeaa main-pushista, ei tästä kehityshaarasta. MOKIAa ei löytynyt tarkastetusta Cloudflare-tilistä. Puhelimen nykyisen kuvakkeen tarkka kohde on fyysisen testin asia.
- Guitar: https://mati-me-family-test.mm-academy-43b965.workers.dev/, 0.15.1-rc.1, commit 3f815a8, Worker 2129ebfa, 4.12.2026, 100 %.
- Piano: https://mati-me-piano-family-test.mm-academy-43b965.workers.dev/, 0.1.5-rc.1, commit 2588654aca226188cfa98f9a4bc5da41d309f1c9, Worker 03363247-71b4-4734-b0a8-d23235ec2bfa, 11.12.2026, 100 %.

Julkaisut luettiin Cloudflare Dashboardista. Ei API-muutoksia.

## Valmis näyttö

- Manifesti- ja PNG-validointi kaikille kolmelle, validatorit `.agents/pwa/check-assets.cjs` repositorioissa.
- Lint, TypeScript, build ja lukitut riippuvuudet molemmille musiikkisovelluksille.
- Guitar 161 ja Piano 215 yksikkötestiä.
- Guitar 135 ja Piano 379 olemassa olevien Chromium-porttien tarkistusta. Guitar axe löysi aluksi kaksi globaalia nimivirhettä. Korjaus on commitissa 240959da ja uusintatulos tiedostossa guitar-offline-a11y-final.log.
- Lisäksi Pianon child-retest läpäisi 68 Chromium-tarkistusta pysty- ja vaakasuunnassa. Ensimmäisen käynnistyksen puuttuva outDir korjattiin testiajuriin.
- Uusi PWA-sarja: MOKIA 16, Guitar 22 ja Piano 22 hyväksyttyä tarkistusryhmää Chromiumissa, Firefoxissa ja WebKitissä.
- Kaikkien kolmen todellinen kahden version päivitystesti kolmessa moottorissa. Profiilit, suoritusmerkinnät, historia tai ennätykset ja ääniasetus säilyivät. MOKIA ei poistanut piano-pages-välimuistia.
- LocalStorage- ja IndexedDB-koetiedot säilyivät workerin uudelleenaktivoinnissa. Musiikkisovellusten kuvat ja tallennustoteutuksen lähdetiedostot ovat tavuidenttiset lähtöön.
- Credential-manifestin puutteen kontrolloitu Chromium-toisto ja korjauksen verifiointi.
- Kirjautumattoman etäympäristön HTTP-tarkistukset. Musiikkisovelluksissa kaikki 16 tarkistettua polkua palauttivat 302 / text/html. Ne eivät todista kirjautuneen toimituksen toimivuutta.

## Todelliset esteet ja seuraavat toimet

1. Cloudflare API -valtuutus puuttuu työympäristöstä. Lukupyyntö palautti Missing X-Auth-Key, X-Auth-Email or Authorization headers. Uutta pilvitestijulkaisua ei voitu tehdä nykyisillä valtuuksilla. Dashboard-istunto ei ole julkaisuskriptin API-valtuutus.
2. Molemmat nykyiset deploy.sh-skriptit kohdistuvat olemassa olevaan perhe-Workeriin. Älä aja niitä uuden eristetyn ympäristön oletuksella. Julkaise hyväksytyn valtuutuksen saavuttua ensin erilliseen suojattuun testikohteeseen, tarkista Access ennen sisältöä ja pidä nykyiset julkaisut ennallaan.
3. Varmenna korjatun suojatun testikohteen manifesti, sw.js ja kuvat kirjautuneena. Tarkista status, MIME ja tavut. Erota kirjautumisen HTML ja oikea tiedosto.
4. Tee raportin fyysiset Android Chrome-, Android Firefox- ja iPad Safari -testit. Erityisesti logo, asennustyyppi, osoiterivittömyys, Access-kirjautuminen, offline-käynnistys ja tiedot päivityksen jälkeen.
5. Tuotanto tai nykyisen perhejulkaisun päivitys ja PR-yhdistämiset tarvitsevat omistajan erillisen hyväksynnän. Tämä toimeksianto ei anna sitä.

Älä vaihda sovellusten origineja tai manifestin id:tä. Älä muuta tallennusavaimia tai tyhjennä localStoragea/IndexedDB:tä. Älä poista vanhoja asennuksia tai sivustotietoja kuvakekorjauksena. Eri selainten tiedot eivät siirry automaattisesti.

## Työkansio ja testien jatkaminen

Työkansio tässä istunnossa: `/workspace/scratch/044e01456387`.

- Repositoriokohtaiset lähdekopiot: Matopeli, guitar-studio-academy ja piano-studio-academy.
- Musiikkisovellusten paikalliset .git-historiat ovat GitHubista luettujen lähteiden tarkistussnapshotteja. **Älä pushaa niiden snapshot-historiaa GitHubiin.** Etäcommitit tehtiin GitHubin Git Data -rajapinnalla alkuperäisten commitien lapsiksi. Jatkossa kloonaa oikea etähistoria tai käytä samoja GitHub-työkaluja.
- `baseline/guitar` ja `baseline/piano` ovat päivitystestien lähtörakennukset, eivät uudet kehityshaarat.
- `evidence` sisältää testilokit ja JSON-tulokset. `tooling` sisältää ympäristökohtaiset testiajurit, HTTP-verkkokatkosportin, autentikoidun manifestin toiston ja päivitystestit. Ne toimitetaan myös todistepaketissa.
- Selainpaketit: Playwright 1.57.0 -ympäristö, Chromium 158.0.8127.0 paketista @sparticuz/chromium, Firefox 144.0.2 ja WebKit 26.0. Fyysisiä mobiiliselaimia ei testattu.
- Chromiumin oletuslataus epäonnistui, joten käytettiin npm-rekisterin Chromium-pakettia. WebKitin puuttuvat kirjastot ladattiin Debianin virallisesta pakettivarastosta paikalliseen tooling/webkit-libs-kansioon. Järjestelmäasennusta tai maksullista selainpalvelua ei käytetty.
- Wrangler tarvitsi tässä executorissa loopback-verkkoliittymän luetteloinnin sovituksen, koska os.networkInterfaces epäonnistui. Sovitus on vain paikallisessa testiajurissa. Sovellusten koodia tai pilvijulkaisua ei muutettu sen vuoksi.
- Riippuvuudet palautettiin molempiin sovelluksiin bun install --frozen-lockfile -komennolla ennen varmennusta. Pakettien versioita tai lukitustiedostoja ei muutettu GitHubissa.
- Älä toista kaikkia läpäistyjä testejä ilman lähdekoodin muutosta. Seuraava lisäarvo on kirjautunut pilvitesti ja fyysiset laitteet.

Julkaisu- ja palautusmenettely sekä asennusohjeet ovat tiedostossa PWA_FINAL_ACCEPTANCE_REPORT.md.
