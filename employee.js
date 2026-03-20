const fs = require("fs");
const readline = require("readline");

const FILE = "employees.json";

let employees = [];

// Load employees from file
if (fs.existsSync(FILE)) {
    employees = JSON.parse(fs.readFileSync(FILE));
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function saveData() {
    fs.writeFileSync(FILE, JSON.stringify(employees, null, 2));
}

function menu() {
    console.log("\nEmployee Management System");
    console.log("1. Add Employee");
    console.log("2. List Employees");
    console.log("3. Update Employee");
    console.log("4. Delete Employee");
    console.log("5. Exit");

    rl.question("Select an option: ", (choice) => {
        switch (choice) {
            case "1":
                addEmployee();
                break;
            case "2":
                listEmployees();
                break;
            case "3":
                updateEmployee();
                break;
            case "4":
                deleteEmployee();
                break;
            case "5":
                rl.close();
                break;
            default:
                console.log("Invalid choice");
                menu();
        }
    });
}

function addEmployee() {
    rl.question("Employee Name: ", (name) => {

        if (!name) {
            console.log("Name cannot be empty");
            return menu();
        }

        rl.question("Position: ", (position) => {
            rl.question("Salary: ", (salary) => {

                salary = parseFloat(salary);

                if (isNaN(salary) || salary <= 0) {
                    console.log("Invalid salary");
                    return menu();
                }

                const employee = {
                    id: Date.now(),
                    name,
                    position,
                    salary
                };

                employees.push(employee);
                saveData();

                console.log("Employee added successfully!");
                menu();
            });
        });
    });
}

function listEmployees() {

    console.log("\nEmployee List:");

    if (employees.length === 0) {
        console.log("No employees found.");
    } else {

        employees.forEach(emp => {
            console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`);
        });

        console.log(`Total employees: ${employees.length}`);
    }

    menu();
}

function updateEmployee() {

    rl.question("Enter Employee ID to update: ", (id) => {

        const emp = employees.find(e => e.id == id);

        if (!emp) {
            console.log("Employee not found.");
            return menu();
        }

        rl.question("New Name: ", (name) => {
            rl.question("New Position: ", (position) => {
                rl.question("New Salary: ", (salary) => {

                    emp.name = name || emp.name;
                    emp.position = position || emp.position;
                    emp.salary = salary ? parseFloat(salary) : emp.salary;

                    saveData();

                    console.log("Employee updated successfully!");
                    menu();
                });
            });
        });

    });

}

function deleteEmployee() {

    rl.question("Enter Employee ID to delete: ", (id) => {

        const index = employees.findIndex(e => e.id == id);

        if (index === -1) {
            console.log("Employee not found.");
        } else {
            employees.splice(index, 1);
            saveData();
            console.log("Employee deleted successfully!");
        }

        menu();
    });

}

menu();