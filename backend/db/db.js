const mongoose = require('mongoose');
const connection = async () => {
    if (mongoose.connection.readyState >= 1) return;
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://darelemary_db_user:KbVcMltAGvkA1Fg5@cluster0.fykw37r.mongodb.net/');
};

const userschema = new mongoose.Schema({
    name:{
        required:true,
        type:String
    },
    email:{
        required:true,
        type:String,
        unique:true

    },
    password:{
        required:true,
        type:String,
    }    
})

const model = mongoose.model('bookusers',userschema);

const bookschema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    link:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
})

const bookMarkModel = mongoose.model('bookmarks',bookschema);

module.exports = {connection,model,bookMarkModel};