const generateButton = document.getElementById('generate-button');

generateButton.addEventListener('click', async () => {
    const brief = document.getElementById('brief-input').value;
    const response = await fetch('/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ brief })
    });
    const data = await response.json();
    console.log(data);
    // Update the UI with the generated sneaker concept
    document.getElementById('sneaker-name').textContent = data.name;
    document.getElementById('colorways').textContent = data.colorways;
    document.getElementById('description').textContent = data.description;
});