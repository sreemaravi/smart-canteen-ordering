let total = 0;

function order(item, price) {
    total = total + price;

    document.getElementById("total").innerHTML = "Total: ₹" + total;

    alert(item + " added successfully!");
}