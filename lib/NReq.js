const http = require('http');   
const https = require('https'); 

function convertStringtoJSON(data) {
    try {
        return JSON.parse(data);
    } catch (excp) {
        return data;
    }
}

function request(method, protocol, host, port, path, payload) {
    const options = {
        host: host,
        port: port,
        method: method,
        path: path
    };

    const client = protocol === 'https' ? https : http;

    let req = client.request(options, (resp) => {
        let respdata = '';

        resp.on('data', (chunk) => {
            respdata += chunk.toString();
        });

        resp.on('end', () => {
            console.log(convertStringtoJSON(respdata));
        });
    });

    if (payload) {
        let payloadString = JSON.stringify(payload);
        req.write(payloadString);
    }

    req.end();
}

module.exports = {
    request
};