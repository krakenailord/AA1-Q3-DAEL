const c=2.9978000000

function calculateEnergy() {
    let velocity =parseFloat(document.getElementById("input-velocity").value);
    let mass =parseFloat(document.getElementById("input-mass").value);
    
    let K= (mass * C**2)/Math.sqrt(1/(1-(velocity**2/C**2)));

    document.getElementById("result").innerText = `The Relativistic Kinetic Energy is ${K}`


}
