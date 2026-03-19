const https = require('https');
const data = JSON.stringify({
    from: 'Fintree Pay <no-reply@4u.all-in-web.kr>',
    to: ['4u@all-in-web.kr'],
    subject: 'Test',
    html: '<p>Test</p>'
});
const req = https.request('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
        'Authorization': 'Bearer re_DsVbqJHP_GqekG8W24TRtgkvsdRwp91JD',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
}, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => console.log('RESPONSE:', body));
});
req.on('error', console.error);
req.write(data);
req.end();
