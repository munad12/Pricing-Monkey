const todo = require("./todo.js")

describe("todo", () => {
    beforeEach(() => {
        todo.reset()
    })

    it("add and list pending TODO items", () => {
        todo.add("buy a new jumper");
        expect(todo.items("pending")).toEqual(["buy a new jumper"]);
    });

    it("mark TODO items as completed", () => {
        todo.add("go to the dentist");
        todo.complete("go to the dentist");

        expect(todo.items("pending")).toEqual([]);
    });

    it("list all completed TODO items", () => {
        todo.add("paint the shed");
        todo.complete("paint the shed");

        expect(todo.items("completed")).toEqual(["paint the shed"]);
    });

    it("list all TODO items", () => {
        todo.add("water the plants");
        todo.add("go outside and touch grass");
        todo.complete("go outside and touch grass");

        expect(todo.items("all")).toEqual(["water the plants", "go outside and touch grass"]);
    });
});
