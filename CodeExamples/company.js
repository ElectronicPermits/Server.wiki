'use strict';
var SERVER = 'api.vcap.me';
var PORT = '3000';

var http = require('http');
var post_data = {company: {name: 'Allied Cab'}};
var post_options = {
    host: SERVER,
    port: PORT,
    path: '/v1/companies',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': JSON.stringify(post_data).length
    }
};

// Set up the request
var post_req = http.request(post_options, function(res) {
    res.setEncoding('utf8');
    res.on('data', function (chunk) {
        console.log('Response: ' + chunk);
    });
});

// post the data
post_req.write(JSON.stringify(post_data));
post_req.end();
