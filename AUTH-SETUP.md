# Sign-in setup

## Once, by the main Owner

1. Google Cloud Console: create a project, set up the consent screen and publish it
   (or add every Owner and Staff email as a test user).
2. Create a client of type "TVs and Limited Input devices".
3. Create a Google Sheet, open Extensions > Apps Script and paste `roster-script.gs`.
4. In Project Settings > Script properties, add `OWNER_EMAIL`, `CLIENT_ID` and `CLIENT_SECRET`.
5. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
6. Do not share the Sheet. Turn on 2-Step Verification for this Google account.

## On each device

Enter the Google client ID, the main Owner email and the script address
(ends in `/exec`) on the setup screen, or paste a setup code.
The client secret is never typed into the app.

Mark each counter device as a shop device. Disabling a person removes the other
devices they enrolled. Nobody can sign in on a removed device until an active
user signs in there with Google, which needs internet.

Take a full backup before updating a device. It does not contain logins.
Update the main Owner's device first and check the existing users.

GitHub Actions builds no longer need the four login secrets.
