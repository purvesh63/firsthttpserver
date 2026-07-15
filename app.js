const http = require('http');

const port = 8080;

const server = http.createServer((request, response) => {
    response.end('http sever is running....');
});

server.listen(port, () => {
    console.log(port);
});