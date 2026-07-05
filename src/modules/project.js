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

}