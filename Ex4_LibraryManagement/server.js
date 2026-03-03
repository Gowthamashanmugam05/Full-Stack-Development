const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));

const dataFile = path.join(__dirname, "data.json");

// Show form  
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "form.html"));
});

// Save form data  
app.post("/save", (req, res) => {
    let data = [];
    try {
        if (fs.existsSync(dataFile)) {
            const fileContent = fs.readFileSync(dataFile, "utf8");
            if (fileContent.trim() !== "") {
                data = JSON.parse(fileContent);
            }
        }
    } catch (err) {
        console.error("Error reading data.json:", err);
    }

    data.push(req.body);
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));

    res.send(`
        <h3>Data Stored Successfully</h3>
        <a href="/display">View Data</a> | <a href="/">Go Back</a>
    `);
});

// Display stored data  
app.get("/display", (req, res) => {
    let data = [];
    try {
        if (fs.existsSync(dataFile)) {
            const fileContent = fs.readFileSync(dataFile, "utf8");
            if (fileContent.trim() !== "") {
                data = JSON.parse(fileContent);
            }
        }
    } catch (err) {
        console.error("Error reading data.json:", err);
    }
    
    // Output formatted JSON inside HTML to prevent the browser's raw JSON viewer UI
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Stored Data</title></head>
        <body>
            <h3>Library Data</h3>
            <pre>${JSON.stringify(data, null, 4)}</pre>
            <br>
            <a href="/">Back to Form</a>
        </body>
        </html>
    `);
});

// Start server  
const PORT = 3004;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
