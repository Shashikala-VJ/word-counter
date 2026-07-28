const textInput = document.getElementById('textInput');
const wordCount = document.getElementById('wordCount');
const charCount = document.getElementById('charCount');
const charNoSpaceCount = document.getElementById('charNoSpaceCount');
const sentenceCount = document.getElementById('sentenceCount');
const paragraphCount = document.getElementById('paragraphCount');
const readingTime = document.getElementById('readingTime');
const clearBtn = document.getElementById('clearBtn');

function updateStats() {
  const text = textInput.value;

  // Words: split on whitespace, filter out empty strings
  const words = text.trim().length > 0 ? text.trim().split(/\s+/) : [];

  // Characters
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, '').length;

  // Sentences: split on . ! ? followed by space or end of string
  const sentences = text.trim().length > 0
    ? (text.match(/[^.!?]+[.!?]+/g) || (text.trim() ? [text.trim()] : []))
    : [];

  // Paragraphs: split on line breaks, ignore empty lines
  const paragraphs = text.trim().length > 0
    ? text.split(/\n+/).filter(p => p.trim().length > 0)
    : [];

  wordCount.textContent = words.length;
  charCount.textContent = chars;
  charNoSpaceCount.textContent = charsNoSpace;
  sentenceCount.textContent = sentences.length;
  paragraphCount.textContent = paragraphs.length;

  // Average reading speed: 200 words per minute
  const minutes = words.length / 200;
  const displayTime = minutes < 1
    ? '< 1 min'
    : Math.ceil(minutes) + ' min';
  readingTime.textContent = 'Reading time: ' + displayTime;
}

textInput.addEventListener('input', updateStats);

clearBtn.addEventListener('click', function () {
  textInput.value = '';
  updateStats();
  textInput.focus();
});

// Initialize on load
updateStats();
