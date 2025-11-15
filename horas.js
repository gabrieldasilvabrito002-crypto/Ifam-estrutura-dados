var dormiu =parseInt(prompt("Dormiu:"));
var acordou =parseInt(prompt("Acordou:"));
var sono =0
if ( dormiu>12 && acordou <12) {
    sono =24-(dormiu-acordou)
    alert(`${sono} horas de sono`)
}else{
    sono = acordou - dormiu
    alert(`${sono} horas de sono`)
} 
var i =1
while( i <=sono){
    alert(`${i} hora(s) dormindo`)
    i++
}
