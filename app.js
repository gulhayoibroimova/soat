let clock=document.querySelector('.clock');
let hour=document.getElementById('hours');
let min=document.getElementById('minutes');
let secund=document.getElementById('seconds');
let timeStatus=document.getElementById('timeStatus');
let btn=document.querySelectorAll('button');

function clockFunc(){
    let format=clock.getAttribute('data-soat');
    // console.log('salom');
    let date=new Date();
    let h=date.getHours();
    let m=date.getMinutes();
    let s=date.getSeconds();
    if(format==='12'){
        h=h>12?h%12:h;
    }
    // console.log(h,m,s);
    hour.innerHTML=h<10?'0'+h:h;
    min.innerHTML=m<10?'0'+m:m;
    secund.innerHTML=s<10?'0'+s:s;
}

// clockFunc()
setInterval(clockFunc,1000);
// setTimeout(clockFunc,3000);

btn.forEach((button)=>{
    button.addEventListener('click',(e)=>{
        // console.log(e.target);
        format=button.getAttribute('data-soat');
        // console.log(fozrmat);
        clock.setAttribute('data-soat',format);
    })
})