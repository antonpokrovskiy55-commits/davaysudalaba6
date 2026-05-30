window.onload = function() {
    let preloader = document.getElementById('preloader');
    preloader.classList.add('hide-preloader');
}

function sendForm() {
    let feedbackForm = document.getElementById('feedbackForm');

    if (!feedbackForm.checkValidity()) {
        feedbackForm.reportValidity();
        return false;
    }

    alert('Форма заполнена. Данные не отправляются, потому что серверная часть не подключена.');
    feedbackForm.reset();
    document.getElementById('feedback').classList.add('hide-feedback');

    return false;
}
