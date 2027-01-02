document.addEventListener('DOMContentLoaded', async () => {

    const initialPage = Math.max(
        0,
        parseInt(new URLSearchParams(window.location.search).get('page') || '0', 10) || 0
    );

    (() => {
        'use strict';

        const PAGE_SIZE = 13;
        const API_URL = URI + '/trains';

        const tbody = document.getElementById('tripsTableBody');
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        const pageInfo = document.getElementById('pageInfo');

        let currentPage = 0;
        let totalPages = 0;
        let requestId = 0;
        let sortBy = 'id';
        let sortDirection = false;

        const escapeHtml = (value) => {
            if (value === null || value === undefined) return '';
            return String(value)
                .replaceAll('&', '&amp;')
                .replaceAll('<', '&lt;')
                .replaceAll('>', '&gt;')
                .replaceAll('"', '&quot;')
                .replaceAll("'", '&#39;');
        };

        //.:: Форматирование "явка: 12.03.2025г. в 08:30" -> "12.03.2025 08:30"
        const formatAttending = (attending) => {
            if (!attending) return '';
            return attending
                .replace(/^явка:\s*/i, '')
                .replace(/\s*г\.\s*в\s*/i, ' ')
                .trim();
        };

        const formatHandover = (time) => time ? time.trim() : '';

        const renderRows = (content, page = 0) => {
            if (!content || content.length === 0) {
                tbody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="6">Поездок пока нет</td>
                </tr>`;
                return;
            }

            const offset = page * PAGE_SIZE;

            tbody.innerHTML = content.map((item, i) => {
                const isEven = (offset + i) % 2 === 0;
                const rowClass = isEven ? 'trip-row' : 'trip-row even-row';
                return `
        <tr data-report-id="${item.reportId}" data-train-id="${item.trainId}" class="${rowClass}">
            <td>${escapeHtml(item.trainNumber ?? '—')}</td>
            <td title="${item.route || ''}">${escapeHtml(makeAbbreviation(item.route || '') || '—')}</td>
            <td class="td-train-type">${escapeHtml(getTrainType(item.trainType))}</td>
            <td title="${item.locoSeriesNumber.match(/\(([^)]*)\)/)?.[1]}">${escapeHtml((item.locoSeriesNumber).split(' ')[0] || '—')}</td>
            <td class="nowrap">${escapeHtml(formatAttending(item.attending))}</td>
            <td class="nowrap">${escapeHtml(formatHandover(item.handOverTime))}</td>
        </tr>`;
            }).join('');
        };

        function getTrainType(keyWord) {
            switch (keyWord) {
                case 'TRAIN': return 'ПОЕЗД';
                case 'DIT': return 'СПЛОТКА';
                default: return 'РЕЗЕРВ';
            }
        }

        const renderPagination = (page, total) => {
            totalPages = total;
            currentPage = page;

            pageInfo.textContent = total === 0
                ? 'Страница 0 из 0'
                : `Страница ${page + 1} из ${total}`;

            prevBtn.disabled = page <= 0;
            nextBtn.disabled = total === 0 || page >= total - 1;
        };

        const renderError = (message) => {
            tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="6">${escapeHtml(message)}</td>
            </tr>`;
        };


        const loadPage = async (page) => {
            const myRequest = ++requestId;

            prevBtn.disabled = true;
            nextBtn.disabled = true;

            const params = new URLSearchParams({
                page: String(page),
                size: String(PAGE_SIZE),
                sortBy: sortBy,
                sortDirection: sortDirection
            });

            try {
                const response = await fetch(`${API_URL}?${params}`, {
                    headers: { 'Accept': 'application/json' },
                    credentials: 'same-origin'
                });

                if (myRequest !== requestId) return;

                if (response.status === 401 || response.status === 403) {
                    renderError('Требуется авторизация');
                    return;
                }
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const data = await response.json();

                const content = Array.isArray(data?.content) ? data.content : [];
                const number = Number.isInteger(data?.number) ? data.number : page;
                const total = Number.isInteger(data?.totalPages) ? data.totalPages : 0;

                if (total > 0 && number >= total) {
                    loadPage(total - 1);
                    return;
                }

                renderRows(content, number);
                renderPagination(number, total);

                const url = new URL(window.location.href);
                url.searchParams.set('page', String(number));
                window.history.replaceState({}, '', url);
            } catch (err) {
                if (myRequest !== requestId) return;
                console.error('Ошибка загрузки поездок:', err);
                renderError('Не удалось загрузить данные. Попробуйте позже.');
                renderPagination(currentPage, totalPages);
            }
        };

        document.querySelectorAll('th').forEach((th) => {
            th.onclick = async () => {
                const lastSortingValue = sortBy;
                switch (th.textContent.trim()) {
                    case 'Поезд №': sortBy = 'number'; break;
                    case 'Маршрут': sortBy = 'route'; break;
                    case 'Тип': sortBy = 'trainType'; break;
                    case 'Локомотив': sortBy = 'locomotive'; break;
                    case 'Явка': sortBy = 'attending'; break;
                    case 'Сдача': sortBy = 'handoverTime'; break;
                    default: sortBy = 'id';
                }
                sortDirection = lastSortingValue === sortBy ? !sortDirection : sortDirection;
                document.querySelectorAll('.th-selected')
                    .forEach(el => el.classList.remove('th-selected'));
                th.classList.add('th-selected');
                await loadPage(0);
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) loadPage(currentPage - 1);
        });

        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages - 1) loadPage(currentPage + 1);
        });

        if (!tbody) return;
        loadPage(initialPage);

        tbody.addEventListener('dblclick', (e) => {
            const row = e.target.closest('tr.trip-row');
            if (!row) return;

            const params = new URLSearchParams({
                reportId: row.dataset.reportId,
                trainId: row.dataset.trainId,
                page: String(currentPage)
            });
            window.location.href = `/trip-data?${params}`;
        });
    })();
});