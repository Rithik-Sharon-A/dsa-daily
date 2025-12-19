///count even numbers

const findEven=(arr)=>{
    let count =0;
    for(const value of arr)
        if(value%2 === 0){
            count++;
        }
        return count
}

console.log(findEven([1,2,3,4,5,6,7,8]))