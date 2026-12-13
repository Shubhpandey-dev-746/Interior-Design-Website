document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("consultForm");
    const submitBtn = document.getElementById("submitBtn");
    const successMsg = document.getElementById("successMsg");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.textContent = "Scheduling Appointment...";

        setTimeout(() => {
            successMsg.hidden = false;
            submitBtn.textContent = "Appointment Requested ✓";
            form.reset();

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = "Confirm Private Appointment";
            }, 3000);
        }, 600);
    });
});
