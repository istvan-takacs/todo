# TOP To-Do

A to-do list app built for the [Todo List project](https://www.theodinproject.com/lessons/node-path-javascript-todo-list) in The Odin Project's JavaScript course.

**Live demo:** https://istvan-takacs.github.io/todo/

## Features

- Create projects and add to-dos to them (title, description, due date, priority)
- Edit, delete and tick off to-dos, with priorities shown as coloured edges
- Sort by due date or priority, clear all completed to-dos in one click
- Overdue to-dos get highlighted
- Everything is saved to localStorage, so it survives a refresh
- The app remembers which project you had open last
- Light/dark mode: follows your system setting by default, with a manual toggle that overrides it
- Works on mobile too

## Built with

- Vanilla JavaScript (ES modules), HTML and CSS - no frameworks
- Webpack + webpack-dev-server
- [date-fns](https://date-fns.org/) for date formatting and validation


## What I learned

This was the biggest project I've done so far and the main lesson was keeping the data separate from the DOM. The `ToDo`, `Project` and `ProjectManager` classes know nothing about the page, and the render functions just read from them. Once that clicked, features like sorting and "clear completed" were mostly one-liners on the class plus a re-render.

Other things that came up along the way:

- localStorage only stores strings, and `JSON.stringify` strips class methods, so loading means rebuilding the objects from plain data
- Why you shouldn't interpolate user input into `innerHTML` (and what to do instead)
- The `<dialog>` element, which does most of the modal work for you
- CSS custom properties, which made dark mode not nearly as daunting as I initially thought
- Flexbox wrapping tricks for a responsive layout without piling up media queries

## Things I might add later

- Notes/checklists on individual to-dos
- Drag and drop reordering
- A proper confirm dialog instead of the browser `confirm()`

## Credits

Toggle switch CSS adapted from [this Stack Overflow answer](https://stackoverflow.com/a/79274945) by Naeem Akhtar (CC BY-SA 4.0).
