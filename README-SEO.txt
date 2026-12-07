SEO verzija — mobilniautomehanicarbg.rs
Postaviti sadržaj ovog foldera u postojeći web root (ne brisati postojeći media/ folder!). Pre toga napraviti rezervnu kopiju. Originalni ZIP ne sadrži media/ sa fotografijama i video snimkom; zadržati ih na hostingu. Novi HTML koristi iste putanje. Ako mediji ne postoje ni na hostingu, vratiti ih iz originalnog izvora. Logo.svg je u arhivi.
301 PREUSMERAVANJE: Ako je hosting Apache i mod_rewrite radi, dodati sledeće u postojeći .htaccess, ispred drugih rewrite pravila (ne prepisivati postojeću konfiguraciju):
RewriteEngine On
RewriteCond %{THE_REQUEST} \s/+index\.html[?\s] [NC]
RewriteRule ^index\.html$ https://mobilniautomehanicarbg.rs/ [R=301,L]
Za HTTP/WWW koristiti postojeće opcije hostinga; ne menjati bez provere SSL sertifikata i konfiguracije. Za Nginx, Netlify ili drugi hosting koristiti odgovarajuća pravila platforme. Canonical radi i bez 301.
Google Search Console: ponovo poslati sitemap.xml, proveriti / i najvažnije stranice, zatražiti indeksiranje, pratiti performanse po upitu i stranici. Ne tražiti indeksiranje /index.html.
Google Business Profile: verifikovati profil, stvarno radno vreme, telefon i domen; podesiti uslužno područje, sakriti adresu ako se na njoj ne primaju klijenti. Tražiti autentične recenzije bez nagrada i objavljivati stvarne fotografije. Ažurirati postojeće poslovne imenike istim nazivom i telefonom. Ne kupovati linkove.
Nisu dodate neproverene cene, 24h radno vreme, garantovani rokovi dolaska ni šlep usluga. Područja su upiti po dogovoru, ne garancija pokrivenosti. Proveriti sadržaj i tehničke savete pre objave. Nema garancije pozicije na Google-u.

Lokalni pregled: linkovi ka početnoj stranici koriste index.html kada se stranice otvaraju direktno sa diska (file:), a ./ na web serveru. Na hostingu index.html mora biti podrazumevani dokument.
