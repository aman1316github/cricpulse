require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async() => {
    try{
        mongoose.connect(process.env.MONGODB_URL)
        .then(()=>{
            console.log('mongodb connected...')
        })
        .catch(error=>{
            console.log('failed to connect mongodb...',error)
        })
    }catch(error){
        console.error('something went wrong in database...',error);
        process.exit(1);
    }
}

module.exports = connectDB;