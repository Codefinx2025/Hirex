import mysql from "mysql";

// DB configuration
const DB_NAME = "hirex";

// This promise will resolve with the connected DB instance
const Connected = new Promise((resolve, reject) => {
  // Step 1: connect without database
  const rootConnection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Bs_48x$T",
  });

  rootConnection.connect((err) => {
    if (err) return reject("MySQL root connection error: " + err.message);

    // Step 2: create database if it doesn't exist
    rootConnection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``, (err) => {
      if (err) return reject("Database creation failed: " + err.message);
      console.log(`✅ Database '${DB_NAME}' is ready.`);

      rootConnection.end(); // Close initial connection

      // Step 3: connect with database
      const db = mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "Bs_48x$T",
        database: DB_NAME,
      });

      db.connect((err) => {
        if (err) return reject("Failed to connect to hirex DB: " + err.message);
        console.log(`✅ Connected to '${DB_NAME}' database.`);

        // Step 4: Create tables
      const createEmployeeTable = `
        CREATE TABLE IF NOT EXISTS employees (
          id VARCHAR(20) PRIMARY KEY,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          jobrole VARCHAR(255),
          firstName VARCHAR(100),
          lastName VARCHAR(100),
          phone VARCHAR(50),
          address TEXT,
          idNumber VARCHAR(100),
          birthday DATE,
          gender VARCHAR(20),
          country VARCHAR(100),
          workingFor VARCHAR(255),
          emergencyName VARCHAR(255),
          emergencyRelationship VARCHAR(100),
          emergencyContact VARCHAR(50),
          bankAccountName VARCHAR(255),
          bankName VARCHAR(255),
          bankBranch VARCHAR(255),
          bankAccountNumber VARCHAR(255),
          profileImage VARCHAR(255), 
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;
       const createAssetsTable = `
          CREATE TABLE IF NOT EXISTS employee_assets (
            id INT AUTO_INCREMENT PRIMARY KEY,
            employeeId VARCHAR(20),
            assetName VARCHAR(255),
            assigned BOOLEAN DEFAULT false,
            FOREIGN KEY (employeeId) REFERENCES employees(id) ON DELETE CASCADE
          )
        `;
        const createEmployeeTasksTable = `
          CREATE TABLE IF NOT EXISTS employee_tasks (
            id INT AUTO_INCREMENT PRIMARY KEY,
            employeeId VARCHAR(20),
            date DATE,
            clockIn TIME,
            clockOut TIME,
            workedHours DECIMAL(5,2),
            taskDescription TEXT,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (employeeId) REFERENCES employees(id) ON DELETE CASCADE
          )
        `;
        const createAdminTable = `
          CREATE TABLE IF NOT EXISTS admins (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `;

        const createLeaveTable = `
        CREATE TABLE IF NOT EXISTS leave_data (
          id INT AUTO_INCREMENT PRIMARY KEY,
          userId VARCHAR(20),
          totalAnnualLeave INT DEFAULT 0,
          annualLeaveTaken INT DEFAULT 0,
          annualLeaveBF INT DEFAULT 0,
          annualLeaveBalance INT DEFAULT 0,
          totalPersonalLeave INT DEFAULT 0,
          personalLeaveTaken INT DEFAULT 0,
          personalLeaveBalance INT DEFAULT 0,
          updatedBy VARCHAR(20),
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (userId) REFERENCES employees(id) ON DELETE CASCADE
        )
      `;

      const createAuditLogTable = `
        CREATE TABLE IF NOT EXISTS audit_logs (
          id INT AUTO_INCREMENT PRIMARY KEY,
          userId VARCHAR(20),
          fieldChanged VARCHAR(100),
          oldValue VARCHAR(255),
          newValue VARCHAR(255),
          changedBy VARCHAR(20),
          changedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (userId) REFERENCES employees(id) ON DELETE CASCADE
        )
      `;

        



        db.query(createEmployeeTable, (err) => {
          if (err) return reject("Failed to create employees table: " + err.message);
          console.log("✅ Table 'employees' is ready.");

          db.query(createAssetsTable, (err) => {
            if (err) return reject("Failed to create assets table: " + err.message);
            console.log("✅ Table 'employee_assets' is ready.");

            // Finally resolve the connection
            resolve(db);
          });

          db.query(createEmployeeTasksTable, (err) => {
          if (err) {
            console.error("Failed to create employee_tasks table:", err);
          } else {
            console.log("employee_tasks table created or already exists.");
          }
          });

          db.query(createAdminTable, (err) => {
          if (err) return reject("Failed to create admins table: " + err.message);
          console.log("✅ Table 'admins' is ready.");

          resolve(db);
          });

          db.query(createLeaveTable, (err) => {
            if (err) return reject("Failed to create leave_data table: " + err.message);
            console.log("✅ Table 'leave_data' is ready.");
          });

          db.query(createAuditLogTable, (err) => {
            if (err) return reject("Failed to create audit_logs table: " + err.message);
            console.log("✅ Table 'audit_logs' is ready.");
          });
          

        });
      });
    });
  });
});

// ✅ Export the promise
export default Connected;
