import http from 'http';
import fs from 'fs/promises';
import path from 'path';

const list = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young'];

const serv = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const auth = req.headers['authorization'];
    let ok = false;

    if (auth) {
        const b64 = auth.split(' ')[1];
        if (b64) {
            const [u, p] = Buffer.from(b64, 'base64').toString().split(':');
            list.forEach(item => {
                if (item === u && p === 'abracadabra') ok = true;
            });
        }
    }

    if (!ok) {
        res.statusCode = 401;
        return res.end(JSON.stringify({ error: 'Authorization Required' }));
    }

    if (req.method !== 'POST') {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'server failed' }));
    }

    const name = req.url.slice(1);
    const bits = [];

    req.on('data', c => bits.push(c));
    
    req.on('end', async () => {
        try {
            let body = Buffer.concat(bits).toString();

            if (!body && req.headers['body']) {
                body = req.headers['body'];
            }

            const fptr = path.join('guests', `${name}.json`);
            await fs.writeFile(fptr, body);

            res.statusCode = 200;
            res.end(body);
        } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'server failed' }));
        }
    });
});

serv.listen(5000, () => {
    console.log('Server started on port 5000');
});