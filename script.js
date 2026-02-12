let intervalId=null;

document.querySelector("#start").addEventListener("click",()=>{

   if(intervalId==null){
    intervalId=setInterval(()=>{
     let r=Math.round(Math.random()*256 ); 
     let g=Math.round(Math.random()*256); 
     let b=Math.round(Math.random()*256);
   
    document.querySelector("h1").innerHTML=`RGB(${r},${g},${b})`
    document.body.style.backgroundColor=`RGB(${r},${g},${b})`;
    },2000)
   
}
});
document.querySelector("#stop").addEventListener("click",()=>{

    if(intervalId !=null){
        clearInterval(intervalId);
        intervalId=null;
    }

})