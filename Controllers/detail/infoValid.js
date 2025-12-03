const joi = require('joi');


const detailSchema = joi.object({
id: joi.string().required(),
aadharno: joi.string().required(),
phoneno: joi.string().required(),
city: joi.string().required()


});

const validateSchema = (req, res, next) => {
    const {error} = detailSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}

module.exports = validateSchema;