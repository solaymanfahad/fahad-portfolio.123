# MD Solayman Fahad: portfolio

Next.js site, deployed on Vercel from the `main` branch.

## Where to edit
| What | File |
| --- | --- |
| Experience, leadership, activities, writings | `data/content.json` |
| Education, awards, LinkedIn | `data/profile.js` |
| Email, YouTube playlists | `data/site.js` |
| Newspaper, Facebook and single video links | `data/media.js` |
| Front page text | `app/Hero.js` |
| Colours and layout | `app/globals.css` |

## Replacing the CV
Replace `public/cv.pdf`, then remake the page images in `public/cv/`:

    pdftoppm -r 130 -png public/cv.pdf public/cv/page

If the number of pages changes, update the list in `app/CV.js`.

## Local run
    npm install
    npm run dev

## Booking
Set `NEXT_PUBLIC_CAL_LINK` in Vercel to show the booking section.
