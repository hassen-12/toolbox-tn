
// =====================================
// TOOLBOX TN - JAVASCRIPT
// Arabic + English Support
// =====================================

function getLanguage() {
    return document.documentElement.lang === "en" ? "en" : "ar";
}

function message(ar, en) {
    return getLanguage() === "en" ? en : ar;
}

// =====================================
// 1. PERCENTAGE CALCULATOR
// =====================================

function calculatePercent() {
    const numberInput = document.getElementById("number").value;
    const percentInput = document.getElementById("percent").value;
    const result = document.getElementById("percentResult");

    if (numberInput.trim() === "" || percentInput.trim() === "") {
        result.textContent = message(
            "الرجاء إدخال الأرقام",
            "Please enter both numbers."
        );
        return;
    }

    const number = Number(numberInput);
    const percent = Number(percentInput);

    if (!Number.isFinite(number) || !Number.isFinite(percent)) {
        result.textContent = message(
            "أدخل أرقاماً صحيحة",
            "Please enter valid numbers."
        );
        return;
    }

    const answer = number * percent / 100;

    result.textContent = message(
        "النتيجة: " + answer,
        "Result: " + answer
    );
}

// =====================================
// 2. AVERAGE CALCULATOR
// =====================================

function calculateAverage() {
    const ids = ["grade1", "grade2", "grade3"];

    const values = ids.map(id =>
        document.getElementById(id).value
    );

    const result = document.getElementById("averageResult");

    if (values.some(value => value.trim() === "")) {
        result.textContent = message(
            "الرجاء إدخال الأعداد الكل",
            "Please enter all grades."
        );
        return;
    }

    const grades = values.map(Number);

    if (!grades.every(Number.isFinite)) {
        result.textContent = message(
            "الرجاء إدخال أعداد صحيحة",
            "Please enter valid grades."
        );
        return;
    }

    if (grades.some(n => n < 0 || n > 20)) {
        result.textContent = message(
            "الأعداد لازم تكون بين 0 و20",
            "Grades must be between 0 and 20."
        );
        return;
    }

    const average =
        grades.reduce((a, b) => a + b, 0) / grades.length;

    result.textContent = message(
        "المعدّل: " + average.toFixed(2) + " / 20",
        "Average: " + average.toFixed(2) + " / 20"
    );
}

// =====================================
// 3. PASSWORD GENERATOR
// =====================================

function generatePassword() {
    const result = document.getElementById("passwordResult");

    if (!window.crypto || !window.crypto.getRandomValues) {
        result.textContent = message(
            "متصفحك لا يدعم إنشاء كلمات مرور آمنة.",
            "Your browser does not support secure password generation."
        );
        return;
    }

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";

    const passwordLength = 16;
    const password = [];

    const limit = Math.floor(256 / chars.length) * chars.length;

    while (password.length < passwordLength) {
        const values = new Uint8Array(32);
        crypto.getRandomValues(values);

        for (const value of values) {
            if (value < limit) {
                password.push(chars[value % chars.length]);

                if (password.length === passwordLength) {
                    break;
                }
            }
        }
    }

    result.textContent = password.join("");
}

// =====================================
// 4. AGE CALCULATOR
// =====================================

function calculateAge() {
    const input = document.getElementById("birthDate").value;
    const result = document.getElementById("ageResult");

    if (!input) {
        result.textContent = message(
            "اختار تاريخ ميلادك",
            "Please select your birth date."
        );
        return;
    }

    const parts = input.split("-").map(Number);

    const birthYear = parts[0];
    const birthMonth = parts[1];
    const birthDay = parts[2];

    const birth = new Date(
        birthYear,
        birthMonth - 1,
        birthDay
    );

    if (
        birth.getFullYear() !== birthYear ||
        birth.getMonth() !== birthMonth - 1 ||
        birth.getDate() !== birthDay
    ) {
        result.textContent = message(
            "تاريخ الميلاد غير صحيح",
            "Invalid birth date."
        );
        return;
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (birth > today) {
        result.textContent = message(
            "تاريخ الميلاد لا يمكن أن يكون في المستقبل",
            "Birth date cannot be in the future."
        );
        return;
    }

    let years = today.getFullYear() - birthYear;
    let months = today.getMonth() - (birthMonth - 1);
    let days = today.getDate() - birthDay;

    if (days < 0) {
        months--;

        days += new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.textContent = message(
        `عمرك: ${years} سنة و${months} شهر و${days} يوم`,
        `Your age: ${years} years, ${months} months and ${days} days`
    );
}

// =====================================
// 5. CURRENCY CONVERTER
// =====================================

function convertCurrency() {
    const amountInput = document.getElementById("amount").value;

    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;

    const result = document.getElementById("currencyResult");

    if (amountInput.trim() === "") {
        result.textContent = message(
            "أدخل المبلغ",
            "Please enter an amount."
        );
        return;
    }

    const amount = Number(amountInput);

    if (!Number.isFinite(amount) || amount < 0) {
        result.textContent = message(
            "أدخل مبلغاً صحيحاً",
            "Please enter a valid amount."
        );
        return;
    }

    // Approximate rates against Tunisian dinar.
    // These are fixed demonstration rates, not live rates.

    const rates = {
        TND: 1,
        EUR: 3.3,
        USD: 3.05
    };

    if (!(from in rates) || !(to in rates)) {
        result.textContent = message(
            "العملة المختارة غير مدعومة",
            "The selected currency is not supported."
        );
        return;
    }

    const converted = amount * rates[from] / rates[to];

    result.textContent = message(
        `${amount} ${from} = ${converted.toFixed(3)} ${to}`,
        `${amount} ${from} = ${converted.toFixed(3)} ${to}`
    );
}
