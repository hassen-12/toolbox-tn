
// حساب النسبة المئوية
function calculatePercent() {
    const numberInput = document.getElementById("number").value;
    const percentInput = document.getElementById("percent").value;
    const result = document.getElementById("percentResult");

    if (numberInput === "" || percentInput === "") {
        result.textContent = "الرجاء إدخال الأرقام";
        return;
    }

    const number = Number(numberInput);
    const percent = Number(percentInput);

    result.textContent = "النتيجة: " + (number * percent / 100);
}

// حساب المعدل
function calculateAverage() {
    const ids = ["grade1", "grade2", "grade3"];
    const values = ids.map(id => document.getElementById(id).value);
    const result = document.getElementById("averageResult");

    if (values.some(value => value === "")) {
        result.textContent = "الرجاء إدخال الأعداد الكل";
        return;
    }

    const grades = values.map(Number);

    if (grades.some(n => n < 0 || n > 20)) {
        result.textContent = "الأعداد لازم تكون بين 0 و20";
        return;
    }

    const average = grades.reduce((a, b) => a + b, 0) / 3;
    result.textContent = "المعدّل: " + average.toFixed(2) + " / 20";
}

// مولد كلمات السر
function generatePassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
    const values = new Uint32Array(16);

    crypto.getRandomValues(values);

    let password = "";

    for (let i = 0; i < 16; i++) {
        password += chars[values[i] % chars.length];
    }

    document.getElementById("passwordResult").textContent = password;
}

// حساب العمر
function calculateAge() {
    const input = document.getElementById("birthDate").value;
    const result = document.getElementById("ageResult");

    if (!input) {
        result.textContent = "اختار تاريخ ميلادك";
        return;
    }

    const birth = new Date(input + "T00:00:00");
    const today = new Date();

    if (birth > today) {
        result.textContent = "تاريخ الميلاد غير صحيح";
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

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

    result.textContent =
        `عمرك: ${years} سنة و${months} شهر و${days} يوم`;
}

// محول العملات
function convertCurrency() {
    const amountInput = document.getElementById("amount").value;
    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;
    const result = document.getElementById("currencyResult");

    if (amountInput === "" || Number(amountInput) < 0) {
        result.textContent = "أدخل مبلغاً صحيحاً";
        return;
    }

    // أسعار تقريبية للتجربة مقابل الدينار التونسي
    const rates = {
        TND: 1,
        EUR: 3.3,
        USD: 3.05
    };

    const amount = Number(amountInput);
    const converted = amount * rates[from] / rates[to];

    result.textContent =
        `${amount} ${from} = ${converted.toFixed(3)} ${to}`;
}
