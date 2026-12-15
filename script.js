
function calculatePercent() {
    const number = Number(document.getElementById("number").value);
    const percent = Number(document.getElementById("percent").value);

    if (document.getElementById("number").value === "" ||
        document.getElementById("percent").value === "") {
        document.getElementById("percentResult").textContent =
            "الرجاء إدخال الأرقام";
        return;
    }

    const result = number * percent / 100;

    document.getElementById("percentResult").textContent =
        "النتيجة: " + result;
}

function calculateAverage() {
    const ids = ["grade1", "grade2", "grade3"];
    const values = ids.map(id => document.getElementById(id).value);

    if (values.some(value => value === "")) {
        document.getElementById("averageResult").textContent =
            "الرجاء إدخال الأعداد الكل";
        return;
    }

    const grades = values.map(Number);

    if (grades.some(n => n < 0 || n > 20)) {
        document.getElementById("averageResult").textContent =
            "الأعداد لازم تكون بين 0 و20";
        return;
    }

    const average = grades.reduce((a, b) => a + b, 0) / 3;

    document.getElementById("averageResult").textContent =
        "المعدّل متاعك: " + average.toFixed(2) + " / 20";
}

function generatePassword() {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";

    const randomValues = new Uint32Array(16);
    crypto.getRandomValues(randomValues);

    let password = "";

    for (let i = 0; i < 16; i++) {
        password += chars[randomValues[i] % chars.length];
    }

    document.getElementById("passwordResult").textContent = password;
}
