const fs =require("fs");

const filename = 'data.txt';

fs.writeFileSync(filename,'Initial Text');//Create a file named data.txt

const data = fs.readFileSync(filename,'utf8');
console.log(data);


fs.appendFileSync(filename,'Appended text');

fs.unlinkSync(filename)
console.log('File deleted');


