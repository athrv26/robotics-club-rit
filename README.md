Robotics Club RIT Website

React and Vite website for Robotics Club RIT at Rajarambapu Institute of Technology.

Location
Robotics Lab  Mechatronics Department  Rajarambapu Institute of Technology  Rajaramnagar, Islampur, Sangli, Maharashtra

Run in VS Code
Open the project folder in VS Code and open a terminal.
Run:
npm install

Then:
npm run dev

Open the local URL shown in the terminal.

Connect Google Sheets
Open: src/config.js
Replace: YOUR_GOOGLE_APPS_SCRIPT_URL with your deployed Google Apps Script Web App URL ending in /exec.

Production build
Run:
npm run build

The finished website is generated in the dist folder.

GitHub Pages
Upload the project to GitHub.
Run:
npm run build

Upload the contents of dist, or configure a GitHub Actions workflow to deploy the Vite build.

The Vite base path is ./, so the generated website works from a GitHub Pages project repository.

Public folder
public/images/README.txt

Upload website images to this folder.
Examples:
public/images/hero-robot.jpg
public/images/workshop.jpg
public/images/captain.jpg
public/images/sponsor-logo.png

Use these paths in the Google Sheet:
images/hero-robot.jpg
images/captain.jpg
images/sponsor-logo.png

For images stored elsewhere, enter the complete HTTPS image URL.

Source files
src/config.js

Paste your deployed Google Apps Script /exec URL here.
If the URL remains unchanged, the website automatically uses preview data.