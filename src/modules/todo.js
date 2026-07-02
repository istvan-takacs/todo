export default class ToDo {

    constructor(title, desc, dueDate, priority) {
        this.title = title;
        this.desc = desc;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = false
    }

    toggleCompleted() {
        this.completed = !this.completed
    }
}