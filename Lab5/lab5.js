const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('greet',(message)=>{
    console.log('Greet event recived:',message);
});

emitter.emit('greet','Hello ');
