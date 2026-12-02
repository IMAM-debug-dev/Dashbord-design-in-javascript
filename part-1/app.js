document.addEventListener('DOMContentLoaded', () => {
    // ১. আজকের তারিখ সেট করা এবং তারিখ পরিবর্তনের ইভেন্ট
    const dateInput = document.getElementById('dashboard-date');
    if (dateInput) {
        dateInput.valueAsDate = new Date();
        dateInput.addEventListener('change', (e) => {
            showToast(`Showing report for: ${e.target.value}`);
        });
    }

    // ২. বাম পাশের সাইডবার মেনু অ্যাক্টিভ করা
    const navItems = document.querySelectorAll('.sidebar-nav .box');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (item.classList.contains('logout')) return;
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // মোবাইলে মেনু ক্লিক করলে সাইডবার বন্ধ হয়ে যাবে
            if (window.innerWidth <= 860) {
                sidebar.classList.remove('open');
            }
        });
    });

    // ৩. ডান পাশের অ্যানালিটিক্স মেনু অ্যাক্টিভ করা
    const rightMenuItems = document.querySelectorAll('.sidebar-menu .menu-item');
    rightMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            rightMenuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // ৪. মোবাইল সাইডবার ওপেন ও ক্লোজ
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => sidebar.classList.add('open'));
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', () => sidebar.classList.remove('open'));
    }

    // ৫. ডার্ক মোড টগল এবং LocalStorage-এ সেভ রাখা
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = document.getElementById('theme-icon');

    if (localStorage.getItem('egator-theme') === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            
            if (isDark) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('egator-theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('egator-theme', 'light');
            }
        });
    }

    // ৬. অর্ডার ডিটেইলস পপ-আপ (Modal)
    const detailsModal = document.getElementById('details-modal');
    const modalContent = document.getElementById('modal-content');
    const closeDetails = document.getElementById('close-details');

    window.showDetails = function(product, id, price, status, time) {
        modalContent.innerHTML = `
            <div style="line-height: 1.8;">
                <p><strong>Product Name:</strong> ${product}</p>
                <p><strong>Order ID:</strong> ${id}</p>
                <p><strong>Payment Amount:</strong> ${price}</p>
                <p><strong>Payment Status:</strong> <span class="badge ${status.toLowerCase()}">${status}</span></p>
                <p><strong>Order Time:</strong> ${time}</p>
            </div>
        `;
        detailsModal.classList.add('show');
    };

    if (closeDetails) {
        closeDetails.addEventListener('click', () => detailsModal.classList.remove('show'));
    }

    // ৭. নতুন অর্ডার যোগ করা ও টেবিলে দেখানো
    const addModal = document.getElementById('add-modal');
    const openAddBtn = document.getElementById('open-add-modal');
    const addProductNav = document.getElementById('add-product-nav');
    const closeAdd = document.getElementById('close-add');
    const addForm = document.getElementById('add-order-form');
    const tableBody = document.querySelector('#orders-table tbody');

    let orderCounter = 1028;

    if (openAddBtn) openAddBtn.addEventListener('click', () => addModal.classList.add('show'));
    if (addProductNav) addProductNav.addEventListener('click', () => addModal.classList.add('show'));
    if (closeAdd) closeAdd.addEventListener('click', () => addModal.classList.remove('show'));

    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('prod-name').value.trim();
            const price = parseFloat(document.getElementById('prod-price').value).toFixed(2);
            const status = document.getElementById('prod-status').value;
            const orderId = `#ORD-${orderCounter++}`;
            const badgeClass = status.toLowerCase();

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="product">
                        <div class="product-icon">📦</div>
                        <span>${name}</span>
                    </div>
                </td>
                <td>${orderId}</td>
                <td>$${price}</td>
                <td><span class="badge ${badgeClass}">${status}</span></td>
                <td>
                    <button class="details-btn" onclick="showDetails('${name}', '${orderId}', '$${price}', '${status}', 'Just now')">Details</button>
                </td>
            `;

            tableBody.prepend(row);
            addForm.reset();
            addModal.classList.remove('show');
            showToast(`Order ${orderId} added successfully!`);
        });
    }

    // ৮. মডালের বাইরে ক্লিক করলে বন্ধ হওয়া
    window.addEventListener('click', (e) => {
        if (e.target === detailsModal) detailsModal.classList.remove('show');
        if (e.target === addModal) addModal.classList.remove('show');
    });

    // ৯. ছোট নোটিফিকেশন (Toast) দেখানোর ফাংশন
    function showToast(message) {
        const toast = document.createElement('div');
        toast.textContent = message;
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: '#7380ec',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '500',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            zIndex: '2000',
            transition: 'opacity 0.3s ease'
        });
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
});