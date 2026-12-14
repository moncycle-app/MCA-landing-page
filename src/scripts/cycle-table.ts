// Interactive table: the static HTML holds the whole example cycle. This takes back the days after
// data-cycle and lets the visitor fill them in, by hand or day by day. The static rows serve as templates,
// so dates and words come from the page. Nothing is stored or interpreted.
const FILL_DELAY = 260;

export function initCycleTable(root: HTMLElement): void {
	const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
	const list = $('.cycle-rows');
	const template = $<HTMLTemplateElement>('[data-cycle-pending]')?.content.firstElementChild;
	const next = $<HTMLButtonElement>('[data-cycle-next]');
	const fill = $<HTMLButtonElement>('[data-cycle-fill]');
	const status = $('[data-cycle-status]');
	if (!list || !template || !next || !fill || !status) return;

	const example = [...list.children].reverse() as HTMLElement[]; // day 1 first
	const filled = Number(root.dataset.cycle);
	const stamps = [...root.querySelectorAll<HTMLButtonElement>('[data-stamp]')];
	const words = [...root.querySelectorAll<HTMLButtonElement>('[data-word]')];
	const label = fill.textContent ?? '';

	let day = 0; // newest day in the table
	let row: HTMLElement | null = null; // the day being filled in by the visitor
	let timer = 0;

	const disable = (button: HTMLElement, disabled: boolean) => button.setAttribute('aria-disabled', String(disabled));
	const isDisabled = (button: HTMLElement) => button.getAttribute('aria-disabled') === 'true';
	const isPressed = (button: HTMLElement) => button.getAttribute('aria-pressed') === 'true';
	const press = (button: HTMLElement, pressed: boolean) => button.setAttribute('aria-pressed', String(pressed));
	const pressed = (name: string) => words.filter((b) => b.dataset.word === name && isPressed(b)).map((b) => b.textContent).join(', ');
	const stamp = () => stamps.find(isPressed);

	function releaseAll(disabled: boolean): void {
		for (const button of [...stamps, ...words]) {
			press(button, false);
			disable(button, disabled);
		}
		disable(next!, true);
	}

	function pop(element: HTMLElement): void {
		element.classList.remove('pop');
		void element.offsetWidth; // restarts the animation
		element.classList.add('pop');
	}

	/** A row still to fill in, with the number and the date of the day */
	function pendingRow(number: number): HTMLElement {
		const li = template!.cloneNode(true) as HTMLElement;
		li.querySelector('b')!.textContent = String(number);
		li.querySelector('time')!.replaceWith(example[number - 1].querySelector('time')!.cloneNode(true));
		return li;
	}

	function add(element: HTMLElement, animated: boolean): HTMLElement {
		day += 1;
		if (animated) element.classList.add('in');
		list!.prepend(element);
		root.querySelector('[data-cycle-end]')!.textContent = example[day - 1].dataset.date ?? '';
		root.querySelector('[data-cycle-count]')!.textContent = String(day);
		root.querySelector('[data-cycle-day]')!.textContent = String(day);
		return element;
	}

	const addExample = (animated: boolean) => add(example[day].cloneNode(true) as HTMLElement, animated);

	function done(): void {
		row = null;
		releaseAll(true);
		disable(fill!, false);
		fill!.textContent = fill!.dataset.restart ?? '';
		status!.textContent = root.dataset.announceDone ?? '';
	}

	function nextDay(): void {
		if (day >= example.length) return done();
		row = add(pendingRow(day + 1), true);
		releaseAll(false);
	}

	function start(): void {
		clearTimeout(timer);
		list!.replaceChildren();
		day = 0;
		while (day < filled) addExample(false);
		fill!.textContent = label;
		disable(fill!, false);
		nextDay();
		row?.classList.remove('in');
		status!.textContent = '';
	}

	/** Shows the choices of the visitor in the row of the day */
	function paint(): void {
		if (!row) return;
		const current = stamp();
		const clean = pendingRow(day);
		const kind = current?.dataset.stamp;
		const symbol = clean.querySelector('.cycle-stamp')!;
		if (current && kind) {
			const name = current.ariaLabel ?? current.textContent ?? '';
			clean.className = `cycle-row stamp-${kind}`;
			symbol.textContent = current.ariaLabel ? current.textContent : '';
			symbol.setAttribute('aria-label', name);
		}
		const observations = pressed('observation');
		const sensations = pressed('sensation');
		const entry = clean.querySelector('.cycle-entry')!;
		if (current || observations || sensations) {
			entry.textContent = observations + (observations && sensations ? ', ' : '');
			if (sensations) {
				const strong = document.createElement('b');
				strong.textContent = sensations;
				entry.append(strong);
			}
		}
		row.className = clean.className;
		row.replaceChildren(...clean.childNodes);
		const text = [current ? current.ariaLabel ?? current.textContent : '', observations, sensations].filter(Boolean).join(', ');
		status!.textContent = (root.dataset.announceDay ?? '').replace('{day}', String(day)).replace('{text}', text);
	}

	for (const button of stamps) {
		button.addEventListener('click', () => {
			if (!row) return;
			for (const other of stamps) press(other, other === button);
			paint();
			pop(row);
			disable(next, false);
		});
	}

	for (const button of words) {
		button.addEventListener('click', () => {
			if (!row) return;
			press(button, !isPressed(button));
			paint();
		});
	}

	next.addEventListener('click', () => {
		if (!isDisabled(next)) nextDay();
	});

	fill.addEventListener('click', () => {
		if (isDisabled(fill)) return;
		if (!row) return start();
		// keep the day the visitor has stamped, complete the one left empty
		if (!stamp()) {
			const complete = example[day - 1].cloneNode(true) as HTMLElement;
			row.replaceWith(complete);
			complete.classList.add('pop');
		}
		row = null;
		releaseAll(true);
		disable(fill, true);
		const step = () => {
			if (day >= example.length) return done();
			addExample(true).classList.add('pop');
			timer = window.setTimeout(step, FILL_DELAY);
		};
		timer = window.setTimeout(step, FILL_DELAY);
	});

	// Keep room for the complete cycle, so that the page does not move as the table fills in. Not on phones,
	// where the columns are stacked: the table only keeps a little room under its last row (CSS) and grows with it.
	const compact = window.matchMedia('(max-width: 52rem)');
	const reserve = () => {
		if (compact.matches) {
			list.style.minHeight = '';
			return;
		}
		const ghost = list.cloneNode(false) as HTMLElement;
		ghost.style.cssText = `position:absolute;visibility:hidden;min-height:0;width:${list.clientWidth}px`;
		ghost.append(...example.map((li) => li.cloneNode(true)).reverse());
		list.after(ghost);
		list.style.minHeight = `${ghost.offsetHeight}px`;
		ghost.remove();
	};
	let width = 0;
	new ResizeObserver(() => {
		if (list.clientWidth === width) return;
		width = list.clientWidth;
		reserve();
	}).observe(list);
	compact.addEventListener('change', reserve);
	reserve();
	start();
	root.dataset.ready = '';
}
