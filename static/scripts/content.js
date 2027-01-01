const searchParams = new URLSearchParams(window.location.search);

// Autofocus the search bar on page load without scrolling into view.
document.getElementById('search-input').focus({ preventScroll: true });

// Replace all broken references. Do this first because it replaced HTML.
for (const article of Array.from(document.querySelectorAll("article"))) {
	article.innerHTML = article.innerHTML.replace(/\[\^(\d{1,3}(?:,\d{1,3}){0,2})\]/g, "<sup>[$1]</sup>");
}

// Remove the disabled attribute from checkboxes so they're easier to see.
for (const element of Array.from(document.getElementsByTagName('input'))) {
    if (element.type === 'checkbox' && element.disabled) {
        element.style.pointerEvents = 'none';
        element.removeAttribute('disabled');
    }
}

// Remove whitespace from nav elements so they are :empty.
for (const element of Array.from(document.getElementsByTagName('nav'))) {
	if (element.childElementCount === 0) {
		element.innerHTML = element.innerHTML.trim();
	}
}

// Remove whitespace from menu elements so they are :empty.
for (const element of Array.from(document.getElementsByTagName('menu'))) {
    if (element.childElementCount === 0) {
		element.innerHTML = element.innerHTML.trim();
	}
}

// Remove whitespace from article elements so they are :empty.
for (const element of Array.from(document.getElementsByTagName('article'))) {
	for (const hidden of element.getElementsByTagName('aside')) {
		document.body.insertAdjacentElement('beforeend', hidden);
	}
    
	if (element.childElementCount === 0) {
		element.innerHTML = element.innerHTML.trim();
	}
}

// Insert inline image <dd> elements into the end of the parent list.
for (const dd of Array.from(document.querySelectorAll('dl + dd'))) {
	dd.previousElementSibling.appendChild(dd);
}

// Combine sibling description lists for image support.
for (const second of document.querySelectorAll('dl + dl')) {
    const first = second.previousElementSibling;

    while (second.firstChild) {
        first.appendChild(second.firstChild);
    }

    second.remove();
}

// Set the color of a hex color code to the color of the hex color code.
for (const element of Array.from(document.getElementsByTagName('code'))) {
	if (/^#([\w\d]{3}|[\w\d]{6}|[\w\d]{8})$/.test(element.textContent)) {
		element.style.border = `5px solid  ${element.textContent}`;
		element.style.borderRadius = 0;
	}
}

// Copy code elements when they are clicked. Flash the background.
for (const element of Array.from(document.getElementsByTagName('code'))) {
	if (element.parentElement.tagName !== 'A') {
		element.addEventListener('click', () => {
			const innerText = element.innerText.trim();
			const isBlock = element.parentElement.tagName === 'PRE';
			const copyText = isBlock ? `${innerText}\n` : innerText;
			navigator.clipboard.writeText(copyText).then(() => {
				element.classList.remove('copied');
				requestAnimationFrame(() => { 
					requestAnimationFrame(() => {
						element.classList.add('copied');
					});
				});
			});
		});
	}
}

// Copy scheme links.
for (const element of Array.from(document.getElementsByTagName('a'))) {
	element.addEventListener('click', (e) => {
		if (element.href.startsWith('copy:')) {
			const copyText = decodeURIComponent(element.href.replace('copy:', '')) || element.innerText;
			const copyElement = element.childElementCount > 0 ? element[0] : element;
			navigator.clipboard.writeText(copyText).then(() => {
				copyElement.classList.remove('copied');
				requestAnimationFrame(() => {
					requestAnimationFrame(() => {
						copyElement.classList.add('copied');
					});
				});
			});
			e.preventDefault();
		}
	});
}

// Copy links to headers. Make sure it's not empty.
for (const header of Array.from(document.querySelectorAll("h1, h2, h3, h4"))) {
	if (header.textContent.length > 0) {
		const span = document.createElement('span');
		header.insertAdjacentElement('beforeend', span);
		span.addEventListener("click", () => {
			if (header.hasAttribute('id')) {
				window.location.hash = header.getAttribute('id');
				navigator.clipboard.writeText(window.location.href);
			}
		});
	}
}

// Update query string hash to current header in view.
const headers = document.querySelectorAll("h1[id], h2[id], h3[id], h4[id]");
function updateActiveHeader() {
	const pxFromTopOfScreen = 100;
	let closestDistance = Infinity;
	let closestHeader = null;
	
	for (const header of headers) {
		const distance = Math.abs(header.getBoundingClientRect().top - pxFromTopOfScreen);
		if (distance < closestDistance) {
			closestDistance = distance;
			closestHeader = header;
		}
	}

	if (closestHeader && location.hash !== `#${closestHeader.id}`) {
		history.replaceState(null, "", `#${closestHeader.id}`);
	}
}
window.addEventListener("scroll", updateActiveHeader, { passive: true });
window.addEventListener("resize", updateActiveHeader);

let i, j = 0; // Allow checking the list items.
for (const element of Array.from(document.getElementsByClassName("checklist-wrapper"))) {
	for (const inputElement of element.getElementsByTagName("input")) {
		inputElement.id = `a${++i}-${++j}`;
		inputElement.style.pointerEvents = 'auto';
		inputElement.parentElement.style.userSelect = 'none';
		const siblings = Array.from(inputElement.parentElement.children)
			.filter(c => c.id !== inputElement.id).map(c => c.outerHTML);
		const labelHTML = `<label for='a${i}-${j}'>${inputElement.nextSibling.textContent}</label>`;
		inputElement.parentElement.innerHTML = `${inputElement.outerHTML}${labelHTML}${siblings}`;	
	}
}

// Let academic tables have horizontal spacers dividing rows.
for (const element of Array.from(document.getElementsByTagName('td'))) {
    if (element.textContent.includes('---')) {
		element.classList.add('spacer');
		element.textContent = null;
	};
}

// Add target="_blank" to links in footnotes.
for (const element of Array.from(document.querySelectorAll('.footnotes-list a'))) {
	if (!element.href.startsWith("#") && !element.href.includes("/#")) {
		element.setAttribute('target', '_blank');
	}
}

// Add target="_blank" to asset links.
for (const element of Array.from(document.querySelectorAll('article.v1 a'))) {
	if (element.href.endsWith(".pdf")) {
		element.setAttribute('target', '_blank');
	}
}

// Remove defer classes from elements after the page has loaded.
for (const element of Array.from(document.getElementsByClassName('defer'))) {
    element.classList.remove('defer');
}

// Remove async classes from elements after the page has loaded.
for (const element of Array.from(document.getElementsByClassName('async'))) {
    element.classList.remove('async');
}

// Scroll to element containing search text.
if (searchParams.has('search')) {
	const searchText = searchParams.get('search').toLowerCase();
	for (const element of Array.from(document.querySelectorAll("*"))) {
		const text = Array.from(element.childNodes).filter(e => e.nodeType === Node.TEXT_NODE).map(e => e.textContent).join('');
		if (!element.hasAttribute('href') && text.toLowerCase().includes(searchText)) {
			element.scrollIntoView({ behavior: "smooth", block: "start", });
			break;
		}
	}
}

// Implementation of the Durstenfeld shuffle.
Object.defineProperty(Array.prototype, 'shuffleInPlace', {
    value: function() { 
		for (let i = this.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[this[i], this[j]] = [this[j], this[i]];
		}

		return this;
	}
});

// Select a random element from the array or null.
Object.defineProperty(Array.prototype, 'selectRandom', {
    value: function() { 
		return this.length > 0 ? this[Math.floor(Math.random() * this.length)] : null;
	}
});

// Add a class to an element and return the element.
Object.defineProperty(HTMLDivElement.prototype, 'addClass', {
    value: function(value) { 
		!this.classList.contains(value) ? this.classList.add(value) : void(0);
		return this;
	}
});

// Toggle a class to an element and return the element.
Object.defineProperty(HTMLDivElement.prototype, 'toggleClass', {
    value: function(value, match = undefined) { 
		if (match === true) {
			this.classList.add(value);
		} else if (match === false) {
			this.classList.remove(value);
		} else {
			this.classList.contains(value) ? this.classList.remove(value) : this.classList.add(value);
		}
		
		return this;
	}
});

// Update the word count with the selected word count.
document.addEventListener("selectionchange", () => {
	const selection = window.getSelection().toString().trim();
	const wordCount = selection.split(/\s+/).length;
	if (wordCount > 1) {
		document.getElementById("word-count").textContent = wordCount + '*';
	}
});

// Navigate to a random page according to what is in the search index.
document.getElementById("random-page")?.addEventListener("click", () => {
	const root = window.location.pathname.split('/content/')[0];
	const trimmedRoot = root.split('/').filter(x => x).join('/');
	const subPath = trimmedRoot ? `/${trimmedRoot}/content/` : '';
	
    const pages = Object.keys(window.searchIndex.documentStore.docInfo)
		.map(url => url.replace("/no/", subPath))
		.map(url => new URL(url, window.location.origin))
		.filter(url => url.pathname.length > 1);

    window.location.href = pages[Math.floor(Math.random() * pages.length)];
});
