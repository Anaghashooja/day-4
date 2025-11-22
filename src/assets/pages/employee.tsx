import React, { useState } from "react";

interface Employee {
  id: number;
  name: string;
  age?: number;
  department: string;
}

class Person implements Employee {
  id: number; // make public
  name: string; // make public
  age?: number;
  department: string;

  constructor(id: number, name: string, department: string, age?: number) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.age = age;
  }

  getName(): string {
    return this.name;
  }

  greet(): string {
    return `Hello, my name is ${this.name} and I work in the ${this.department} department.`;
  }
}

class Details extends Person {
  role: string;

  constructor(id: number, name: string, department: string, role: string, age?: number) {
    super(id, name, department, age);
    this.role = role;
  }

  getRole(): string {
    return `I am a ${this.role} in the ${this.department} department.`; // update to include role
  }

  getAge(): number {
    return this.age || 0;
  }
}

function Employeedata() {
  const [id, setId] = useState<number>(1);
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number | undefined>(undefined);
  const [department, setDepartment] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [employeeInfo, setEmployeeInfo] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const empDetails = new Details(id, name, department, role, age);
    const info = `${empDetails.id}, ${empDetails.greet()} ${empDetails.getRole()} ${age ? `I am ${empDetails.getAge()} years old.` : ""}`;
    setEmployeeInfo(info);

    setId((prev) => prev + 1);

    setName("");
    setAge(undefined);
    setDepartment("");
    setRole("");
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#9b9292ff",
        }}
      >
        <div
          style={{
            padding: "20px",
            maxWidth: "400px",
            width: "100%",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ textAlign: "center" }}>Employee Details Form</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label>Name:</label>
              <input
                style={{ width: "100%", marginBottom: "10px" }}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Age:</label>
              <input
                style={{ width: "100%", marginBottom: "10px" }}
                type="number"
                value={age || ''}
                onChange={(e) =>
                  setAge(e.target.value ? parseInt(e.target.value) : undefined)
                }
              />
            </div>
            <div>
              <label>Department:</label>
              <input
                style={{ width: "100%", marginBottom: "10px" }}
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Role:</label>
              <input
                style={{ width: "100%", marginBottom: "10px" }}
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
            <button type="submit">Submit</button>
          </form>
          {employeeInfo && (
            <div
              style={{
                marginTop: "20px",
                padding: "10px",
                backgroundColor: "#f9f9f9",
                borderRadius: "4px",
                border: "1px solid #ddd",
              }}
            >
              <h3>Employee Information:</h3>
              <p>{employeeInfo}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Employeedata;
