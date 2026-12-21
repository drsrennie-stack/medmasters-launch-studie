# Client portal uploads: one-time setup

About 10 minutes, done once. After this, adding a client is one menu click.

## 1. Make the Sheet

1. Go to sheets.google.com, signed in as the account that owns the "Launch Studio Client Uploads" folder.
2. New blank sheet. Name it **Launch Studio Client Portal**.

## 2. Add the script

1. In the Sheet: **Extensions > Apps Script**.
2. Delete what's in `Code.gs`. Paste the whole contents of `portal/apps-script/Code.gs`.
3. Click the save icon. Name the project **Launch Studio Uploads**.

## 3. Run setup once

1. In the function menu at the top, choose **setup**, then **Run**.
2. Google asks for permission. Click **Review permissions**, pick your account.
3. You'll see "Google hasn't verified this app." That's normal for your own script. Click **Advanced**, then **Go to Launch Studio Uploads (unsafe)**, then **Allow**.
   It asks for Drive (to save files in your client folders), Sheets (client list and log) and email (to tell you when a client uploads). It runs only as you.

## 4. Deploy it as a web app

1. **Deploy > New deployment**. Gear icon > **Web app**.
2. Description: `Launch Studio uploads v1`
3. Execute as: **Me**
4. Who has access: **Anyone**
   (Clients don't sign in. The private code in their link is what lets them upload, and only into their own folder.)
5. **Deploy**. Copy the **Web app URL** (ends in `/exec`) and send it to Claude. Claude adds it to the upload page.

## 5. Test with a sample client

1. Reload the Sheet. A **Launch Studio** menu appears.
2. **Launch Studio > Make a test client.** It creates a "TEST Sample Client" folder inside Client Uploads and shows a link.
3. Open the link. Upload a photo and type a note.
4. Check: the file and note are in the TEST folder, the Uploads tab has rows, and you got an email.
5. When it all works, select the TEST row and use **Turn off selected client code**. Delete the TEST folder if you like.

## Each new client

1. **Launch Studio > Add a client.** Type the business name.
2. Copy the link it shows into their welcome email.
3. Done. Their uploads land in their folder, and you get an email each time.

To stop a client's uploads (project over, link leaked): click their row, **Launch Studio > Turn off selected client code.** Files stay put. Add them again for a fresh code.

## If you change the script later

**Deploy > Manage deployments > pencil icon > Version: New version > Deploy.** The URL stays the same.

## Limits

- Up to 25 MB per file. Bigger videos: clients paste a share link in the note box.
- 150 uploads per client per hour.
- File types: photos, PDFs, Office and Apple docs, videos, design files, zip.
- No client emails, passwords, payment details or patient information are stored. The page tells clients not to send them.
