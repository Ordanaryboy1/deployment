const connection = require('../../Model/dbConnect');


const getBank = (req, res) => {
    let query = 'SELECT * FROM hisbank';
    connection.query(query, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

const postBank = (req, res) => {
    const data = req.body;
    const query = 'INSERT INTO hisbank SET ?';
    connection.query(query, data, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const deleteBank = (req, res) => {
    const data = req.params.id
    const query = 'DELETE FROM hisbank WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};



const patchBank = (req, res) => {
    const data =[ req.body.phoneno, req.params.id ]
    const query = 'UPDATE hisbank SET phoneno = ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const putBank = (req, res) => {
    const data = [ req.body.bankname, req.body.phoneno, req.body.aadharno, req.body.accountno, req.params.id];
    
    const query = 'UPDATE hisbank SET  bankname = ?, phoneno = ?, aadharno = ?, accountno = ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


module.exports = {getBank, postBank, deleteBank, putBank, patchBank}