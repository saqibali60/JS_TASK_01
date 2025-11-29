
//Task 01
//1) Write a program to count how many even numbers are in an array.

var numbers =[1,2,3,4,5,6,7,8,9,10];
var eventCount = 0;
for(var i=0;i<numbers.length;i++){
    if(numbers[i]%2==0){
        eventCount++;
    }

}
console.log(eventCount)

//<------------------------------------------------------------------------------------------->

//Task 02
// 2) Remove all duplicate elements from the array.

var arr = [1, 1, 1, 1, 2, 3, 3, 4, 5, 6, 7, 8, 7, 9, 7];

for(var i=0;i<arr.length;i++){
    for(var j=i+1;j<arr.length;j++) {
        if(arr[i]==arr[j]) {
            arr.splice(j,1)
            j--;
        }
    }
}
console.log(arr);
//<------------------------------------------------------------------------------------------->


// Task 03
// A taxi driver has ride ratings stored as:
// [5, 4, 5, 3, 5, 4, 2]
// Count how many 5-star ratings he received.

// Solution:
// There are 3 ratings that are equal to 5.

// Output:
// 5-star ratings = 3

starscount = [5, 4, 5, 3, 5, 4, 2]
var fiveStars = 0;
for (var i = 0; i < starscount.length; i++) {
    if (starscount[i] == 5) {
        fiveStars++;
    }
}
console.log("5-star ratings = ",fiveStars);

//<------------------------------------------------------------------------------------------->

//Task 04
// Check Which Temperatures Indicate Fever

// Problem:
// Patient temperatures:
// [98.4, 101.1, 99.0, 102.5, 100.1]
// If temp > 100.4 â†’ Fever, else Normal

// Output:

// 98.4 â†’ Normal
// 101.1 â†’ Fever
// 99.0 â†’ Normal
// 102.5 â†’ Fever
// 100.1 â†’ Normal

const temp = [98.4, 101.1, 99.0, 102.5, 100.1];
for (var i = 0; i < temp.length; i++) {
    if (temp[i] > 100) {
        console.log(temp[i] + " → Fever");
    }
    else {
        console.log(temp[i] + " → Normal");
    }

}

//<------------------------------------------------------------------------------------------->