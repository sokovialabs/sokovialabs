# sokovialabs.in

Static website for Sokovialabs. No build step: plain HTML, CSS and a little JavaScript.

## Pages
- `index.html` Home, `company.html` Company, `vision.html` Vision, `about.html` About (Sokovialabs only)
- `careers.html` Careers, `contact.html` Contact, `404.html` Not found
- `hedrasync/` Partner section: the Hedrasync website, with Qazvos AI as a section (sokovialabs.in/hedrasync)
- `partners.html`, `hedrasync.html`, `qazvos.html` only redirect old links

The `hedrasync/` folder is a build of the Hedrasync.com project. To update it, rebuild from that project
(one page, relative paths) and replace the folder.

## Preview locally
    python3 -m http.server 8000
then open http://localhost:8000

## Deploy (pick one)
- **Netlify / Cloudflare Pages / Vercel:** drag this folder in (or connect a Git repo). No build command, output folder is the root.
- **GitHub Pages:** push to a repo, enable Pages on the main branch. `CNAME` already points to sokovialabs.in.
Then point your domain's DNS at the host as it instructs.

## Things to edit
- Email: sokovialabs@gmail.com. Socials: instagram.com/sokovialabs, x.com/sokovialabs, linkedin.com/company/sokovialabs
- Open roles in `careers.html`
- Qazvos AI descriptions in `index.html` and `qazvos.html` (the chat window is an illustration)
- Logos live in `assets/` (the originals are kept in the folder root)
