const themeBtn=
document.getElementById(
"themeBtn"
);


themeBtn.addEventListener(
"click",

()=>{

document.body.classList.toggle(
"dark"
);

});



const form=
document.getElementById(
"loginForm"
);

let sent=false;


form.addEventListener(
"submit",

function(e){

e.preventDefault();

const btn=
form.querySelector(
"button"
);


if(!sent){

document.getElementById(
"emailSection"
).style.display=
"none";


btn.insertAdjacentHTML(

"beforebegin",

`

<label>

Full Name

</label>

<input

type="text"

id="name"

placeholder="Enter Name"

required

>

`

);


btn.innerHTML=
"Continue";


sent=true;

}


else{

const name=

document.getElementById(
"name"
).value;


alert(
"Welcome "+name
);

}

}

);