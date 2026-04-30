//問題１

let nickname = 'ごっしー';
let age = 28;

console.log('私のニックネームは'+ nickname +'です。年齢は'+ age +'歳です。');

//問題２

let languages =['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];

console.log('私の好きな言語は'+ languages[0] +'です。次は'+ languages[3] +'を勉強してみたいです。');

//問題３

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);

//問題４

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);

//問題５

console.log((playerList[0].age + playerList[1].age + playerList[2].age)/3);

//問題６

function sayHello(){
    console.log('Hello');
}

sayHello();

const sayWorld = function(){
  console.log('World');
};

sayWorld();

//問題７

user.birthday = '2000-09-27';

user.sayHello = function(){
  console.log('Hello!');
};

user.sayHello();

//問題８

//1
let calc = {};

calc.add = function(x, y){
    console.log(x + y);
};

calc.add(3,4);

//2
calc.subtract = function(x, y){
    console.log(x - y);
};

calc.subtract(15,5);

//3
calc.multiply = function(x, y){
    console.log(x * y);
};

calc.multiply(7, 7);

//4
calc.divide = function(x, y){
    console.log(x / y);
};

calc.divide(25, 5);

//問題９

function remainder(x, y){
    let remainder = x % y;
    console.log(x +'を'+ y +'で割った余りは'+ remainder +'です。');
};

remainder(5, 3);

//問題１０

//function foo() {
//  let x = 1; //関数のスコープ内で定義されている
//}
//console.log(x); 
//console.logがｘを参照したいが、スコープ内で定義されている数字を参照することができない。
//functionの外（上）などでletされている場合であれば参照可能。
//functionの外で定義された場合はfunction内はlet不要。x = 1;でOK。

//応用問題１

const random = Math.floor(Math.random() * 10);

console.log(random);

//応用問題２－１

//setTimeout(functionRef, delay, param1) mdnというサイトを参照
setTimeout(() => {
  console.log("Hello World!");
}, 3000);

//応用問題２－２

function printName(firstName, formatter) {
  console.log(formatter(firstName)); //多分ここでformatterがaddIntroに置き変わる
}

const addIntro = (name) => '私の名前は' + name + 'です。'; 
//addIntroの最初の引数がnameだからnameにfirstNameが入る。

printName('岡本', addIntro);

//応用問題３

let num = 12

if(num > 0){
    console.log('num is greater than 0');
} else if(num < 0){
      console.log('num is less than 0');
} else if(num === 0){
      console.log('num is 0');
}

//応用問題４

let numbers = [];

for(let i = 0; i < 100; i ++){
    numbers[i] = i;
};

console.log(numbers);

//応用問題５

let mixed = [4, '2', 5, '8', '9', 0, 1];

for(let i = 0; i < mixed.length; i++){
    let numb = mixed[i]; //152行でnumを定義していたのでnumbにしました。
    if(numb !== Number(numb)){
        console.log('not number');
    } else if (numb % 2 === 0){
        console.log('even');
    } else {
        console.log('odd');
    }
}