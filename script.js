let sweets = [];

function addSweet() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const quantity = document.getElementById("quantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("Please fill all fields");
        return;
    }

    sweets.push({ name, price, quantity });
    displaySweets();

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}

function displaySweets() {
    const list = document.getElementById("sweetList");
    list.innerHTML = "";

    sweets.forEach((sweet, index) => {
        list.innerHTML += `
            <tr>
                <td>${sweet.name}</td>
                <td>${sweet.price}</td>
                <td>${sweet.quantity}</td>
                <td>
                    <button class="delete-btn" onclick="deleteSweet(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteSweet(index) {
    sweets.splice(index, 1);
    displaySweets();
}
