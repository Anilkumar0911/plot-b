1. Install Node.js 18 or newer.
2. In this folder run:  node server.js
3. Layout: http://localhost:3000      Admin: http://localhost:3000/admin.html
Login: admin / admin
Before going live, set a strong password and use HTTPS:
  ADMIN_PASS="your-strong-password" node server.js      (Linux/Mac)
Edits are saved in data.json. Back it up. Needs Node hosting, not plain HTML hosting.
Internet is needed for Three.js, Bootstrap and fonts (CDN).

GitHub Pages preview: https://anilkumar0911.github.io/plot-b/
The .git repository URL is for cloning, not viewing the app. The Pages preview is read-only;
the Admin link opens an information page. Admin login and saved edits require the Node server above.
