# Niraj Kadekar – Portfolio

A dark, interactive portfolio built with **Next.js 15, React 19, TypeScript, Tailwind CSS and Motion**.

## Run it on your laptop

1. Install **Node.js** (the LTS version) from https://nodejs.org and **VS Code** from https://code.visualstudio.com
2. Unzip this folder and open it in VS Code: **File → Open Folder**
3. Open the terminal in VS Code: **Terminal → New Terminal**
4. Install the packages (only the first time):

   ```
   npm install
   ```

5. Start the site:

   ```
   npm run dev
   ```

6. Open http://localhost:3000 in your browser. Changes you save show up straight away.

## Edit your content

Almost everything you'll want to change is in **`src/data/content.ts`**:

- `profile`: name, intro, email, phone, LinkedIn, GitHub
- `projects`: each project's text, tools, images and links. Copy a block to add a new project.
- `experience`, `skills`, `education`, `research`

Images go in **`public/images/`**. CV PDFs go in **`public/cv/`**. If you replace a CV, keep the same file name or update it in `content.ts`.

To add competition photos later, put them in `public/images/` and add them to the `gallery` list of the right project.

## Contact form

Messages from the form go straight to nirajskadekar@gmail.com through FormSubmit (formsubmit.co). No account is needed.

The very first message sends you an email from FormSubmit asking you to activate the form. Open it and click **Activate Form** once. After that, every message lands in your inbox. Send yourself a test message after the site is online.

## Put it online for free (Vercel)

1. Make a GitHub account if you don't have one, and create a new repository
2. Upload this folder to it (in VS Code: **Source Control → Publish to GitHub**)
3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, pick the repository and click **Deploy**
4. Your site will be live at something like `niraj-kadekar.vercel.app`. You can add your own domain later in Vercel's settings.

Every time you push a change to GitHub, Vercel updates the site by itself.

## Check the production build

```
npm run build
```

This creates a static site in the `out/` folder, which also works on Netlify or GitHub Pages.

## Project structure

```
src/
  app/            page layout and global styles
  components/     Hero, Work (projects + case studies), Experience, Skills, Background, Contact
  data/content.ts all the text on the site
public/
  images/         project screenshots and your photo
  cv/             downloadable CVs
```
