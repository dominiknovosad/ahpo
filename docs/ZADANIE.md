# Zadanie: aplikácia UHPO

Zdroje: funkčný popis „FD – Mobilná aplikácia UHPO“ (M. Kunc, D. Novosad), kapitola 3.3 bakalárskej práce M. Kunca a prezentácia UHPO.

Označenie: **[Z]** je v zdrojoch, **[N]** je návrh z dema alebo tohto zadania a treba ho potvrdiť.

## 1. Problém
Pri MU sa ľudia dnes zvolávajú SMS správami alebo obvolávaním po jednom. Odosielateľ nevie, kto správu čítal a s kým môže počítať. Aplikácia pošle jednu výzvu všetkým a naživo ukáže, kto príde, či sú vodiči a ktoré sanitky sú pripravené.

## 2. Roly
| Rola | Čo môže |
|---|---|
| Záchranár / vodič / lekár | prijať alebo odmietnuť výzvu, vidieť detail, členov a vozidlá, prepnúť službu [Z] |
| Hlavný záchranár, vedúci stanice, inšpektor | vyhlásiť a ukončiť udalosť, vidieť odpovede, schvaľovať zmeny údajov [Z] |
| Krízový manažér, KOS ZZS | vyhlásiť MU, adresár kontaktov, prehľad účasti [Z] |
| Vrátnica | vidieť stav sanitiek a pripraviť kľúče [Z], označiť kľúče ako pripravené a meniť stav vozidla [N] |
| Správca | zakladať účty a prideľovať roly [Z] |

## 3. Funkcie

### Prihlásenie [Z]
- Bez registrácie, účty zakladá iba správca.
- Telefónne číslo alebo číslo zamestnanca a vygenerované heslo; alebo SMS kód; alebo Microsoft/Google Authenticator.

### Profil a nastavenia [Z]
- Meno, kontakt, oblasť služby, pozícia v IZS.
- Prepínač V službe (ONLINE, zelená) / Mimo služby (OFFLINE, červená).
- Údaje sa nemenia priamo. Používateľ pošle žiadosť, schvaľuje ju nadriadený.
- Notifikácie: tón a hlasitosť, predvolene núdzové.
- Jazyky: slovenčina, angličtina, čeština, poľština, maďarčina, ukrajinčina.
- Voľba navigačnej aplikácie a farebnej schémy.

### Výzva
- Obsahuje čas prijatia, text SMS, hlasovú správu, číslo odosielateľa a miesto [Z].
- Príde v aplikácii, ako SMS a ako hovor. V hovore 1 = prijať, 3 = odmietnuť [Z].
- Kto neodpovie, tomu sa volá znova. Ak nereaguje ani potom, označí sa to odosielateľovi [Z].
- Počet opakovaní a časy nie sú určené. Demo používa skrátené časy, nepreberaj ich.
- Po prijatí sa dá z výjazdu odhlásiť [Z].

### Úrovne udalosti [N]
Zdroj žiada úrovne, ale neurčuje ich. Návrh z dema:
1. Upozornenie: iba aplikácia, ľudia v službe.
2. UHPO: hovor, SMS a aplikácia, ľudia v službe.
3. Kritická: hovor, SMS a aplikácia, aj ľudia mimo služby.

### Stavy člena
`zvoní → volá sa znova → nereaguje`, alebo `prijal`, `odmietol`, `odhlásil sa z výjazdu`; `mimo služby` výzvu nedostal.
Neskorá odpoveď po stave „nereaguje“ je povolená [N].

### Prehľad pre vedúceho
- Počty a zoznam podľa stavu, vodiči sú zreteľne označení [Z].
- Upozornenie, že chýba vodič [Z].
- Kompletné posádky = najmenšie z čísel: prijatí vodiči, prijatí záchranári, pripravené sanitky [N]. Skutočné zloženie posádky (RZP, RLP) treba potvrdiť.
- Ťuknutie na meno ponúkne hovor [Z].

### Vozidlá a vrátnica
- ŠPZ, schopná / neschopná výjazdu a dôvod [Z]. Kľúče pripravené [N].

### Krízový manažér
- Adresár: velenie, zdravotníctvo, tlmočníci vrátane posunkovej reči, psychológovia, UNHCR, náboženská podpora, strava, náhradné ubytovanie, MHD a SAD [Z].
- Jedna výzva všetkým kontaktom, rovnaké stavy ako pri ZZS [Z].

## 4. Dátový model (návrh) [N]
- `profiles`: id, name, employee_no, phone, area, position, is_driver, on_duty, language
- `user_roles`: user_id, role
- `vehicles`: id, plate, ready, reason, keys_ready
- `incidents`: id, kind (zzs/mu), title, place, lat, lng, people_count, level, message, audio_path, created_by, created_at, closed_at
- `incident_recipients`: incident_id, user_id alebo contact_id, status, responded_at, response_channel (app/call)
- `delivery_attempts`: recipient_id, channel (push/sms/call), attempt, status, error, created_at
- `contacts`: id, name, category, phone, available
- `change_requests`: id, user_id, changes, status, decided_by, decided_at
- `audit_log`: kto, čo, kedy

## 5. Etapy
1. **Kostra:** projekt, navigácia, vzhľad, preklady, obrazovky s vymyslenými dátami. Hotové, keď beží na skutočnom telefóne.
2. **Účty a dáta:** prihlásenie, roly, oprávnenia, prepínač služby, posádka a vozidlá.
3. **Jadro:** vyhlásenie udalosti, push notifikácia, prijatie/odmietnutie, živý prehľad. Hotové, keď výzva z jedného telefónu príde na druhý a odpoveď sa vráti.
4. **Pilot:** 5 až 10 ľudí, cvičná udalosť, meranie doručenia a času odpovede.
5. **Hovory a SMS:** voľba 1/3, opakované volanie, evidencia neúspechov.
6. **Rozšírenie:** vrátnica, krízový manažér, žiadosti o zmenu, mapa, štatistiky.

Etapy 1 až 4 sú prvá verzia. Hovory pridať až po odskúšaní jadra.

## 6. Technické riziká
- **iPhone:** prehlušenie tichého režimu vyžaduje povolenie Apple na Critical Alerts. Požiadať čo najskôr.
- **Android:** preveriť kanály notifikácií, režim Nerušiť, obrazovku cez zámok a šetrenie batérie u rôznych výrobcov.
- **Push nie je zaručené doručenie.** Preto má byť aj hovor a SMS a každý pokus sa zapisuje.
- **Expo Go nemusí na push stačiť,** počítať s vývojovým zostavením (development build).
- **Výpadok siete alebo servera:** pred ostrou prevádzkou určiť náhradný postup.

## 7. Otvorené otázky pre autorov
1. Platia tri navrhnuté úrovne a kto smie vyhlásiť kritickú?
2. Koľkokrát a v akých odstupoch volať znova?
3. Aké zloženie má kompletná posádka?
4. Smie aplikácia prehrávať nahrávku tiesňového hovoru, alebo iba hlasovú správu odosielateľa?
5. Kto je prevádzkovateľ údajov, kde majú byť uložené a ako dlho? (GDPR posúdi odborník.)
6. Má byť aplikácia prepojená so systémami KOS ZZS alebo nemocnice?
7. Pilot pre jednu organizáciu, alebo od začiatku pre viaceré?
