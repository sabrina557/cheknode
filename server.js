const http = require('http');

http.createServer((req, res) => {
    res.end("<h1>Hello World</h1>\n") }).listen(3000)