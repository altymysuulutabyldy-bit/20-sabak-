// map, fiter, reduce
//          0 1  2 3
const nums=[3,12,7,9]

const mapNums=nums.map((n)=>n*2)
console.log(mapNums);


const filternums=nums.filter((san)=>san>5)
console.log(filternums);


const reduceNums=nums.reduce((n, total)=>n+total, 0)
console.log(reduceNums);
