
const express = require ('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const Chat = require('./models/chats.js');
const methodOverride = require('method-override');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true})); // for parsing application/x-www-form-urlencoded
app.use(methodOverride('_method')); // for supporting PUT and DELETE methods in forms

main()
.then((res)=>{
    console.log("Connected to MongoDB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


//Index route:
app.get("/chats", async(req, res)=>{
   let chats = await Chat.find();
   res.render("index.ejs", {chats});
});

//New Route:
app.get("/chats/new", (req, res)=>{
    res.render("new.ejs");
});

//Create Route:
app.post("/chats", (req, res)=>{
    let {from, to, message} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        message: message,
        created_at: new Date()
    });
    newChat.save()
    .then((chat)=>{
        console.log("Chat created successfully:", chat);
    })
    .catch((err)=>{
    console.log(err)
});
    res.redirect("/chats");
});

//Edit route:
app.get("/chats/:id/edit", async(req, res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id)
    res.render("edit.ejs", {chat});

});

//update route:
app.put("/chats/:id", async(req, res)=>{
    let {id} = req.params;
    let newMsg = req.body.message;
    let updatedChat = await Chat.findByIdAndUpdate
         (id,
         {message: newMsg}, 
         {runValidators: true, new: true}
        );
    console.log(updatedChat);
    res.redirect("/chats");
});

//Delete route:
app.delete("/chats/:id", async(req, res)=>{
    let {id} = req.params;
  let deletedChat=   await Chat.findByIdAndDelete(id);
    console.log("Chat deleted successfully:", deletedChat);
    res.redirect("/chats");
});

//root route:
app.get('/', (req, res)=>{
    console.log("ROot is working");
});

app.listen(8080, ()=>{
    console.log(`Server is running on port ${8080}`);
});