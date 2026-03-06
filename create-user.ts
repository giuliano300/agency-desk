import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/agencydesk");

const UserSchema = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
  role:String
});

const User = mongoose.model("User",UserSchema);

async function createUser(){

  const hash = await bcrypt.hash("123456",10);

  const user = new User({
    name:"Admin",
    email:"admin@admin.com",
    password:hash,
    role:"admin"
  });

  await user.save();

  console.log("Utente creato");

  process.exit();
}

createUser();