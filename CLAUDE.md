# UHPO – mobilná aplikácia

Aplikácia na zvolávanie záchranárov pri udalosti s hromadným postihnutím osôb (UHPO) a mimoriadnej udalosti (MU). Android aj iPhone z jedného kódu.

## Najprv si prečítaj
- `docs/ZADANIE.md`: funkcie, pravidlá správania, dátový model, etapy, otvorené otázky.
- `docs/uhpo-demo.html`: klikateľné demo. Je vzorom pre obrazovky, texty, preklady (objekt `T`) a logiku stavov (`stat`, `ringing`). Je to simulácia, nie základ kódu.
- `docs/navrhy/`: pôvodné návrhy obrazoviek od autorov.

Ak si demo a zadanie odporujú, platí zadanie. Ak niečo chýba, opýtaj sa.

## Technológie
- React Native + Expo + TypeScript (strict), Expo Router. Aplikácia patrí do priečinka `app/`.
- Backend: Supabase (Postgres, Auth, Realtime, Edge Functions) v priečinku `supabase/`. Je to odporúčanie pre prototyp, pred ostrou prevádzkou ho treba znova posúdiť.
- Hovory a SMS: poskytovateľ ešte nie je vybraný. Drž ho za rozhraním, aby sa dal vymeniť.
- Vývoj beží na Windowse. iOS sa zostavuje cez EAS Build v cloude.
- Verzie knižníc a postupy over v aktuálnej dokumentácii, nespoliehaj sa na pamäť.

## Pravidlá
- Používateľ nemusí byť skúsený programátor. Komunikuj po slovensky, vysvetľuj stručne a príkazy dávaj pre PowerShell.
- Pracuj po etapách zo zadania. Po každej ukáž, ako si výsledok spustiť na telefóne, a počkaj na potvrdenie.
- Oprávnenia vynucuj na serveri (RLS), nie iba skrytím tlačidla.
- Kľúče a heslá nikdy do kódu ani do gitu. Používaj `.env` a priprav `.env.example`.
- Vo vývoji iba vymyslené osoby a čísla. Nikdy neposielaj SMS ani nevolaj na skutočné čísla bez výslovného súhlasu používateľa. Nikdy nevolaj na 112, 150, 155 ani 158.
- Neúspešné doručenie výzvy sa nesmie stratiť potichu: zapíš ho a ukáž vedúcemu.
- Texty rozhrania iba cez preklady, predvolená je slovenčina.
- Logiku stavov výzvy a počítania posádok pokry testami.
- Ovládanie musí fungovať v strese: veľké tlačidlá, vysoký kontrast, stav nikdy iba farbou.
- Účty, platené služby a zverejnenie v obchodoch rieši používateľ. Vopred povedz, čo to stojí.
