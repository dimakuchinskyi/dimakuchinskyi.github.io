
document.addEventListener('DOMContentLoaded', ()=>{
	const toggleBtn = document.getElementById('toggleBtn');
	const bounceBox = document.getElementById('bounceBox');
	let running = true;

	toggleBtn.addEventListener('click', ()=>{
		running = !running;
		document.body.classList.toggle('paused', !running);
		toggleBtn.textContent = running ? 'Зупинити' : 'Запустити';
	});

	let pos = 0; // px
	let dir = 1; // 1 right, -1 left
	const speed = 0.18; // px per ms
	let last = performance.now();

	function step(now){
		const dt = now - last; last = now;
		if(running){
			const parentWidth = bounceBox.parentElement.clientWidth;
			const max = Math.max(0, parentWidth - bounceBox.offsetWidth - 8);
			pos += dir * speed * dt;
			if(pos < 0){ pos = 0; dir = 1; }
			if(pos > max){ pos = max; dir = -1; }
			bounceBox.style.transform = `translateX(${pos}px)`;
		}
		requestAnimationFrame(step);
	}
	requestAnimationFrame(step);
});
