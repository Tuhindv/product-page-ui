const originalPrice = 6000;
const sellingPrice = 3500;
const productName = "Nike Revolution 8";
const phoneNumber = "8801311657122";


// ১. প্রাইস ও ডিসকাউন্ট আপডেট
function updateProductDetails(original, selling) {
    document.getElementById("sellingPrice").innerText = `৳ ${selling}`;
    document.getElementById("originalPrice").innerText = `৳ ${original}`;

    const badge = document.getElementById("discountBadge");
    const discount = Math.round(((original - selling) / original) * 100);

    if (discount > 0) {
        badge.innerText = `${discount}% OFF`;
        badge.style.display = "inline-block";
    } else {
        badge.style.display = "none";
    }
}


// ২. মেইন ইমেজ পরিবর্তন
function changeImage(element) {
    const mainImage = document.getElementById("mainImage");

    mainImage.src = element.src;

    document.querySelectorAll(".thumbnails img")
        .forEach(img => img.classList.remove("active"));

    element.classList.add("active");
}


// ৩. সাইজ সিলেকশন (TOGGLE: select + unselect)
const sizeButtons = document.querySelectorAll(".size-grid button");

sizeButtons.forEach(button => {
    button.addEventListener("click", () => {

        // যদি আগেই selected থাকে → unselect
        if (button.classList.contains("active")) {
            button.classList.remove("active");
            return;
        }

        // অন্য সব remove
        sizeButtons.forEach(btn => btn.classList.remove("active"));

        // নতুন select
        button.classList.add("active");
    });
});


// ৪. Add to Bag (WhatsApp Order)
document.querySelector(".btn-bag").addEventListener("click", () => {

    const activeSizeBtn = document.querySelector(".size-grid button.active");

    if (!activeSizeBtn) {
        alert("দয়া করে প্রথমে আপনার সাইজ সিলেক্ট করুন!");
        return;
    }

    const selectedSize = activeSizeBtn.innerText;

    const message = encodeURIComponent(
        `অর্ডার কনফার্ম করতে চাই:
- পণ্য: ${productName}
- দাম: ৳ ${sellingPrice}
- সাইজ: ${selectedSize}`
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
});


// ৫. পেজ লোড ইনিশিয়াল সেটআপ
document.addEventListener("DOMContentLoaded", () => {
    updateProductDetails(originalPrice, sellingPrice);

    // default size select
    const firstSize = document.querySelector(".size-grid button");
    if (firstSize) {
        firstSize.classList.add("active");
    }
});