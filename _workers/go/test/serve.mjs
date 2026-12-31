// node test/serve.mjs [port]  -  the Worker on http://127.0.0.1:8787, to try it in a browser without
// deploying it. It asks the real stores, as the deployed Worker does.
import http from 'node:http';
import worker from '../src/index.js';

const port = Number(process.argv[2]) || 8787;

http.createServer(async function (request, response) {
  try {
    const answer = await worker.fetch(new Request('http://127.0.0.1:' + port + request.url, { method: request.method }));
    response.writeHead(answer.status, Object.fromEntries(answer.headers));
    response.end(request.method === 'HEAD' ? undefined : Buffer.from(await answer.arrayBuffer()));
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(String(error && error.stack || error));
  }
}).listen(port, '127.0.0.1', function () { console.log('http://127.0.0.1:' + port + '/?steam=620'); });
