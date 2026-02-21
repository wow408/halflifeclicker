let lambda = document.querySelector('.lambda-clicks')

function increaseLambda() {
    lambda.innerHTML = parseFloat(lambda.innerHTML) + 1
}

function decreaseLambda1() {
    const current = parseFloat(lambda.innerHTML);

    if (current >= 10) {
        lambda.innerHTML = current - 10;
        const interval = setInterval(() => {
            lambda.innerHTML = parseFloat(lambda.innerHTML) + 1;
        }, 1000);
    }
}

