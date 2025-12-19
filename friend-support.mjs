import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const serv = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const name = req.url.slice(1);

    try {
        const fpath = path.join(process.cwd(), 'guests', `${name}.json`);
        const body = await readFile(fpath, 'utf8');
        
        res.statusCode = 200;
        res.end(body);
    } catch (err) {
        if (err.code === 'ENOENT') {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'guest not found' }));
        } else {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'server failed' }));
        }
    }
});

serv.listen(5000, () => {
    console.log('Server is listening on port 5000');
});