function  bestTeam( player1, player2 ) {
      if(typeof(player1)!="object" || typeof(player2)!="object"){
        return "Invalid";
      }
      if(Array.isArray(player1)==true || Array.isArray(player2)){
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

console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },[1,2,3]))
