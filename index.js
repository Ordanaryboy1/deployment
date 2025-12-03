const express = require('express');
const myBank1 = express();
const port = 5000;
myBank1.use(express.json());
const myBank = require('./Routes/myBank/myBank');
const detail = require('./Routes/detail/info');



myBank1.use('/', myBank)
detail.use('/', detail)


myBank1.listen(port, () => {
console.log(`server is running on port ${port}`)
});



