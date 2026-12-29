document.addEventListener('DOMContentLoaded', async () => {

    const currentMessage = document.getElementById('currentMessage');
    document.getElementById('backToTripList').onclick = () => {
        window.location.href = '/trips';
    }

    const params = new URLSearchParams(window.location.search);
    const reportId = params.get('reportId');
    const trainId = params.get('trainId');

    if (!reportId || !trainId) {
        window.location.href = '/trips?';
    } else {
        try {
            const result = await fetch(URI + `/reports/selected?${params}`,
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
            const p = createParagraph(data.departure);
            p.classList.add('pre-text');
            departure.appendChild(p);
        }

        const trainData = data.data.split(';');
        trainData.unshift(data.number);
        const train = document.getElementById('train');
        train.querySelectorAll('span').forEach((span, index) => {

            const result = trainData[index].split(' ');
            span.textContent = result.length > 1 ? result[1] : result[0];
        });

        const arrival = document.getElementById('arrival');
        {
            const p = createParagraph(data.arrival);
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
});
