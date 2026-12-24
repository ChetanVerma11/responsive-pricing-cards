
const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const amounts = document.querySelectorAll(".amount");
const billingInfo = document.querySelectorAll(".billing-info");

billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    amounts.forEach((amount, index) => {

        amount.style.opacity = "0";

        setTimeout(() => {

            if (isYearly) {
                amount.textContent = amount.dataset.yearly;
                billingInfo[index].textContent = "Billed annually";
            } else {
                amount.textContent = amount.dataset.monthly;
                billingInfo[index].textContent = "Billed monthly";
            }

            amount.style.opacity = "1";

        }, 150);

    });

    if (isYearly) {
        yearlyLabel.classList.add("active");
        monthlyLabel.classList.remove("active");
    } else {
        monthlyLabel.classList.add("active");
        yearlyLabel.classList.remove("active");
    }

});
