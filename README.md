# ExhibitExcellence website

The informational landing page for **https://exhibitexcellence.co**, created by Tennisha Martin of BGH Security.

This repository contains only the static website. It does not contain the application, candidate data, resumes, API keys or the application's development history. GitHub will still record dates on new commits made here.

## Publish this website with GitHub Pages

1. Create the public repository **`tennisha/exhibitexcellence-site`**. Keep the original application repository private. Do not use Fork or Import to copy its history.
2. Extract the supplied website ZIP on your computer.
3. In the new repository, choose **Add file → Upload files**. Upload the files *inside* the extracted folder so that `index.html`, `styles.css`, `script.js` and `CNAME` appear at the repository's top level. Upload the other supplied files too. Uploading the ZIP itself or a containing folder will not publish the page correctly.
4. Commit the uploaded files to the new repository's default branch, normally **`main`**.
5. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**. If your default branch has another name, select that branch instead.
6. Under **Custom domain**, enter **`exhibitexcellence.co`**, then **Save**. The supplied `CNAME` file contains that domain, but check this setting explicitly.
7. Complete the DNS records below. Once GitHub's checks pass and the certificate is available, select **Enforce HTTPS**.
8. Open **https://exhibitexcellence.co** and **https://www.exhibitexcellence.co** to confirm the page loads. A deployment or DNS update can take time; check the repository's **Actions** tab for the Pages build.

GitHub's instructions: [Publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [custom domains and DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Network Solutions DNS

In **Domains → exhibitexcellence.co → DNS → Manage Advanced DNS Records**, use **Add Record** to complete this set:

| Type | Name / Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `tennisha.github.io` |

The first A record, the `www` CNAME and a GitHub verification TXT record were already present when this page was prepared. Add any missing A records; avoid duplicates. Keep the verification TXT record and unrelated mail records. There is no need to change nameservers or buy forwarding for GitHub Pages. DNS values contain no `https://` or repository path. The existing 15-minute TTL can be retained.

[Network Solutions DNS instructions](https://www.networksolutions.com/help/article/manage-dns-adns-records).

## Update or preview

Edit `index.html`, `styles.css` or `script.js`, then upload the changed files to this website repository and commit. GitHub Pages rebuilds from the selected branch. Updating the private application repository alone does not update this separate website repository.

To preview these files locally, run `python -m http.server 8769 --bind 127.0.0.1` in this folder and open **http://127.0.0.1:8769/**. Stop the server with Ctrl+C. The website needs no build tools, Python server or API key once GitHub Pages hosts it.

The public page describes the current private pilot and labels the interactive walkthrough as an illustrative example. Its sample actions make no network requests and save no data. The private pilot's GitHub instructions require repository access. Public utility downloads and final noncommercial release terms are still being prepared; there is no fabricated download button, live job search or account system on this page.
