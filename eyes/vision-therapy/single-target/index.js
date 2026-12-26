const chart = document.getElementById("single-target-wrapper");
const regenerate = document.getElementById("regenerate");
const imageCheck = document.getElementById("image-checkbox");
const characterText = document.getElementById("alphanumeric-text");
const redGreenCheck = document.getElementById("red-green-checkbox");
const sizeRange = document.getElementById("size-range");
const options = document.getElementById("options");

const getImageArray = () => Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(3, "0"));
const getImage = (number) => `./pdshape_${number}.png`;

const generateChart = () => {
	chart.innerHTML = null;

	const imageArr = getImageArray().shuffleInPlace();
	const target = document.createElement("div").addClass('target');

	const redGreenList = ["red", "green"].shuffleInPlace();
	redGreenCheck.checked ? target.classList.add(redGreenList[0]) : void(0);

	if (imageCheck.checked) {
		target.classList.add('image');
		target.style.maskImage = `url(${getImage(imageArr.pop())})`;
	}
	else {
		target.classList.add('alphanumeric');
		target.textContent = characterText.value ?? 'X';
	}

	chart.appendChild(target);
};

const regenerateImageSizes = () => {
	for (const child of Array.from(chart.childNodes)) {
		child.style.setProperty('--scale', sizeRange.value);
	}
}

const setSize = () => chart.style.setProperty('--size', `${sizeRange.value}px`);
options.addEventListener('reset', () => setTimeout(setSize));
sizeRange.addEventListener('change', regenerateImageSizes);
sizeRange.addEventListener('input', setSize);
setSize();

options.addEventListener('reset', () => setTimeout(generateChart));
characterText.addEventListener('change', generateChart);
redGreenCheck.addEventListener('change', generateChart);
imageCheck.addEventListener('change', generateChart);
regenerate.addEventListener('click', generateChart);
generateChart();
