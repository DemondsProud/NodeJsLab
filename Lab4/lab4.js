const path = require('path');

console.log('Directry Name:',   __dirname)

console.log('Base Name', path.basename(__filename))

const joined = path.join('/users','docs');

console.log('Joined path:',joined)


