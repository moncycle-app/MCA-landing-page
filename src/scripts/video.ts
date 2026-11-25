// The demo video has no controls: it plays (muted, looped) on its own while
// visible, except when the visitor asked for reduced motion. A click, a tap,
// Space or Enter pauses or resumes it.
export function initVideo(video: HTMLVideoElement): void {
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let pausedByUser = reduceMotion.matches;

	const toggle = () => {
		pausedByUser = !video.paused;
		if (video.paused) video.play().catch(() => {});
		else video.pause();
	};

	video.tabIndex = 0;
	video.addEventListener('click', toggle);
	video.addEventListener('keydown', (event) => {
		if (event.key !== ' ' && event.key !== 'Enter') return;
		event.preventDefault();
		toggle();
	});

	new IntersectionObserver(([entry]) => {
		if (entry.isIntersecting) {
			if (!pausedByUser) video.play().catch(() => {});
		} else if (!video.paused) {
			video.pause();
		}
	}, { threshold: 0.4 }).observe(video);
}
