// TODO: Create a global variable called globalCount
var globalCount = 6;
console.log(globalCount);

// TODO: Create a function that demonstrates local scope

function demonstratedLocalScope() {
    var localCount = 10;
    console.log(localCount);
}
demonstratedLocalScope();

// TODO: Create a function that tries to modify both variables
function modifiedVariables() {
    globalCount = 15;
    localCount = 20;
}

modifiedVariables();
console.log(globalCount);
console.log(localCount);

// TODO: Create a Student constructor function
function Student(name, age) {
    this.name = name;
    this.age = age;
}

// TODO: Create several student instances
var student1 = new Student("Khanya", 23);
var student2 = new Student("Zoe", 21);
console.log(student1.name);
console.log(student2.name);

// TODO: Create an object literal with nested properties
var school = {
    name: "Immaculata High School",
    address: {
        street: "5 Clare Road",
        city: "Cape Town"
    }
};
console.log(school.name);
console.log(school.address.city);
console.log(school.address.street);
console.log(school.address);
