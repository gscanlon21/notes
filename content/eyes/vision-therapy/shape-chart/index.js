class Consts {
	static ROWS_COLS = 8;
}

const shapes = ["circle", "square", "triangle", "diamond", "star"];
const chart = document.getElementById("shape-chart");
const regenerate = document.getElementById("regenerate");
const rowsColsRange = document.getElementById("row-col-range");
const fontSizeRange = document.getElementById("font-size-select");
const letterGapRange = document.getElementById("letter-gap-select");
const redGreenCheck = document.getElementById("red-green-checkbox");
const options = document.getElementById("options");

const randomShape = () => shapes.selectRandom();
const redOrGreen = () => ["red", "green"].selectRandom();

const generateShapeChart = () => {
	chart.innerHTML = null;
	chart.style.gridTemplateColumns = `repeat(${Consts.ROWS_COLS}, 1fr)`;

	for (let i = 0; i < Consts.ROWS_COLS * Consts.ROWS_COLS; i++) {
		const cell = document.createElement("div").addClass('shape');

		redGreenCheck.checked ? cell.classList.add(redOrGreen()) : void(0);

		cell.classList.add(randomShape());
		chart.appendChild(cell);
	}
};

const setFontSize = () => chart.style.setProperty('--size', `${fontSizeRange.value}px`);
options.addEventListener('reset', () => setTimeout(setFontSize));
fontSizeRange.addEventListener("input", setFontSize);
setFontSize();

const setLetterGapRange = () => chart.style.gap = `${letterGapRange.value}px`;
options.addEventListener('reset', () => setTimeout(setLetterGapRange));
letterGapRange.addEventListener("input", setLetterGapRange);
setLetterGapRange();

const setRowsCols = () => Consts.ROWS_COLS = parseInt(rowsColsRange.value);
options.addEventListener('reset', () => setTimeout(setRowsCols));
rowsColsRange.addEventListener('input', setRowsCols);
setRowsCols();

options.addEventListener('reset', () => setTimeout(generateShapeChart));
redGreenCheck.addEventListener('change', generateShapeChart);
rowsColsRange.addEventListener('change', generateShapeChart);
regenerate.addEventListener('click', generateShapeChart);
generateShapeChart();
