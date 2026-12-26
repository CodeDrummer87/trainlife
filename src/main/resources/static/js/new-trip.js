document.addEventListener('DOMContentLoaded', async () => {
    const napLocoQuestion = document.getElementById('nap-loco-question');
    const popUpLocoQuestion = document.getElementById('pop-up-loco-question');

    const currentMessage= document.getElementById('currentMessage');
    const railwayList   = sessionStorage.getItem('railways') ?
        JSON.parse(sessionStorage.getItem('railways')) : await loadRailways();

//region .:: R E P O R T :::
    
    const reportDate    = document.getElementById('reportDate');
    setCurrentDate(reportDate);

    const reportTime    = document.getElementById('reportTime');
    const reportRailway = document.getElementById('reportRailway');

    await renderRailways(railwayList, reportRailway);
    reportRailway.value = sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5;
    reportRailway.onchange = async () => {
        await renderRailwayRegions(railwayRegionList, reportRailway.value, railwayRegion);
        await changeSelectedData();
    }

    let reportPointList;
    const railwayRegion = document.getElementById('railwayRegion');
    const railwayRegionList = sessionStorage.getItem('railway-regions') ?
        JSON.parse(sessionStorage.getItem('railway-regions')) : await getRailwayRegions(railwayRegion);
    await renderRailwayRegions(railwayRegionList, reportRailway.value, railwayRegion);
    railwayRegion.onchange = async () => {
        await  changeSelectedData();
    }

    async function changeSelectedData() {
        reportPointList = await getStationsWithTurnoutPoint(railwayRegion.value, reportPoint);
        await renderStations(reportPoint, reportPointList);
    }

    const reportPoint   = document.getElementById('reportPoint');
    reportPointList = await getStationsWithTurnoutPoint(railwayRegion.value, reportPoint);
    await renderStations(reportPoint, reportPointList);

    function setCurrentDate(reportDate) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        reportDate.value = `${yyyy}-${mm}-${dd}`;
    }

    reportDate.onblur = (e) => {
        checkDataValue(e);
    };
    reportDate.onkeydown = (e) => {
        const allowed = ['Enter', 'Tab'];
        if (allowed.includes(e.key)) {
            checkDataValue(e);
        }
    }

    function checkDataValue(e) {
        let v = e.target.value;

        const parts = v.split('-');
        const year = Number(parts[0]);
        const currentYear = new Date().getFullYear();

        if (!Number.isFinite(year) || year > currentYear || year < Number(1900)) {
            displayMessage(currentMessage, 'Некорректно указан год. Установлена текущая дата', false);
            setCurrentDate(reportDate);
            return;
        }
        reportTime.focus();
    }

//endregion

//region .:: T R A I N   T Y P E :::

    const trainTypeSel  = document.getElementById('trainType');

//endregion

//region .:: L O C O M O T I V E :::

    const locoType      = document.getElementById('locoType');
    const locoTypeArr  = sessionStorage.getItem('locomotive-types') ?
        JSON.parse(sessionStorage.getItem('locomotive-types')) : await getAllLocomotiveTypes();
    await renderLocomotiveTypes(locoTypeArr, locoType);

    const locoSeries    = document.getElementById('locoSeries');
    const locoSeriesArr= sessionStorage.getItem('locomotive-series') ?
        JSON.parse(sessionStorage.getItem('locomotive-series')) : await getAllLocomotiveSeries();
    await renderLocomotiveSeries(locoSeries, locoSeriesArr, 1);

    const locoNumber    = document.getElementById('locoNumber');

    const railway       = document.getElementById('railway');
    await renderRailways(railwayList, railway);
    railway.value = sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5;

    const locoDepot     = document.getElementById('locoDepot');
    const locoDepotArr= sessionStorage.getItem('locomotive-depots') ?
        JSON.parse(sessionStorage.getItem('locomotive-depots')) : await getAllLocomotiveDepots();
    await renderLocomotiveDepots(locoDepotArr, sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5);

    const locoShoes     = document.getElementById('locoShoes');

    locoNumber.onkeydown = function(e) {
        if (/^\d$/.test(e.key) && locoNumber.value.length === 4 && !locoNumber.value.includes('/')) {
            locoNumber.value += '/';
        }
        if (e.key.includes('/') && !locoNumber.value.includes('/') && locoNumber.value.length > 2) {
            locoNumber.value += '/';
        }
        inputDigits(e, locoNumber, 9, function() {
            locoDepot.focus();
        })
    }

    locoShoes.oninput = (e) => {
        let v = e.target.value;

        v = v.replace(/[^\d-]/g, '');
        const userDash = v.indexOf('-');
        let first, second;
        if (userDash !== -1) {
            first = v.slice(0, userDash).replace(/-/g, '');
            second = v.slice(userDash + 1).replace(/-/g, '');
        } else {
            let digits = v.replace(/-/g, '');
            if (digits.length > 2) {
                first = digits.slice(0, 2);
                second = digits.slice(2);
            } else {
                first = digits;
                second = '';
            }
        }

        first = first.replace(/^0+/, '');
        if (first.length > 0 && Number(first) > 32) {
            first = '32';
        }
        if (second.length > 1) {
            second = second.slice(0, 1);
        }
        if (second !== '' && Number(second) > 9) {
            second = '9';
        }
        if (first !== '' && second !== '' && Number(second) >= Number(first)) {
            second = String(Math.max(0, Number(first) - 1));
        }
        if (first === '') {
            v = '';
        } else if (second === '' && userDash === -1 && first.length <= 2) {
            v = first;
        } else if (second === '') {
            v = first + '-';
        } else {
            v = first + '-' + second;
        }

        e.target.value = v;
    };

    locoType.onchange = async () => {
        const id = locoType.value;
        await renderLocomotiveSeries(locoSeries, locoSeriesArr, id);
    }

    railway.onchange = async () => {
        const id = railway.value;
        await renderLocomotiveDepots(locoDepotArr, id);
    }

//endregion

//region .:: T R A I N   D A T A :::

    const form4Title    = document.getElementById('form4Title');
    const form4Hint     = document.getElementById('form4Hint');
    const trainNumber   = document.getElementById('trainNumber');
    const trainWeight   = document.getElementById('trainWeight');
    const trainAxles    = document.getElementById('trainAxles');
    const trainLength   = document.getElementById('trainLength');
    const trainTailCarNumber= document.getElementById('trainTailCarNumber');
    const cargo         = document.getElementById('cargo');
    const carBraking    = document.getElementById('carBraking');
    const trainSecuring = document.getElementById('trainSecuring');
    const ditList       = document.getElementById('ditList');
    const addLocoBtn    = document.getElementById('addLocoBtn');

    trainNumber.onkeydown = (e) => {
        if (/^\d$/.test(e.key) && trainNumber.value.length === 4 && !trainNumber.value.includes('/')) {
            trainNumber.value += '/';
        }
        inputDigits(e, trainNumber, 9, function() {
            trainWeight.focus();
        });
    }

    trainWeight.onkeydown = (e) => {
        inputDigits(e, trainWeight, 4, () => {
            trainAxles.focus();
            evaluateTrainSecuring();
        });
    }

    trainAxles.onkeydown = (e) => {
        inputDigits(e, trainAxles, 3, () => {
            trainLength.focus();
        });
    }

    trainLength.onkeydown = (e) => {
        inputDigits(e, trainLength , 3, () => {
            trainTailCarNumber.focus();
        })
    }

    trainTailCarNumber.onkeydown = (e) => {
        inputDigits(e, trainTailCarNumber, 8, () => {
            trainSecuring.focus();
        })
    }

    cargo.onclick = () => {
        cargo.innerText = cargo.innerText === 'ГРУЖЁНОГО' ? 'ПОРОЖНЕГО' : 'ГРУЖЁНОГО';
        evaluateTrainSecuring();
    }
    trainWeight.onblur = () => {
        evaluateTrainSecuring();
    }

    carBraking.onclick = () => {
        carBraking.innerText = carBraking.innerText === 'НЕРАЗДЕЛЬНОЕ' ? 'РАЗДЕЛЬНОЕ' : 'НЕРАЗДЕЛЬНОЕ';
        evaluateTrainSecuring();
    }

    trainSecuring.onkeydown = (e) => {
        const allowed = ['0','1','2','3','4','5','6','7','8','9',
            'Enter', 'ArrowLeft', 'ArrowRight', 'Backspace', 'Т', 'Б', 'Р', '-', ];
        if (!allowed.includes(e.key)) {
            e.preventDefault();
        }
        function checkChar(char) {
            const l = trainSecuring.value.length;
            const unrepeatableAllowed = ['Б', 'Т', 'Р'];
            if (e.key === char && (trainSecuring.value[l - 1] === char
                || unrepeatableAllowed.includes(trainSecuring.value[l - 2]))) {
                e.preventDefault();
            }
        }
        checkChar('Б');
        checkChar('Т');
        checkChar('Р');
        if (e.key === '-' && trainSecuring.value.includes('-')) {
            e.preventDefault();
        }
    }

    const ditNumber = document.getElementById('ditNumber');
    ditNumber.onkeydown = (e) => {
        if (/^\d$/.test(e.key) && ditNumber.value.length === 4 && !ditNumber.value.includes('/')) {
            ditNumber.value += '/';
        }
        inputDigits(e, ditNumber, 9);
    }

    const lerNumber = document.getElementById('lerNumber');
    lerNumber.onkeydown = (e) => {
        if (/^\d$/.test(e.key) && lerNumber.value.length === 4 && !lerNumber.value.includes('/')) {
            lerNumber.value += '/';
        }
        inputDigits(e, lerNumber, 9);
    }

//endregion

//region .:: D E P A R T U R E :::

    const depRailway    = document.getElementById('depRailway');
    await renderRailways(railwayList, depRailway);
    depRailway.value = sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5;
    const depStation    = document.getElementById('depStation');
    await renderStations(depStation, await getStationsByRailway(depRailway.value));

    const depTime       = document.getElementById('depTime');
    const depSignal     = document.getElementById('depSignal');

    depRailway.onchange = async () => {
        const data = await getStationsByRailway(depRailway.value);
        await renderStations(depStation, data);
    }

    depSignal.onkeydown = (e) => {
        inputTrafficLightLetter(e, depSignal);
    }

//endregion

//region .:: B R A K E   T E S T :::

    const form6Hint     = document.getElementById('form6Hint');
    const brakeTestList = document.getElementById('brakeTestList');
    const addBrakeBtn   = document.getElementById('addBrakeBtn');

//endregion

//region .:: P A S S E D   S T A T I O N S :::

    const passList      = document.getElementById('passList');
    const addPassBtn    = document.getElementById('addPassBtn');

//endregion

//region .:: L I M I T S :::

    const limits        = document.getElementById('limits');
    const addLimitBtn  = document.getElementById('addLimitBtn');

//endregion

//region .:: S T O P S :::

    const stopList      = document.getElementById('stopList');
    const addStopBtn    = document.getElementById('addStopBtn');

//endregion

//region .:: N O T E S :::

    const notes         = document.getElementById('notes');

//endregion

//region .:: A R R I V A L :::

    const arrRailway    = document.getElementById('arrRailway');
    await renderRailways(railwayList, arrRailway);
    const arrStation    = document.getElementById('arrStation');
    arrRailway.value = sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5;
    await renderStations(arrStation, await getStationsByRailway(arrRailway.value));
    arrRailway.onchange = async () => {
        const data = await getStationsByRailway(arrRailway.value);
        await renderStations(arrStation, data);
    }

    const arrTime       = document.getElementById('arrTime');
    const arrSignal     = document.getElementById('arrSignal');
    arrSignal.onkeydown = (e) => {
        inputTrafficLightLetter(e, arrSignal);
    }

    const handoverTime  = document.getElementById('handoverTime');

//endregion


    renderProfile(await loadProfile());
    await mountUserReminder();
    await initNewTrip();

    document.getElementById('accountButton').onclick = () => {
        window.location.href = '/account';
    }

    function createEmptyTrip() {
        return {
            trainType: 'TRAIN',
            loco: { typeId: '', seriesId: '', number: '', depotId: '', shoes: '' },
            number: '',
            train: { weight: '', axles: '', length: '', tailCarNumber: '', securing: '' },
            dit: [],   //.:: Dead In Tow
            departure: { stationId: '', time: '', signal: '' },
            brakeTests: [],
            passStations: [],
            limits: [],
            stops: [],
            notes: '',
            arrival: { stationId: '', time: '', signal: '' },
        };
    }

    async function initNewTrip() {
        const saveBtn = document.getElementById('saveBtn');
        const addTrainBtn = document.getElementById('addTrainBtn');

        const report = { date: '', time: '', pointId: '', handoverTime: '' };
        let currentTrip = createEmptyTrip();
        const trips = [];

        let currentStep = 1;

        function goTo(index) {
            if (index < 0 || index >= forms.length) return;
            syncCurrentForm();

            const outgoing = forms[current];
            const incoming = forms[index];

            outgoing.classList.remove('active');
            outgoing.classList.add('leave-left');

            incoming.style.transition = 'none';
            incoming.classList.remove('active', 'leave-left');
            incoming.style.transform = 'translateX(-60px)';
            incoming.style.opacity = '0';
            void incoming.offsetWidth;
            incoming.style.transition = '';
            incoming.style.transform = '';
            incoming.style.opacity = '';
            incoming.classList.add('active');

            current = index;
            currentStep = Number(incoming.dataset.step);
            updateDots();
            checkComplete();
        }

        stage.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            if (btn.classList.contains('btn-next')) {
                e.preventDefault();
                if (validateStep(currentStep)) goTo(current + 1);
                else displayMessage(currentMessage, 'Заполните обязательные поля', false);
            } else if (btn.classList.contains('btn-back')) {
                e.preventDefault();
                goTo(current - 1);
            }
        });

        function validateStep(step) {
            const form = forms.find(f => Number(f.dataset.step) === step);
            if (!form) return true;

            if (step === 2) {
                return !!trainTypeSel.value;
            }

            if (step === 3) {
                return !!locoType.value && !!locoSeries.value
                    && !!locoNumber.value.trim() && !!locoDepot.value && !!locoShoes.value.trim();
            }

            if (step === 4 && currentTrip.trainType === 'DIT') {
                const rows = Array.from(ditList.querySelectorAll('.dit-row'));
                if (rows.length === 0) return false;
                return rows.every(r => r.querySelector('select').value && r.querySelector('input').value.trim());
            }

            if (step === 6 && currentTrip.trainType !== 'LER') {
                const rows = Array.from(brakeTestList.querySelectorAll('.brake-row'));
                if (rows.length === 0) return false;
                return rows.every(r => r.querySelector('input').value);
            }

            const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
            for (const f of fields) {
                if (f.closest('.variant[hidden]')) continue;
                if (!String(f.value || '').trim()) return false;
            }
            return true;
        }

        function syncCurrentForm() {
            if (currentStep === 1) {
                report.date  = reportDate.value;
                report.time  = reportTime.value;
                report.pointId = reportPoint.value;
            } else if (currentStep === 2) {
                currentTrip.trainType = trainTypeSel.value || 'TRAIN';
                applyVariant();
            } else if (currentStep === 3) {
                currentTrip.loco = {
                    typeId:   locoType.value,
                    seriesId: locoSeries.value,
                    number: locoNumber.value.trim(),
                    depotId:  locoDepot.value,
                    shoes:  locoShoes.value.trim(),
                };
            } else if (currentStep === 4) {
                syncForm4();
            } else if (currentStep === 5) {
                currentTrip.departure = {
                    stationId: depStation.value,
                    time: depTime.value,
                    signal: depSignal.value,
                };
            } else if (currentStep === 6) {
                if (currentTrip.trainType === 'LER') {
                    currentTrip.brakeTests = ['Проба тормозов на первом удалении'];
                } else {
                    currentTrip.brakeTests = Array.from(brakeTestList.querySelectorAll('.brake-row'))
                        .map(r => r.querySelector('input').value);
                }
            } else if (currentStep === 7) {
                currentTrip.passStations = Array.from(passList.querySelectorAll('.dynamic-row'))
                    .map(row =>
                        `ст.${row.getElementsByTagName('select')[1].selectedOptions[0]?.textContent.trim()} - ${row.querySelector('input').value.trim()}`
                    );
            } else if (currentStep === 8) {
                currentTrip.limits = Array.from(limits.querySelectorAll('.dynamic-row'))
                    .map(r => r.querySelector('input').value.trim());
            } else if (currentStep === 9) {
                currentTrip.stops = Array.from(stopList.querySelectorAll('.dynamic-row'))
                    .map(r => r.querySelector('input').value.trim());
            } else if (currentStep === 10) {
                currentTrip.notes = notes.value;
            } else if (currentStep === 11) {
                currentTrip.arrival = {
                    stationId: arrStation.value,
                    time: arrTime.value,
                    signal: arrSignal.value,
                };
                report.handoverTime = handoverTime.value;
            }
        }

        function syncForm4() {
            const type = currentTrip.trainType;
            if (type === 'TRAIN') {
                currentTrip.number = trainNumber.value.trim();
                currentTrip.train = {
                    weight: trainWeight.value.trim(),
                    axles:  trainAxles.value.trim(),
                    length: trainLength.value.trim(),
                    tailCarNumber: trainTailCarNumber.value.trim(),
                    securing: trainSecuring.value.trim(),
                };
            } else if (type === 'DIT') {
                currentTrip.number = ditNumber.value.trim();
                currentTrip.dit = Array.from(ditList.querySelectorAll('.dit-row'))
                        .map(row =>
                            `${row.getElementsByTagName('select')[1].selectedOptions[0]?.textContent.trim()}-${row.querySelector('input').value.trim()}`
                        );
            } else if (type === 'LER') {
                currentTrip.number = lerNumber.value.trim();
            }
        }

        function applyVariant() {
            const type = currentTrip.trainType;

            stage.querySelectorAll('.form-card[data-step="4"] .variant').forEach(v => {
                v.hidden = !v.dataset.variant.split(/\s+/).includes(type);
            });
            form4Title.textContent =
                type === 'TRAIN'   ? 'Данные поезда' :
                    type === 'DIT' ? 'Сплотка'      :
                        'Следование резервом';
            form4Hint.textContent =
                type === 'TRAIN'   ? 'Номер поезда и параметры состава' :
                    type === 'DIT' ? 'Номер и локомотивы' :
                        'Номер поезда';

            stage.querySelectorAll('.form-card[data-step="6"] .variant').forEach(v => {
                v.hidden = !v.dataset.variant.split(/\s+/).includes(type);
            });
            form6Hint.textContent =
                type === 'LER' ? 'Проба на первом удалении' : 'Места опробывания тормозов';
        }

        trainTypeSel.addEventListener('change', () => {
            currentTrip.trainType = trainTypeSel.value || 'TRAIN';
            applyVariant();
            if (currentTrip.trainType === 'LER') {
                brakeTestList.replaceChildren();
            }
            if (currentTrip.trainType !== 'LER' && brakeTestList.children.length === 0) {
                brakeTestList.appendChild(makeBrakeRow());
            }
            checkComplete();
        });

        async function makeLocoRow(series = '', number = '') {
            const row = document.createElement('div');
            row.className = 'dynamic-row dit-row';

            const selLocoType = document.createElement('select');
            selLocoType.required = true;
            await renderLocomotiveTypes(locoTypeArr, selLocoType);

            const selSeries = document.createElement('select');
            selSeries.required = true;
            await renderLocomotiveSeries(selSeries, locoSeriesArr, 1);
            selLocoType.onchange = async () => {
                const id = selLocoType.value;
                await renderLocomotiveSeries(selSeries, locoSeriesArr, id);
            }

            const inpNumber = document.createElement('input');
            inpNumber.type = 'text';
            inpNumber.placeholder = 'Номер';
            inpNumber.required = true;
            inpNumber.onkeydown = function(e) {
                if (/^\d$/.test(e.key) && inpNumber.value.length === 4 && !inpNumber.value.includes('/')) {
                    inpNumber.value += '/';
                }
                if (e.key.includes('/') && !inpNumber.value.includes('/') && inpNumber.value.length > 2) {
                    inpNumber.value += '/';
                }
                inputDigits(e, inpNumber, 9);
            }

            const removeButton = createRemoveButton(row, checkComplete);

            row.append(selLocoType, selSeries, inpNumber, removeButton);
            return row;
        }
        addLocoBtn.addEventListener('click', async () => ditList.appendChild(await makeLocoRow()));

        function makeBrakeRow() {
            const row = document.createElement('div');
            row.className = 'dynamic-row brake-row';

            const input = document.createElement('input');
            input.required = true;
            input.placeholder = 'ПТ (V) Перегон << км.пк >>';

            const removeButton = createRemoveButton(row, checkComplete);

            row.append(input, removeButton);
            return row;
        }
        addBrakeBtn.addEventListener('click', () => brakeTestList.appendChild(makeBrakeRow()));


        async function makePassRow(station = '', time = '') {
            const row = document.createElement('div');
            row.className = 'dynamic-row';

            const rlw = document.createElement('select');
            rlw.required = true;
            rlw.innerHTML = `<option value="" disabled ${station ? '' : 'selected'}>⤷ дороги</option>`;
            await renderRailways(railwayList, rlw);
            rlw.value = sessionStorage.getItem('railwayId');

            const sel = document.createElement('select');
            sel.required = true;
            await renderStations(sel, await getStationsByRailway(rlw.value));
            rlw.onchange = async () => {await renderStations(sel, await getStationsByRailway(rlw.value))}

            const inp = document.createElement('input');
            inp.type = 'time';
            inp.required = true;
            inp.value = time;

            const removeButton = createRemoveButton(row, checkComplete);

            row.append(rlw, sel, inp, removeButton);
            return row;
        }
        addPassBtn.addEventListener('click', async () => passList.appendChild(await makePassRow()));

        function makeLimitRow(place = '') {
            const row = document.createElement('div');
            row.className = 'dynamic-row';

            const inp = document.createElement('input');
            inp.type = 'text';
            inp.placeholder = 'км.пк / станция, скорость, № пути';
            inp.required = true;
            inp.value = place;

            const removeButton = createRemoveButton(row, checkComplete);

            row.append(inp, removeButton);
            return row;
        }
        addLimitBtn.addEventListener('click', () => limits.appendChild(makeLimitRow()));

        function makeStopRow(place = '') {
            const row = document.createElement('div');
            row.className = 'dynamic-row';

            const inp = document.createElement('input');
            inp.type = 'text';
            inp.placeholder = 'км.пк / станция, сигнал - T ост || T отпрв';
            inp.required = true;
            inp.value = place;

            const removeButton = createRemoveButton(row, checkComplete);

            row.append(inp, removeButton);
            return row;
        }
        addStopBtn.addEventListener('click', () => stopList.appendChild(makeStopRow()));


        function isTripComplete() {
            if (!report.date || !report.time || !report.pointId) return false;
            if (!currentTrip.trainType) return false;

            const l = currentTrip.loco || {};
            if (!l.typeId || !l.seriesId || !l.number || !l.depotId || !l.shoes) return false;

            const t = currentTrip.trainType;
            if (t === 'TRAIN') {
                const tr = currentTrip.train || {};
                if (!tr.weight || !tr.axles || !tr.length || !tr.tailCarNumber || !tr.securing) return false;
            } else if (t === 'DIT') {
                const sp = currentTrip.dit || [];
                if (currentTrip.dit.length === 0) return false;
            }

            const d = currentTrip.departure || {};
            if (!d.stationId || !d.time || !d.signal) return false;

            if (t !== 'LER') {
                const brakes = currentTrip.brakeTests || [];
                if (brakes.length === 0 || brakes.some(b => !b)) return false;
            }

            const a = currentTrip.arrival || {};
            if (!a.stationId || !a.time || !a.signal) return false;

            return true;
        }

        function isTripCompleteForSave() {
            if (!isTripComplete()) return false;
            if (!report.handoverTime) return false;
            return true;
        }

        function checkComplete() {
            syncCurrentForm();
            saveBtn.disabled = !isTripCompleteForSave();
            addTrainBtn.disabled = !!report.handoverTime;
        }

        stage.addEventListener('input', checkComplete);
        stage.addEventListener('change', checkComplete);


        addTrainBtn.addEventListener('click', () => {
            if (report.handoverTime) return;
            syncCurrentForm();

            if (!isTripComplete()) {
                displayMessage(currentMessage, 'Заполните обязательные поля текущего поезда', false);
                return;
            }

            trips.push(currentTrip);
            currentTrip = createEmptyTrip();

            displayPopUpQuestion(true);
            document.getElementById('pop-up-yes').onclick = () => {
                resetForms2to10(false);
                hidePopUpQuestion();
            }
            document.getElementById('pop-up-no').onclick = () => {
                resetForms2to10(true);
                hidePopUpQuestion();
            }
        });

        saveBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            syncCurrentForm();
            if (!isTripCompleteForSave()) return;

            const payload = {
                report: { ...report },
                trips: [...trips, currentTrip],
            };
            const id = localStorage.getItem('user-id');
            const result = await saveNewTrip(id, payload);
            if (!result.ok) return;

            if (pendingPhotos.length > 0 && result.locomotiveId) {
                await uploadPendingPhotos(result.locomotiveId);
            }

            setCurrentDate(reportDate);
            reportTime.value = '';
            reportRailway.value = sessionStorage.getItem('railwayId') ? sessionStorage.getItem('railwayId') : 5;
            railwayRegion.selectedIndex = 0;
            reportPoint.selectedIndex = 0;
            resetForms2to10(true);
            goTo(0);
        });

        async function uploadPendingPhotos(locomotiveId) {
            const title = `${locoSeries.selectedOptions[0]?.textContent || ''}-${locoNumber.value.trim()}`;
            let success = 0;
            for (const file of pendingPhotos) {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('title', title);
                try {
                    const response = await fetch(URI + `/locomotive-photos/${locomotiveId}/photo`, {
                        method: 'POST',
                        credentials: 'include',
                        body: formData
                    });
                    if (response.ok) {
                        success++;
                    } else {
                        const err = await response.json().catch(() => {});
                        displayMessage(currentMessage, `Ошибка загрузки фото: ${err.error || response.status}`, false);
                    }
                } catch (_) {
                    displayMessage(currentMessage, 'Ошибка сети при загрузке фото', false);
                }
            }
            if (success > 0) {
                displayMessage(currentMessage, `Загружено фото: ${success}`, true);
            }
            pendingPhotos = [];
            updatePhotoPreview();
        }

        function resetForms2to10(isIncludeLoco) {

            trainTypeSel.value = 'TRAIN';
            currentTrip.trainType = 'TRAIN';
            applyVariant();

            if (isIncludeLoco) {
                locoType.selectedIndex = 0;
                locoSeries.selectedIndex = 0;
                locoNumber.value = '';
                locoDepot.selectedIndex = 0;
                locoShoes.value = '';
            }

            ['trainNumber', 'trainWeight', 'trainAxles', 'trainLength', 'trainTailCarNumber', 'trainSecuring',
                'ditNumber', 'lerNumber'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            ditList.replaceChildren();

            depStation.selectedIndex = 0;
            depTime.value = '';
            depSignal.value = '';

            brakeTestList.replaceChildren();
            brakeTestList.appendChild(makeBrakeRow());
            currentTrip.brakeTests = [];

            passList.replaceChildren();
            limits.replaceChildren();
            stopList.replaceChildren();
            currentTrip.passStations = [];
            currentTrip.stops = [];

            notes.value = '';
            currentTrip.notes = '';

            arrStation.selectedIndex = 0;
            arrTime.value = '';
            arrSignal.value = '';
            currentTrip.arrival = { stationId: '', time: '', signal: '' };

            checkComplete();
        }

        function hidePopUpQuestion() {
            displayPopUpQuestion(false);
            goTo(1);
            displayMessage(currentMessage, `Поезд добавлен в очередь (${trips.length})`, true);
        }


        applyVariant();
        brakeTestList.appendChild(makeBrakeRow());
        checkComplete();
    }

    async function getStationsWithTurnoutPoint(railwayRegionId, select) {
        try {
            const result = await fetch(URI + `/stations/railway-region/${railwayRegionId}/with-turnout-point`, {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки списка станций', false);
                throw new Error(`HTTP ${result.status}`);
            }

            return await result.json();
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderStations(select, data) {
        select.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            select.appendChild(option);
            return;
        }

        data
            .slice()
            .forEach(r => {
                const opt = createOption(r.id, `${r.stationTitle} (${r.railwayAbbreviation})`);
                select.appendChild(opt);
            });
        select.selectedIndex = 0;
    }

    async function getAllLocomotiveTypes() {
        try {
            const result = await fetch(URI + "/locomotive-types", {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки типов локомотивов', false);
                throw new Error(`HTTP ${result.status}`);
            }

            const data = await result.json();
            sessionStorage.setItem('locomotive-types', JSON.stringify(data));
            return data;
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderLocomotiveTypes(data, targetElement) {
        targetElement.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            targetElement.appendChild(option);
            return;
        }

        data
            .slice()
            .forEach(t => {
                const opt = createOption(t.id, `${t.title}`);
                targetElement.appendChild(opt);
            });
        targetElement.selectedIndex = 0;
    }

    async function getAllLocomotiveSeries() {
        try {
            const result = await fetch(URI + '/locomotive-series', {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки серий локомотивов', false);
                throw new Error(`HTTP: ${result.status}`);
            }

            const data = await result.json();
            sessionStorage.setItem('locomotive-series', JSON.stringify(data));
            return data;
        } catch {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderLocomotiveSeries(targetElement, data, id) {
        targetElement.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            targetElement.appendChild(option);
            return;
        }

        data
            .slice()
            .filter(t => t.locoTypeId == id)
            .forEach(t => {
                const opt = createOption(t.id, `${t.title}`);
                targetElement.appendChild(opt);
            });
        targetElement.selectedIndex = 0;
    }

    async function loadRailways() {
        try {
            const result = await fetch(URI + '/railways', {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки списка железных дорог', false);
                throw new Error(`HTTP: ${result.status}`);
            }

            const data = await result.json();
            sessionStorage.setItem('railways', JSON.stringify(data));
            return data;
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderRailways(data, select) {
        select.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            select.appendChild(option);
            return;
        }

        data
            .slice()
            .forEach(r => {
                const opt = createOption(r.id, `${r.abbreviation}`);
                select.appendChild(opt);
            });
        select.selectedIndex = 0;
    }

    async function getRailwayRegions(select) {
        try {
            const result = await fetch(URI + '/railway-regions', {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки регионов железной дороги', false);
                throw new Error(`HTTP: ${result.status}`);
            }

            const data = await result.json();
            if (data.length > 0) {
                sessionStorage.setItem('railway-regions', JSON.stringify(data));
            }
            return data;
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderRailwayRegions(data, railwayId, select) {
        select.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            locoType.appendChild(option);
            return;
        }

        data
            .slice()
            .filter(r => r.railwayId == railwayId)
            .forEach(r => {
                const opt = createOption(r.id, `${r.title}`);
                select.appendChild(opt);
            });
        select.selectedIndex = 0;
    }

    async function getAllLocomotiveDepots() {
        try {
            const result = await fetch(URI + '/locomotive-depots', {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки списка депо', false);
                throw new Error(`HTTP: ${result.status}`);
            }

            const data = await result.json();
            sessionStorage.setItem('locomotive-depots', JSON.stringify(data));
            return data;
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }

    async function renderLocomotiveDepots(data, id) {
        locoDepot.replaceChildren();
        if (!data || data.length === 0) {
            const option = createDefaultOption('Увы!.. =(');
            locoDepot.appendChild(option);
            return;
        }

        data
            .slice()
            .filter(d => d.railwayId == id)
            .sort(d => d.id)
            .forEach(d => {
                const opt = createOption(d.id, `${d.shortTitle}`);
                locoDepot.appendChild(opt);
            });
        locoDepot.selectedIndex = 0;
    }

    async function evaluateTrainSecuring() {
        const cargoRatio = cargo.innerText === 'ГРУЖЁНОГО' ? 0.3 : 0.8;
        const carBrakingRatio = carBraking.innerText === 'НЕРАЗДЕЛЬНОЕ' ? 4 : 2;

        const locoShoesData = locoShoes.value.split('-');
        const numberOfLocoShoes = locoShoesData.length > 1 ?
            Number(locoShoesData[0]) - Number(locoShoesData[1]) : locoShoesData[0];
        const weightByBrakeShoes = Number(numberOfLocoShoes) * 100 / cargoRatio;

        let numberOfHandBrakes;
        if (weightByBrakeShoes > Number(trainWeight.value)) {
            const ratio = cargoRatio === 0.3 ? 333.333 : 125;
            const locoShoesRequired = Math.ceil((trainWeight.value) / ratio);
            trainSecuring.value  = `${locoShoesRequired}ТБ`;
        } else {
            numberOfHandBrakes = (Number(trainWeight.value) - weightByBrakeShoes) * 0.8 / 100 / carBrakingRatio;
            trainSecuring.value = `${numberOfLocoShoes}ТБ - ${Math.ceil(numberOfHandBrakes)}РТ`;
        }
    }

    async function getStationsByRailway(id) {
        try {
            const result = await fetch(URI + `/stations/railway/${id}`, {
                headers: {'Accept': 'application/json'},
                credentials: 'include'
            });

            if (!result.ok) {
                displayMessage(currentMessage, 'Ошибка загрузки станций заданной дороги', false);
                throw new Error(`HTTP ${result.status}`);
            }

            return await result.json();
        } catch (err) {
            displayMessage(currentMessage, 'Нет соединения с сервером', false);
        }
    }


//region .:: PHOTO UPLOAD :::
    const locoPhoto = document.getElementById('loco_photo');
    const photoBadge = document.getElementById('photoBadge');

    const photoInput = document.createElement('input');
    photoInput.type = 'file';
    photoInput.multiple = true;
    photoInput.accept = 'image/jpeg,image/png,image/webp';
    photoInput.hidden = true;
    document.body.appendChild(photoInput);

    let pendingPhotos = [];
    let previewUrl = null;

    function updatePhotoBadge() {
        if (pendingPhotos.length === 0) {
            photoBadge.hidden = true;
            photoBadge.textContent = '';
        } else {
            photoBadge.hidden = false;
            photoBadge.textContent = pendingPhotos.length > 99 ? '99+' : String(pendingPhotos.length);
        }
    }

    function updatePhotoPreview() {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            previewUrl = null;
        }
        if (pendingPhotos.length > 0) {
            previewUrl = URL.createObjectURL(pendingPhotos[0]);
            locoPhoto.src = previewUrl;
        } else {
            locoPhoto.src = locoPhoto.dataset.original || '../images/placeholder.png';
        }
        updatePhotoBadge();
    }

    locoPhoto.addEventListener('click', () => photoInput.click());

    photoInput.addEventListener('change', () => {
        const files = Array.from(photoInput.files || []);
        if (files.length === 0) return;
        pendingPhotos = pendingPhotos.concat(files);
        updatePhotoPreview();
        photoInput.value = '';
    });

//endregion :::::::::

    async function saveNewTrip(id, trip) {
        try {
            const response = await fetch(URI + `/reports/${id}`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify(trip)
            });
            if (response.ok) {
                const result = await response.json();
                displayMessage(currentMessage, result.message, true);
                return { ok: true, locomotiveId: result.locomotiveId };
            }
            const err = await response.json().catch(() => {});
            displayMessage(currentMessage, err.error, false);
            return { ok: false };
        } catch (_) {
            displayMessage(currentMessage, 'Ошибка сети', false);
            return { ok: false };
        }
    }

    function displayPopUpQuestion(truth) {
        if (truth) {
            napLocoQuestion.style.display = 'block';
            popUpLocoQuestion.style.display = 'flex';
        } else {
            napLocoQuestion.style.display = 'none';
            popUpLocoQuestion.style.display = 'none';
        }
    }

    (function initLocoPhotoHover() {
        const img = document.getElementById('loco_photo');
        if (!img) return;

        let hoverSrc = img.dataset.hover;
        if (!hoverSrc) return;

        let hoverAvailable = null;
        let checking = false;

        function checkHoverImage() {
            return new Promise((resolve) => {
                if (hoverAvailable !== null) return resolve(hoverAvailable);
                if (checking) return resolve(false);

                checking = true;
                const probe = new Image();

                const done = (ok) => {
                    checking = false;
                    hoverAvailable = ok;
                    resolve(ok);
                };

                probe.onload = () => done(true);
                probe.onerror = () => done(false);

                setTimeout(() => {
                    if (checking) done(false);
                }, 3000);

                probe.src = hoverSrc + (hoverSrc.includes('?') ? '&' : '?') + 't=' + Date.now();
            });
        }

        img.addEventListener('mouseenter', async () => {
            if (pendingPhotos.length > 0) return;
            const original = img.dataset.original || img.getAttribute('src');

            const ok = await checkHoverImage();
            if (!ok) return;

            if (!img.matches(':hover')) return;

            img.src = hoverSrc;
        });

        img.addEventListener('mouseleave', () => {
            if (pendingPhotos.length > 0) return;
            img.src = img.dataset.original || img.getAttribute('src');
        });

        img.addEventListener('error', () => {
            img.src = img.dataset.original || '../images/placeholder.png';
            hoverAvailable = false;
        });


        window.addEventListener('online', () => { hoverAvailable = null; });
        window.addEventListener('offline', () => { hoverAvailable = false; });

        const observer = new MutationObserver(() => {
            hoverAvailable = null;
        });
        observer.observe(img, { attributes: true, attributeFilter: ['src', 'data-hover'] });
    })();
});
