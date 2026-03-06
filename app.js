let words = [];
let currentIndex = 0;

// JSONデータを読み込む
fetch('words.json')
    .then(response => response.json())
    .then(data => {
        words = data;
        words.sort(() => Math.random() - 0.5);
        showWord();
    });

const wordEl = document.getElementById('word');
const meaningEl = document.getElementById('meaning');
const exampleEl = document.getElementById('example');
const nextBtn = document.getElementById('nextBtn');

function showWord() {
    if (words.length === 0) return;
    const currentWord = words[currentIndex];
    wordEl.textContent = currentWord.word;
    meaningEl.textContent = currentWord.meaning;
    exampleEl.textContent = currentWord.example;

    meaningEl.classList.add('hidden');
    exampleEl.classList.add('hidden');
}

document.getElementById('card').addEventListener('click', () => {
    meaningEl.classList.remove('hidden');
    exampleEl.classList.remove('hidden');
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex++;
    if (currentIndex >= words.length) {
        currentIndex = 0;
    }
    showWord();
});
