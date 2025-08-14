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

console.log(onlyCharacter(true));


