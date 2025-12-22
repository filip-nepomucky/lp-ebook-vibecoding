# Interaktivní průvodce - Vibecoding v praxi

Kompletní interaktivní HTML průvodce, který rozšiřuje obsah PDF e-booku o praktické příklady, code snippety a interaktivní prvky.

## 📁 Soubory

- **prirucka.html** - Hlavní HTML soubor s kompletním obsahem
- **prirucka.css** - Styly konzistentní s landing page designem
- **prirucka.js** - Interaktivní JavaScript funkce

## ✨ Hlavní funkce

### 1. Responzivní design
- ✅ Desktop: Sticky sidebar navigace
- ✅ Mobile: Floating bottom navigation
- ✅ Optimalizováno pro všechny breakpointy (1024px, 768px, 480px)

### 2. Progress tracking
- ✅ Scroll progress bar (top of page)
- ✅ Percentage indicator v navigaci
- ✅ Persistence pomocí localStorage

### 3. Interaktivní checklist
- ✅ Checkboxy v každé sekci
- ✅ Automatické ukládání progressu
- ✅ Vizuální feedback při zaškrtnutí

### 4. Code blocks
- ✅ Syntax highlighting (Prism.js)
- ✅ Copy buttons pro každý code block
- ✅ Vizuální feedback po zkopírování

### 5. Timeline vizualizace
- ✅ Horizontální timeline na desktopu
- ✅ Vertikální timeline na mobilu
- ✅ Interaktivní hover efekty

### 6. Navigace
- ✅ Sticky sidebar (desktop)
- ✅ Floating bottom bar (mobile)
- ✅ Scroll spy - automatické zvýraznění aktivní sekce
- ✅ Keyboard shortcuts (← → pro navigaci, Esc pro scroll to top)

### 7. SEO optimalizace
- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags
- ✅ Schema.org structured data (HowTo)
- ✅ Semantic HTML

## 🎨 Design System

Design konzistentní s landing page:

```css
--color-black: #000000;    /* Pozadí */
--color-green: #D5FE9D;    /* Primární akcent */
--color-red: #FF4444;      /* Sekundární akcent */
--color-gray: #888888;     /* Text */
```

## 📱 Responzivita

### Desktop (>768px)
- Sticky sidebar navigace vlevo
- Content s max-width 1200px
- 2-column grids pro srovnání/koncepty

### Tablet (768px-1024px)
- Zmenšená navigace
- Single column grids
- Optimalizované font sizes

### Mobile (<768px)
- Hidden sidebar
- Floating bottom navigation
- Vertikální timeline
- Single column layout
- Touch-optimized buttons (48x48px)

## 🔧 Technologie

- **Vanilla HTML/CSS/JavaScript** - bez frameworků
- **Prism.js** - syntax highlighting
- **LocalStorage API** - progress persistence
- **Intersection Observer API** - scroll tracking
- **Schema.org** - structured data

## 🚀 Deployment

1. Soubory jsou připravené pro Vercel deployment
2. Automaticky fungují s existujícím projektem
3. Všechny assety (favicon, logo, og-image) jsou referencované

## 📊 Analytics

JavaScript trackuje následující události (pokud je Google Analytics přítomné):

- `section_view` - Zobrazení sekce
- `item_checked` - Zaškrtnutí checklist položky
- `copy` - Zkopírování code snippetu
- `guide_completed` - Dokončení celého průvodce (100%)

## 🎯 Obsah (8 sekcí)

1. **Úvod** - Co je vibecoding, proč Claude Code
2. **GitHub Setup** - Registrace, základní koncepty, bezpečnost
3. **Vercel Setup** - Registrace, propojení, workflow
4. **Vibecoding** - Mindset, prompty, zlatá pravidla
5. **Úpravy** - Iterace, checklist, prioritizace
6. **Deploy** - Git workflow, Vercel import, vlastní doména
7. **Kontrola** - Testing checklist, nástroje
8. **Závěr** - Takeaways, další kroky, zdroje

## 💡 Interaktivní prvky

### Code examples s copy buttons
Každý code block má tlačítko pro rychlé zkopírování do clipboard.

### Progress persistence
Všechny zaškrtnuté checkboxy se ukládají do localStorage a obnovují při další návštěvě.

### Keyboard shortcuts
- `←` / `→` - Navigace mezi sekcemi
- `Esc` - Scroll na začátek
- Console command: `resetProgress()` - Reset celého progressu

## 🔍 SEO Features

### Meta Tags
- Title, Description, Keywords
- Open Graph (Facebook, LinkedIn)
- Canonical URL

### Structured Data
Schema.org HowTo markup s:
- 8 kroků (steps)
- Čas dokončení (1 hodina)
- Potřebné nástroje (Claude Code, GitHub, Vercel)
- Author & Publisher info

## 📈 Performance

CSS optimalizace:
- Critical CSS inline (ne)
- Async loading pro Prism.js
- Minimal dependencies
- Optimized animations s `prefers-reduced-motion`

## 🎓 Přístupnost

- ✅ Semantic HTML (nav, main, section, article)
- ✅ ARIA labels kde potřeba
- ✅ Keyboard navigation
- ✅ Focus states
- ✅ High contrast ratios
- ✅ Respects `prefers-reduced-motion`

## 📞 Support

Pro otázky nebo feedback:
- 📧 hello@niftyminds.cz
- 🌐 www.niftyminds.cz
- 📱 Instagram: @niftyminds.cz

---

**Vytvořeno pomocí vibecoding** ✨
