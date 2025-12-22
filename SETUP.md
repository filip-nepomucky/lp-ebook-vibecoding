# Vibecoding Landing Page - Návod k použití

Landing page pro stahování e-booku o vibecodingu s integrací Google Analytics a Meta Pixel.

## 📋 Obsah

- [Instalace](#instalace)
- [Konfigurace tracking](#konfigurace-tracking)
- [Nastavení e-mailů](#nastavení-e-mailů)
- [Struktura souborů](#struktura-souborů)
- [Nasazení](#nasazení)

## 🚀 Instalace

1. Všechny soubory jsou připravené k použití
2. Stačí je nahrát na web hosting nebo použít službu jako Vercel/Netlify

## 📊 Konfigurace tracking

### Google Analytics 4

1. Vytvořte si účet na [Google Analytics](https://analytics.google.com/)
2. Vytvořte novou property (Web)
3. Zkopírujte své **Measurement ID** (formát: `G-XXXXXXXXXX`)
4. V souboru `index.html` nahraďte `GA_MEASUREMENT_ID` svým skutečným ID na **2 místech**:

```html
<!-- Řádek 9 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>

<!-- Řádek 14 -->
gtag('config', 'G-XXXXXXXXXX');
```

### Meta Pixel (Facebook)

1. Přejděte do [Meta Business Suite](https://business.facebook.com/)
2. V nabídce Events Manager vytvořte nový Pixel
3. Zkopírujte své **Pixel ID** (číselný kód)
4. V souboru `index.html` nahraďte `YOUR_PIXEL_ID` svým skutečným ID na **2 místech**:

```html
<!-- Řádek 27 -->
fbq('init', 'YOUR_PIXEL_ID');

<!-- Řádek 32 -->
src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/>
```

## 📧 Nastavení Ecomail integrace

Landing page je integrována s **Ecomail** pro automatické přidávání kontaktů do vašeho e-mail marketingu.

### Jak to funguje:

1. Uživatel vyplní formulář na landing page
2. Data se pošlou na Vercel serverless funkci (`/api/subscribe`)
3. Funkce přidá kontakt do Ecomailu
4. Ecomail může automaticky spustit automatizaci (např. poslání e-booku)

### Konfigurace (5 minut):

#### 1. Získejte API klíč z Ecomailu

1. Přihlaste se do [Ecomail.cz](https://ecomail.cz/)
2. Přejděte na **Spravovat účet** → **Pro vývojáře**
3. Zkopírujte **API klíč**

#### 2. Zjistěte ID seznamu

1. V Ecomailu přejděte na **Seznamy**
2. Otevřete seznam, kam chcete přidávat kontakty
3. ID seznamu najdete v URL: `https://app.ecomail.cz/lists/{ID_SEZNAMU}/...`

#### 3. Nastavte environment variables ve Vercelu

**Při nasazování na Vercel:**

1. Nahrajte projekt na GitHub
2. Importujte projekt do Vercelu
3. Před deploym přejděte do **Environment Variables**
4. Přidejte tyto proměnné:

```
ECOMAIL_API_KEY = váš_api_klíč
ECOMAIL_LIST_ID = číslo_seznamu
```

**Pro lokální vývoj:**

1. Zkopírujte `.env.example` na `.env`:
```bash
cp .env.example .env
```

2. Vyplňte hodnoty v `.env`:
```
ECOMAIL_API_KEY=váš_api_klíč_zde
ECOMAIL_LIST_ID=číslo_seznamu_zde
```

### Co se automaticky přidá do Ecomailu:

✅ **Jméno a příjmení** - rozděleno na name a surname
✅ **E-mail**
✅ **Custom fields:**
  - `EBOOK` = "Vibecoding v praxi"
  - `DATUM_STAZENI` = datum přihlášení
✅ **Tags:** ebook, vibecoding, lead
✅ **Source:** "Landing page - Vibecoding ebook"

### Automatické odesílání e-booku:

V Ecomailu si vytvořte **automatizaci** (Pipeline):

1. **Trigger**: Přidání kontaktu do seznamu
2. **Podmínka**: Tag obsahuje "vibecoding"
3. **Akce**: Poslat e-mail s odkazem na e-book

Automatizace se spustí automaticky díky `trigger_autoresponders: true`

### Testování:

1. Nasaďte na Vercel s environment variables
2. Otevřete landing page
3. Vyplňte formulář
4. Zkontrolujte, že kontakt se přidal do Ecomailu
5. Zkontrolujte, že se spustila automatizace

## 📁 Struktura souborů

```
ebook/
├── index.html              # Hlavní HTML stránka
├── styles.css              # Styly (černé pozadí, zelená barva)
├── script.js               # JavaScript (formulář + tracking)
├── SETUP.md               # Tento soubor
├── vercel.json            # Vercel konfigurace
├── .env.example           # Příklad environment variables
├── .gitignore             # Git ignore soubor
├── api/
│   └── subscribe.js       # Vercel serverless funkce pro Ecomail
├── src/
│   ├── ebook/
│   │   └── ebook_vibecoding.pdf
│   └── logos/
│       ├── logo-Nifty-Minds-RGB-G.png
│       └── logo-Nifty-Minds-RGB-B 2.png
└── vibecoding-background.html  # Alternativní pozadí
```

## 🎨 Design

Landing page je navržená v souladu s e-bookem:
- **Černé pozadí** (#000000)
- **Zelená barva** (#D5FE9D) - hlavní akcent
- **Červená barva** (#FF4444) - pro nadpisy
- **Kódové pozadí** - jemný overlay s kódem
- **Pixel art postavičky** - animované SVG
- **Responzivní design** - funguje na mobilu i desktopu

## 🚀 Nasazení

### Vercel (DOPORUČENO)

1. Nahrajte projekt na GitHub
2. Přejděte na [Vercel.com](https://vercel.com/)
3. Klikněte na "Import Project"
4. Vyberte váš GitHub repozitář
5. Klikněte na "Deploy"

**Hotovo!** Váš web je online během 30 sekund.

### Netlify

1. Přetáhněte složku na [Netlify Drop](https://app.netlify.com/drop)
2. Nebo propojte GitHub repozitář

### Klasický hosting

1. Nahrajte všechny soubory přes FTP
2. Ujistěte se, že `index.html` je v root složce

## 📈 Měřené metriky

Landing page automaticky trackuje:

### Google Analytics:
- ✅ Zobrazení stránky
- ✅ Vygenerované leady (odeslané formuláře)
- ✅ Interakce s formulářovými poli
- ✅ Hloubka scrollování (25%, 50%, 75%, 100%)
- ✅ Čas strávený na stránce (30s, 1min, 2min, 5min)
- ✅ Kliky na odchozí odkazy

### Meta Pixel:
- ✅ PageView
- ✅ Lead (při odeslání formuláře)

### Data Layer:
Všechna data jsou také dostupná v `window.dataLayer` pro další analýzu

## 🔒 GDPR a ochrana dat

Landing page obsahuje:
- ✅ Checkbox pro souhlas se zpracováním dat
- ✅ Informace o zasílání obchodních sdělení
- ✅ Formulář vyžaduje explicitní souhlas

**Doporučení:**
- Přidejte odkaz na stránku s ochranou osobních údajů
- Ujistěte se, že máte zpracování dat v souladu s GDPR

## 🛠️ Přizpůsobení

### Změna barev

V souboru `styles.css` upravte CSS proměnné:

```css
:root {
    --color-black: #000000;
    --color-green: #D5FE9D;
    --color-red: #FF4444;
    --color-purple: #9D7FFF;
    --color-white: #FFFFFF;
}
```

### Změna textů

Všechny texty najdete přímo v `index.html` - stačí upravit.

### Změna loga

Nahraďte soubor v `src/logos/` a případně upravte cestu v HTML.

## ❓ Časté problémy

### Formulář nefunguje
- ✅ Zkontrolujte konzoli v prohlížeči (F12)
- ✅ Ujistěte se, že máte správně nastavený FormSubmit e-mail
- ✅ Zkontrolujte, že jste potvrdili e-mail u FormSubmit (první odeslání)

### Analytics netrackuje
- ✅ Zkontrolujte, že jste nahradili `GA_MEASUREMENT_ID` svým skutečným ID
- ✅ Počkejte 24-48 hodin na první data v GA4
- ✅ Použijte [GA Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) pro kontrolu

### Meta Pixel netrackuje
- ✅ Zkontrolujte, že jste nahradili `YOUR_PIXEL_ID`
- ✅ Použijte [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) pro kontrolu

## 📞 Podpora

Pokud potřebujete pomoct:
- 📧 E-mail: hello@niftyminds.cz
- 🌐 Web: www.niftyminds.cz
- 📱 Instagram: @niftyminds.cz

## 📝 Licence

© 2024 Nifty Minds. Všechna práva vyhrazena.