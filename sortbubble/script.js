let array = [];
const container = document.getElementById('arrayContainer');
const sortBtn = document.getElementById('srtButton');

function generateArray() {
    container.innerHTML = '';
    array = [];

    for (let i = 0; i < 15; i++) {
        let value = Math.floor(Math.random() * 200) + 20;
        array.push(value);

        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = value + 'px';
        container.appendChild(bar);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function bubbleSort() {
    const n = array.length;
    let swapped;
    const bars = document.querySelectorAll('.bar');

    for (let i = 0; i < n; i++) {
        swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            // Highlight the two bars being compared
            bars[j].classList.add('active');
            bars[j + 1].classList.add('active');

            await sleep(200);

            // Compare their heights - if left is taller than right, swap them
            if (array[j] > array[j + 1]) {
                // Swap in the array
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;

                // Swap the visual bar heights on screen
                bars[j].style.height = array[j] + 'px';
                bars[j + 1].style.height = array[j + 1] + 'px';

                swapped = true;
            }

            // Remove highlight after comparing
            bars[j].classList.remove('active');
            bars[j + 1].classList.remove('active');
        }

        // If nothing was swapped this pass, the array is already sorted
        if (!swapped) break;
    }
}
generateArray(); // added
sortBtn.addEventListener('click', bubbleSort); // added