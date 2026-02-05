let now=new Date()
let currdate=now.getDate();
let currmonth=now.getMonth();
let curryear=now.getFullYear();

let h3=document.querySelectorAll("h3");



function agecalculate(birth){
     let date=birth.date.value;
     let month=birth.month.value;
     let year=birth.year.value;
    let age=0;
    if(currmonth==month){
        if(currdate>date){
            age=curryear-year;
        }
    }
    else if(currmonth>month){
        age=curryear-year;
    }
    else {
        age=curryear-year-1;
    }
  
    h3[1].innerText=age;

}

let form=document.getElementById("myform");
form.addEventListener("submit",function(data){
    data.preventDefault();
  agecalculate(data.target);
})
