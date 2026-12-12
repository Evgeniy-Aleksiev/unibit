/* =========================================================
   Файлът обслужва и трите страници — определя на коя се
   намираме по това кои елементи присъстват в DOM-а.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('cv-form')) initFormPage();
    if (document.getElementById('cv-sheet')) initCvPage();
});

/* ---------------------------------------------------------
   СТРАНИЦА: form.html
   --------------------------------------------------------- */

function initFormPage() {
    let photoDataUrl = null;

    const skillsContainer = document.getElementById('skills-container');
    const levels = ['Junior', 'Mid-level', 'Senior', 'Architect', 'Team lead'];

    function addSkillRow(name, level) {
        const row = document.createElement('div');
        row.className = 'skill-row';

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'JavaScript';
        nameInput.className = 'skill-name';
        if (name) nameInput.value = name;

        const levelSelect = document.createElement('select');
        levelSelect.className = 'skill-level';
        levels.forEach(function (label, i) {
            const opt = document.createElement('option');
            opt.value = i + 1;
            opt.textContent = label;
            levelSelect.appendChild(opt);
        });
        levelSelect.value = level || 3;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-row';
        removeBtn.title = 'Remove';
        removeBtn.textContent = 'x';
        removeBtn.addEventListener('click', function () { row.remove(); });

        row.appendChild(nameInput);
        row.appendChild(levelSelect);
        row.appendChild(removeBtn);
        skillsContainer.appendChild(row);
    }

    addSkillRow('HTML / CSS', 4);
    addSkillRow('JavaScript', 3);
    addSkillRow('', 3);

    document.getElementById('add-skill').addEventListener('click', function () {
        addSkillRow('', 3);
    });

    document.getElementById('photo').addEventListener('change', function (e) {
       const  file = e.target.files[0];
       if (!file) return;
       const reader = new FileReader();
       reader.onload = function (ev) {
           photoDataUrl = ev.target.result;
           const preview = document.getElementById('photo-preview');
           preview.innerHTML = '';
           const img = document.createElement('img');
           img.src = photoDataUrl;
           preview.appendChild(img);
       };
       reader.readAsDataURL(file);
    });

    const liveFields = ['name', 'role', 'bio'];
    liveFields.forEach(function (id) {
        document.getElementById(id).addEventListener('input', updatePreview);
    });
    ['email', 'phone', 'location'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', updatePreview);
    });

    function updatePreview() {
        const name = document.getElementById('name').value.trim();
        const role = document.getElementById('role').value.trim();
        const bio = document.getElementById('bio').value.trim();
        const contactParts = [
            document.getElementById('email').value.trim(),
            document.getElementById('phone').value.trim(),
            document.getElementById('location').value.trim()
        ].filter(Boolean);

        document.getElementById('pv-name').textContent = name || 'Your name';
        document.getElementById('pv-role').textContent = role || 'role';
        document.getElementById('pv-contact').textContent = contactParts.length ? contactParts.join(' · ') : 'email · phone · location';
        document.getElementById('pv-bio').textContent = bio || 'Your short introduction will appear here as you type.';
    }

    /* --- split textarea lines into entries (Experience / Education) --- */
    function parseLines(text) {
        return text.split('\n').map(function (s) {return s.trim(); }).filter(Boolean);
    }
    function parseEntry(line) {
        const sep = line.indexOf('-') !== -1 ? '-' : (line.indexOf(' - ') !== - 1 ? ' - ' : null);
        if (sep) {
            const parts = line.split(sep).map(function (s) { return s.trim(); }).filter(Boolean);
            return { role: parts[0] || line, meta: parts.slice(1).join(' · ') };
        }
        return { role: line, meta: ''};
    }

    /* --- collect and save all data --- */
    document.getElementById('cv-form').addEventListener('submit', function (e) {
        e.preventDefault();

        const skills = [];
        document.querySelectorAll('.skill-row').forEach(function (row) {
            const name = row.querySelector('.skill-name').value.trim();
            const level = row.querySelector('.skill-level').value;
            if (name) skills.push({ name: name, level: Number(level) });
        });

        const data = {
            name: document.getElementById('name').value.trim(),
            role: document.getElementById('role').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            location: document.getElementById('location').value.trim(),
            linkedin: document.getElementById('linkedin').value.trim(),
            github: document.getElementById('github').value.trim(),
            bio: document.getElementById('bio').value.trim(),
            experience: parseLines(document.getElementById('experience').value).map(parseEntry),
            education: parseLines(document.getElementById('education').value).map(parseEntry),
            skills: skills,
            tags: document.getElementById('tags').value.split(',').map(function (s) {
                return s.trim();
            }).filter(Boolean),
            photo: photoDataUrl
        };

        localStorage.setItem('cvData', JSON.stringify(data));
        window.location.href = 'cv.html';
    });

    updatePreview();
}

/* ---------------------------------------------------------
   Example data — shown if the page is opened directly,
   without the user having gone through the form first.
   Guarantees the table, lists, etc. are always visible.
   --------------------------------------------------------- */

const DEMO_DATA = {
    name: 'Evgeniy Aleksiev',
    role: 'Senior Full-Stack Developer',
    email: 'aleksiev@gmail.com',
    phone: '+359 88 888 8888',
    location: 'Sofia, Bulgaria',
    linkedin: 'https://linkedin.com/',
    github: 'https://github.com',
    bio: 'I\'ve worked in an outsourcing company quite a dynamic environment. I like to\n' +
        'learn new things and develop new skills. I started with Python, then I had to\n' +
        'get into Java for a few months, but I mainly develop with PHP. I\'m a team\n' +
        'player and I value good communication.',
    experience: [
        { role: 'Senior Full-Stack Developer', meta: 'Paynetics · 2025–'},
        { role: 'Senior PHP Developer', meta: 'Plusnet DE · 2022–2025'},
        { role: 'Junior Mid Python/Java Developer', meta: 'Pytek · 2020–2022'},
    ],
    education: [
        { role: 'UNIBIT', meta: 'University of library studies and information technologies · 2026-' }
    ],
    skills: [
        { name: 'Accurate passing', level: 5 },
        { name: 'Tactical thinking', level: 4 },
        { name: 'Teamwork', level: 5 }
    ],
    tags: ['English', 'Leadership'],
    photo: null
};

/* ---------------------------------------------------------
   СТРАНИЦА: cv.html
   --------------------------------------------------------- */
function initCvPage() {
    const raw = localStorage.getItem('cvData');
    const isDemo = !raw;
    const data = raw ? JSON.parse(raw) : DEMO_DATA;

    document.getElementById('cv-sheet').hidden = false;

    if (isDemo) {
        const banner = document.createElement('p');
        banner.className = 'no-print';
        banner.style.cssText = 'max-width:880px;margin:0 auto 16px;font-family:var(--font-mono);font-size:.8rem;color:var(--text-muted);';
        banner.innerHTML = 'Showing example data. <a href="form.html">Fill in the form</a> to generate your own CV.';
        document.querySelector('.cv-page .container').insertBefore(banner, document.getElementById('cv-sheet'));
    }

    document.getElementById('cv-name').textContent = data.name || 'Full Name';
    document.getElementById('cv-role').textContent = data.role || '';
    document.getElementById('cv-bio').textContent = data.bio || '';

    /* photo or initials */
    const photoBox = document.getElementById('cv-photo');
    if (data.photo) {
        const img = document.createElement('img');
        img.src = data.photo;
        img.alt = 'Profile photo of ' + (data.name || '');
        photoBox.appendChild(img);
    } else {
        const initials = (data.name || '').split(' ').map(function (w) {
            return w[0]; }).filter(Boolean).slice(0, 2).join('').toUpperCase();
        photoBox.style.display = 'flex';
        photoBox.style.alignItems = 'center';
        photoBox.style.justifyContent = 'center';
        photoBox.style.color = '#fff';
        photoBox.style.fontFamily = "'Fraunces', serif";
        photoBox.style.fontSize = '2rem';
        photoBox.textContent = initials || '—';
    }

    /* contacts — hyperlinks */
    const contactList = document.getElementById('cv-contact');
    const contactItems = [];
    if (data.email) contactItems.push('<li><a href="mailto:' + data.email + '">' + data.email + '</a></li>');
    if (data.phone) contactItems.push('<li><a href="tel:' + data.phone.replace(/\s/g, '') + '">' + data.phone + '</a></li>');
    if (data.location) contactItems.push('<li>' + data.location + '</li>');
    if (data.linkedin) contactItems.push('<li><a href="' + data.linkedin + '" target="_blank" rel="noopener">LinkedIn</a></li>');
    if (data.github) contactItems.push('<li><a href="' + data.github + '" target="_blank" rel="noopener">GitHub</a></li>');
    contactList.innerHTML = contactItems.join('');

    /* experience and education — ordered lists */
    function renderEntries(containerId, entries) {
        const el = document.getElementById(containerId);
        if (!entries || !entries.length) {
            el.closest('.cv-section').hidden = true;
            return;
        }
        el.innerHTML = entries.map(function (item) {
            return '<li><span class="role">' + item.role + '</span>' +
                (item.meta ? '<br><span class="meta">' + item.meta + '</span>' : '') +
                '</li>';
        }).join('');
    }
    renderEntries('cv-experience', data.experience);
    renderEntries('cv-education', data.education);

    /* skills — table */
    const skillsBody = document.getElementById('cv-skills');
    if (!data.skills || !data.skills.length) {
        skillsBody.closest('.cv-section').hidden = true;
    } else {
        skillsBody.innerHTML = data.skills.map(function (s) {
            const pct = s.level * 20;
            return '<tr><td>' + s.name + '</td><td>' +
                '<div class="level-track"><div class="level-fill" style="width:' + pct + '%"></div></div>' +
                '</td></tr>';
        }).join('');
    }

    /* languages / soft skills — unordered list */
    const tagList = document.getElementById('cv-tags');
    if (!data.tags || !data.tags.length) {
        tagList.closest('.cv-section').hidden = true;
    } else {
        tagList.innerHTML = data.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    }

    /* the "Download as PDF" button is inserted by layout.js together
       with the header — its listener is attached there, not here. */
}