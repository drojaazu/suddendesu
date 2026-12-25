// Shows a spinner (img.img-loading, see _class_def.scss) behind every image that
// is still downloading when the page has been parsed. The class is added here
// rather than in the markup so that a page without JS never gets stuck with a
// spinner behind a transparent image. partials/img.html emits width/height, so
// the box is already the right size before the image arrives.
(() => {
	for (const img of document.images) {
		if (img.complete) continue;
		img.classList.add('img-loading');
		const done = () => img.classList.remove('img-loading');
		img.addEventListener('load', done, { once: true });
		img.addEventListener('error', done, { once: true });
	}
})();
