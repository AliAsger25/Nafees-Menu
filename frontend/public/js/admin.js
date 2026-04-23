let token = localStorage.getItem('token');
let dishes = [];
let categories = [];

const elements = {
    loginSection: document.getElementById('loginSection'),
    adminDashboard: document.getElementById('adminDashboard'),
    loginForm: document.getElementById('loginForm'),
    dishTableBody: document.getElementById('dishTableBody'),
    categoryTableBody: document.getElementById('categoryTableBody'),
    dishForm: document.getElementById('dishForm'),
    categoryForm: document.getElementById('categoryForm'),
    dishModal: document.getElementById('dishModal'),
    categoryModal: document.getElementById('categoryModal'),
    dishCategorySelect: document.getElementById('dishCategory'),
    totalDishes: document.getElementById('totalDishes'),
    totalCategories: document.getElementById('totalCategories'),
    totalBestSellers: document.getElementById('totalBestSellers'),
    sidebar: document.getElementById('sidebar')
};

// Initialize
const init = () => {
    if (token) {
        showDashboard();
    }
};

const showDashboard = async () => {
    elements.loginSection.classList.add('hidden');
    elements.adminDashboard.classList.remove('hidden');
    await refreshData();
};

const refreshData = async () => {
    try {
        const [catRes, dishRes] = await Promise.all([
            fetch('/api/categories'),
            fetch('/api/dishes')
        ]);
        categories = await catRes.json();
        dishes = await dishRes.json();
        
        updateStats();
        renderDishes();
        renderCategories();
        populateCategorySelect();
    } catch (err) {
        console.error('Error fetching data:', err);
    }
};

const updateStats = () => {
    elements.totalDishes.innerText = dishes.length;
    elements.totalCategories.innerText = categories.length;
    elements.totalBestSellers.innerText = dishes.filter(d => d.isBestSeller).length;
};

const renderDishes = (data = dishes) => {
    elements.dishTableBody.innerHTML = data.map(dish => `
        <tr>
            <td>
                <img src="${dish.image || 'images/dummy.png'}" 
                     style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover; opacity: ${dish.image ? 1 : 0.3}">
            </td>
            <td>
                <div style="font-weight: 600;">${dish.name}</div>
                <div style="font-size: 11px; color: ${dish.isVeg ? '#4caf50' : '#f44336'}">${dish.isVeg ? 'VEG' : 'NON-VEG'}</div>
            </td>
            <td>${dish.category ? dish.category.name : 'Uncategorized'}</td>
            <td><span class="price-badge" style="background: #f5f5f5; color: var(--primary);">₹${dish.price}</span></td>
            <td>
                <span style="color: ${dish.available ? '#4caf50' : '#999'}; font-weight: 600;">
                    ${dish.available ? 'Active' : 'Hidden'}
                </span>
            </td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon btn-edit" onclick="editDish('${dish._id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteDish('${dish._id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
};

const renderCategories = (data = categories) => {
    elements.categoryTableBody.innerHTML = data.map(cat => {
        const itemCount = dishes.filter(d => (d.category._id || d.category) === cat._id).length;
        return `
            <tr>
                <td style="font-weight: 800; color: var(--accent);">#${cat.order}</td>
                <td style="font-weight: 600;">${cat.name}</td>
                <td>${itemCount} Items</td>
                <td>
                    <div class="action-btns">
                        <button class="btn-icon btn-edit" onclick="editCategory('${cat._id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon btn-delete" onclick="deleteCategory('${cat._id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
};

window.filterDishes = () => {
    const query = document.getElementById('dishSearch').value.toLowerCase();
    const filtered = dishes.filter(dish => 
        dish.name.toLowerCase().includes(query) || 
        (dish.category && dish.category.name.toLowerCase().includes(query))
    );
    renderDishes(filtered);
};

window.filterCategories = () => {
    const query = document.getElementById('categorySearch').value.toLowerCase();
    const filtered = categories.filter(cat => 
        cat.name.toLowerCase().includes(query)
    );
    renderCategories(filtered);
};

const populateCategorySelect = () => {
    elements.dishCategorySelect.innerHTML = categories.map(cat => `
        <option value="${cat._id}">${cat.name}</option>
    `).join('');
};

// Auth
elements.loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (data.token) {
            token = data.token;
            localStorage.setItem('token', token);
            showDashboard();
        } else {
            alert(data.message || 'Invalid Credentials');
        }
    } catch (err) {
        alert('Login failed. Please try again.');
    }
});

const logout = () => {
    localStorage.removeItem('token');
    location.reload();
};

// Sidebar Toggle
const toggleSidebar = () => {
    elements.sidebar.classList.toggle('active');
};

const showSection = (section) => {
    document.getElementById('analyticsSection').classList.add('hidden');
    document.getElementById('dishesSection').classList.add('hidden');
    document.getElementById('categoriesSection').classList.add('hidden');
    
    document.getElementById(section + 'Section').classList.remove('hidden');
    document.getElementById('sectionTitle').innerText = section.charAt(0).toUpperCase() + section.slice(1);
    
    // Update active link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('onclick').includes(section));
    });

    if (window.innerWidth <= 768) toggleSidebar();
};

// Dish Modal
const openDishModal = (dish = null) => {
    elements.dishModal.style.display = 'flex';
    const previewDiv = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    
    if (dish) {
        document.getElementById('modalTitle').innerText = 'Edit Dish';
        document.getElementById('dishId').value = dish._id;
        document.getElementById('dishName').value = dish.name;
        document.getElementById('dishCategory').value = dish.category._id || dish.category;
        document.getElementById('dishPrice').value = dish.price;
        document.getElementById('dishDescription').value = dish.description || '';
        document.getElementById('dishIsVeg').checked = dish.isVeg;
        document.getElementById('dishIsSpicy').checked = dish.isSpicy;
        document.getElementById('dishIsBestSeller').checked = dish.isBestSeller;
        
        if (dish.image) {
            previewDiv.style.display = 'block';
            previewImg.src = dish.image;
        } else {
            previewDiv.style.display = 'none';
        }
    } else {
        document.getElementById('modalTitle').innerText = 'Add New Dish';
        elements.dishForm.reset();
        document.getElementById('dishId').value = '';
        previewDiv.style.display = 'none';
        document.getElementById('fileNameBadge').innerText = 'No file selected';
    }
};

window.handleFileSelect = (input) => {
    const badge = document.getElementById('fileNameBadge');
    const previewDiv = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    
    if (input.files && input.files[0]) {
        badge.innerText = `Selected: ${input.files[0].name}`;
        
        // Show local preview immediately
        const reader = new FileReader();
        reader.onload = (e) => {
            previewDiv.style.display = 'block';
            previewImg.src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        badge.innerText = 'No file selected';
    }
};

// Category Modal
const openCategoryModal = (cat = null) => {
    elements.categoryModal.style.display = 'flex';
    if (cat) {
        document.getElementById('catModalTitle').innerText = 'Edit Category';
        document.getElementById('categoryId').value = cat._id;
        document.getElementById('categoryName').value = cat.name;
        document.getElementById('categoryOrder').value = cat.order;
    } else {
        document.getElementById('catModalTitle').innerText = 'Add Category';
        elements.categoryForm.reset();
        document.getElementById('categoryId').value = '';
    }
};

const closeModal = (type) => {
    document.getElementById(type + 'Modal').style.display = 'none';
};

// Forms Submission
elements.dishForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = btn.innerHTML;
    
    try {
        btn.classList.add('loading');
        btn.innerHTML = `<span class="spinner-small"></span> Saving...`;
        
        const id = document.getElementById('dishId').value;
        const fileInput = document.getElementById('dishImageFile');
        let imageUrl = '';

        // If editing, get current image
        if (id) {
            const dish = dishes.find(d => d._id === id);
            if (dish) imageUrl = dish.image || '';
        }

        // Handle File Upload if a new file is selected
        if (fileInput && fileInput.files.length > 0) {
            btn.innerHTML = `<span class="spinner-small"></span> Uploading Image...`;
            const formData = new FormData();
            formData.append('image', fileInput.files[0]);

            const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            
            if (!uploadRes.ok) {
                const errorData = await uploadRes.json();
                throw new Error(errorData.message || 'Image upload failed');
            }
            
            const uploadData = await uploadRes.json();
            imageUrl = uploadData.url;
        }

        btn.innerHTML = `<span class="spinner-small"></span> Finalizing...`;
        
        const payload = {
            name: document.getElementById('dishName').value,
            category: document.getElementById('dishCategory').value,
            price: document.getElementById('dishPrice').value,
            description: document.getElementById('dishDescription').value,
            image: imageUrl,
            isVeg: document.getElementById('dishIsVeg').checked,
            isSpicy: document.getElementById('dishIsSpicy').checked,
            isBestSeller: document.getElementById('dishIsBestSeller').checked,
        };

        console.log('Sending payload:', payload);

        const url = id ? `/api/dishes/${id}` : '/api/dishes';
        const method = id ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            closeModal('dish');
            refreshData();
            if (fileInput) fileInput.value = '';
        } else {
            const errorData = await res.json();
            alert('Failed to save dish: ' + (errorData.message || 'Server error'));
        }
    } catch (err) {
        console.error('Error in saveDish:', err);
        alert('Error: ' + err.message);
    } finally {
        btn.classList.remove('loading');
        btn.innerHTML = originalBtnText;
    }
});

elements.categoryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = btn.innerHTML;
    
    try {
        btn.classList.add('loading');
        btn.innerHTML = `<span class="spinner-small"></span> Saving...`;

        const id = document.getElementById('categoryId').value;
        const payload = {
            name: document.getElementById('categoryName').value,
            order: document.getElementById('categoryOrder').value,
        };

        const url = id ? `/api/categories/${id}` : '/api/categories';
        const method = id ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            closeModal('category');
            refreshData();
        } else {
            alert('Failed to save category');
        }
    } catch (err) {
        alert('Error saving category');
    } finally {
        btn.classList.remove('loading');
        btn.innerHTML = originalBtnText;
    }
});

// Edit/Delete handlers
window.editDish = (id) => {
    const dish = dishes.find(d => d._id === id);
    openDishModal(dish);
};

window.deleteDish = async (id) => {
    if (confirm('Are you sure?')) {
        const res = await fetch(`/api/dishes/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) refreshData();
    }
};

window.editCategory = (id) => {
    const cat = categories.find(c => c._id === id);
    openCategoryModal(cat);
};

window.deleteCategory = async (id) => {
    if (confirm('Deleting a category will NOT delete dishes but they will be uncategorized. Continue?')) {
        const res = await fetch(`/api/categories/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) refreshData();
    }
};

init();
