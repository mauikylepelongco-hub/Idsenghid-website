// ==========================================================
// IDSENGHID - JavaScript for product.html (basket + order form)
// Simple JavaScript only: variables, arrays, loops, if/else,
// functions, and the DOM (getElementById / innerHTML).
// ==========================================================

// The basket is an ARRAY. Each item inside it looks like this:
// { name: "Handwoven Bags", price: 850, qty: 2 }
var basket = [];

// the peso sign
var peso = "₱";


// ----------------------------------------------------------
// Called by the "Add to Basket" buttons on each product card
// ----------------------------------------------------------
function addToBasket(name, price) {
    var found = false;

    // look if this product is already in the basket
    for (var i = 0; i < basket.length; i++) {
        if (basket[i].name == name) {
            basket[i].qty = basket[i].qty + 1;
            found = true;
        }
    }

    // if it is not there yet, add it as a new item
    if (found == false) {
        basket.push({ name: name, price: price, qty: 1 });
    }

    showBasket();
}


// ----------------------------------------------------------
// Called by the + and - buttons inside the basket
// ----------------------------------------------------------
function changeQty(index, amount) {
    basket[index].qty = basket[index].qty + amount;

    // when the quantity reaches 0, take the item out of the basket
    if (basket[index].qty <= 0) {
        removeItem(index);
    } else {
        showBasket();
    }
}


// ----------------------------------------------------------
// Called by the "Remove" button of an item
// ----------------------------------------------------------
function removeItem(index) {
    basket.splice(index, 1);    // splice(position, how many) removes items from the array
    showBasket();
}


// ----------------------------------------------------------
// Called by the "Clear Basket" button (asks first)
// ----------------------------------------------------------
function clearBasket() {
    if (basket.length == 0) {
        alert("Your basket is already empty.");
    } else if (confirm("Remove everything from your basket?")) {
        basket = [];
        showBasket();
    }
}


// ----------------------------------------------------------
// Draws the basket on the page, the total, and the number
// beside "Basket" in the menu. Runs every time the basket changes.
// ----------------------------------------------------------
function showBasket() {
    var html = "";
    var total = 0;
    var count = 0;

    // go through every item and build one list line for it
    for (var i = 0; i < basket.length; i++) {
        var lineTotal = basket[i].price * basket[i].qty;
        total = total + lineTotal;
        count = count + basket[i].qty;

        html = html + '<li class="basket-item">' +
            '<span class="item-name">' + basket[i].name + '</span>' +
            '<span class="item-qty">' +
                '<button class="qty-btn" onclick="changeQty(' + i + ', -1)">-</button> ' +
                basket[i].qty +
                ' <button class="qty-btn" onclick="changeQty(' + i + ', 1)">+</button>' +
            '</span>' +
            '<span class="item-price">' + peso + lineTotal.toLocaleString() + '</span>' +
            '<button class="remove-btn" onclick="removeItem(' + i + ')">Remove</button>' +
            '</li>';
    }

    // nothing in the basket yet
    if (basket.length == 0) {
        html = '<li class="basket-empty">Your basket is empty. Add a product above.</li>';
    }

    document.getElementById("basket-list").innerHTML = html;
    document.getElementById("basket-total").innerHTML = peso + total.toLocaleString();
    document.getElementById("basket-count").innerHTML = count;

    // clear the old message under the order form
    document.getElementById("order-message").textContent = "";
}


// ----------------------------------------------------------
// Called when the customer presses "Place Order".
// Checks the form first. "return false" stops the page from reloading.
// ----------------------------------------------------------
function checkOrder() {
    var message = document.getElementById("order-message");
    var name = document.getElementById("cust-name").value.trim();
    var phone = document.getElementById("cust-phone").value.trim();
    var email = document.getElementById("cust-email").value.trim();
    var address = document.getElementById("cust-address").value.trim();
    var notes = document.getElementById("cust-notes").value.trim();

    // show any problem in red
    message.className = "message error";

    if (basket.length == 0) {
        message.textContent = "Your basket is empty. Please add at least one product first.";
        return false;
    }
    if (name == "") {
        message.textContent = "Please enter your full name.";
        return false;
    }
    if (phone.length < 7) {
        message.textContent = "Please enter a valid phone number.";
        return false;
    }
    if (email != "" && email.indexOf("@") == -1) {
        message.textContent = "Your email address does not look right.";
        return false;
    }
    if (address == "") {
        message.textContent = "Please enter your delivery address.";
        return false;
    }

    // everything is correct - write the order, one line per item
    var orderText = "";
    var total = 0;
    for (var i = 0; i < basket.length; i++) {
        var lineTotal = basket[i].price * basket[i].qty;
        total = total + lineTotal;
        orderText = orderText + "- " + basket[i].qty + " x " + basket[i].name + " = " + peso + lineTotal.toLocaleString() + "\n";
    }
    orderText = orderText + "Total: " + peso + total.toLocaleString();

    // the email we will open for the customer to send
    var emailBody = "Name: " + name + "\n" +
                    "Phone: " + phone + "\n" +
                    "Email: " + email + "\n" +
                    "Address: " + address + "\n" +
                    "Notes: " + notes + "\n\n" +
                    "ORDER:\n" + orderText;

    // empty the basket and the form, then show the thank you message
    basket = [];
    showBasket();
    document.getElementById("order-form").reset();

    message.className = "message success";
    message.textContent = "Thank you, " + name + "! Your order is ready to send:\n" +
                          orderText + "\n\n" +
                          "Your email app should open with this order. Just press Send. " +
                          "If it does not open, please email it to info@idsenghid.com.";

    window.location.href = "mailto:info@idsenghid.com?subject=" +
                           encodeURIComponent("New order from " + name) +
                           "&body=" + encodeURIComponent(emailBody);

    return false;
}
