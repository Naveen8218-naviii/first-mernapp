const express= require("express")
const mongoose=require('mongoose')
const cors = require('cors')
const usermodel=require("./model/model")

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect( 'mongodb+srv://naviii:test1@cluster0.30irrxv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')

  mongoose.connection.on("connected", () => {
  console.log("✅ Connected DB:", mongoose.connection.name);
});

mongoose.connection.on("error", (err) => {
  console.error("❌ Connection Error:", err);
});


app.get("/getUser",(req,res)=>{
    usermodel.find({})
    .then((users)=>{
res.json(users)
    })
    .catch((err)=>{
res.json(err)
    })
})

app.post("/createUser",async(req,res)=>{
  const user=req.body
  const newuser=new usermodel(user)
  await newuser.save()
  res.json(user)
})

app.listen(5000,()=>{
    console.log("shi chlra hai");
    
})
