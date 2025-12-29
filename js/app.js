var swiper = new Swiper('.mySwiper', {
	slidesPerView: 1,
	slidesPerGroup: 1,
	spaceBetween: 20,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	breakpoints: {
		768: {
			slidesPerView: 2,
		},
		1024: {
			slidesPerView: 3,
		},
	},
})

const items = document.querySelectorAll('.asked__inner__row__col')

items.forEach((item, index) => {
	const btn = item.querySelector('.accordion-btn')
	const content = item.querySelector('.accordion-content')

	// 🔥 2-chi blok default ochiq
	if (index === 1) {
		content.style.display = 'block'
		btn.classList.add('active')
	}

	btn.addEventListener('click', () => {
		items.forEach(otherItem => {
			const otherContent = otherItem.querySelector('.accordion-content')
			const otherBtn = otherItem.querySelector('.accordion-btn')

			if (otherItem !== item) {
				otherContent.style.display = 'none'
				otherBtn.classList.remove('active')
			}
		})

		// toggle current
		if (content.style.display === 'block') {
			content.style.display = 'none'
			btn.classList.remove('active')
		} else {
			content.style.display = 'block'
			btn.classList.add('active')
		}
	})
})
