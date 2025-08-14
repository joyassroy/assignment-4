//Problem 1
function totalFine( fare ) {
          if(typeof(fare)!="number") {
            return "Invalid";
          }
          if(fare<=0) {
            return "Invalid";
          }
          let ans=fare+30+(fare*20)/100;
          return ans;
}
//problem 2
function  onlyCharacter( str ) {
    if(typeof(str)!="string"){
        return "Invalid";
    }
     let st="";
     for(let i=0;i<str.length;i++){
        if(str[i]!=' '){
            st+=str[i];
        }
     }
     return st.toUpperCase();
}
//problem 3
function  bestTeam( player1, player2 ) {
      if(typeof(player1)!="object" || typeof(player2)!="object"){
        return "Invalid";
      }
      if(Array.isArray(player1)==true || Array.isArray(player2)==true){
        return "Invalid";
      }
      let player1_sum=player1.foul+player1.cardY+player1.cardR;
      let player2_sum=player2.foul+player2.cardY+player2.cardR;

      if(player1_sum>player2_sum) {
        return player2.name;
      }
      else if(player1_sum==player2_sum){
        return "Tie";
      }
      else{
        return player1.name;
      }
}
//problem 4
function  isSame(arr1 , arr2 ) {
     if(Array.isArray(arr1)==false || Array.isArray(arr2)==false){
        return "Invalid";
     }
     if(arr1.length!=arr2.length){
        return false;
     }
     for(let i=0;i<arr1.length;i++) {
        if(arr1[i]!=arr2[i] || typeof(arr1[i])!=typeof(arr2[i])){
            return false;
        }
        
     }
     return true;
}
//problem 5
function  resultReport( marks ) {
      if(Array.isArray(marks)!=true) {
        return "Invalid";
      }
      let ob={finalScore:0,
        pass:0,
        fail:0

      };
      if(marks.length==0) {
        return ob;
      }
      let sum=0;

      for(let i=0;i<marks.length;i++) {
        sum+=marks[i];
      }
      let avg=Math.round(sum/marks.length);
      ob.finalScore+=avg;
      let count=0;
      for(let i=0;i<marks.length;i++) {
        if(marks[i]>=40){
            count++;
        }
      }
      ob.pass+=count;
      ob.fail=marks.length-ob.pass;

      return ob;

}