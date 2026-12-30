const URI = '/api/v1';

let currentProfilePromise = null;
async function loadProfile() {
    if (currentProfilePromise) return currentProfilePromise;

    currentProfilePromise = (async () => {
        try {
            const me = await fetch('/api/auth/me', { credentials: 'include' });
            if (me.status === 401) { window.location.href = '/login'; return null; }
            if (!me.ok) throw new Error(`HTTP ${me.status}`);
            return await me.json();
        } catch (err) {
            console.error('.:: Ошибка загрузки данных профиля:', err);
            currentProfilePromise = null;
            return null;
        }
    })();

    return currentProfilePromise;
}

function renderProfile(data) {
    if (!data) return;
    const el = document.getElementById('username');
    if (el) el.textContent = `${data.username} (${data.role})`;

    const btn = document.getElementById('logout');
    if (btn) {
        btn.addEventListener('click', async () => {
            await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
            localStorage.removeItem('user-id');
            window.location.href = '/login';
        }, { once: true });
    }
}

//region .:: Progress bar

const progress = document.getElementById('progress');
const stage = document.getElementById('stage');
const forms = stage ? Array.from(stage.querySelectorAll('.form-card')) : [];
let current = 0;

for (let i = 0; i < forms.length; i++) {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    progress.appendChild(dot);
}

const dots = progress ? Array.from(progress.children) : [];

function updateDots() {
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.classList.toggle('done', i < current);
    });
}

//endregion

function createDefaultOption(text) {
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.disabled = true;
    placeholder.selected = true;
    placeholder.textContent = text;

    return placeholder;
}

function createOption(val, content) {
    const option = document.createElement('option');
    option.value = val;
    option.textContent = content;

    return option;
}

function displayMessage(paragraph, message, success) {
    paragraph.style.color = success ? 'yellowgreen' : 'indianred';
    paragraph.innerText = message;
    setTimeout(function() {
        paragraph.innerText = '\u00A0';
    }, 3000);
}

function inputDigits(event, field, numberOfDigits, func) {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab', 'Enter'];
    if (allowedKeys.includes(event.key)) {
        if (event.key.includes('Enter') || event.key.includes('Tab')) {
            func();
        }
        return;
    }
    if(!/^\d$/.test(event.key) || field.value.length > numberOfDigits - 1) {
        event.preventDefault();
    }
}

function inputTrafficLightLetter(e, input) {
    const allowed = ['Backspace', 'Enter', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete',
        '0','1','2','3','4','5','6','7','8','9',
        'А','Б','В','Г','Д','З','И','К','М','Н','О','П','Т','У','Ч','О'];
    if (!allowed.includes(e.key) || input.value.length > 6) {
        if (e.key !== 'Backspace') {
            e.preventDefault();
        }
    }
}

function createRemoveButton(div, func) {
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn-remove';
    rm.textContent = '❌';
    rm.title = 'Удалить';
    rm.onclick = () => { div.remove(); func() };
    return rm;
}

function makeAbbreviation(title) {

    const abbreviateStation = (station) => {
        let firstWord = station
            .replace(/\([^)]*\)/g, '')
            .replace(/\s+/g, ' ')
            .trim()
            .split(/[\s-]/)[0];

        const key = firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
        firstWord = firstWord.includes('Санкт') ? "Петербург" : firstWord;
        return firstWord;
    };

    return title
        .split(' - ')
        .map(abbreviateStation)
        .join(' - ');
}

function createParagraph(text) {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
}

function createSpan(text) {
    const s = document.createElement('span');
    s.textContent = text;
    return s;
}
