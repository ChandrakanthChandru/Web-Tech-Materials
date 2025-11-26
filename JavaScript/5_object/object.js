let playerdetails={
    name : `chandrakanth`,
    jessyno: 8,
    age : 21,
    isplayer : true,
    games :[`cricket`,`vollyball`,`kabaddi`],
    address : {
        city : `gummidipoondi`,
        pincode : 601201
    },
    work : ()=>{
        console.log("let's play")
        
    }
}
playerdetails.work()
console.log(playerdetails);


//  ! how to access

console.log(`How to ACCess`);

console.log(`Player name is ${playerdetails.name}`);
console.log('******************************');

// ! how to modify

console.log(`How to MODIFY`);

playerdetails.age=22
console.log(playerdetails.age);
console.log('******************************');

// ! how to add

console.log(`How to ADD`);
playerdetails.phno=9090909

console.log(playerdetails);

console.log(playerdetails.address.city);
console.log('******************************');


// ! delete


console.log(`How to Delete`);


delete playerdetails.isplayer
console.log(playerdetails);
console.log('******************************');

// ! Methods in object

// ! 1. Object.keys()

// it is used to return the key  in the form of array

let keys=Object.keys(playerdetails)
console.log(keys);
console.log('******************************');

// ! 2. Object.values()
// it is used to return the  values in the form of array
let values=Object.values(playerdetails)
console.log(values);
console.log('******************************');


// ! 3. Object.entries()
// it is used to take the key & values in one  array and return all in the form of one array

let entries=Object.entries(playerdetails)

console.log(entries);
console.log('******************************');

// ! 4. Object.freeze()

// this method is making the object frozen where we can't add or delete or modify

let ob1={
   name : `pen`,
   price : 20,
   color : `blue`
}
console.log("before freeze");

console.log(ob1);

console.log("after free");

Object.freeze(ob1)

playerdetails.brand='gundan' // cant't add because object is freezed
playerdetails.price=99       // cant't modify because object is freezed
delete playerdetails.color   // cant't delete because object is freezed

console.log(ob1);
console.log('******************************');

// ! 5. Object.isFrozen()

// it is used to check whether the object is freezed or not if the object is frozen it will return true other wise it will return false
console.log("Object.isFrozen method");
console.log("Checking  the object is freezed  or not");
console.log(Object.isFrozen(ob1));
console.log('******************************');

// ! 6. Object.sealed()


let ob2={
    book:`wings of fire`,
    price : 299,
    author :`A P J`
}

console.log(`before seal`);
console.log(ob2);


console.log(`After seal`);
Object.seal(ob2)

delete ob2.author  // can't delete because it's sealed
ob2.year=1993      // can't add because it's sealed
ob2.price=499    // ! we can modify when the object is sealed

console.log(ob2);
console.log('******************************');

// ! 7.Object.isSealed()

// it is used to check whether the object is seal or not if the object is sealed it will return true other wise it will return false

console.log("Object.isSealed method");
console.log("Checking  the object is sealed or not");
console.log(Object.isSealed(ob2));
console.log('******************************');



// ! 8. Objectname.hasOwnproperty()

console.log(ob2.hasOwnProperty(`price`));
console.log(ob2.hasOwnProperty(`no.of.pages`));
console.log('******************************');

// ! 9. Object.aasign()

// Object.assign() method is used to merge more than one array

console.log('This is Object.assign Method');

let ob3={
    pname:'Chandrakanth',
    age: 21
}

let ob4={
    location:`gpd`,
    phno:6363636
}

let combobj=Object.assign({},ob3,ob4)
console.log(ob3);
console.log(combobj);
