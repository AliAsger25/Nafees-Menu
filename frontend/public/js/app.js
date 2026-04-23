let categories = [];
let dishes = [];
let filteredDishes = [];
let vegOnly = false;

const elements = {
    loader: document.getElementById('loader'),
    categoryTabs: document.getElementById('categoryTabs'),
    bestSellerList: document.getElementById('bestSellerList'),
    categorySections: document.getElementById('categorySections'),
    searchInput: document.getElementById('searchInput'),
    vegFilterBtn: document.getElementById('vegFilterBtn'),
    bestSellersSection: document.getElementById('bestSellers'),
    header: document.querySelector('header'),
    categoryNav: document.getElementById('categoryNav')
};

// Initialize App
const init = async () => {
    try {
        await fetchData();
        renderCategories();
        renderMenu();
        setupEventListeners();
        setupIntersectionObserver();
        
        // Remove loader
        setTimeout(() => {
            elements.loader.style.opacity = '0';
            setTimeout(() => elements.loader.style.display = 'none', 500);
        }, 800);
    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
};

const fetchData = async () => {
    const [catRes, dishRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/dishes')
    ]);
    categories = await catRes.json();
    dishes = await dishRes.json();
    filteredDishes = [...dishes];
};

const renderCategories = () => {
    elements.categoryTabs.innerHTML = categories.map((cat, index) => `
        <button class="category-tab ${index === 0 ? 'active' : ''}" 
                data-id="${cat._id}" 
                onclick="scrollToCategory('${cat._id}')">
            ${cat.name}
        </button>
    `).join('');
};

const renderMenu = () => {
    // Render Best Sellers Carousel
    const bestSellers = filteredDishes.filter(d => d.isBestSeller);
    if (bestSellers.length > 0 && !elements.searchInput.value && !vegOnly) {
        elements.bestSellersSection.style.display = 'block';
        elements.bestSellerList.innerHTML = bestSellers.map(renderBestSellerCard).join('');
    } else {
        elements.bestSellersSection.style.display = 'none';
    }

    // Group dishes by category
    const grouped = groupDishesByCategory();
    
    // Render Sections
    elements.categorySections.innerHTML = categories.map(cat => {
        const catDishes = grouped[cat._id] || [];
        if (catDishes.length === 0) return '';

        return `
            <section id="cat-${cat._id}" class="menu-section">
                <h2 class="category-header">${cat.name}</h2>
                <div class="dish-list">
                    ${catDishes.map(renderDishCard).join('')}
                </div>
            </section>
        `;
    }).join('');
};

const formatPrice = (price, dishId) => {
    if (!price.includes('/')) return `<div class="price-badge">₹${price}</div>`;
    const parts = price.split('/').map(p => p.trim());
    return `
        <div class="price-badge has-multiple" onclick="event.stopPropagation(); togglePriceDropdown('${dishId}')">
            ₹${parts[0]}+
        </div>
    `;
};

const getPriceDropdownHtml = (price, dishId, isCentered = false) => {
    if (!price.includes('/')) return '';
    const parts = price.split('/').map(p => p.trim());
    const labels = parts.length === 3 ? ['Quarter', 'Half', 'Full'] : ['Half', 'Full'];
    
    const header = isCentered ? `<div style="font-weight: 700; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px; font-size: 14px;">Select Quantity</div>` : '';
    const footer = isCentered ? `<button onclick="event.stopPropagation(); togglePriceDropdown('${dishId}')" style="width: 100%; margin-top: 10px; padding: 6px; border: none; background: #f5f5f5; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer;">Close</button>` : '';

    return `
        <div id="dropdown-${dishId}" class="multi-price-dropdown ${isCentered ? 'centered' : ''}">
            ${header}
            ${parts.map((p, i) => `
                <div class="multi-price-item">
                    <span>${labels[i]}</span>
                    <span>₹${p}</span>
                </div>
            `).join('')}
            ${footer}
        </div>
    `;
};

const renderDishCard = (dish) => {
    const indicatorClass = dish.isVeg ? 'veg-indicator' : 'non-veg-indicator';
    const priceHtml = formatPrice(dish.price, dish._id);
    const dropdownHtml = getPriceDropdownHtml(dish.price, dish._id);
    const hasImage = dish.image && dish.image !== '';
    
    const rightSidebar = `
        <div class="card-right-sidebar" style="justify-content: flex-end; gap: 4px;">
            <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 2px;">
                <span class="${indicatorClass}"></span>
                ${dish.isSpicy ? '<span class="spicy-icon-fixed">🌶️</span>' : ''}
            </div>
            <div class="price-container" style="position: relative;">
                ${priceHtml}
            </div>
        </div>
    `;

    if (hasImage) {
        // Style A: With Image
        return `
            <div class="card-style-a dish-card" onclick="toggleExpand(this)">
                <img class="dish-img" src="${dish.image}" alt="${dish.name}" loading="lazy">
                <div class="dish-content">
                    <div class="dish-name">${dish.name}</div>
                    <p class="dish-description">${dish.description || ''}</p>
                </div>
                ${rightSidebar}
                ${dropdownHtml}
            </div>
        `;
    } else {
        // Style B: No Image
        return `
            <div class="card-style-b dish-card" onclick="toggleExpand(this)">
                <div class="dish-content">
                    <div class="top-row">
                        <div class="dish-name">${dish.name}</div>
                    </div>
                    <p class="dish-description">${dish.description || ''}</p>
                </div>
                ${rightSidebar}
                ${dropdownHtml}
            </div>
        `;
    }
};

window.toggleExpand = (card) => {
    // Only toggle if not clicking on the price badge
    card.classList.toggle('expanded');
};

const renderBestSellerCard = (dish) => `
    <div class="best-seller-card" onclick="scrollToCategory('${dish.category._id || dish.category}')">
        <img src="${dish.image || '/images/dummy.png'}" alt="${dish.name}">
        <div class="best-seller-info">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                <span class="${dish.isVeg ? 'veg-indicator' : 'non-veg-indicator'}" style="border-color: rgba(255,255,255,0.5);"></span>
                <h3 style="margin-bottom: 0;">${dish.name}</h3>
            </div>
            <div style="position: relative; width: fit-content;">
                ${formatPrice(dish.price, 'bs-' + dish._id)}
            </div>
        </div>
        ${getPriceDropdownHtml(dish.price, 'bs-' + dish._id, true)}
    </div>
`;

window.togglePriceDropdown = (id) => {
    // Close all other dropdowns first
    document.querySelectorAll('.multi-price-dropdown').forEach(d => {
        if (d.id !== `dropdown-${id}`) d.classList.remove('active');
    });
    
    const dropdown = document.getElementById(`dropdown-${id}`);
    if (dropdown) dropdown.classList.toggle('active');
};

// Close dropdowns on click outside
document.addEventListener('click', () => {
    document.querySelectorAll('.multi-price-dropdown').forEach(d => d.classList.remove('active'));
});

const groupDishesByCategory = () => {
    return filteredDishes.reduce((acc, dish) => {
        const catId = dish.category._id || dish.category;
        if (!acc[catId]) acc[catId] = [];
        acc[catId].push(dish);
        return acc;
    }, {});
};

const setupEventListeners = () => {
    elements.searchInput.addEventListener('input', () => filterMenu());
    
    elements.vegFilterBtn.addEventListener('click', () => {
        vegOnly = !vegOnly;
        elements.vegFilterBtn.classList.toggle('active', vegOnly);
        filterMenu();
    });
};

const filterMenu = () => {
    const query = elements.searchInput.value.toLowerCase();
    filteredDishes = dishes.filter(d => {
        const matchesSearch = d.name.toLowerCase().includes(query) || 
                            (d.description && d.description.toLowerCase().includes(query));
        const matchesVeg = !vegOnly || d.isVeg;
        return matchesSearch && matchesVeg;
    });
    renderMenu();
};

const scrollToCategory = (id) => {
    const element = document.getElementById('cat-' + id);
    if (element) {
        const headerHeight = elements.header.offsetHeight;
        const navHeight = elements.categoryNav.offsetHeight;
        const totalOffset = headerHeight + 10;
        
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: elementPosition - totalOffset,
            behavior: 'smooth'
        });
    }
};

const setupIntersectionObserver = () => {
    const options = {
        root: null,
        rootMargin: '-10% 0px -80% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id.replace('cat-', '');
                updateActiveTab(id);
            }
        });
    }, options);

    // Observe all category sections
    document.querySelectorAll('.menu-section').forEach(section => {
        if (section.id.startsWith('cat-')) {
            observer.observe(section);
        }
    });
};

const updateActiveTab = (id) => {
    document.querySelectorAll('.category-tab').forEach(tab => {
        if (tab.dataset.id === id) {
            tab.classList.add('active');
            // Auto-scroll the nav bar
            tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else {
            tab.classList.remove('active');
        }
    });
};

init();
