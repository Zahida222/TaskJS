const persons = [
  {
    id: 1,
    firstname: "Dan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.1990",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 2,
    firstname: "Fan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.2005",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 3,
    firstname: "Frank",
    lastname: "Lion",
    image: "url",
    birthday: "10.05.1991",
    gender: "male",
    hobbie: ["walking", "basketball"],
    nationality: "syria",
    friends: ["", "", ""],
    residence: 10041
  },
  {
    id: 4,
    firstname: "Bilal",
    lastname: "Zakki",
    image: "url",
    birthday: "08.19.1999",
    gender: "female",
    hobbie: ["swimming", "walking"],
    nationality: "canda",
    friends: [325330, 325326],
    residence: 10012
  },
  {
    id: 10,
    firstname: "Omar",
    lastname: "Khaled",
    image: "url",
    birthday: "01.11.2001",
    gender: "male",
    hobbie: ["basketball", "swimming"],
    nationality: "jordan",
    friends: [],
    residence: 10041
  },
  {
    id: 11,
    firstname: "Maria",
    lastname: "Costa",
    image: "url",
    birthday: "02.24.1992",
    gender: "female",
    hobbie: ["traveling", "reading"],
    nationality: "portugal",
    friends: [325333],
    residence: 10025
  },
  {
    id: 12,
    firstname: "Eren",
    lastname: "Demir",
    image: "url",
    birthday: "05.10.1997",
    gender: "male",
    hobbie: ["gym", "movies"],
    nationality: "turkey",
    friends: [],
    residence: 10041
  },
  {
    id: 13,
    firstname: "Nora",
    lastname: "Schmidt",
    image: "url",
    birthday: "11.03.1989",
    gender: "female",
    hobbie: ["painting", "hiking"],
    nationality: "austria",
    friends: [325326, 325334],
    residence: 10010
  },
  {
    id: 14,
    firstname: "Hakim",
    lastname: "Rahman",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
  }
];

function FindPersonById(persons,id){
    return persons.find(person => person.id === id)
}
const result= FindPersonById(persons,11);
console.log(result);


function FilterPersonByGender(persons,gender){
    return persons.filter(person=>person.gender===gender)
}
const females=FilterPersonByGender(persons,"female");
console.log("female users:",females);

const newPerson = {
  id: 99,
  firstname: "Zahida",
  lastname: "Macidova",
  image: "url",
  birthday: "22.01.2006",
  gender: "female",
  hobbie: ["coding", "teaching"],
  nationality: "azerbaijan",
  friends: [],
  residence: 10050
};

persons.unshift(newPerson);
persons.push(newPerson);
console.log(persons);

persons.splice(5,3,
  { id: 20, firstname: "Ali", lastname: "Karimov" },
  { id: 21, firstname: "Leyla", lastname: "Huseynova" },
  { id: 22, firstname: "Samir", lastname: "Mammadov" }

);
console.log(persons)


// function findMax(arr){
//     let max=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }
//     }
//     return max;
// }
// let numbers=[3,9,1,15,8];
// console.log(findMax(numbers));


// function linearSearch(arr,target){
//     for(let i=0; i<arr.length;i++){
//         if(arr[i]===target){
//             return i;
//         }
        
//     }
//     return -1;
// }
// let array=[3,9,1,15,8];
// console.log(linearSearch(array,1));
// console.log(linearSearch(array,5));


function findMin(arr){
    let min = arr[0]
    for(let i=1;i<arr.length;i++){
        if(arr[i]<min){
            min=arr[i]
        }
    }
    return min;
}
let array=[3,9,1,15,8];
console.log(findMin(array));

function sumNumber(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum=sum+arr[i];
    }
    return sum;
}
let numbers=[1,2,5];
console.log(sumNumber(numbers));



function returnFibonacci(n){
    let fib=[];
    if(n>=1) fib[0]=0;
    if(n>=2) fib[1]=1;

    for(let i=2;i<n;i++){
        fib[i]=fib[i-1]+fib[i-2];
    }
    return fib;

}
console.log(returnFibonacci(5));


function isPalindrom(str){
    let length=str.length;
    for(let i=0;i<length/2;i++){
        if(str[i]!== str[length-1-i]){
            return false;
        }
    }
    return true;

}

console.log(isPalindrom("madam"));
console.log(isPalindrom("salam"));

