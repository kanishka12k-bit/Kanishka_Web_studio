KANISHKA WEB STUDIO - website එක
==================================

FILES
  index.html       Home page            -> assets/js/home.js
  about.html       About page           -> assets/js/about.js
  services.html    Services page        -> assets/js/services.js
  portfolio.html   Portfolio page       -> assets/js/portfolio.js
  contact.html     Contact page         -> assets/js/contact.js
  assets/js/main.js        හැම page එකටම පොදු JavaScript (preloader, navbar, animations)
  assets/css/style.css     CSS file එක (උඩින්ම sections ලැයිස්තුවක් තියෙනවා)
                           Colors වෙනස් කරන්න :root එකේ values ටික වෙනස් කරන්න
  assets/img/              images

BROWSER එකෙන් බලන්න
  VS Code -> Live Server -> index.html
  (Bootstrap, icons, fonts, map එක load වෙන්න internet ඕනි)

ඔයා වෙනස් කරන්න ඕනි දේවල්

  1. Contact form එක email එකට එන්න
     https://web3forms.com එකෙන් free access key එකක් ගන්න.
     contact.html එකේ YOUR_WEB3FORMS_ACCESS_KEY තියෙන තැනට දාන්න.
     Key එක දාන කම් form එක WhatsApp හරහා message එක යවනවා.

  2. ඔයාගේ photo එක
     assets/img/profile.jpg වෙනුවට ඔයාගේ photo එක (1000x1250 වගේ, උස photo එකක්) දාන්න.
     එකම නම (profile.jpg) තිබ්බොත් HTML වෙනස් කරන්න ඕනි නෑ.

  3. Hero photos
     assets/img/hero-1.webp සිට hero-4.webp replace කරන්න.
     තව photo එකක් එකතු කරන්න: index.html එකේ <div class="hero-bg"> ඇතුළට
     <img class="slide" src="./assets/img/hero-5.webp" alt=""> line එක දාන්න.

  4. Projects (index.html සහ portfolio.html දෙකේම)
     project card එකේ data-title, data-kind, data-desc, data-tech, data-url
     සහ card එකේ image / නම වෙනස් කරන්න.
     data-url="" හිස් නම් popup එකේ "Visit Website" button එක පේන්නේ නෑ.
     "New Project - Coming soon" card එක ඔයාගේ ඊළඟ website එකට.
     project-ella.webp එකේ දැනට තියෙන්නේ loading screen එක. Home page screenshot එකක් දාන්න.

  About section එකේ typing වචන: assets/js/home.js එකේ "roles" list එක.

  5. අනිත් images
     workspace.webp = about page එකේ උඩ background

  6. බලලා හරිද කියලා check කරන්න
     - Phone number: +94 75 627 0025 (WhatsApp number එකම ගත්තා)
     - "24 hours" ඇතුළත reply කරනවා කියන වචන
     - Services, add-ons සහ FAQ වල තියෙන විස්තර

  WhatsApp number එක වෙනස් කළොත්: assets/js/main.js (WHATSAPP_NUMBER) සහ HTML files වල wa.me links.
  Navbar / footer වෙනසක් කළොත් HTML files 5ම වෙනස් කරන්න.

SEO (අලුතින් එකතු කළා)
  - හැම page එකකම title, description, canonical, Open Graph, Twitter card, JSON-LD schema තියෙනවා.
  - sitemap.xml, robots.txt, site.webmanifest, 404.html, _headers (Cloudflare Pages) එකතු කළා.
  (_headers සහ 404.html වැඩ කරන්නේ Cloudflare Pages එකේ.)
  - Domain එක වෙනස් කළොත් (උදා: custom domain) https://kanishkawebstudio.pages.dev කියන එක
    HTML files 5ම, sitemap.xml සහ robots.txt වල Find & Replace කරලා අලුත් domain එක දාන්න.
  - ඔයාගේ Google Business Profile එකේ නම, phone, website හරියට මේ site එකේ තියෙන විදිහටම තියෙන්න ඕනි.
