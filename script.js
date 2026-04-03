

// CHAPTER 14-16

// ANSWER NO 1
// var array=[]
// // ANSWER NO 2
// var student=[]
// //ANSWER NO 4
// var number=['1','2','3','4','5','6','7','8','9','10']
// // ANSWER NO 3
// var fruites=["apple","banana","mango"]
// // ANSWER NO 6
// var mixed=["hamna",17,"student"]
// // ANSWER NO 5
// var boolean=["true","false"]


// // ANSWER NO 7


// var qualification=["ssc","hcs","bcs","bs","BCOM","MS","M","phil","phD"]
// console.log(qualification)


// // ANSWER NO 8

// var name=["haddi","saad","zain"]
//  var score=[320,230,480]
//  var totalmarks= 500
// for(var i=0 ;i<name.length;i++){

//     var percentage=(score[i]/totalmarks)*100;
//     console.log("score of "+score[i]+"percentage"+"%"+percentage)
// }



// //  var percentage=(obtained/totalmarks)*100
// //  console.log("score of haddi is"+obtained+"percentage"+"%" +percentage)
//  // answer9
//  var color=["red","green","yellow","blue"]
//  var addstart=prompt("enter a color in begining")
//  color.unshift(addstart)
//  console.log(color)
// // // b.add at the end
//  var addend=prompt("enter a color in end")
//  color.push(addend)
//  console.log(color)
// // // c. add two more colors
// var addstart1=prompt("enter a color in start")
//  var addstart2=prompt("enter a color in start")
// color.unshift(addstart1+addstart2)
//  console.log(color)
// // // d. delet the first color
//  color.shift()
//  console.log(color)
// // // e. delet the last color
//  color.pop()
//  console.log(color)
// // // f.f
//  var index=prompt("enter a index number")
//  var addcolor=prompt("enter a color")
// color.splice(index,0,addcolor)
// console.log(color)
// //  g ha
//  var index=prompt("enter a index number")
//  var deletcolor=prompt("enter color you want to delete")
//  color.shift(index,deletcolor)
//  console.log(color)


// // ANSWER NO 10


// // ANSWER NO 11

// var cities=["karachi","lahore","islamabad","peshawar","quetta"]
// var selectedcities=cities.slice(2,4)
// console.log(selectedcities)

// // ANSWER NO 12

// var arr=["this","is","my","cat"]
// var string=arr.join("")
// console.log(string)

// // ANSWER NO 13

// var device=[]

// device.push(1)
// device.push(2)
// device.push(3)
// console.log(device)
// console.log(device.shift())
// console.log(device.shift())
// console.log(device.shift())

// // ANSWER NO 14

// var device=[]

// device.push(1)
// device.push(2)
// device.push(3)
// device.push(4)
// device.push(5)
// console.log(device)
// console.log(device.pop())
// console.log(device.pop())
// console.log(device.pop())
// console.log(device.pop())
// console.log(device.pop())

// // ANSWER NO 15

// var manufacture=["apple","samsung","motrola","nokia","sony"]
// for(var i=0;i<manufacture.length;i++){
//  console.log(manufacture[i])
// }


// CHAPTER 17 TO 20

// ANSWER NO 1

var empty=[[],[],[],]
console.log(empty)


// ANSWER NO 2

var  multiarr=[[0,1,2,3],[1,0,1,2],[2,1,0,1]]
console.log(multiarr)

    // ANSWR NO 3

    for (var i=1;i<=10;i++){
        console.log(i);

    }

    // ANSWER NO 4

    var table=prompt("enter a number to show its multiplication table")
    var length=prompt("enter lenght of multiplication table")
    for(var i=1;i<=length;i++){
        console.log(table+"x"+i+"="+table*i)
     }


    //  ANSWER NO 5

    var fruits=["apple","banana","mango","orange"]
    for(var i=0;i<fruits.length;i++){
        console.log(fruits[i])
    }
    for (var i=0;i<fruits.length;i++){
        console.log('element at index ' + i + ' is ' + fruits[i])
    }

    // ANSWER NO 6
    var counting=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
    for(var i=0;i<counting.length;i++){
        console.log(counting[i])
    }
    var resverse=[10,9,8,7,6,5,4,3,2,1]
    for(var i=0;i<resverse.length;i++){
        console.log(resverse[i])
    }
    var even=[0,1,2,3,4,5,6,7,8,9,10]
    for(var i=0;i<even.length;i++){
        if(even[i]%2==0){
            console.log(even[i])
        }
    }
    var odd=[0,1,2,3,4,5,6,7,8,9,10]
    for(var i=0;i<odd.length;i++){
        if(odd[i]%2!==0){
            console.log(odd[i])
        }
    }
 var series=[2,4,8,16,32,64,128,256,512,1025]
  for (var i=0;i<series.length;i++){
    console.log(series[i]+"k")
  }

//   ANSWER NO 7

var item=["cake","apple pie","cookies","chips"]
var userinput=prompt("welcome to our bakery what do you want to order")
userinput = userinput.toLowerCase()

for(var i=0;i<item.length;i++){
    if (item[i]===userinput){
         console.log(userinput+"is available at index"+i+"in our bakery")
        //  found=true
          break;
    }

else{
        console.log("we are sorry"+userinput+"is not available in our bakery")
}
    
}


    







// ANSWER NO 8

var A=["24","53","78","91","12"]

var largest=A[0]
for(var i=0;i<A.length;i++){
    if(A[i]>largest){
        largest=A[i]

    }
}
console.log("arry item"+A)
    console.log("largest number is"+largest)


// ANSWER NO 9
var A=["24","53","78","91","12"]
var smallest=A[0]
for(var i=1;i<A.length;i++){
    if(A[i]<smallest){
        smallest=A[i]
    }

}
 console.log("arry item;"+A)
    console.log("smallest number is"+smallest)
// ANSWER NO 10

for (var i=1;i<= 100;i++){
    if (i%5===0){
        console.log(i)
    }
}























// CLASS WORK

// var countries=["pakistan","india","iran",]
// var city=["karachi","hyderabad","larkana"]
// for (var i=0;i <countries.length;i++){

//         console.log(countries[i],city[i])
//     }




// // topic 1 ALERT

// alert("hello world")

// // TIPIC 2 VARIABLES FOT STRINGS 
// var username="hamna"
// var myname="hamna"
// var massege="hello hamna"
// alert(username)
// alert(myname)
// alert(massege)

// // topic 3 variables for numbers
// var age=17
// alert(age)

// // topic 4 variables name legal and illegal
// //  var  MYname="hamna" LEGAL
// //   alert(MYname) 
//     // varmy  myvar="hamna"
//     // alert(myvar)  ILLEGAL

//     // topic 5 math expression
//     var a=3
//     var b=5
//     var c=a+b
//     alert(c)

    // topic 6









    






    


