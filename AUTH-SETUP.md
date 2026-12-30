# Google sign-in setup

1. Google Cloud Console: create a project, set up the consent screen and publish it
   (or add every Owner and Staff email as a test user).
2. Create a client of type "TVs and Limited Input devices".
3. Deploy `recovery-script.gs` (instructions at the top of the file).
4. In both `windows/` and `android/`, create `.env.local` (do not commit it):

       VITE_GOOGLE_CLIENT_ID=
       VITE_GOOGLE_CLIENT_SECRET=
       VITE_OWNER_EMAIL=
       VITE_RECOVERY_SCRIPT_URL=

   For GitHub Actions builds, add the same four as secrets and pass them to the build step.
5. `npm install`, then build as usual.

Without these four values the app shows a "not set up" screen and does not open.
