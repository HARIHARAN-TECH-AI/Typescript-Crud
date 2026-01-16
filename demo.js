var TodoList = /** @class */ (function () {
    function TodoList() {
        this.todo = [];
    }
    TodoList.prototype.addList = function (title, description) {
        var todos = {
            id: Date.now() * Math.floor(Math.random() * 10),
            title: title,
            description: description,
            createdAt: new Date()
        };
        this.todo.push(todos);
        console.log("Task Added Successfully...!");
    };
    TodoList.prototype.UpdateList = function (id, title, description) {
        var upd_list = this.todo.find(function (u) { return u.id === id; });
        if (!upd_list) {
            console.log("ID not Found...!");
            return;
        }
        upd_list.title = title;
        upd_list.description = description;
        console.log("Task Updated Successfully...!");
    };
    TodoList.prototype.DeleteList = function (id) {
        var originallength = this.todo.length;
        this.todo = this.todo.filter(function (t) { return t.id !== id; });
        if (this.todo.length === originallength) {
            console.log("No ID Found...!");
        }
        console.log("Task Deleted Successfully...!");
        return this.todo;
    };
    TodoList.prototype.ShowList = function () {
        return this.todo;
    };
    return TodoList;
}());
var Task = new TodoList();
Task.addList("Python", "Learning Python at 10.00");
Task.addList("Java", "Learning Java at 3.00");
console.log(Task.ShowList());
var id = Task.ShowList()[0].id;
Task.UpdateList(id, "Python3.11", "Learning");
console.log(Task.ShowList());
var id2 = Task.ShowList()[1].id;
console.log(Task.DeleteList(id2));
