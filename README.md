# UHPO

Mobilná aplikácia na zvolávanie záchranárov pri udalosti s hromadným postihnutím osôb (UHPO) a pri mimoriadnej udalosti (MU). Pre Android a iPhone z jedného kódu.

Dnes sa ľudia zvolávajú SMS správami alebo obvolávaním po jednom a odosielateľ nevie, s kým môže počítať. UHPO pošle jednu výzvu všetkým a vedúcemu naživo ukáže, kto príde, či sú medzi nimi vodiči a koľko posádok je kompletných.

> [!WARNING]
> **Toto je ukážka, nie systém na ostré použitie.** Beží v jednom telefóne s vymyslenými dátami. Nič neodosiela a nikam nevolá. V tiesni volajte 155 alebo 112.

## Stav projektu

| Etapa | Obsah | Stav |
|---|---|---|
| 1. Kostra | obrazovky, navigácia, preklady, logika výzvy | hotová, čaká na overenie na telefóne |
| 2. Účty a dáta | server, prihlásenie, roly, posádka a vozidlá | nezačatá |
| 3. Jadro | skutočná výzva medzi telefónmi, notifikácie, živý prehľad | nezačatá |
| 4. Pilot | cvičná udalosť s 5 až 10 ľuďmi | nezačatá |
| 5. Hovory a SMS | voľba 1 / 3, opakované volanie | nezačatá |
| 6. Rozšírenie | vrátnica, krízový manažér, mapa, štatistiky | nezačatá |

### Čo si môžete vyskúšať
- **Záchranár:** prepínač služby, prijatie a odmietnutie výzvy, odhlásenie z výjazdu, zoznam členov, spustenie navigácie.
- **Vedúci:** vyhlásenie udalosti v troch úrovniach, prehľad odpovedí, upozornenie na chýbajúceho vodiča, opakované volanie.
- **Nastavenia:** slovenčina, angličtina, čeština, poľština, maďarčina a ukrajinčina; tmavá, svetlá a kontrastná téma.

## Spustenie

Potrebujete [Node.js](https://nodejs.org) 22.13 alebo novší (aktuálna LTS verzia vyhovuje) a Git. Príkazy sú pre PowerShell.

```powershell
git clone https://github.com/dominiknovosad/ahpo.git
cd ahpo\app
npm install
npx expo start
```

**Na počítači:** otvorte <http://localhost:8081/telefon.html>. Aplikácia sa zobrazí v ráme telefónu. Vo VS Code stačí na spustenie servera `Ctrl+Shift+B`.

**Na telefóne:** nainštalujte si Expo Go a naskenujte QR kód z terminálu. Telefón a počítač musia byť na rovnakej Wi-Fi. Na iPhone treba byť prihlásený rovnakým bezplatným účtom Expo v Expo Go aj na počítači (`npx expo login`).

### Ako vyskúšať výzvu
1. Vstúpte ako vedúci a vyhláste udalosť.
2. Do 30 sekúnd ťuknite hore na **Na záchranára**.
3. Výzvu prijmite (1) alebo odmietnite (3).
4. Vráťte sa cez **Na vedúceho** a sledujte, ako pribúdajú odpovede.

## Ako bude fungovať celý systém

![Schéma: telefón vedúceho pošle výzvu na server, ten ju rozošle notifikáciou, SMS a hovorom záchranárom a ich odpovede vráti vedúcemu](docs/schema-systemu.png)

## Vývoj

Expo SDK 58, React Native, TypeScript (strict) a Expo Router. Pre server je navrhnutý Supabase.

Príkazy sa spúšťajú v priečinku `app`:

| Príkaz | Čo robí |
|---|---|
| `npm test` | testy logiky, prekladov a stavu ukážky |
| `npm run typecheck` | kontrola typov |
| `npx expo lint` | kontrola kódu |
| `npx expo-doctor` | kontrola verzií a nastavenia |

```text
app/
  src/app/         obrazovky: zachranar/ a veduci/
  src/components/  spoločné prvky rozhrania
  src/domain/      logika stavov výzvy a počítania posádok
  src/data/        vymyslené dáta
  src/i18n/        preklady
  src/state/       stav ukážky a nastavenia
  public/          rám telefónu na prezeranie v počítači
docs/              zadanie, klikateľné demo, návrhy, schéma
CLAUDE.md          pravidlá projektu pre Claude Code
```

### Pravidlá
- Vo vývoji iba vymyslené osoby a čísla. Nikdy nevolať ani neposielať SMS na skutočné čísla bez súhlasu, nikdy na 112, 150, 155 ani 158.
- Kľúče a heslá nepatria do kódu ani do gitu, iba do `.env`.
- Texty rozhrania iba cez preklady v `src/i18n/translations.ts`.
- Zmeny v logike výzvy a posádok musia mať testy.
- Stav sa nikdy neukazuje iba farbou, vždy aj ikonou a textom.

## Čo treba rozhodnúť

Pravidlá v ukážke sú dočasné. Autori musia potvrdiť najmä úrovne udalosti, počet a odstupy opakovaných volaní, zloženie kompletnej posádky a to, kto bude prevádzkovateľom osobných údajov. Úplný zoznam je v [zadaní](docs/ZADANIE.md#7-otvorené-otázky-pre-autorov).

## Dokumentácia

- [Zadanie](docs/ZADANIE.md): funkcie, roly, dátový model, etapy a riziká
- [Klikateľné demo](docs/uhpo-demo.html): po stiahnutí otvorte v prehliadači
- [Pôvodné návrhy obrazoviek](docs/navrhy)

Aplikácia vychádza z funkčného popisu M. Kunca a D. Novosada a z bakalárskej práce M. Kunca.
