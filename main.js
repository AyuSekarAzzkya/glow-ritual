AOS.init({ duration: 1200, once: true });

const header = document.getElementById('main-header');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 100);

    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

const products = [
    { name: "Velvet Rose Cleanser", desc: "Pembersih lembut dengan pH seimbang.", img: "images/3.jpg" },
    { name: "Celestial Rose Serum", desc: "Konsentrat mencerahkan dan anti-aging.", img: "images/4.jpg" },
    { name: "Hydra-Blossom Cream", desc: "Kelembapan intens untuk kulit kenyal.", img: "images/5.jpg" },
];

const container = document.getElementById('product-container');
products.forEach((p, i) => {
    container.innerHTML += `
                <div class="product-card" data-aos="fade-up" data-aos-delay="${i * 150}">
                    <div class="img-box">
                        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/600x800/FFF0F3/C9184A?text=Product+Image'">
                    </div>
                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>
                </div>
            `;
});
