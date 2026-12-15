# Utshav Tamang — Portfolio

My personal portfolio, built with React and Vite.

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (the LTS version), if you haven't already.
2. In this folder, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the link it prints (usually http://localhost:5173).

## Change the content

All the text lives in **`src/data.js`**. Edit it, save, and the page updates.

- **Add a project:** add an object to the `projects` list (there's an example in the comments).
  The "reserved slots" disappear once you have one.
- **Learned a new language?** Add it to `toolkit`.

## Project structure

```
src/
  data.js          ← all your content
  styles.css       ← all the design (colours are at the top)
  App.jsx          ← puts the sections in order
  components/      ← one file per section
  hooks/useReveal.js  ← the scroll-in animation
```

## Put it online (free)

Run `npm run build`, then deploy the `dist` folder to Netlify or Vercel.
Or push this folder to GitHub and import the repository on vercel.com: it detects Vite automatically.
