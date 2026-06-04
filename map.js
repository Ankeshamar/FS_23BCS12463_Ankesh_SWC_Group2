const arr=[
    {id: 1, bal: 1000},
    {id: 2, bal: 2000},
    {id: 3, bal: 3000},
    {id: 4, bal: 4000},
    {id: 5, bal: 5000}
]
const arr2 = arr.map(item => item.bal*2);

const arr3 = arr
    .filter(item => item.id%2==0)
    .map(i => i.bal*3);

console.log(arr2);
console.log(arr3);