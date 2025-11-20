document.addEventListener('DOMContentLoaded', () => {
    function getRelativeTime(timestamp) {
        const rtf = new Intl.RelativeTimeFormat('uk', { numeric: 'auto' });
        const now = Date.now();
        const seconds = Math.floor((timestamp - now) / 1000);
        if (Math.abs(seconds) < 60) return rtf.format(seconds, 'second');
        const minutes = Math.floor(seconds / 60);
        if (Math.abs(minutes) < 60) return rtf.format(minutes, 'minute');
        const hours = Math.floor(minutes / 60);
        if (Math.abs(hours) < 24) return rtf.format(hours, 'hour');
        const days = Math.floor(hours / 24);
        return rtf.format(days, 'day');
    }

    function createToast(headerText, bodyText, timestamp) {
        const toast = document.createElement('div');
        const header = document.createElement('div');
        const strong = document.createElement('strong');
        const small = document.createElement('small');
        const button = document.createElement('button');
        const body = document.createElement('div');

        toast.classList.add('toast');
        header.classList.add('toast-header');
        strong.classList.add('me-auto');
        body.classList.add('toast-body');
        button.classList.add('btn-close');
        button.setAttribute('type', 'button');
        
        strong.textContent = headerText;
        body.textContent = bodyText;
        small.textContent = getRelativeTime(timestamp);

        header.appendChild(strong);
        header.appendChild(small);
        header.appendChild(button);
        toast.appendChild(header);
        toast.appendChild(body);

        document.getElementById('toast-container').appendChild(toast);

        const autoCloseTimeout = setTimeout(() => toast.remove(), 5000); 
        button.addEventListener('click', () => {
            clearTimeout(autoCloseTimeout);
            toast.remove();
        });
    }
    
    async function fetchToasts() {
        try {
            const response = await fetch('load.php');
            const new_toasts = await response.json(); 

            new_toasts.forEach(toast => {
                createToast(toast.header, toast.text, toast.timestamp);
            });

        } catch (error) {
            if (error.name !== 'SyntaxError') {
                console.error('Помилка завантаження тостів:', error);
            }
        }
    }

    fetchToasts();
    setInterval(fetchToasts, 3000);
});