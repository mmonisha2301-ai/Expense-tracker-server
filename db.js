import mongoose from "mongoose";
// const MONGO_URI ="mongodb://localhost:27017/expenseCrud";
const MONGO_URI ="mongodb+srv://mmonisha2301_db_user:191623@cluster0.xhkwiyg.mongodb.net/expenseCrud";

const  connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Mongo Db connected sucessfully");
    } catch (error) {
        console.log(error)
    }
};

export default connectDb;