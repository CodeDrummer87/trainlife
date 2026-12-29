document.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);
    const reportId = params.get('reportId');
    const trainId = params.get('trainId');

    if (!reportId || !trainId) {
        //.:: temporary code :::
        alert('Ошибка! Параметры не были переданы!');
        window.location.href = '/trips?';
    }

});