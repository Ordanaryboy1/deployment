const joi = require('joi');


const myBankSchema = joi.object({
id: joi.string().required(),
bankname: joi.string().required(),
accountno: joi.string().required(),
phoneno: joi.string().required()

});

const validateSchema = (req, res, next) => {
    const {error} = myBankSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}

module.exports = validateSchema;