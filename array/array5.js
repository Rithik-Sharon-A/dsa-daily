//smallest number in an array
const minArr=(arr)=>{
    let min =arr[0];
    for(const val of arr){
        if(val<min){
            min= val;

        }
    }
    return min;
};

console.log(minArr([1,2,3,4,5,5,6,7,8,9]))
