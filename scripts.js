const loader = document.getElementById('loader');
const resultDiv = document.getElementById('result');

function showLoader() {
    loader.style.display = 'block';
    resultDiv.innerHTML = '';
}

function hideLoader() {
    loader.style.display = 'none';
}

function showResult(message, isError = false) {
    resultDiv.style.color = isError ? 'red' : 'green';
    resultDiv.innerHTML = message;
}

function compareNumbers(num1, num2) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const n1 = Number(num1);
            const n2 = Number(num2);

            if (isNaN(n1) || isNaN(n2)) {
                reject("Будь ласка, введіть коректні числа.");
                return;
            }

            if (n1 > n2) {
                resolve("Перше число більше");
            } else if (n1 < n2) {
                resolve("Друге число більше");
            } else {
                reject("Числа рівні");
            }
        }, 1000);
    });
}

document.getElementById('btnTask4').addEventListener('click', () => {
    const val1 = document.getElementById('num1').value;
    const val2 = document.getElementById('num2').value;

    showLoader();

    compareNumbers(val1, val2)
        .then((message) => {
            showResult(`Успіх: ${message}`);
        })
        .catch((error) => {
            showResult(`Помилка (Reject): ${error}`, true);
        })
        .finally(() => {
            hideLoader();
        });
});

function runTask5() {
    showLoader();

    const createRandomPromise = (delay) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const randomNum = Math.floor(Math.random() * 10) + 1; // 1-10
                console.log(`Promise (${delay}ms) повернув: ${randomNum}`);
                resolve(randomNum);
            }, delay);
        });
    };

    const promises = [
        createRandomPromise(1000),
        createRandomPromise(2000),
        createRandomPromise(3000)
    ];

    Promise.all(promises)
        .then((values) => {
            console.log("Отримані значення:", values);

            const sum = values.reduce((acc, curr) => acc + curr, 0);

            showResult(`Всі проміси виконані!<br>Значення: [${values.join(', ')}]<br><b>Сума: ${sum}</b>`);
        })
        .catch((error) => {
            showResult(`Сталася помилка: ${error}`, true);
        })
        .finally(() => {
            hideLoader();
        });
}

document.getElementById('btnTask5').addEventListener('click', runTask5);