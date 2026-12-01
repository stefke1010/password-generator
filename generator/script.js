const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Ažuriranje prikaza broja kada se pomera klizač
lengthSlider.addEventListener('input', () => {
  lengthVal.textContent = lengthSlider.value;
});

// Funkcija za generisanje lozinke
function generatePassword() {
  let allowedChars = '';
  let password = '';

  if (uppercaseEl.checked) allowedChars += UPPERCASE_CHARS;
  if (lowercaseEl.checked) allowedChars += LOWERCASE_CHARS;
  if (numbersEl.checked) allowedChars += NUMBER_CHARS;
  if (symbolsEl.checked) allowedChars += SYMBOL_CHARS;

  // Ako nijedna opcija nije štiklirana
  if (allowedChars === '') {
    alert('Izaberi bar jednu opciju za karaktere!');
    return;
  }

  const length = Number(lengthSlider.value);

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  passwordDisplay.value = password;
}

// Kopiranje u clipboard
copyBtn.addEventListener('click', () => {
  const password = passwordDisplay.value;
  if (!password) return;

  navigator.clipboard.writeText(password);
  
  const originalText = copyBtn.textContent;
  copyBtn.textContent = 'Kopirano!';
  setTimeout(() => {
    copyBtn.textContent = originalText;
  }, 1500);
});

generateBtn.addEventListener('click', generatePassword);

// Generiši jednu lozinku čim se stranica učita
generatePassword();
