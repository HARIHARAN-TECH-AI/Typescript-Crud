import express, { Request, Response } from "express";
import mongoose from "mongoose";

mongoose
  .connect("mongodb://127.0.0.1:27017/todo_db")
  .then(() => console.log("MongoDB is connected Successfully...!"))
  .catch((err) => console.log("Failed to connect" + err));

const TodoSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const TodoModel = mongoose.model("TODO", TodoSchema);

const app = express();
app.use(express.json());

app.post("/add", async (req: Request, res: Response) => {
  try {
    const AddTask = new TodoModel(req.body);
    await AddTask.save();
    res
      .status(201)
      .json({ success: true, message: "Task Added Successfully...!", AddTask });
  } catch (err) {
    res
      .status(400)
      .json({ success: false, message: "Something Went Wrong...!" });
  }
});

app.put("/update/:id", async (req: Request, res: Response) => {
  try {
   
      const UpdTask = await TodoModel.findByIdAndUpdate(req.params.id, req.body, {new: true});
      res
        .status(200)
        .json({ success: true, message: "Task Updated Successfully...!",UpdTask

         });
    }
   catch (err) {
    res
      .status(400)
      .json({ success: false, message: "Something Went Wrong...!" });
  }
});

app.delete("/delete/:id", async (req: Request, res: Response) => {
  try {
   
        const DelTask = await TodoModel.findByIdAndDelete(req.params.id);
        res.status(200).json({success:true,message:"Task Deleted Successfully...!",DelTask})
    }
   catch (err) {
    res
      .status(400)
      .json({ success: false, message: "Something Went Wrong...!" });
  }
});

app.get('/', async(req:Request,res:Response) => {
    try {
        const ShowData = await TodoModel.find();
        if(ShowData.length === 0) {
            res.status(200).json({success:true,message:"No Data Found...!"})
        }
        else {
            res.status(200).json({success:true,message:"Fetched Data",ShowData})
        }

    }
    catch(err) {
        res
      .status(400)
      .json({ success: false, message: "Something Went Wrong...!" });

    }
})


app.listen(4040,() => console.log("Port Running successfully...!"))