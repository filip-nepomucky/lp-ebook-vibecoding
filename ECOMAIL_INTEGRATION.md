# 🚀 Ecomail Integrace - Rychlý Start

## ✅ Co je hotové:

1. ✅ **Vercel serverless funkce** (`/api/subscribe.js`)
   - Přijímá formulářová data
   - Validuje vstupy
   - Komunikuje s Ecomail API
   - Přidává kontakty do seznamu

2. ✅ **Frontend JavaScript** aktualizován
   - Volá `/api/subscribe` endpoint
   - Trackuje úspěšné odeslání v GA4 a Meta Pixel
   - Zobrazuje success/error zprávy

3. ✅ **Environment variables** připraveny
   - API klíč: `63346573767bf63346573767c2`
   - List ID: `1`

4. ✅ **Automatické přidávání do Ecomailu:**
   - Jméno a příjmení (rozdělené)
   - E-mail
   - Custom fields: `EBOOK`, `DATUM_STAZENI`
   - Tags: `ebook`, `vibecoding`, `lead`
   - Source: "Landing page - Vibecoding ebook"

## 🎯 Co musíte udělat:

### 1. Nasazení na Vercel (10 minut)

#### A. Nahrajte projekt na GitHub

```bash
cd /Users/michalpresse/Downloads/github-repo/Repositories/ebook

# Inicializujte git (pokud ještě není)
git init

# Přidejte všechny soubory
git add .

# Commitněte
git commit -m "Initial commit - Vibecoding landing page with Ecomail"

# Vytvořte repozitář na GitHub a nahrajte
git remote add origin https://github.com/VASE_JMENO/ebook-vibecoding.git
git branch -M main
git push -u origin main
```

#### B. Nasaďte na Vercel

1. Přejděte na [Vercel.com](https://vercel.com/)
2. Klikněte na **"New Project"**
3. **Importujte GitHub repozitář**
4. **DŮLEŽITÉ:** Před deploym přejděte do **Environment Variables**
5. Přidejte tyto 2 proměnné:

```
Name: ECOMAIL_API_KEY
Value: 63346573767bf63346573767c2

Name: ECOMAIL_LIST_ID
Value: 1
```

6. Klikněte na **Deploy**
7. Počkejte 30-60 sekund
8. Hotovo! 🎉

### 2. Nastavte automatizaci v Ecomailu (5 minut)

V Ecomailu vytvořte **Pipeline (Automatizaci)**:

#### Krok 1: Vytvoření Pipeline
1. V Ecomailu přejděte na **Automatizace** → **Vytvořit novou**
2. Pojmenujte: "Odeslání e-booku Vibecoding"

#### Krok 2: Trigger
- **Typ**: Přidání kontaktu do seznamu
- **Seznam**: Vyberte seznam #1
- **Podmínka**: Tag obsahuje "vibecoding"

#### Krok 3: Akce - Email
1. **Předmět**: "Váš e-book Vibecoding v praxi je připraven!"
2. **Obsah**:

```html
Dobrý den *|NAME|*,

děkujeme za váš zájem o e-book "Vibecoding v praxi".

📥 Stáhněte si e-book zde:
[Zde vložte odkaz na PDF nebo Google Drive/Dropbox link]

V e-booku se dozvíte:
• Jak pomocí Claude Code spustit web za hodinu
• Praktický krok za krokem průvodce
• Tipy a triky pro efektivní práci

Hodně zdaru při tvorbě!

Tým Nifty Minds
www.niftyminds.cz
```

3. **Odeslat**: Okamžitě

#### Krok 4: Aktivujte Pipeline
Klikněte na **Aktivovat**

### 3. Testování (2 minuty)

1. Otevřete vaši landing page na Vercelu
2. Vyplňte formulář (použijte svůj testovací e-mail)
3. Zkontrolujte:
   - ✅ Kontakt se přidal do Ecomailu (Seznam #1)
   - ✅ Má správné tags: ebook, vibecoding, lead
   - ✅ Má custom fields vyplněné
   - ✅ Automatizace se spustila
   - ✅ E-mail s e-bookem dorazil

## 📊 Tracking

Landing page automaticky trackuje:

### Google Analytics 4:
- Page views
- Form submissions (Lead events)
- Form field interactions
- Scroll depth
- Time on page

### Meta Pixel:
- PageView
- Lead (při odeslání formuláře)

**Nezapomeňte nastavit GA_MEASUREMENT_ID a META_PIXEL_ID v `index.html`!**

## 🔧 Lokální testování (volitelné)

Pokud chcete testovat lokálně před nasazením:

```bash
# 1. Nainstalujte Vercel CLI
npm i -g vercel

# 2. Přejděte do složky projektu
cd /Users/michalpresse/Downloads/github-repo/Repositories/ebook

# 3. Nastavte environment variables
vercel env add ECOMAIL_API_KEY
# Zadejte: 63346573767bf63346573767c2

vercel env add ECOMAIL_LIST_ID
# Zadejte: 1

# 4. Spusťte lokální dev server
vercel dev

# 5. Otevřete http://localhost:3000
```

## 📝 Custom fields v Ecomailu

Pokud chcete přidat více custom fields, upravte soubor `/api/subscribe.js`:

```javascript
custom_fields: {
    'EBOOK': 'Vibecoding v praxi',
    'DATUM_STAZENI': new Date().toISOString().split('T')[0],
    'VLASTNI_POLE': 'hodnota',  // Přidejte své
    'DALSI_POLE': 'další hodnota'
}
```

**DŮLEŽITÉ:** Custom field names musí být **UPPERCASE** (velká písmena)!

## 🆘 Troubleshooting

### Formulář nefunguje
- ✅ Zkontrolujte konzoli (F12) pro error zprávy
- ✅ Ověřte, že environment variables jsou nastavené ve Vercelu
- ✅ Zkontrolujte Vercel logs: Dashboard → Functions → Logs

### Kontakt se nepřidal do Ecomailu
- ✅ Zkontrolujte API klíč a List ID
- ✅ Ověřte, že seznam s ID=1 existuje v Ecomailu
- ✅ Podívejte se do Vercel logs na error zprávy

### Automatizace se nespustila
- ✅ Zkontrolujte, že Pipeline je **aktivní**
- ✅ Ověřte trigger podmínky
- ✅ Zkontrolujte, že kontakt má správný tag "vibecoding"

## 📞 Kontakt

Pokud máte jakékoliv problémy:
- 📧 hello@niftyminds.cz
- 🌐 www.niftyminds.cz
- 📱 @niftyminds.cz

---

**Vše je připravené! Stačí nasadit na Vercel a máte funkční landing page s Ecomail integrací! 🚀**