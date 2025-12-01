const fs = require('fs');

// created to a file
fs.writeFile('welcome.txt', 'Hello Node.', (err) => {
err? console.log(err) : console.log('File created');
});
  

// Reading from a file
fs.readFile('./welcome.txt', 'utf8', (err, data) => {
err? console.log(err) : console.log(data);
});