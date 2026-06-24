function check(){

const name =
document
.getElementById(
"name"
).value;

const percent =
Number(
document
.getElementById(
"percent"
).value
);

const stream =
document
.getElementById(
"stream"
).value;

const budget =
document
.getElementById(
"budget"
).value;

const result =
document
.getElementById(
"result"
);

if(!percent){

result.innerHTML=
"⚠️ Please enter percentage";

return;

}

let schools="";
let fee="";
let career="";
let chance="";

if(percent>=85){

schools=
`
1. Delhi Public School<br>
2. Bal Bharati<br>
3. DAV Public School<br>
4. Ryan International
`;

chance="HIGH";

}

else if(percent>=60){

schools=
`
1. Modern School<br>
2. Public Senior Secondary<br>
3. CBSE Academy<br>
4. Sunrise School
`;

chance="GOOD";

}

else{

schools=
`
1. Nearby Private School<br>
2. Local Senior Secondary<br>
3. Open School Option<br>
4. Community School
`;

chance="MEDIUM";

}

if(budget==="Low"){

fee="₹20,000 – ₹50,000";

}

else if(budget==="Medium"){

fee="₹50,000 – ₹1,20,000";

}

else{

fee="₹1,20,000+";

}

if(stream==="PCM"){

career=
"Engineer • Data Scientist • Research";

}

else if(stream==="PCB"){

career=
"Doctor • Biotech • Pharmacy";

}

else{

career=
"CA • Business • Finance";

}

result.innerHTML=`

<h2>
🎓 Admission Result
</h2>

<br>

👤 Name:
${name}

<br><br>

📊 Percentage:
${percent}%

<br><br>

📚 Stream:
${stream}

<br><br>

⭐ Admission Chance:
${chance}

<br><br>

🏫 Suggested Schools

<br><br>

${schools}

<br>

💰 Estimated Fees

<br>

${fee}

<br><br>

🚀 Future Career

<br>

${career}

<br><br>

📄 Documents

<br>

✓ Aadhaar

<br>

✓ Marksheet

<br>

✓ Photo

<br>

✓ Transfer Certificate

`;

window.scrollTo({

top:0,

behavior:"smooth"

});

}

function resetForm(){

document
.getElementById(
"name"
).value="";

document
.getElementById(
"percent"
).value="";

document
.getElementById(
"result"
).innerHTML="";

}