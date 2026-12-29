document.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);
    const reportId = params.get('reportId');
    const trainId = params.get('trainId');

    if (!reportId || !trainId) {
        //.:: temporary code :::
        alert('Ошибка! Параметры не были переданы!');
        window.location.href = '/trips?';
    }

    document.getElementById('backToTripList').onclick = () => {
        window.location.href = '/trips';
    }

    //.:: Проверить :::

    // function setOptionalBlock(blockId, contentId, hasData, html) {
    //     const block = document.getElementById(blockId);
    //     const content = document.getElementById(contentId);
    //     if (hasData) {
    //         content.innerHTML = html;
    //         block.hidden = false;
    //     } else {
    //         block.hidden = true;
    //         content.innerHTML = '';
    //     }
    // }

    function toggleOptional(blockId, hasData) {
        const el = document.getElementById(blockId);
        if (el) el.hidden = !hasData;
    }
});
