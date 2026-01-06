const INITIAL_EMPLOYEES = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Frontend Developer', department: 'Engineering', status: 'Active', color: '#6366f1' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'UI/UX Designer', department: 'Design', status: 'On Leave', color: '#f59e0b' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Project Manager', department: 'Management', status: 'Active', color: '#10b981' },
];

let employees = [...INITIAL_EMPLOYEES];

export const employeeService = {
    getEmployees: async () => {
        return new Promise(resolve => {
            setTimeout(() => resolve([...employees]), 500);
        });
    },
    addEmployee: async (employee) => {
        return new Promise(resolve => {
            setTimeout(() => {
                const newEmployee = { ...employee, id: Date.now(), color: `#${Math.floor(Math.random() * 16777215).toString(16)}` };
                employees.push(newEmployee);
                resolve(newEmployee);
            }, 500);
        });
    },
    updateEmployee: async (employee) => {
        return new Promise(resolve => {
            setTimeout(() => {
                employees = employees.map(e => e.id === employee.id ? employee : e);
                resolve(employee);
            }, 500);
        });
    },
    deleteEmployee: async (id) => {
        return new Promise(resolve => {
            setTimeout(() => {
                employees = employees.filter(e => e.id !== id);
                resolve(id);
            }, 500);
        });
    }
};
