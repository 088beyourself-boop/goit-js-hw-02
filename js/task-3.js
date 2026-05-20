function checkForSpam(message) {
  //  Переводимо весь рядок у нижній регістр (маленькі літери).
  const normalizedMessage = message.toLowerCase();
  // 2. Перевіряємо, чи містить рядок "spam" АБО "sale".
  return (
    normalizedMessage.includes('spam') || normalizedMessage.includes('sale')
  );
}

// Код для перевірки:
console.log(checkForSpam('Latest technology news')); // false
console.log(checkForSpam('JavaScript weekly newsletter')); // false
console.log(checkForSpam('Get best sale offers now!')); // true
console.log(checkForSpam('Amazing SalE, only tonight!')); // true
console.log(checkForSpam('Trust me, this is not a spam message')); // true
console.log(checkForSpam('Get rid of sPaM emails. Our book in on sale!')); // true
console.log(checkForSpam('[SPAM] How to earn fast money?')); // true
