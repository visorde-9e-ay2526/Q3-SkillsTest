//variable declaration
function calculateTotal () {
    const ADF = 50.00;
    const TP = 250.00;
    let tquantity = document.getElementById("quantity").value;
    let subtotal= TP * tquantity;
    let total = ADF + subtotal;

    document.getElementById("subtotal").value = subtotal;
    document.getElementById("total").innerHTML = "Total: &#8369 " + total;
}