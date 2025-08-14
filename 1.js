function totalFine( fare ) {
          if(typeof(fare)!="number" || fare==NaN) {
            return "Invalid";
          }
          if(fare<=0) {
            return "Invalid";
          }
          let ans=fare+30+(fare*20)/100;
          return ans;
}

console.log(totalFine(60));
let arr=[1,2,3];
console.log(typeof(arr));