let obj ={
    sname:`chandrakanth`,
    age :21,
    phno:9846335269
}
console.log(`this is js object`);

console.log(obj);


//  ! 1. JSON.stringify()

// it is used to convert any javascript object into json
// type of json will be String


let jsondata=JSON.stringify(obj)
console.log(`this is  JSON.stringify()`);

console.log(jsondata);


//  ! 2. JSON.parse()

// it is used to covert a any json data into javascript object
console.log(`this is JSON.parse()`);

console.log(JSON.parse(jsondata));

// JSON(Javascript Object Notation) is a lightweight data-interchange format
// that is easy for humans to read and write , and easy for machines to parse and generate.

// ! Advantage of JSON

// ? Human Readable:

// JSON's structure is easy for developers to understand and write.

// ? -Lightweight:

// JSON is a minimal format what reduces the size of the being transmitted

// ? Language Independent

// JSON can be used with many programming language
// including javascript,python,ruby,java,etc.,======