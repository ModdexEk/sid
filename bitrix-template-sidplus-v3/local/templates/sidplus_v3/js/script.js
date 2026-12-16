const menu = document.getElementById('menu');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 960px)');

function setMenu(open) {
	toggle.setAttribute('aria-expanded', String(open));
	toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
	menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
mobile.addEventListener('change', () => setMenu(false));

menu.addEventListener('click', event => {
	if (event.target === menu || event.target.closest('a')) setMenu(false);
});

function closeOutsideMenu(event) {
	if (!menu.classList.contains('open')) return;
	if (!toggle.contains(event.target) && !menu.contains(event.target)) setMenu(false);
}

document.addEventListener('pointerdown', closeOutsideMenu);
document.addEventListener('focusin', closeOutsideMenu);

document.addEventListener('keydown', event => {
	if (event.key === 'Escape' && menu.classList.contains('open')) {
		setMenu(false);
		toggle.focus();
	}
});

const requestForm = document.querySelector('#request');
const modelInput = requestForm.elements.model;
const detail = document.querySelector('#detail');
const comparison = document.querySelector('#comparison');
const guide = document.querySelector('#guide');
const letter = document.querySelector('#letter');

// Точки на обложке
const points = document.querySelectorAll('.feature button');

function showPoint(current) {
	for (const point of points) {
		const isCurrent = current === point;
		point.setAttribute('aria-expanded', String(isCurrent));
		document.getElementById(point.getAttribute('aria-controls')).hidden = !isCurrent;
	}
}

for (const point of points) {
	point.addEventListener('click', () => showPoint(point.getAttribute('aria-expanded') === 'true' ? null : point));
}

function closeOutsidePoints(event) {
	if (!event.target.closest('.feature')) showPoint(null);
}

document.addEventListener('pointerdown', closeOutsidePoints);
document.addEventListener('focusin', closeOutsidePoints);
document.addEventListener('keydown', event => {
	if (event.key === 'Escape') showPoint(null);
});

// У всех окон есть кнопка закрытия. Escape и возврат фокуса обеспечивает dialog.
for (const dialog of document.querySelectorAll('dialog')) {
	dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
	dialog.addEventListener('click', event => {
		if (event.target !== dialog) return;
		const { top, bottom, left, right } = dialog.getBoundingClientRect();
		if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right) {
			dialog.close();
		}
	});
}

function showDialog(dialog) {
	dialog.showModal();
	dialog.scrollTop = 0;
}

function goToRequest(dialog, key) {
	dialog.close();
	if (key) modelInput.value = key;
	updateSizeNote();
	location.hash = 'request';
	requestForm.focus({ preventScroll: true });
	requestForm.scrollIntoView({ block: 'start' });
}

// Характеристики и сравнение
const metres = mm => (mm / 1000).toLocaleString('ru-RU');
const cycles = count => count.toLocaleString('ru-RU', { useGrouping: true });
const maxSize = number => 'до ' + metres(number) + ' м';

function renderSpecs(container, specs) {
	container.replaceChildren();
	for (const [label, value] of specs) {
		const group = document.createElement('div');
		const term = document.createElement('dt');
		const description = document.createElement('dd');
		term.textContent = label;
		description.textContent = value;
		group.append(term, description);
		container.append(group);
	}
}

for (const [key, model] of Object.entries(models)) {
	modelInput.add(new Option('SHTROMAT ' + model.name, key));
	const row = comparison.querySelector('tbody').insertRow();
	const heading = document.createElement('th');
	heading.scope = 'row';
	heading.textContent = model.name;
	row.append(heading);
	const values = [model.use, maxSize(model.width), maxSize(model.height), model.speed, cycles(model.cycles)];
	for (const value of values) {
		const cell = row.insertCell();
		cell.dataset.title = comparison.querySelector('thead tr').cells[cell.cellIndex].textContent;
		cell.textContent = value;
	}
	const choose = document.createElement('button');
	choose.type = 'button';
	choose.className = 'text-action';
	choose.textContent = 'Выбрать';
	choose.setAttribute('aria-label', 'Выбрать ' + model.name);
	choose.addEventListener('click', () => goToRequest(comparison, key));
	row.insertCell().append(choose);
}

document.querySelector('.compare').addEventListener('click', () => showDialog(comparison));

// Галерея выбранной серии
const mainPhoto = detail.querySelector('.gallery-main img');
const thumbnails = detail.querySelector('.thumbnails');
const variants = detail.querySelector('.model-options');
let activeKey;
let photoIndex;

function showPhoto(index) {
	const photos = models[activeKey].photos;
	photoIndex = (index + photos.length) % photos.length;
	const [src, alt] = photos[photoIndex];
	mainPhoto.src = src;
	mainPhoto.alt = alt;
	Array.from(thumbnails.children).forEach((button, i) => button.setAttribute('aria-pressed', String(i === photoIndex)));
}

function selectSeries(key) {
	activeKey = key;
	const model = models[key];
	detail.querySelector('h2').textContent = 'SHTROMAT ' + model.name;
	detail.querySelector('.model-description').textContent = model.description;
	renderSpecs(detail.querySelector('.model-specs'), [
		[key === 'hangar' ? 'Ширина без стоек' : 'Ширина проёма', maxSize(model.width)],
		['Высота проёма', maxSize(model.height)],
		['Скорость подъёма', model.speed],
		['Ресурс', cycles(model.cycles) + ' циклов'],
		['Полотно', model.material]
	]);
	for (const button of variants.children) button.setAttribute('aria-pressed', String(button.value === key));
	thumbnails.replaceChildren();
	model.photos.forEach(([src, alt], index) => {
		const button = document.createElement('button');
		button.type = 'button';
		const img = new Image();
		img.src = src;
		img.alt = alt;
		button.append(img);
		button.addEventListener('click', () => showPhoto(index));
		thumbnails.append(button);
	});
	showPhoto(0);
}

function showProduct(keys) {
	variants.replaceChildren();
	variants.hidden = keys.length < 2;
	for (const key of keys) {
		const button = document.createElement('button');
		button.type = 'button';
		button.value = key;
		button.textContent = models[key].name;
		button.addEventListener('click', () => selectSeries(key));
		variants.append(button);
	}
	selectSeries(keys.includes(modelInput.value) ? modelInput.value : keys[0]);
	showDialog(detail);
}

for (const link of document.querySelectorAll('[data-models]')) {
	const keys = link.dataset.models.split(' ');
	const model = models[keys[0]];
	const specs = keys.length > 1
		? keys.map(key => {
			const item = models[key];
			return [item.name, 'до ' + metres(item.width) + ' × ' + metres(item.height) + ' м'];
		})
		: [['Ширина', maxSize(model.width)], ['Высота', maxSize(model.height)], ['Подъём', model.speed]];
	renderSpecs(link.querySelector('.limits'), specs);
	link.setAttribute('aria-haspopup', 'dialog');
	link.addEventListener('click', event => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		showProduct(keys);
	});
}

detail.querySelector('a').addEventListener('click', event => {
	event.preventDefault();
	goToRequest(detail, activeKey);
});

detail.addEventListener('keydown', event => {
	if (event.target.closest('.model-options')) return;
	if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
	event.preventDefault();
	showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
	if (thumbnails.contains(event.target)) thumbnails.children[photoIndex].focus();
});

let startTouch;
mainPhoto.addEventListener('touchstart', event => {
	startTouch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

mainPhoto.addEventListener('touchend', event => {
	if (!startTouch) return;
	const dx = event.changedTouches[0].clientX - startTouch.clientX;
	const dy = event.changedTouches[0].clientY - startTouch.clientY;
	if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showPhoto(photoIndex + (dx > 0 ? -1 : 1));
	startTouch = null;
});

// Схема замера и заявка
const guideForm = guide.querySelector('form');
const sizeNote = requestForm.querySelector('.size-note');
const defaultSizeNote = sizeNote.textContent;
const fields = requestForm.elements;
const dimensions = ['width', 'height'];
const clearances = ['top', 'left', 'right'];
const spaces = { top: 'Сверху', left: 'Слева', right: 'Справа' };
const saved = {};
const millimetres = field => field.value.replace(/\s/g, '');

const drawing = document.getElementById('opening');
const lengths = Array.from(drawing.querySelectorAll('text[data-axis]'), label => ({
	label,
	letter: label.textContent,
	input: guideForm.elements[label.dataset.axis]
}));

function updateDrawing() {
	for (const { label, letter, input } of lengths) {
		const value = millimetres(input);
		label.textContent = /^\d{1,6}$/.test(value) ? Number(value).toLocaleString('ru-RU') : letter;
	}
}

function highlightAxis(event) {
	const axis = event.type === 'focusin' ? event.target.name : null;
	for (const part of drawing.querySelectorAll('[data-axis]')) {
		part.classList.toggle('selected', part.dataset.axis === axis);
	}
}

guideForm.addEventListener('focusin', highlightAxis);
guideForm.addEventListener('focusout', highlightAxis);
guideForm.addEventListener('input', updateDrawing);
guide.addEventListener('close', () => {
	for (const { label, letter } of lengths) label.textContent = letter;
});

function updateSizeNote() {
	const model = models[modelInput.value];
	const exceeded = model && dimensions.some(key => Number(millimetres(fields[key])) > model[key]);
	const margins = clearances.filter(key => saved[key]).map(key => spaces[key] + ' — ' + saved[key] + ' мм');
	sizeNote.textContent = margins.length ? margins.join('. ') + '.' : defaultSizeNote;
	if (exceeded) {
		sizeNote.textContent = 'Проём больше стандартного для ' + model.name + '. Уточним исполнение при расчёте.' +
			(margins.length ? ' ' + margins.join('. ') + '.' : '');
	}
}

function checkMeasure(field) {
	const number = millimetres(field);
	const valid = !number || (/^\d{1,6}$/.test(number) && (Number(number) > 0 || !dimensions.includes(field.name)));
	field.setCustomValidity(valid ? '' : 'Введите размер в миллиметрах целым числом');
}

for (const form of [requestForm, guideForm]) {
	form.addEventListener('input', event => {
		event.target.setCustomValidity('');
		if (form === requestForm) updateSizeNote();
	});
}

for (const button of document.querySelectorAll('.guide-open')) {
	button.addEventListener('click', () => {
		for (const key of dimensions) guideForm.elements[key].value = fields[key].value;
		for (const key of clearances) guideForm.elements[key].value = saved[key] || '';
		for (const input of guideForm.querySelectorAll('input')) input.setCustomValidity('');
		updateDrawing();
		showDialog(guide);
	});
}

guide.querySelector('.print').addEventListener('click', () => window.print());
guideForm.addEventListener('submit', event => {
	event.preventDefault();
	for (const input of guideForm.querySelectorAll('input')) checkMeasure(input);
	if (!guideForm.reportValidity()) return;
	for (const key of dimensions) {
		fields[key].value = millimetres(guideForm.elements[key]);
		fields[key].setCustomValidity('');
	}
	for (const key of clearances) saved[key] = millimetres(guideForm.elements[key]);
	goToRequest(guide);
});

const draft = letter.querySelector('textarea');
const copyStatus = letter.querySelector('[role="status"]');
const recipient = letter.querySelector('.recipient strong').textContent;

function makeDraft() {
	const model = models[modelInput.value];
	const lines = [
		'Здравствуйте!',
		'Прошу рассчитать стоимость ворот' + (model ? ' SHTROMAT ' + model.name : ' и помочь с выбором серии') + '.',
		'',
		'Имя: ' + fields.namedItem('name').value.trim(),
		'Телефон: ' + fields.phone.value.trim()
	];
	if (fields.city.value.trim()) lines.push('Город: ' + fields.city.value.trim());
	if (millimetres(fields.width)) lines.push('Ширина проёма: ' + millimetres(fields.width) + ' мм');
	if (millimetres(fields.height)) lines.push('Высота проёма: ' + millimetres(fields.height) + ' мм');
	for (const key of clearances) {
		if (saved[key]) lines.push(spaces[key] + ' от проёма: ' + saved[key] + ' мм');
	}
	if (fields.comment.value.trim()) lines.push('', fields.comment.value.trim());
	return lines.join('\n');
}

requestForm.addEventListener('submit', event => {
	event.preventDefault();
	const name = fields.namedItem('name');
	const phone = fields.phone.value.trim();
	const digits = phone.replace(/\D/g, '');
	const validPhone = /^\+?[\d\s()–-]+$/.test(phone) && digits.length >= 10 && digits.length <= 15;
	name.setCustomValidity(name.value.trim() ? '' : 'Укажите ваше имя');
	fields.phone.setCustomValidity(validPhone ? '' : 'Проверьте номер телефона, включая код города или оператора');
	for (const key of dimensions) checkMeasure(fields[key]);
	if (!requestForm.reportValidity()) return;

	draft.value = makeDraft();
	copyStatus.textContent = '';
	const subject = encodeURIComponent('Заявка на расчёт ворот SHTROMAT');
	const body = encodeURIComponent(draft.value.replaceAll('\n', '\r\n'));
	letter.querySelector('#compose').href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
	showDialog(letter);
});

letter.querySelector('.edit').addEventListener('click', () => letter.close());
letter.querySelector('#copy').addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(draft.value);
		copyStatus.textContent = 'Текст заявки скопирован.';
	} catch {
		draft.focus();
		draft.select();
		copyStatus.textContent = 'Текст выделен. Выберите «Копировать» в меню устройства.';
	}
});

letter.addEventListener('close', () => {
	draft.value = '';
	letter.querySelector('#compose').removeAttribute('href');
	copyStatus.textContent = '';
});
