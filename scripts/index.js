document.addEventListener('DOMContentLoaded', () => {

    const sendButton = document.getElementById('send-button');
    const headerInput = document.getElementById('header');
    const messageInput = document.getElementById('message');

    if (sendButton) {
        sendButton.addEventListener('click', () => {
            const toastData = {
                header: headerInput.value,
                text: messageInput.value,
                timestamp: Date.now()
            };

            console.log('Відправка даних:', toastData);
            fetch('save.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(toastData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    console.log('Дані успішно збережено');
                    headerInput.value = '';
                    messageInput.value = '';
                } else {
                    console.error('Помилка збереження:', data.message);
                }
            })
            .catch(error => {
                console.error('Помилка мережі (Fetch):', error);
                alert('Не вдалося підключитися до save.php. Перевірте F12.');
            });
        });
    }
});