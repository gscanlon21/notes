const root = document.getElementById("content");
const chart = document.getElementById("space-fixator");
const colorCheck = document.getElementById("color-check");
const radiusRange = document.getElementById("radius-select");
const circlesRange = document.getElementById("circles-select");
const circleSizeRange = document.getElementById("circle-size-range");
const centerCircleCheckbox = document.getElementById("center-select");
const outerCircleColor = document.getElementById("outer-circle-color");
const centerCircleColor = document.getElementById("center-circle-color");
const options = document.getElementById("options");

const toRGB = (hex) => {
	const r = parseInt(hex.substr(1,2), 16)
	const g = parseInt(hex.substr(3,2), 16)
	const b = parseInt(hex.substr(5,2), 16)
	return `${r},${g},${b}`;
}

const generateCircleChart = (_, circles, radius) => {
	circles = circlesRange.value = circles ?? circlesRange.value;
	radius = radiusRange.value = radius ?? radiusRange.value;

	chart.innerHTML = null;
	chart.style.height = `min(${radius}cm, 100%)`;
	for (let i = 0; i < circles; i++) {
		const rotation = 360 / circles * i;
		const cell = document.createElement("div");
		cell.style.transform = `rotate(${rotation}deg)`;
		cell.style.height = `min(${radius}cm, 100%)`;
		chart.appendChild(cell);
	}
};

const setCircleSize = () => root.style.setProperty('--circle-size', `${circleSizeRange.value}px`);
options.addEventListener('reset', () => setTimeout(setCircleSize));
circleSizeRange.addEventListener("input", setCircleSize);
setCircleSize();

const generateInnerCircle = () => chart.aToggleClass('circle', centerCircleCheckbox.checked);
options.addEventListener('reset', () => setTimeout(generateInnerCircle));
centerCircleCheckbox.addEventListener('change', generateInnerCircle);
generateInnerCircle();

const setInnerColor = () => root.style.setProperty('--color-inner', colorCheck.checked ? toRGB(outerCircleColor.value) : 'var(--color-text)');
options.addEventListener('reset', () => setTimeout(setInnerColor));
outerCircleColor?.addEventListener("input", setInnerColor);
outerCircleColor ? setInnerColor() : void(0);

const setOuterColor = () => root.style.setProperty('--color-outer', colorCheck.checked ? toRGB(centerCircleColor.value) : 'var(--color-text)');
options.addEventListener('reset', () => setTimeout(setOuterColor));
centerCircleColor?.addEventListener("input", setOuterColor);
centerCircleColor ? setOuterColor() : void(0);

colorCheck.addEventListener("change", () => { setOuterColor(); setInnerColor(); });
options.addEventListener('reset', () => setTimeout(generateCircleChart));
circlesRange.addEventListener("input", generateCircleChart);
radiusRange.addEventListener("input", generateCircleChart);
generateCircleChart();
