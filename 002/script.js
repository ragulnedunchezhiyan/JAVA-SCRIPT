const person = {
    firstname: "John",
    lastname: "Doe",
    age: 50,
    eyecolor: "blue"
};

const demoElement = document.getElementById("demo");

demoElement.innerHTML = person.firstname + " is " + person.age + " years old";