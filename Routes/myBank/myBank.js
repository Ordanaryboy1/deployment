const express = require('express');
const myBank = express.Router();
const {getBank, postBank, deleteBank, putBank, patchBank} =  require('../../Controllers/myBank/myBank');
const validateSchema = require('../../Controllers/myBank/myBankValid');


myBank.get('/viewdata', getBank);
myBank.post('/adddata',validateSchema, postBank);
myBank.delete('/remove/:id', deleteBank);
myBank.put('/change/:id', putBank);
myBank.patch('/update/:id', patchBank);


module.exports = myBank;