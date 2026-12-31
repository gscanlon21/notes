class Consts {
	static DEFAULT_WIDTH = 25;
	static VARIABILITY = 0.25;
}

const root = document.getElementById("content");
const chart = document.getElementById("line-counting");
const regenerate = document.getElementById("regenerate");
const heightRange = document.getElementById("height-range");
const widthRange = document.getElementById("width-range");
const guessText = document.getElementById("lines-text");
const redGreenCheck = document.getElementById("red-green-checkbox");
const gapRange = document.getElementById("gap-range");
const options = document.getElementById("options");

const randomWidth = () => Math.floor(Math.random() * 10);
const redOrGreen = () => ["red", "green"].selectRandom();
const randomAround = (around) => {
    const min = around * (1 - Consts.VARIABILITY);
    const max = around * (1 + Consts.VARIABILITY);
    return Math.random() * (max - min) + min;
}

let visibleLines;
const generateLineChart = () => {
	chart.innerHTML = null;
	visibleLines = 0;
	
	for (let i = 0; i < randomAround(Consts.DEFAULT_WIDTH); i++) {
		const cell = document.createElement("div").addClass('line');
		
		if (redGreenCheck.checked) {
			cell.classList.add(redOrGreen());
		}

		const lineWidth = randomWidth();
		if (lineWidth > 0) {
			visibleLines++;
		}

		cell.style.width = `${lineWidth}px`;
		chart.appendChild(cell);		
	}
}

const setWidth = () => Consts.DEFAULT_WIDTH = parseInt(widthRange.value);
options.addEventListener('reset', () => setTimeout(setWidth));
widthRange.addEventListener('input', setWidth);
setWidth();

const setHeight = () => root.style.setProperty('--height', `${heightRange.value}px`);
options.addEventListener('reset', () => setTimeout(setHeight));
heightRange.addEventListener('input', setHeight);
setHeight();

const setGapRange = () => chart.style.gap = `${gapRange.value}px`;
options.addEventListener('reset', () => setTimeout(setGapRange));
gapRange.addEventListener('input', setGapRange);
setGapRange();

const guess = () => window.alert(visibleLines === parseInt(guessText.value) ? 'Correct' : 'Incorrect');
guessText.addEventListener('keydown', (e) => { 
	if (e.key === 'Enter') {
		e.preventDefault(); 
		guess();
	} 
});

options.addEventListener('reset', () => setTimeout(generateLineChart));
redGreenCheck.addEventListener('change', generateLineChart);
widthRange.addEventListener('change', generateLineChart);
regenerate.addEventListener('click', generateLineChart);
generateLineChart();
