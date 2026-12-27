document.addEventListener('DOMContentLoaded', async () => {
    const currentMessage= document.getElementById('currentMessage');

    await (async () => {
        try {
            const profile = await loadProfile();
            renderProfile(profile);
        } catch (e) {
            displayMessage(currentMessage, 'Ошибка загрузки профиля:', false);
        }
    })();
});