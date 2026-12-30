# GardenDesigner — Interaktivní plánovač zahrad (`garden.mzapdata.com`)

Local-first interaktivní webová aplikace (Canvas + PWA, `CS/EN`) pro návrh zahrad v přesném měřítku 1:100 s tiskem na A4.

## Produkční provoz a nasazení (CI/CD)
- **Produkční URL:** https://garden.mzapdata.com/
- **Azure výchozí URL:** https://jolly-stone-07f19940f.4.azurestaticapps.net
- **GitHub repozitář:** https://github.com/mikevanzap/garden-designer (`public`, All Rights Reserved)
- **Hosting:** **Azure Static Web Apps (Free)** — Resource Group `rg-mzapdata`, název `mzap-garden-designer` (`eastus2`, globální CDN)
- **DNS:** Cloudflare (`CNAME garden -> jolly-stone-07f19940f.4.azurestaticapps.net`)
- **Jak nasadit změny:** Stačí `git commit` a `git push origin main` — workflow `.github/workflows/azure-static-web-apps.yml` automaticky nasadí novou verzi do Azure Static Web Apps (používá GitHub Secret `AZURE_STATIC_WEB_APPS_API_TOKEN`).

## Pravidla pro úpravy
- Aplikace je zatím čisté HTML/CSS/JS (`skip_app_build: true` v GitHub Actions workflow). Pokud se později migruje na React/Vite nebo přidá složka `/api` (Azure Functions), aktualizuj `.github/workflows/azure-static-web-apps.yml` (`skip_app_build: false`, `output_location`, `api_location`).
- Při každé změně UI mysli na **responzivitu a dotykové ovládání** (mobil/tablet + budoucí Android aplikace).
- Nepoškozovat přesnost tisku 1:100 (`js/canvas.js`) a zachovat vícejazyčnost (`js/i18n.js`).
