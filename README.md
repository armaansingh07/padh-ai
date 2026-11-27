# Padh.ai — Surviving R25

Static GitHub Pages site. No build step is required.

## Files

- `index.html` — home, resource library, syllabus explorer and GPA calculator
- `about.html` — about page and Classified Vault
- `contact.html` — founder/contact information
- `styles.css` — shared visual system
- `motion.js` — animations, filters, calculator and syllabus data

## Add subject Drive folders

Open `motion.js` and find `const SYLLABUS_DRIVE_LINKS` near the top. Each key is the official JNTUH course code. Paste the folder URL between the quotes for that code:

```js
MA101BS: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID',
```

Leave it as an empty string until the folder is ready. The subject card will automatically switch from **Drive link not added yet** to **Open Drive** when a valid Google Drive folder URL is present. Keep the official course-code key unchanged.

## Syllabus source

The subject names, course codes, L-T-P structure and credits in the Syllabus Explorer are based on the JNTUH R25 B.Tech Mechanical Engineering syllabus PDF (I & II Year; AY 2025-26):

https://jntuh.ac.in/uploads/academics/R25_BTech_Mech_Engg_I_II_Year_Syllabus.pdf

The explorer currently includes the four semesters for First Year and Second Year. It shows the official course structure; use the linked JNTUH PDF for the full unit-wise course descriptions.

## Publish

Upload all five site files to the root of the `main` branch, then enable GitHub Pages from **Settings → Pages → Deploy from a branch → main → /(root)**.
