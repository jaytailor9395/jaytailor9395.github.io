# JK Store website

Website: https://jaytailor9395.github.io/

Badhi mahiti `data/site.json` ma che. E file badlo etle website jate badlay. Code ma kai adva ni jarur nathi.

## Phone mathi site.json badalvu

1. Phone na browser ma GitHub kholo ane login karo.
2. `jaytailor9395.github.io` repo kholo.
3. `data` folder dabavo, pachhi `site.json` dabavo.
4. Upar pencil (Edit) dabavo. Na dekhay to `...` menu ma **Edit in place** hase.
5. Khali `" "` ni **andar** nu lakhan badlo. `"`, `,` ane `{ }` ne adsho nahi.
6. **Commit changes** dabavo, pachhi fari **Commit changes**.
7. 1 thi 3 minute raah juo. Khulli website potani rite badlai jase, refresh ni jarur nathi.

`"en"` etle English, `"gu"` etle Gujarati lakhan.

## Laal nishan ave to

Repo ma upar **Actions** kholo. Laal nishan valu dabavo, tya kai line ma bhul che e lakhyu hase. Tya sudhi juni sachi website chalu j rahe che. File sudhari ne fari Commit karo.

## Shu kya badalvu

| Shu badalvu che | site.json ma kya |
|---|---|
| Moti line ane lakhan | `home`, `about` |
| Rang | `colors` (jem ke `"#C8321A"`) |
| News | `news` > `items` |
| Photo | `gallery` > `photos` |
| WhatsApp, email, link | `contact` (khali hoy to website par nathi dekhatu) |
| Darek app no rang | `apps` > `look` |
| Ketli second e navu tapase | `site` > `checkEverySeconds` |

### News umervi

`"items": [` ni niche aa muko. `start` thi dekhay, `end` pachhi jate jati rahe. Be news vachche `,` joie.

```json
{
  "title": { "en": "New game", "gu": "નવી ગેમ" },
  "text": { "en": "Details here.", "gu": "અહીં વિગત." },
  "start": "2027-01-10",
  "end": "2027-01-20"
},
```

### Photo umervo

1. Repo ma `images` folder kholo, **Add file** > **Upload files** thi photo muko ane Commit karo.
2. site.json ma `"photos": []` ne aam karo. Naam bilkul sarkhu joie, nana mota akshar pan.

```json
"photos": [
  { "file": "photo1.jpg", "caption": { "en": "My photo", "gu": "મારો ફોટો" } }
]
```

### Apps

Kai karvanu nathi. JK-Store repo na `store/apps.json` ma navi app ke version ave etle website ma jate ave che. Koi app chhupavvi hoy to `apps` > `hide` ma eno package lakho: `"hide": ["com.jk.test"]`.

`"directDownload": true` karo to darek app ni APK sidhi website parthi download thase. Atyare JK Store sivay ni app mate loko ne JK Store tarfe mokle che.

### Tahevar

App ma je 14 tahevar che e j website par jate ave che: 5 divas pehla thi 5 divas pachhi sudhi. Samay website na server mathi ave che ane India na samay ma ganay che, phone ni tarikh badalva thi kai nahi thay. Tarikh 2031 sudhi `festivals` ma che.

- **Joi levu:** link pachhal `?fest=diwali` lakho. Naam: newyear, uttarayan, republic, eid, shivratri, holi, independence, rakhi, janmashtami, ganesh, navratri, dussehra, diwali, christmas.
- **Tarikh badalvi:** JK-Store repo na `store/festivals.json` ma badlo to app ane website banne ma badlay. Khali website mate `festivals` > `list` ma `dates` badlo.
- **Badha bandh karva:** `festivals` ma `"show": false`.

### Privacy, Terms, Help

Aa lakhan `data/pages.json` ma che. Badlo tyare upar `updated` ma aaj ni tarikh pan lakho. App ma Privacy ke Terms badlo to ahi pan badaljo, banne sarkha rehva joie.

Loko ne sawal mate email apvo hoy to `site.json` ma `contact` > `email` bharo. E Privacy page par ane website na chhella bhag ma dekhase.

### Avnari app ("jaldi ave che")

`site.json` ma `"soon": []` ne aam karo. App ni yaadi pachhi "?" sathe eni mahiti dekhase. E j English naam thi app JK Store ma ave etle aa box jate jatu rahe.

```json
"soon": [
  { "name": { "en": "App name", "gu": "એપનું નામ" }, "text": { "en": "What it does.", "gu": "શું કરે છે." }, "date": "2027-02-01" }
],
```

### Rang ane aakaar

Website na 4 rang JK Store na icon na j che: `colors` ma `red`, `amber`, `teal`, `navy`. Darek app no potano rang `apps` > `look` ma che, jem ke `"com.jk.ludo": "teal"`. Navi app ne rang na apo to jate male che. Pehla page na chitra ma navi app no icon jate avi jay che.

### Tahevar card

https://jaytailor9395.github.io/card/ par loko naam lakhi ne card banave ane mokle. Card phone ma j bane che.

### App no video

JK-Store repo ma `store/<package>/trailer.mp4` muko, athva `info.json` ma `"video": "https://..."` (YouTube) lakho. App page par jate dekhase.

### Update ane patch ni history

https://jaytailor9395.github.io/history/ par darek app na **Update** (navu version) ane **Patch** (nano sudharo, version e j) be alag yaadi ma dekhay che. Kai karvanu nathi: JK Store ni yaadi (`store/apps.json`) mathi jate ave che.

- Khali patch batavva: `?t=patch`. Khali ek app: `?a=com.jk.ludo`.
- Page `history` folder ma che. Eni link `site.json` na `contact` > `links` ma ane darek pana ni niche (`tools/page.template.html`) che.

### Volleyball na aamantran

`vb` page: `?r=ABCDE` room, `?c=ABCDEFGHJK` clan, `?f=ABCDEFGHJK` mitra. JK Volleyball game WhatsApp par aa link moke che, adta e game khule che. Game na hoy to page par code ane rit dekhay che. JK Store ma game ave etle page par store ni link jate avi jase.

### APK sachi che ke nahi

https://jaytailor9395.github.io/check/ link mokalo. Tya APK file ke download link banne check thay che. Lakhan `data/pages.json` ma `words` > `checkTitle`, `checkLead` vagere ma che.

### Google ma dekhadvu

1. https://search.google.com/search-console kholo ane tamara Google account thi login karo.
2. **URL prefix** ma `https://jaytailor9395.github.io/` lakho.
3. **HTML tag** pasand karo. Ema `content="..."` ni andar no code copy karo.
4. `site.json` ma `site` > `googleCode` ma e code muko ane Commit karo. 3 minute pachhi Google ma **Verify** dabavo.
5. **Sitemaps** ma `sitemap.xml` lakhi ne **Submit** karo.

### Hindi

Darek lakhan ma `"hi"` etle Hindi. Navu lakhan umero tyare `"hi"` na lakho to English dekhase.

### Jate bane che

- Darek app nu page: `https://jaytailor9395.github.io/app/com.jk.cargame/`. Navi app nu page tarat khule che, share karta photo 3 kalak ma avi jay.
- Juna version, SHA-256 code ane permission: `apps.json` mathi.
- GitHub 60 divas sudhi repo ma kai na badlay to dar 3 kalak nu kaam bandh kari de che. Tyare **Actions** > **Website** ma **Enable** dabavo.

## Pehli var chalu karvu

1. Repo ma **Settings** > **Pages** kholo.
2. **Build and deployment** ma **Source** ne **GitHub Actions** karo.
3. **Actions** > **Website** > **Run workflow** dabavo. Lilu nishan ave etle website chalu.

## Code ane security

`js`, `css`, `sw.js` ane `tools` no code dabavelo che, sidho na badalvo. Vanchay evo asal code `jk-store-website-source.zip` ma che (malik pase). Ema badlo, pachhi `npm i` ane `node make-public.mjs <aa repo no folder>` chalavo. `data` ane `images` pehla jem j sidha badlay che.

Website khali potani file ane JK-Store repo mathi j code, photo ke mahiti le che, biji badhi jagya browser roke che.

## Dhyan rakho

Aa repo badha joi shake che. Password, key, token ke private file ahi kyarey na muko.

## Credits

QR: qrcode-generator (MIT). Font: Baloo Bhai 2 ane Baloo 2, Ek Type (SIL OFL). License `lib/LICENSES.txt` ane `fonts/OFL.txt` ma che. Badha aakaar ane tahevar na chitra code thi banavela che.
