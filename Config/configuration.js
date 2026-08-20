const mysql = require('mysql2')

const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'rajeshpoorni',
    database:'task_1',
    waitForConnections:true
}).promise();

module.exports = pool