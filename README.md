# MD Solayman Fahad: portfolio

Next.js site, deployed on Vercel from the `main` branch.

## Editing without commits: /admin
Sign in at `/admin`, edit, press **Save & Publish**. The live pages update on the next visit.

First-time setup:
1. Create a Supabase project (keep **Data API** on).
2. SQL Editor: run `supabase/schema.sql`.
3. Authentication: add your user, then turn off "Allow new users to sign up".
4. Add the variables in `.env.example` to Vercel and redeploy.
5. Open `/admin` and press **Seed content** once.

Once seeded, the database wins: changes to the files below no longer show on the site.
The CV is still changed in the repo (see below).

## Files behind the content (used to seed, and if Supabase is not set up)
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
