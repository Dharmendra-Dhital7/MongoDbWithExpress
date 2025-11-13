const mongoose = require('mongoose');
const Chat = require('./models/chats.js');


main()
.then((res)=>{
    console.log("Connected to MongoDB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}




let allChats = [
    {
        from: "Dharmendra",
        to: "Sanjay",
        message: "Hello Sanjay, how are you?",
        created_at: new Date()
    },
    {
        from: "Virat",
        to: "Rohit",
        message: "why did you take retirement rohit?",
        created_at: new Date()
    },
    {
        from: "Sijan",
        to: "Vijan",
        message: "Teach me js callbacks",
        created_at: new Date()
    },
    {
        from: "Puskar",
        to: "Sijan",
        message: "I am fine boks, how are you?",
        created_at: new Date()
    }
]


  Chat.insertMany(allChats);


