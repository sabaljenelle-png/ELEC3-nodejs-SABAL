// Full Name: Jenelle M. Sabal
// Section: IV-BSIT C
// Activity: ELEC 3 - N4
// Date: November 27, 2026

// Import the built-in HTTP module
const http = require("http");

// Create the server
const server = http.createServer((req, res) => {
    // HOME PAGE
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Welcome to My Node.js Server!</h1>
            <h2>JENELLE M. SABAL</h2>
            <p>Section: IV-BSIT C</p>
            <p>This is my Home Page.</p>
        `);

        
    } 
    
        // ABOUT PAGE
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About Me</h1>
            <h2>JENELLE M. SABAL</h2>
            <p>I am an IT student from IV-BSIT C.</p>
            <p>I am currently learning Node.js and web development.</p>
        `);
    } 
    
        // CONTACT PAGE
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Contact Me</h1>
            <h2>JENELLE M. SABAL</h2>
            <p>For inquiries, you may contact me through my school email.</p>
            <p>Section: IV-BSIT C</p>
        `);
    }
    
    else {
        // Temporary response for other routes
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
    }
});

// Start the server on port 8000
server.listen(8000, () => {
    console.log("Server is running at http://localhost:8000");
});