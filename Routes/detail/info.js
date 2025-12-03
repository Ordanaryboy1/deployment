const express = require('express');
const detail = express.Router();
const {getdetail, postdetail, deletedetail, putdetail, patchdetail} =  require('../../Controllers/detail/info')
const validateSchema = require('../../Controllers/detail/infoValid');



detail.get('/viewdata', getdetail);
detail.post('/adddata',validateSchema, postdetail);
detail.delete('/remove/:id', deletedetail);
detail.put('/change/:id', putdetail);
detail.patch('/update/:id', patchdetail);


module.exports = detail;