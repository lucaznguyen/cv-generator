# LaTeX Inspired CV Builder

A clean, academic, LaTeX-inspired CV builder that runs directly in the browser. This project helps users create, edit, preview, and export a professional resume or academic CV without installing LaTeX.

## Features

- Clean academic CV layout inspired by LaTeX templates.
- Fully editable profile information.
- Editable sections for objective, skills, publications, experience, honors, education, and activities.
- Custom accent color.
- Photo upload support.
- Print-ready layout.
- Export to PDF using the browser print function.
- Works as a static website.
- Easy to deploy with GitHub Pages.

## Demo

After deploying with GitHub Pages, your website will be available at:

```txt
https://your-username.github.io/your-repository-name/
```

## Project Structure

```txt
.
├── index.html        # Main website page
├── styles.css        # Website styling and CV layout
├── app.js            # CV data, editor logic, and rendering logic
├── assets/           # Images or other static assets, if available
└── README.md         # Project documentation
```

## How to Run Locally

This project is a static HTML, CSS, and JavaScript website. You do not need Node.js, npm, React, or any build step.

### Option 1, Run with VS Code Live Server

1. Download or clone this repository.

```bash
git clone https://github.com/your-username/your-repository-name.git
```

2. Open the project folder in VS Code.

3. Install the VS Code extension:

```txt
Live Server
```

4. Open `index.html`.

5. Right click inside the file and choose:

```txt
Open with Live Server
```

6. The website will open in your browser, usually at:

```txt
http://127.0.0.1:5500/
```

### Option 2, Run with Python HTTP Server

Open a terminal inside the project folder and run:

```bash
python -m http.server 5500
```

Then open this link in your browser:

```txt
http://localhost:5500
```

On Windows, if the command above does not work, try:

```bash
py -m http.server 5500
```

## How to Use the Website

1. Open the website in your browser.
2. Edit your personal information, including name, position, address, email, phone number, website, and LinkedIn.
3. Add or update your objective statement.
4. Edit your skills.
5. Add your publications.
6. Add your work experience.
7. Add your honors and awards.
8. Add your education history.
9. Add extracurricular activities.
10. Upload a profile photo if needed.
11. Change the accent color to match your preferred style.
12. Preview the CV on the page.
13. Use the browser print function to export the CV as a PDF.

## Export to PDF

To export your CV:

1. Press:

```txt
Ctrl + P
```

or on macOS:

```txt
Cmd + P
```

2. Choose:

```txt
Save as PDF
```

3. Recommended print settings:

```txt
Paper size: A4
Margins: Default or None
Scale: 100%
Background graphics: Enabled
```

4. Click Save.

## How to Customize the Default CV Data

The default CV content is stored in `app.js`.

Look for the object:

```js
const SAMPLE_STATE = {
  ...
};
```

You can edit this object to change the default information shown when the website is opened.

For example, you can update:

```js
header: {
  firstName: "Luke",
  lastName: "Tran",
  position: "PhD Student",
  email: "luke.tran@sidious.edu.naboo"
}
```

You can also update sections such as:

```txt
skills
publications
experience
honorGroups
education
activities
```

## How to Customize the Style

Most visual styles are controlled in:

```txt
styles.css
```

You can modify:

- Font size.
- Spacing.
- Section titles.
- CV width.
- Colors.
- Borders.
- Print layout.
- Responsive behavior.

The accent color can also be changed in the JavaScript state:

```js
theme: {
  accentColor: "#dc3522"
}
```

## How to Deploy with GitHub Pages

1. Push this repository to GitHub.

2. Go to your repository page.

3. Open:

```txt
Settings → Pages
```

4. Under `Build and deployment`, choose:

```txt
Source: Deploy from a branch
```

5. Select:

```txt
Branch: main
Folder: /root
```

6. Click Save.

7. GitHub will publish your website at:

```txt
https://your-username.github.io/your-repository-name/
```

## Common Issues

### The website does not update after editing files

Try refreshing the browser with:

```txt
Ctrl + F5
```

or close and reopen Live Server.

### The PDF does not look correct

Make sure that:

```txt
Background graphics
```

is enabled in the print settings.

Also check that the scale is set to:

```txt
100%
```

### The website does not need npm

This project does not require:

```bash
npm install
npm run dev
```

It is a static website and can run directly with Live Server or Python HTTP Server.

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser print to PDF
- GitHub Pages

## License

This project can be used and modified for personal, academic, and portfolio purposes.

## Author

Thinh Nguyen (Lucaz)