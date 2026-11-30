const output = document.getElementById('passwordOutput');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');

const charSets = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Обновление цифры длины при движении ползунка
lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  let pool = '';
  if (document.getElementById('uppercase').checked) pool += charSets.uppercase;
  if (document.getElementById('lowercase').checked) pool += charSets.lowercase;
  if (document.getElementById('numbers').checked) pool += charSets.numbers;
  if (document.getElementById('symbols').checked) pool += charSets.symbols;

  if (!pool) {
    output.value = 'Выберите хотя бы один пункт';
    return;
  }

  const length = Number(lengthSlider.value);
  const randomValues = new Uint32Array(length);
  window.crypto.getRandomValues(randomValues);

  let password = '';
  for (let i = 0; i < length; i++) {
    password += pool[randomValues[i] % pool.length];
  }

  output.value = password;
}

// Копирование в буфер обмена
copyBtn.addEventListener('click', () => {
  if (!output.value || output.value === 'Выберите хотя бы один пункт') return;
  
  navigator.clipboard.writeText(output.value).then(() => {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Готово!';
    setTimeout(() => copyBtn.textContent = originalText, 1500);
  });
});

generateBtn.addEventListener('click', generatePassword);

// Генерируем первый пароль сразу при загрузке страницы
generatePassword();
