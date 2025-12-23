const users = [
  { name: "Arun Kumar", age: 25, email: "arun.kumar@example.com", working: "IT" },
  { name: "Divya Sharma", age: 22, email: "divya.sharma@example.com", working: "Non-IT" },
  { name: "Rohit Singh", age: 28, email: "rohit.singh@example.com", working: "IT" },
  { name: "Kavya Reddy", age: 24, email: "kavya.reddy@example.com", working: "Non-IT" },
  { name: "Mohammed Irfan", age: 30, email: "irfan.m@example.com", working: "IT" },
  { name: "Sneha Patel", age: 21, email: "sneha.patel@example.com", working: "Non-IT" },
  { name: "Vignesh K", age: 27, email: "vignesh.k@example.com", working: "IT" },
  { name: "Aishwarya Rao", age: 23, email: "aishwarya.rao@example.com", working: "Non-IT" },
  { name: "Naveen Raj", age: 29, email: "naveen.raj@example.com", working: "IT" },
  { name: "Pooja Nair", age: 26, email: "pooja.nair@example.com", working: "Non-IT" },
  { name: "Sanjay Verma", age: 31, email: "sanjay.verma@example.com", working: "IT" },
  { name: "Meera Joseph", age: 24, email: "meera.joseph@example.com", working: "Non-IT" },
  { name: "Surya K", age: 22, email: "karthik.s@example.com", working: "IT" },
  { name: "Harini D", age: 28, email: "harini.d@example.com", working: "IT" },
  { name: "Rahul Mehta", age: 33, email: "rahul.mehta@example.com", working: "IT" },
  { name: "Tanisha Kapoor", age: 20, email: "tanisha.kapoor@example.com", working: "Non-IT" },
  { name: "Akash Jain", age: 27, email: "akash.jain@example.com", working: "IT" },
  { name: "Sahana V", age: 25, email: "sahana.v@example.com", working: "Non-IT" },
  { name: "Praveen Kumar", age: 32, email: "praveen.kumar@example.com", working: "IT" },
  { name: "Nandhini M", age: 23, email: "nandhini.m@example.com", working: "IT" }
];

function filterDatawithArray(users, condition) {
  let temp ={...users}
  console.log(condition);
  condition.forEach((user) => {
    console.log(user);
    if (user.cond == '>') {
      console.log(users);
      temp = users.filter(prev => prev[user.key] > user.value)
      console.log("Age>22: ",temp );
    }
    else if (user.cond == '=') {
      temp = users.filter(prev => prev[user.key] == user.value)
      console.log("IT: ",temp);
    }
  })
  return temp
}

const result = filterDatawithArray(users, [{ key: 'age', value: 22, cond: '>' }, { key: 'working', value: 'IT', cond: '=' }]);
console.log("Result", result);