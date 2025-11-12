document.addEventListener('DOMContentLoaded', () => {
	const btn = document.getElementById('neonBtn');
	if (!btn) return;

	btn.addEventListener('click', () => {
		// краткий визуальный отклик
		btn.classList.add('pressed');
		btn.setAttribute('aria-pressed', 'true');
		btn.disabled = true;

		setTimeout(() => {
			btn.classList.remove('pressed');
			btn.disabled = false;
			btn.removeAttribute('aria-pressed');
		}, 900);
	});
});
