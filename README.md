# Portfolio: static site, no build step
## Photos
Overwrite files in `public/images/` using the SAME names (.jpg, lowercase):
profile (square 600x600); lumenderm, truemedi, traffic-study, screen-time, cop31, football, gallery-1 to gallery-6 (8:5, e.g. 1600x1000).
Keep each under about 300 KB. Gallery captions are in public/index.html (data-cap and alt).
## Before publishing
Edit public/index.html: replace the two href="#" links (GitHub, Codeforces). Replace public/cv.pdf with a corrected CV.
## Preview locally
    cd public && python3 -m http.server 3000
## Deploy (GitHub -> Vercel)
    git init && git add . && git commit -m "Portfolio" && git branch -M main
    git remote add origin https://github.com/<username>/portfolio.git && git push -u origin main
Then vercel.com > Add New > Project > import the repo.
Framework preset: Other. Root directory: ./  Output directory: public. No build command. Deploy.
