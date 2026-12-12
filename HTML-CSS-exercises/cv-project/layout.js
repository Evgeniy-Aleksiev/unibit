/* =========================================================
   Това е "base.html" еквивалентът за статичен проект:
   пише се на едно място и се преизползва във всяка страница.

   Всяка HTML страница трябва да има:
     1) <body data-page="index|form|cv">
     2) <div id="site-header" class="site-header-bar no-print"></div>
        в самото начало на <body>, преди останалото съдържание.

   layout.js сам разпознава коя страница е текущата (по data-page)
   и попълва дясната част на хедъра съответно.
   ========================================================= */

document.addEventListener('DOMContentLoaded', renderHeader)

function renderHeader() {
    const slot = document.getElementById('site-header')
    if (!slot) return;

    const page = document.body.dataset.page || 'index';

    const rightSide = {
        index: '<a href="form.html" class="btn btn-accent">Create CV</a>',
        form: '<a href="index.html" class="back">‹ Home Page</a>',
        cv: '<a href="form.html" class="btn btn-line">Edit</a>' +
            '<button type="button" class="btn btn-accent" id="download-btn">Download PDF</button>'
    }[page] || '';

    slot.innerHTML =
        '<div class="container">' +
            '<a href="index.html" class="wordmark">CV Generator<span>.</span></a>' +
            '<div class="header-actions">' + rightSide + '</div>' +
        '</div>';

    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function () { window.print(); });
    }
}