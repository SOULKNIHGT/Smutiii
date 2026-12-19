SMUTIII NFC WEBSITE
===================

This is a ready-to-customize static website for your NFC card.

FILES
- index.html: page structure and account rows
- style.css: visual design
- script.js: your account URLs and labels

ADD YOUR ACCOUNTS
1. Open script.js in a text editor.
2. For each account, set url to its public profile URL, for example:
   instagram: { url: "https://www.instagram.com/YOUR_HANDLE/", label: "@YOUR_HANDLE" },
3. Leave url empty for accounts you do not want to show.
4. Save the file.

PUBLISH FOR FREE WITH CLOUDFLARE PAGES
1. Create/sign in to a Cloudflare account.
2. Open Workers & Pages, then create a Pages project.
3. Choose the option to upload static assets / direct upload.
4. Upload the three website files (index.html, style.css, script.js).
5. Cloudflare will provide a *.pages.dev address.

CONNECT YOUR NFC CARD
1. Open NFC Tools on your phone.
2. Choose Write > Add a record > URL/URI.
3. Enter your published https://...pages.dev address.
4. Write it to the card.
5. Test with NFC Tools closed and the phone unlocked.

NOTES
- This project is not published yet; you must deploy it to get a working public URL.
- The card stores only the website URL. You can update account links on the website later without rewriting the card.
- Only publish links and details you are comfortable sharing with anyone who taps the card. Never put passwords, private messages, home address, or sensitive account information here.
- For a custom domain, you would need to register one separately; the pages.dev address is enough to start.


PROFILE LINKS PRE-FILLED
- TikTok: https://www.tiktok.com/@2mpm__
- YouTube: https://www.youtube.com/@Smoothieishere-y2y
- Discord: username shown as text; a direct profile link was not provided.
- Minecraft: NameMC search page is linked because an exact 2mpm profile could not be verified.
