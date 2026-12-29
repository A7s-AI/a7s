---
title: Load A7s from your own domain
description: Serve the script and take events under an address of your own, with one DNS record and no server.
---

Some networks cannot reach `a7s.ai`. Visitors there open your site, but A7s never hears of them. With an address of your own, such as `s.example.com`, the script and the events travel under your domain, so whoever can open your site can be counted. A7s runs the address and its certificate. You add one DNS record.

## This or a proxy

|  | Own domain (this page) | [Your own proxy](/docs/script) |
| --- | --- | --- |
| What you set up | One CNAME record | A route on your server, Worker or framework, and a token |
| Address | A subdomain, such as `s.example.com` | Paths on your site, such as `example.com/js/…` |
| Who keeps it running | A7s | You |
| Choose it when | You want it to work without upkeep. This suits most sites | You cannot add DNS records, or requests must stay on the same host name |

You need one of the two, not both. If your events already go through a proxy, leave it as it is.

## Set it up

1. Open the site’s **Settings → Load A7s from your own domain**. The address is filled in as `s.` and your domain. Change the first part if you already use that name.
2. Choose **Set up** and copy the record it shows to your DNS provider.
3. Leave the page open or come back later. It checks by itself, gets the certificate and tells you when the address is ready. That usually takes a few minutes after the record is visible.
4. Replace the script tag in your website with the new one.

## Add the DNS record

The record is the same everywhere: type `CNAME`, name `s`, value `cname.a7s.ai`. Only the field names differ.

| Provider | Where | Name field | Value field |
| --- | --- | --- | --- |
| Cloudflare | DNS → Records → Add record | Name: `s` | Target: `cname.a7s.ai`, proxy status **Proxied** (orange cloud) |
| GoDaddy | Domain → DNS → Add New Record | Name: `s` | Value: `cname.a7s.ai` |
| Namecheap | Domain List → Manage → Advanced DNS | Host: `s` | Target: `cname.a7s.ai` |
| Amazon Route 53 | Hosted zones → Create record | Record name: `s` | Value: `cname.a7s.ai` |
| Alibaba Cloud DNS, DNSPod | DNS settings → Add record | Host: `s` | Record value: `cname.a7s.ai` |

Enter only `s` as the name, not the full address: most providers add your domain themselves. The name must not have another record. If `s` is taken, choose another first part in A7s.

## Replace the tag

Once the address is ready, the **Settings** and **Install** pages, the prompts for coding agents and the MCP server all give you the tag with your address:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://s.example.com/js/a7s-privacy.js" onerror="…"></script>
```

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

Copy the tag from the settings page, because its `onerror` part is longer than shown here. If your address does not answer, that part loads the script from `a7s.ai` instead. A visit is still counted once. The old tag keeps working, so there is no rush, and no data is lost in between. In the [WordPress snippet](/docs/wordpress), change `https://a7s.ai` in the script address to your own. If your site sends a Content-Security-Policy, allow your address in `script-src` and `connect-src`.

In JSX (React, Next.js) leave the `onerror` attribute out. It only loads the script from `a7s.ai` when the site’s own address does not answer.

## When something is wrong

| The settings page says | What to do |
| --- | --- |
| We cannot see the DNS record yet | Compare type, name and value. Some providers take hours to publish a record. |
| Your domain does not allow the certificate | CAA records limit who may issue certificates for your domain. Add one with tag `issue` for each of these values, or delete the CAA records: `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, `ssl.com`. |
| Protection on your domain is blocking visitors | Turn off Under Attack mode in Cloudflare, or add a Configuration Rule for the address that sets Security Level to **Essentially Off**. Look for firewall, bot and rate limit rules that match it too. |
| Something else answers | The name still points to another server. Replace that record, or choose another name. |

## Remove it

1. Change your address back to `a7s.ai` in the tag on your website and deploy.
2. Choose **Remove address** in the site’s settings and confirm. Pages that still load from the address stop sending data.
3. Delete the DNS record.

## Good to know

- The address has to be a subdomain of the site’s own domain. The domain itself, `www` and any address your site uses are refused, because the record would take your website offline.
- Sites of one workspace on the same domain can share an address. Different workspaces cannot.
- An address without its DNS record is removed after 7 days. You can set it up again.
- A7s keeps checking the address. If it stops working, the site’s dashboard and settings say so, and new installation codes use `a7s.ai` until it is back.
- Content blockers can block by path as well as by domain. This feature is about networks that cannot reach `a7s.ai`.
