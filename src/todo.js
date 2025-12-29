let todos = [];

function add(text) {
  todos.push({
    text: text,
    completed: false
  });
}

function complete(text) {
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].text === text && todos[i].completed === false) {
      todos[i].completed = true;
      break;
    }
  }
}

function items(filter) {
  const result = [];

  for (let i = 0; i < todos.length; i++) {
    if (filter === "pending" && todos[i].completed === false) {
      result.push(todos[i].text);
    }

    if (filter === "completed" && todos[i].completed === true) {
      result.push(todos[i].text);
    }

    if (filter === "all") {
      result.push(todos[i].text);
    }
  }

  return result;
}

function reset() {
  todos = [];
}

module.exports = {
  add: add,
  complete: complete,
  items: items,
  reset: reset
};
