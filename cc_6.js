class Employee {
    constructor(name, department){
        this.name = name;
        this.department = department;
    }
describe(){
    return `${this.name} works in ${this.department} department.`;
} }

class Manager extends Employee {
    constructor(name, department, teamSize){
        super(name, department);
        this.teamSize = teamSize;
    }
    describe(){
        return `${super.describe()} They manage a team of ${this.teamSize} people.`;
    }
}
new Employee("Alice", "HR")
new Employee("Jordan", "Finance")
new Employee("Sam", "Marketing")
new Manager("Jeffy", "IT", 5)
new Manager("Samantha", "Sales", 10)
console.log(new Employee("Alice", "HR").describe());// Output: Alice works in HR department.
console.log(new Manager("Jeffy", "IT", 5).describe());// Output: Jeffy works in IT department. They manage a team of 5 people.
console.log(new Manager("Samantha", "Sales", 10).describe());// Output: Samantha works in Sales department. They manage a team of 10 people.

class Company {
    constructor(){
        this.employees = [];
    }}
addEmployee(employee){
    this.employees.push(employee);}

listEmployees(){{
    return this.employees.map(emp => emp.describe()).join('\n');    }
}

Company.addEmployee(new Employee("Alice", "HR"));
Company.addEmployee(new Employee("Jordan", "Finance"));
Company.addEmployee(new Employee("Sam", "Marketing"));
Company.addEmployee(new Manager("Jeffy", "IT", 5));
Company.addEmployee(new Manager("Samantha", "Sales", 10));

console.log(Company.listEmployees());// Output:
// Alice works in HR department.
// Jordan works in Finance department.
// Sam works in Marketing department.
// Jeffy works in IT department. They manage a team of 5 people.
// Samantha works in Sales department. They manage a team of 10 people.