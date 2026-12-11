const http = require("http");
const PORT = 3500;

http.createServer((req,res) => {
    const URL = req.url;

    switch(URL){
        case "/" : { res.write(`
                <div style="width: 100%; height: 100vh;  color: white;" className="box">Page 1</div>
            `)}; break;
        }
    res.end();
}).listen(PORT);