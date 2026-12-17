import { useState, useEffect } from 'react';
import { Routes, Route ,  NavLink}  from 'react-router-dom';
import './App.css';

function StatCard({title,value}){
  return(
    <div className='stat-card'>
           <h3>{title}</h3>
           <p>{value}</p>
    </div>
  )
}


function Dashboard() {
  return (
    <div>
      <h1>Dashboard Page</h1>
           <p>Total Employees: {employees.length}</p>
           <p>Active Employees: {activeCount}</p>
           <p>Inactive Employees: {inactiveCount}</p>
    </div>
  );
}


function Employees({ employees }) {

  const [employeeSearch ,setEmployeeSearch] = useState("");
  const [departmentSearch,setDepartmentSearch] = useState("");
  const [statusFilter,setStatusFilter]  = useState("All");
  const activeCount = employees.filter(
  (employee) => employee.status === "Active"
).length;

const inactiveCount = employees.filter(
  (employee) => employee.status === "Inactive"
).length;
const totalDepartments = [ ... new Set(employees.map((employee) => employee.department))].length;


  const filteredEmployees = employees.filter((employee) => 
   employee.name.toLowerCase().includes(employeeSearch.toLowerCase()) &&
   employee.department.toLowerCase().includes(departmentSearch.toLowerCase()) &&
   ( statusFilter === "All" || employee.status === statusFilter)
);



  return (
    <div>
       <h1>All Employees</h1>
  <div className="stats-container">
  <StatCard title="Total Employees" value={employees.length} />
  <StatCard title="Active Employees" value={activeCount} />
  <StatCard title="Inactive Employees" value={inactiveCount} />
  <StatCard  title="total Departments"  value={totalDepartments}/>
</div>
  <div className='searchname'>
    <input type='text' placeholder='search by name' value={employeeSearch} onChange={(e) => setEmployeeSearch(e.target.value)}/>
<input type='text' placeholder='search a department' value={departmentSearch} onChange={(e) => setDepartmentSearch(e.target.value)}/>
<select className="statusselect" value={statusFilter} onChange = {(e) => setStatusFilter(e.target.value)} >
  <option value="All">All Employees</option>
  <option value="Active">Active</option>
  <option value="Inactive">InActive</option>
</select>
<button className='add-btn' onClick={() => { 
    setEmployeeSearch("");
    setDepartmentSearch("");
    setStatusFilter("All");
  }}
>
  Clear Filters
</button>
  </div>

      <table className="employees-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Department</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    
    {filteredEmployees.length > 0 ? (
  filteredEmployees.map((employee) => (
    <tr key={employee.id}>
      <td>{employee.id}</td>
      <td>{employee.name}</td>
      <td>{employee.department}</td>
      <td className={employee.status === "Active" ? "active-status" : "inactive-status"}>{employee.status}</td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="4">No employees found</td>
  </tr>
)}


  </tbody>
</table>
    </div>
  );
}


function Departments({ employees }) {
  const departmentNames = [... new Set(employees.map((employee) => employee.department))];
  const [departmentSearch,setDepartmentSearch] = useState("");

  const  filteredDepartments = departmentNames.filter((department) =>
        department.toLowerCase().includes(departmentSearch.toLowerCase()));
  return (
    <div>
      <h1>Departments </h1>
     
     <div className='stats-container'>
       <StatCard title="total Departments" value={departmentNames.length}/>
      <StatCard title="total employees" value={employees.length}/>
     </div>
      <div className='searchname'>
        <h2>Search Department</h2>
           <input type="text" placeholder='search a department' value={departmentSearch} onChange={(e) => setDepartmentSearch(e.target.value)}/>
           <button className='add-btn' onClick={() => setDepartmentSearch("")}>
  Clear Search
</button>
      </div>
      <table className="employees-table">
  <thead>
    <tr>
      <th>Department Name</th>
      <th>Total Employees</th>
    </tr>
  </thead>

  <tbody>
     {filteredDepartments.length > 0 ? (
  filteredDepartments.map((department) => {
    const employeeCount = employees.filter(
      (employee) => employee.department === department
    ).length;

    return (
      <tr key={department}>
        <td>{department}</td>
        <td>{employeeCount}</td>
      </tr>
    );
  })
) : (
  <tr>
    <td colSpan="2">No departments found</td>
  </tr>
)}
  </tbody>
</table>

    </div>
  );
}

function Settings({theme,setTheme}) {

  return (
    <div>
      <h1>Settings </h1>
      <p>Manage your application settings here.</p>
      <div className="settings-card">
            <h3>Admin Information</h3>
            <p>Welcome, Admin!</p>
            <p>Role: Administrator</p>
      </div>
       <div className="settings-card">
              <h3>Employee Summary</h3>
              <p>Manage employee records from the Employees page.</p>
               <p>Manage departments from the Departments page.</p>
       </div>
       <div className="settings-card">
                <h3>Display Settings</h3>
                <label>Dashboard Theme</label>
                <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                    <option value="Light">Light</option>
                    <option value="Dark">Dark</option>
                </select>
        </div>
    </div>
  );
}


function App(){
  const[employees,setEmployees] = useState(()=>{
    const savedEmployees = localStorage.getItem("employees");

    if(savedEmployees){
      return JSON.parse(savedEmployees);
    }
        return[
    {
        id:1,
        name:"Rahul",
        department:"IT",
        status:"Active"
    },
    {
         id:2,
         name:"priya",
         department:"HR",
         status:"Inactive"
    },
    {
          id:3,
          name:"Arjun",
          department:"Finance",
          status:"Active"
    }

  ]

  });


  const [name,setName] = useState("");
  const [department,setDepartment]  = useState("");
  const [status, setStatus] = useState("Active");
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [searchTerm,setSearchTerm] = useState("");
  const [departmentSearch,setDepartmentSearch] = useState("");
  const [theme, setTheme] = useState(() => {
  return localStorage.getItem("theme") || "Light";
});
 
   useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);


function addEmployee(){

    if (name === "" || department === "") {
    alert("Please enter name and department");
    return;
  }

  if(editingEmployeeId !== null){

const updatedEmployees = employees.map((employee) =>
    employee.id === editingEmployeeId 
    ?{...employee, name:name, department:department ,status:status}
    : employee
  );

  setEmployees(updatedEmployees);

  localStorage.setItem("employees",JSON.stringify(updatedEmployees));

  setEditingEmployeeId(null);
  }
  else{

    const newEmployee = {
      id:employees.length > 0 ? Math.max(...employees.map((employee) => employee.id))+ 1 
      : 1,
      name:name,
      department:department,
      status: status
    };

    const updatedEmployees = [...employees,newEmployee];
   
     setEmployees(updatedEmployees);

    localStorage.setItem("employees",JSON.stringify(updatedEmployees));

  }
    setName("");
    setDepartment("");
    setStatus("Active")
}
const activeEmployees = employees.filter((employee)=> employee.status ==="Active").length;
const inactiveEmployees = employees.filter(
  (employee) => employee.status === "Inactive"
).length;
const totalDepartments = [...new Set(
  employees.map((employee) => employee.department)
)].length;


const filteredEmployees = employees.filter((employee) =>
   employee.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
   employee.department.toLowerCase().includes(departmentSearch.toLowerCase())
);


function deleteEmployee(id) {
  const confirmDelete = window.confirm(
  "Are you sure you want to delete this employee?"
);

if (!confirmDelete) {
  return;
}
  const updatedEmployees = employees.filter(
    (employee) => employee.id !== id
  );
  setEmployees(updatedEmployees);

  localStorage.setItem("employees",JSON.stringify(updatedEmployees));
}


function editEmployee(employee){
setName(employee.name);
setDepartment(employee.department);
 setStatus(employee.status);
setEditingEmployeeId(employee.id);
}

function cancelEdit(){
  setEditingEmployeeId(null);
  setName("");
  setDepartment("");
  setStatus("Active");
}
  return(
    <div className={theme === "Dark" ? "dashboard dark-theme" : "dashboard"}>
       <aside className="sidebar">
        <h2>Employee Management system</h2>
        <ul>
            <li className='active-menu'><i className="fa-solid fa-house"></i><NavLink to="/" className={({isActive}) => isActive ? "active-menu" : ""}>Dashboard</NavLink></li>
            <li><i className="fa-solid fa-users"></i><NavLink to="/employees" className={({isActive}) => isActive ? "active-menu" : ""}>Employees</NavLink></li>
            <li><i className="fa-solid fa-building"></i><NavLink to="/departments" className={({isActive}) => isActive ? "active-menu" : ""}>Departments</NavLink></li>
            <li><i className="fa-solid fa-gear"></i> <NavLink to="/settings" className={({isActive}) => isActive ? "active-menu" : ""}> Settings</NavLink></li>
        </ul>
       </aside>
       <main className="main-content">
         <Routes>
            <Route path="/" element={
  <>
    <header className='dashboard-header'>
      <div>
        <h1>Employee Management Dashboard</h1>
        <p>Welcome, Admin</p>
      </div>
    </header>

    <section className="stats-container">
      <StatCard title="Total Employees" value={employees.length}/>
      <StatCard title="Active Employees" value={activeEmployees}/>
      <StatCard title="InActive Employees" value={inactiveEmployees}/>
      <StatCard title="Total Departments" value={totalDepartments}/>
    </section>

     <div className='searchname'>
                  <h2>Search a Name</h2>
             <input type="text" placeholder='search a employee name' value={searchTerm} onChange = {(e) => setSearchTerm(e.target.value)} />
             <input type="text" placeholder='search a department' value={departmentSearch} onChange = {(e) => setDepartmentSearch(e.target.value)}/>
      </div>

        <div className='fields'>
                  <h2>Add New Employee</h2>
<input type="text" placeholder="Enter employee name" value={name} onChange={(e)=> setName(e.target.value)}/>
<input type="text" placeholder='Enter department name' value={department} onChange = {(e) => setDepartment(e.target.value)}/>
<select className='statusselect' value={status} onChange = {(e) => setStatus(e.target.value)} >
  <option value="Active">Active</option>
  <option value="Inactive">Inactive</option>
</select>
<button  className="add-btn" onClick={addEmployee}> {editingEmployeeId !== null ? "Update Employee" : "Add Employee"}</button>
{editingEmployeeId !== null && (<button className="cancel-btn" onClick={cancelEdit}>Cancel</button>)}
                 </div>

          <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                       {filteredEmployees.map((employee)=>(
                          <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.department}</td>
                            <td className={employee.status === "Active" ? "active-status" : "inactive-status" }>{employee.status}</td>
                            <td>
                              <button className="buttons" onClick={()=> editEmployee(employee)}>
                                  Edit
                              </button>
                             <button className="buttons" onClick={() => deleteEmployee(employee.id)}>
    Delete
                               </button>
                             </td>
                          </tr>
                       ))}
                  </tbody>
              </table>
  </>
} />

    <Route path="/employees" element={<Employees     employees={employees} />} />

    <Route path="/departments" element={<Departments employees={employees}/>} />

    <Route path="/settings" element={<Settings theme={theme} setTheme={setTheme} />} />
    </Routes>
       </main>
    </div>
  );
};

export default App;