document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ JavaScript is running");

  function updateTotal() {
    let total = 0;
    const cartItems = document.querySelectorAll(".cart-item");

    cartItems.forEach(item => {
      const price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });

    document.getElementById("total-price").textContent = `$${total.toFixed(2)}`;
  }

  document.querySelectorAll(".plus-btn").forEach(button => {
    button.addEventListener("click", () => {
      const quantity = button.parentElement.querySelector(".quantity");
      quantity.textContent = parseInt(quantity.textContent) + 1;
      updateTotal();
    });
  });

  document.querySelectorAll(".minus-btn").forEach(button => {
    button.addEventListener("click", () => {
      const quantity = button.parentElement.querySelector(".quantity");
      const current = parseInt(quantity.textContent);
      if (current > 1) {
        quantity.textContent = current - 1;
        updateTotal();
      }
    });
  });

  document.querySelectorAll(".like-btn").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("liked");
    });
  });

  document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".cart-item");
      const image = item.querySelector("img");

      image.src = "delete.png";
      image.alt = "Deleted";
      item.querySelector(".quantity-controls").style.display = "none";
      button.disabled = true;

      const quantity = parseInt(item.querySelector(".quantity").textContent);
      const price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
      const currentTotal = parseFloat(document.getElementById("total-price").textContent.replace("$", ""));
      const newTotal = currentTotal - (price * quantity);

      document.getElementById("total-price").textContent = `$${newTotal.toFixed(2)}`;
      document.getElementById("error-image").style.display = "block";
    });
  });

  updateTotal();
});
