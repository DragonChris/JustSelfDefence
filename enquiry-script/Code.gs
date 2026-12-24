/**
 * Just Self Defence website enquiries → Chris's inbox.
 * Runs in Chris's Google account (setup: README.md next to this file). The website's
 * enquiry forms post here and this emails the enquiry to Chris. Nothing is sent to the visitor;
 * pressing Reply in Gmail answers them.
 */
const SEND_TO = 'justselfdefence@gmail.com';

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    const line = (v, max) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, max || 200);
    const interest = line(p.interest);
    const name = line(p.name);
    const email = line(p.email);
    const message = String(p.message || '').trim().slice(0, 10000);
    if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
      return reply({ ok: false, error: 'missing details' });
    }
    // "extra" is hidden on the form, so only bots fill it. Flag it rather than lose a real enquiry.
    const spam = line(p.extra) ? '[Possible spam] ' : '';
    MailApp.sendEmail({
      to: SEND_TO,
      replyTo: email,
      name: 'JSD website',
      subject: `${spam}Website enquiry: ${interest}`,
      body: [
        `Interested in: ${interest}`,
        `Name: ${name}`,
        `Organisation: ${line(p.organisation) || '-'}`,
        `Email: ${email}`,
        `Phone: ${line(p.phone) || '-'}`,
        '',
        message,
      ].join('\n'),
    });
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'not sent' });
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to approve sending email. You should receive a test enquiry. */
function sendTest() {
  const res = doPost({ parameter: { interest: 'Test', name: 'Test', email: SEND_TO, message: 'Test from the script editor.' } });
  console.log(res.getContent());
}
