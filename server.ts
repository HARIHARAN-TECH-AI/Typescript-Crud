import express , {Request, Response} from "express";

interface TodoList {
    readonly id:number;
    title:string;
    description:string;
    createdAt:Date
}

class Todo {

    private todos:TodoList[] = [];
    AddTask(title:string,description:string) : TodoList[] {

        const todo = {
            id:Date.now() * Math.floor(Math.random() * 10),
            title,
            description,
            createdAt:new Date()
        }
        this.todos.push(todo);
        return this.todos;
    }

    UpdateTask(id:number,title:string,description:string)  {

        const Updated_List = this.todos.find(u => u.id === id)
        if(!Updated_List) {
            return null
        }
        Updated_List.title = title;
        Updated_List.description = description;
        return Updated_List;
        
    }

    DeleteTask(id:number) : TodoList[] {

        const originallength = this.todos.length;
        this.todos = this.todos.filter( d => d.id !== id);
        if(this.todos.length === originallength) {
            console.log("No ID Found...!")
        }
        return this.todos;

    }

    ShowTask() : TodoList[] {
        return this.todos;
    }
}

const app = express();
app.use(express.json())
const api = new Todo();

app.post('/add', (req:Request,res:Response) => {
    const {title,description} = req.body;
    const addTask = api.AddTask(title,description)
    res.status(201).json({success:true,message:"Task Added Successfully...!",addTask})
})

app.put('/update/:id',(req:Request,res:Response) => {
    const {title,description} = req.body;
    const id = Number(req.params.id);
    const UpdTask = api.UpdateTask(id,title,description)
    res.status(200).json({success:true,message:"Task Updated Successfully...!",UpdTask})
})

app.delete('/delete/:id',(req:Request,res:Response) => {
        const id = Number(req.params.id);
        const DelTask = api.DeleteTask(id);
        res.status(200).json({success:true,message:"Task Deleted Successfully...!",DelTask})

})

app.get('/',(req:Request,res:Response) => {
    const ShowTask = api.ShowTask();
    res.status(200).json({success:true,message:ShowTask})
})

app.listen(4040,() => console.log("Port Running on 4040..."))