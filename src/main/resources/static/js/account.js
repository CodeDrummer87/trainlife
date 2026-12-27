document.addEventListener("DOMContentLoaded", async () => {
    const accountButton = document.getElementById('accountButton');
    const newTripButton = document.getElementById('newTripButton');
    const tripsButton = document.getElementById('tripsButton');

    renderProfile(await loadProfile());
    await mountUserReminder()

    bindNavButton(accountButton, '/account');
    bindNavButton(newTripButton, '/new-trip');
    bindNavButton(tripsButton, '/trips');

    function bindNavButton(button, targetUrl) {
        if (!button || button.classList.contains('activated')) return;
        button.onclick = () => { window.location.href = targetUrl; };
    }
});
