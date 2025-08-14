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

console.log(resultReport([1]));

