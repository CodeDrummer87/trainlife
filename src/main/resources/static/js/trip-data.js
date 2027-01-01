document.addEventListener('DOMContentLoaded', async () => {

    const deleteTripBtn = document.getElementById('deleteTripBtn');
    const currentMessage = document.getElementById('currentMessage');
    const nap = document.getElementById('nap-confirm-delete');
    const popUp = document.getElementById('pop-up-confirm-delete');


    deleteTripBtn.onclick = () => {
        displayPopUpConfirm(true);
    }

    const confirmYes = document.getElementById('pop-up-yes');
    const confirmNo = document.getElementById('pop-up-no');

    confirmNo.onclick = () => {
        displayPopUpConfirm(false);
    }

    const params = new URLSearchParams(window.location.search);
    const returnPage = params.get('page') || '0';
    const reportId = params.get('reportId');
    const trainId = params.get('trainId');

    confirmYes.onclick = async () => {
        if (!/^\d+$/.test(reportId) || !/^\d+$/.test(trainId)) {
            window.location.href = '/trips';
            return;
        }
        try {
            const result = await fetch(URI + `/reports/${reportId}/trains/${trainId}`,{
                method: 'DELETE',
                credentials: 'include'
            });

            if (result.ok) {
                window.location.href = `/trips?page=${encodeURIComponent(returnPage)}`;
                sessionStorage.setItem('trips.message', 'Поездка удалена');
                return;
            }

            const err = await result.json().catch(() => {});
            displayMessage(currentMessage, err.error || 'Не удалось удалить поездку', false);
            displayPopUpConfirm(false);
        } catch (err) {
            displayPopUpConfirm(false);
            displayMessage(currentMessage, ".:: Ошибка доступа", false);
        }
    }

    document.getElementById('backToTripList').onclick = () => {
        window.location.href = `/trips?page=${encodeURIComponent(returnPage)}`;
    }

    if (!reportId || !trainId) {
        window.location.href = '/trips?';
    } else {
        try {
            const result = await fetch(URI + `/trains/selected?${params}`,
                { credentials: 'include' });

            if (result.ok) {
                const trainData = await result.json();
                await render(trainData);
                return true;
            }

            const err = await result.json().catch(() => {});
            displayMessage(currentMessage, err.error, false);
        } catch (_) {
            displayMessage(currentMessage, "Ошибка сети / токен истёк", false);
        }
    }

    async function render(data) {
        document.getElementById('attending').textContent = data.attending;
        const locomotive = document.getElementById('loco');
        locomotive.textContent = data.locoData;
        locomotive.dataset.id = data.locomotiveId;

        document.getElementById('route').textContent = data.route;

        const departure = document.getElementById('departure');
        {
            const p = createParagraph(data.departure.replace(' ', '\n'));
            p.classList.add('pre-text');
            departure.appendChild(p);
        }

        const trainData = data.data.split(';');
//region .:: TRAIN :::
        if (data.trainType === 'TRAIN') {
            const train = document.getElementById('train');
            train.classList.replace('trip-optional', 'trip-train');

            trainData.unshift(data.number);
            train.querySelectorAll('span').forEach((span, index) => {

                const result = trainData[index].split(' ');
                span.textContent = result.length > 1 ? result[1] : result[0];
            });
        }
//endregion

//region .:: DIT :::
        if (data.trainType === 'DIT') {
            const dit = document.getElementById('dit');
            dit.classList.replace('trip-optional', 'trip-train');

            document.querySelector('#dit > p > span').textContent = data.number;
            trainData.forEach((string, i) => {
                const p = createParagraph((i + 1) + ') ');
                p.classList.add('label-block');
                const s = createSpan(string);
                p.appendChild(s);
                dit.appendChild(p);
            });
        }
//endregion

//region .:: LER :::
        if (data.trainType === 'LER') {
            const ler = document.getElementById('ler');
            ler.classList.replace('trip-optional', 'trip-train');

            document.querySelector('#ler > p > span').textContent = data.number;
        }
//endregion

        const arrival = document.getElementById('arrival');
        {
            const p = createParagraph(data.arrival.replace(' ', '\n'));
            p.classList.add('pre-text');
            arrival.appendChild(p);
        }

        const handoverTime = document.getElementById('handoverTime');
        handoverTime.textContent = data.handOverTime;

        const brakeTest = document.getElementById('brakeTest');
        const brakes = data.brakeTests.split(';');
        for (const brake of brakes) {
            const text = brake.replace('( )', '(✔)').replace('<< ', '≪').replace(' >>', '≫');
            const p = createParagraph('• ' + text);
            p.classList.add('par-block');
            brakeTest.appendChild(p);
        }

        if (data.passedStations) {
            const passed = document.getElementById('passed');
            passed.classList.replace('trip-optional', 'trip-section');
            data.passedStations.split(';').forEach(station => {
                const p = createParagraph('• ' + station);
                p.classList.add('par-block');
                passed.appendChild(p);
            });
        }

        if (data.limits) {
            const limits = document.getElementById('limits');
            limits.classList.replace('trip-optional', 'trip-section');
            data.limits.split(';').forEach(limit => {
                const p = createParagraph('• ' + limit);
                p.classList.add('par-block');
                limits.appendChild(p);
            });
        }

        if (data.stops) {
            const stops = document.getElementById('stops');
            stops.classList.replace('trip-optional', 'trip-section');
            data.stops.split(';').forEach(stop => {
                const p = createParagraph('• ' + stop);
                p.classList.add('par-block');
                stops.appendChild(p);
            });
        }

        if (data.notes) {
            const notes = document.getElementById('notes');
            notes.classList.replace('trip-optional', 'trip-section');
            data.notes.split(';').forEach(note => {
                const p = createParagraph('• ' + note);
                p.classList.add('par-block');
                notes.appendChild(p);
            });
        }
    }

    function displayPopUpConfirm(truth) {
        if (truth) {
            nap.style.display = 'block';
            popUp.style.display = 'flex';
        } else {
            nap.style.display = 'none';
            popUp.style.display = 'none';
        }
    }
});
