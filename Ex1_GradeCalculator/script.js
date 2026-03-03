function calculate() {  
    let name = document.getElementById("name").value;  
    let m1 = Number(document.getElementById("m1").value);  
    let m2 = Number(document.getElementById("m2").value);  
    let m3 = Number(document.getElementById("m3").value);  
 
    if (name === "" || m1 === 0 || m2 === 0 || m3 === 0) {  
        alert("Please fill all fields!");  
        return;  
    } 
 
    let total = m1 + m2 + m3;  
    let avg = total / 3;  
    let grade = "";  
 
    if (avg >= 80) grade = "A"; 
    else if (avg >= 60) grade = "B"; 
    else if (avg >= 40) grade = "C"; 
    else grade = "Fail"; 
 
    document.getElementById("result").innerHTML =  
        "Hello " + name + "<br>" +  
        "Total: " + total + "<br>" +  
        "Average: " + avg.toFixed(2) + "<br>" +  
        "Grade: " + grade; 
}
