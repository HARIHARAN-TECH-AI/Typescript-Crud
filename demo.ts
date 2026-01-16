interface Todo {
  readonly id:number;
  title:string;
  description:string;
  createdAt:Date
}

class TodoList {

  private todo:Todo[] = [];

  addList(title:string,description:string) : void {

    const todos = {
      id:Date.now() * Math.floor(Math.random() * 10),
      title,
      description,
      createdAt:new Date()
    }
    this.todo.push(todos)
    console.log("Task Added Successfully...!");
  }

  UpdateList(id:number,title:string,description:string) : void {

    const upd_list = this.todo.find(u => u.id === id);
    if(!upd_list) {
      console.log("ID not Found...!")
      return;
    }
    upd_list.title = title;
    upd_list.description = description;
    console.log("Task Updated Successfully...!")

  }

  DeleteList(id:number) {

    const originallength = this.todo.length;
    this.todo = this.todo.filter(t => t.id !== id)
    if(this.todo.length === originallength) {
      console.log("No ID Found...!")
      
    } 
    console.log("Task Deleted Successfully...!")
    return this.todo;

  }

  ShowList()  {

    return this.todo

  }

}

const Task = new TodoList();
Task.addList("Python","Learning Python at 10.00")
Task.addList("Java", "Learning Java at 3.00")
console.log(Task.ShowList());
const id = Task.ShowList()[0].id;
Task.UpdateList(id,"Python3.11","Learning");
console.log(Task.ShowList());
const id2 = Task.ShowList()[1].id;
console.log(Task.DeleteList(id2));
