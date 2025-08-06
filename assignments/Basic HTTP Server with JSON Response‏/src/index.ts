import * as http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  
  if (req.url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to my server!" }));
  } 
  else if (req.url === '/about') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is the about page" }));
  } 
  else if (req.url === '/contact') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is the contact page" }));
  }
  else if (req.url === '/help') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is the help page" }));
  }
  else if (req.url === '/services') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is the services page" }));
  }
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Page not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

export default server;