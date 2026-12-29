# Adisa Rasak research website

## Preview on your laptop
Unzip, then double-click `preview/index.html`. (`/admin` works only when the site is online.)

## Put it online
1. On github.com (account Adisaduke), create a repository named exactly `adisarasak-website`, branch `main`.
2. Choose "uploading an existing file". Drag in everything in the `website` folder (not the folder itself, not `preview`). Commit.
3. On netlify.com, sign up with GitHub. Add new project > Import from GitHub > choose the repository > Deploy.
4. In the project settings, change the site name to `adisarasak` (if taken, pick another; the site picks up the new address at the next deploy, so click "Trigger deploy").

## Edit your site
1. In GitHub: Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate. Select only `adisarasak-website`; under repository permissions set Contents to "Read and write". Copy the token and keep it private.
2. Open `https://YOUR-SITE.netlify.app/admin/`, choose "Sign in with token", paste it.
3. Add, edit or delete, then Save. Wait a few minutes and refresh your site.

Replace the CV: My details and CV > CV > choose your PDF > Save.
Turn on two-factor login for GitHub and Netlify. Only people with access to your GitHub repository can save changes.

## Get found on Google
Add your site in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and link to the site from LinkedIn, GitHub, Scholar and ORCID.
The sharing picture is `static/og.png`.

## Using your own domain later
Add it in Netlify under Domain management, then trigger a deploy.

## Contact form (no extra account needed)
In Netlify: Forms > Enable form detection, then Deploys > Trigger deploy. Then add a form submission notification with your email and click Confirm in the email Netlify sends you. Test it once. It does not work in the preview.

## Placeholders
Text in [square brackets] shows in the preview but is hidden on the live site until you replace it.
Gallery: add as many items as you like; newest date shows first. Keep each photo under about 1 MB.

## Gallery groups
To add an item: Activities & Gallery > New > choose its Group.
To add a new group: My details and CV > Gallery groups. If you rename a group, choose the new name again on its items.
