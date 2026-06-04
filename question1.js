const users = [
    {name: 'Alice', age: 25},
    {name: 'Bob', age: 17},
    {name: 'Charlie', age: 32},
    {name: 'David', age: 15},
    {name: 'Eve', age: 22}
]
 const users2 = users.filter(user => user.age>18);
 console.log(users2);