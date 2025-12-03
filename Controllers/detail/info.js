const connection = require('../../Model/dbConnect');


const getdetail= (req, res) => {
    let query = 'SELECT * FROM info';
    connection.query(query, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

const postdetail = (req, res) => {
    const data = req.body;
    const query = 'INSERT INTO info SET ?';
    connection.query(query, data, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const deletedetail = (req, res) => {
    const data = req.params.id
    const query = 'DELETE FROM info WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};



const patchdetail = (req, res) => {
    const data =[ req.body.city, req.params.id ]
    const query = 'UPDATE info SET city = ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const putdetail = (req, res) => {
    const data = [  req.body.phoneno, req.body.aadharno, req.body.city, req.params.id];
    
    const query = 'UPDATE info SET   phoneno = ?, aadharno = ?, city = ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


module.exports = {getdetail, postdetail, deletedetail, putdetail, patchdetail}