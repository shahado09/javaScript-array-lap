// Exercise 2: 

const foods=['pasta']
foods.unshift('cheeseburger')
foods.unshift('pizza')

console.log('Exercise 2 result:', foods);

// Exercise 3:

foods.unshift('taco')
console.log('Exercise 3 result:', foods);

// Exercise 4:

let favFood = foods [1] 
console.log('Exercise 4 result:', favFood);

// Exercise 5:

foods.splice(2,0,"tofu")
console.log('Exercise 5 result:', foods);

// Exercise 6:

foods.splice(1,1,"sushi","cupcake")
console.log('Exercise 6 result:', foods);

// Exercise 7:

let yummy=foods.slice(1,3)
console.log('Exercise 7 result:', yummy);

// Exercise 8:

let soyIdx= foods.indexOf('tofu') 
console.log('Exercise 8 result:', soyIdx);

// Exercise 9:

let allFoods=foods.join(' -> ')
console.log('Exercise 9 result:', allFoods);

// Exercise 10:

let hasSoup=foods.includes('soup')
console.log('Exercise 10 result:', hasSoup);


// Exercise 11:

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = [];
for(let i = 0; i< nums.length; i++ ){

     if( i %2==1)
        odds.push(i)

    else
        continue

}
console.log('Exercise 11 result:', odds);

