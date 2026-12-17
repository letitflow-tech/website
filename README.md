# letitflow.tech

Source of the public site [letitflow.tech](https://letitflow.tech): a static site (HTML, CSS, one JS file, images), deployed on Netlify. Imported on 14 October 2026 from the product owner's PC (`Documents/Startup/Website` and `Website_tools`, last edited 4 October 2026) for third-party-integration#313; before that the source had no history.

| Folder | Content |
|---|---|
| [Website/](Website/) | The published site: `index.html` (EN), `fr/`, `de/`, `es/`, `it/` (generated), legal pages, `css/`, `js/main.js`, `assets/`, `robots.txt`, `sitemap.xml` |
| [tools/](tools/) | Build step: `build_site.py` writes the texts of `i18n_strings.py` and `i18n_more.py` into `js/main.js`, the language pages, hreflang, FAQ JSON-LD and `sitemap.xml`, then `build_markdown.py` writes the Markdown version of each page (`index.md`) for agents. [netlify/edge-functions/markdown.js](netlify/edge-functions/markdown.js) serves it at the page's address to a request with `Accept: text/markdown` |

## Edit and build

Edit the texts in `tools/i18n_*.py` (never the generated `Website/xx/index.html`), then:

```
python tools/build_site.py
```

## Fonts and drawings

- Archivo (variable font, latin and latin-ext subsets, the second one for ă ș ț and other accented letters) is self-hosted in `Website/assets/fonts/`, under the SIL Open Font License 1.1 (`Website/assets/fonts/OFL-Archivo.txt`). The wordmark in the logo images uses it too.
- `Website/assets/chart-clean.svg`, the depth lines behind the booking section, draws an invented dental arch computed from a formula, not a patient scan. Regenerate it with `node tools/contours.mjs Website/assets` (the script also writes a raw version the page no longer uses).

## Netlify

Until the site is linked, deploys stay manual. To deploy from this repository (Netlify → the site → Site configuration → Build & deploy → Link repository): choose GitHub, authorize Netlify on `letitflow-tech` for this repository only, pick `website`, branch `main`, **build command empty, publish directory `Website`**. Check that a deploy preview shows the same pages as the live site before switching.

Contact on the site: support@letitflow.tech only (never a personal phone number).

## Contact form

The form posts to `/api/contact` ([netlify/functions/contact.mjs](netlify/functions/contact.mjs), logic in [netlify/lib/contact-core.mjs](netlify/lib/contact-core.mjs)). The address is checked (format, then the domain's mail servers). With Zammad set up, the message becomes a ticket at once. A summary is mailed to the visitor from noreply@letitflow.tech through Microsoft Graph, with the ticket number in words and Zammad's hook in the subject (`[Ticket#31007]`), so the visitor's reply to support@ joins the same ticket. The message waits in Netlify Blobs. Every 5 minutes on the live site, [contact-check.mjs](netlify/functions/contact-check.mjs) looks for a non-delivery report in the noreply@ inbox: none after 10 minutes and the message goes to Telegram, with the ticket link, and a note in the ticket says the address was checked. A bounce drops it and closes its ticket (tag `not-verified`). If the inbox cannot be read for 30 minutes, the message goes to Telegram marked as not checked. On a deploy preview, where scheduled functions do not run, `POST /api/contact-check` runs the same check by hand. Tests: `npm test`.

Environment variables (Netlify → Site configuration → Environment variables, scope Functions), never in this repository:

| Variable | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | the bot and the chat that receive the messages |
| `MS_TENANT_ID`, `MS_CLIENT_ID` | the Directory (tenant) ID and the Application (client) ID of the app registration below |
| `MS_CLIENT_SECRET` | its client secret (it expires: note the date) |
| `MAIL_FROM` | `noreply@letitflow.tech`, a shared mailbox (no licence, no sign-in) that sends the summaries and receives their bounces |
| `REPLY_TO` | `support@letitflow.tech`, where the visitor's reply to the summary goes |
| `ZAMMAD_URL` | the Zammad instance, e.g. `https://letitflow.zammad.com` |
| `ZAMMAD_TOKEN` | a token of an agent account (Profile → Token Access, permission `ticket.agent` only) |
| `ZAMMAD_GROUP`, `ZAMMAD_HOOK` | optional, only if changed in Zammad: the group of new tickets (default `Users`) and the ticket hook (default `Ticket#`) |

Without the four `MS_*`/`MAIL_FROM` values the address is still checked (format, then the domain's mail servers), then the message goes straight to Telegram. Only the summary e-mail can show that the mailbox itself exists. If Zammad does not answer when a message comes, the summary keeps a random reference and the ticket is made at the check; without the `ZAMMAD_*` values nothing changes.

Microsoft setup, by the tenant admin:

1. Microsoft Entra admin center → App registrations → New registration, single tenant, no redirect URI. Certificates & secrets → New client secret. Do **not** add Mail.Send or Mail.Read under API permissions: granted there they cover every mailbox of the tenant.
2. Create the shared mailbox noreply@letitflow.tech (`New-Mailbox -Shared -Name "Let It Flow noreply" -DisplayName "Let It Flow" -Alias noreply -PrimarySmtpAddress noreply@letitflow.tech`), then give the app the two mailbox rights for noreply@ only, with RBAC for Applications in Exchange Online ([Microsoft Learn](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)). In PowerShell, `Connect-ExchangeOnline`, then, with the Application ID and the Object ID shown under Enterprise applications:

```
New-ServicePrincipal -AppId <application id> -ObjectId <enterprise app object id> -DisplayName "letitflow.tech contact form"
New-ManagementScope -Name "Contact form mailbox" -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'noreply@letitflow.tech'"
New-ManagementRoleAssignment -App <enterprise app object id> -Role "Application Mail.Send" -CustomResourceScope "Contact form mailbox"
New-ManagementRoleAssignment -App <enterprise app object id> -Role "Application Mail.Read" -CustomResourceScope "Contact form mailbox"
Test-ServicePrincipalAuthorization -Identity <enterprise app object id> -Resource noreply@letitflow.tech
```

The rights take 30 minutes to 2 hours to apply. The app can then send and read in noreply@ only: support@ and every other mailbox stay out of its reach.

Zammad setup (hosted, data centre in Germany):

1. support@ is connected in Zammad under Channels → Microsoft 365 Graph Email, with its own app registration (delegated permissions `offline_access`, `openid`, `profile`, `Mail.ReadWrite`, `Mail.Send`, redirect URI given by Zammad). Keep the messages on the server, so Outlook still has them.
2. Manage → Trigger: the auto reply trigger must not fire for tickets of type `web`, which the form creates: the form's summary already gives the number. Mails sent straight to support@ still get Zammad's auto reply.
3. The token in `ZAMMAD_TOKEN` belongs to an agent and has `ticket.agent` only: it can create, update and close tickets, not delete them or change settings.
