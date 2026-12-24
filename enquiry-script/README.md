# Enquiry script

Emails every website enquiry to justselfdefence@gmail.com. Runs in that Google account, free.

1. Signed in as justselfdefence@gmail.com, open https://script.google.com and choose **New project**.
2. Delete what's in the editor, paste in all of `Code.gs`, and save.
3. Choose `sendTest` in the toolbar and press **Run**. Approve the permission to send email. Google warns that
   the app isn't verified because it's your own script: choose **Advanced**, then **Go to … (unsafe)**.
   A "Website enquiry: Test" email should arrive.
4. **Deploy → New deployment →** gear icon **→ Web app**. Execute as: **Me**. Who has access: **Anyone**. Press **Deploy**.
5. Copy the **Web app URL** (ends in `/exec`) into `enquiryFormEndpoint` in `src/config.ts` and push to `main`.

After editing the script: **Deploy → Manage deployments → Edit → New version**, which keeps the same URL.
To go back to opening the visitor's email app, empty `enquiryFormEndpoint`.
