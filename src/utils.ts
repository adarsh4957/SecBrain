export function random(len:number){
    let option="qwertyuiopasdfghjk12345678cvbnm"
    let Len=option.length;

    let ans="";

    for(let i=0;i<Len;i++){
        ans+=option[Math.floor((Math.random()*Len))]
    }
    return ans;
}