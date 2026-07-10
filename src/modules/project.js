export default class Project {
    constructor(name){
        this.name = name;
        this.todoArray = [];
    }

    addToDo(toDo) {
        this.todoArray.push(toDo);
    }

    removeFromToDo(toDo) {
        this.todoArray = this.todoArray.filter(item => item !== toDo)
    }

    clearCompleted() {
        this.todoArray = this.todoArray.filter(item => !item.completed)
    }
    
    sortToDosByDate() {
        return [...this.todoArray].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    }

    sortToDosByPriority() {
        const priority = {
            low: 1,
            medium: 2,
            high: 3,
        };
        return [...this.todoArray].sort((a, b) => priority[b.priority] - priority[a.priority]);
    }
}