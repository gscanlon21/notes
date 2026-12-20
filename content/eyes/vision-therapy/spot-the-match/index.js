class Consts {
	static ROWS = 3;
	static COLS = 3;
	static MAX_IMAGE_SCALE = 35; 
	static get DEFAULT_GAP() { return navigator?.userAgentData?.mobile === false ? 100 : 25 };
	static get DEFAULT_IMAGE_GAP() { return navigator?.userAgentData?.mobile === false ? 20 : 15 };
 	static get DEFAULT_IMAGE_SIZE() { return navigator?.userAgentData?.mobile === false ? 100 : 75 };
}

const root = document.getElementById("content");
const regenerate = document.getElementById("regenerate");
const chartLeft = document.getElementById("spot-the-match-left");
const chartRight = document.getElementById("spot-the-match-right");
const redGreenCheck = document.getElementById("red-green-checkbox");
const randomnessRange = document.getElementById("randomness-range");
const imgSizeRange = document.getElementById("image-size-range");
const imgGapRange = document.getElementById("image-gap-range");
const gapRange = document.getElementById("gap-range");
const options = document.getElementById("options");

const newImageScale = () => 1 - ((Math.random() * Consts.MAX_IMAGE_SCALE) / 100);
const getImageArray = () => Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(3, "0"));
const getImage = (number) => `./pdshape_${number}.png`;
const redOrGreen = () => ["red", "green"].selectRandom();

const tryAddCorrectClassAfterMouseExit = (elem) => {
	// On mobile, add the correct class immediately. Otherwise, wait for mouseleave.
	if (elem.dataset.correct && elem.matches(':hover') && navigator.userAgentData.mobile === false) {
		elem.addEventListener('mouseleave', () => elem.classList.add('correct'), { once: true });
	}
	else if (elem.dataset.correct) {
		elem.classList.add('correct');
	}
}

const applyRandomRotationAndSize = (elem) => {
	elem.style.transform = `rotate(${Math.random() * 360}deg)`;
	elem.style.setProperty('--image-scale', newImageScale(imgSizeRange.value));
}

const generateChart = () => {
	chartLeft.innerHTML = null;
	chartRight.innerHTML = null;

	const images = [];
	const imageArr = getImageArray().shuffleInPlace();
	for (let i = 1; i < Consts.ROWS * Consts.COLS; i++) {
		const left = document.createElement("div").addClass('image');
		const right = document.createElement("div").addClass('image');

		redGreenCheck.checked ? left.classList.add(redOrGreen()) : void(0);
		redGreenCheck.checked ? right.classList.add(redOrGreen()) : void(0);

		applyRandomRotationAndSize(left);
		applyRandomRotationAndSize(right);

		if (i === 1) {
			left.dataset.correct = right.dataset.correct = "true";
			left.style.maskImage = right.style.maskImage = `url(${getImage(imageArr.pop())})`;
		} else {
			left.style.maskImage = `url(${getImage(imageArr.pop())})`;
			right.style.maskImage = `url(${getImage(imageArr.pop())})`;
		}

		images.push({ left, right });
	}

	// Swap the position of each matching image in each set.
	const leftIndex = Math.floor(Math.random() * images.length);
	const rightIndex = Math.floor(Math.random() * images.length);
	[images[0].left, images[leftIndex].left] = [images[leftIndex].left, images[0].left];
	[images[0].right, images[rightIndex].right] = [images[rightIndex].right, images[0].right];
	
	// Add a space in the middle of each set of images so it forms more of a ring shape.
	images.splice(4, 0, { left: document.createElement("br"), right: document.createElement("br") });
	
	for (const { left, right } of images) {
		chartLeft.appendChild(left);
		chartRight.appendChild(right);

		setTimeout(() => {
			// Wait for layout to update first.
			tryAddCorrectClassAfterMouseExit(left);
			tryAddCorrectClassAfterMouseExit(right);
		}, 0);
	}
};

const regenerateImageSizes = () => {
	for (const child of [...Array.from(chartLeft.childNodes), ...Array.from(chartRight.childNodes)]) {
		child.style.setProperty('--image-scale', newImageScale(imgSizeRange.value));
	}
}

const setImageSize = () => root.style.setProperty('--image-size', `${imgSizeRange.value}px`);
options.addEventListener('reset', () => setTimeout(setImageSize));
imgSizeRange.addEventListener('change', regenerateImageSizes);
imgSizeRange.addEventListener('input', setImageSize);
setImageSize();

const setImageGap = () => root.style.setProperty('--image-gap', `${imgGapRange.value}px`);
options.addEventListener('reset', () => setTimeout(setImageGap));
imgGapRange.addEventListener('input', setImageGap);
setImageGap();

const setRandomness = () => Consts.MAX_IMAGE_SCALE = parseInt(randomnessRange.value);
options.addEventListener('reset', () => setTimeout(setRandomness));
randomnessRange.addEventListener('change', regenerateImageSizes);
randomnessRange.addEventListener('input', setRandomness);
setRandomness();

const setGap = () => root.style.setProperty('--gap', `${gapRange.value}px`);
options.addEventListener('reset', () => setTimeout(setGap));
gapRange.addEventListener('input', setGap);
setGap();

generateChart();
regenerate.addEventListener('click', generateChart);
redGreenCheck.addEventListener('change', generateChart);
options.addEventListener('reset', () => setTimeout(generateChart));
root.addEventListener('click', (e) => e.target.dataset.correct ? generateChart() : void(0));
