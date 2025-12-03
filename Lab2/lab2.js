const os = require('os');

console.log('Platform',os.platform());


console.log('Architecture',os.arch());

console.log('Total memory in bytes', os.totalmem());


console.log('Free memory in bytes', os.freemem());

console.log('Home directory', os.homedir());