// Data contoh untuk inisialisasi
let orders = [
    {
        id: "DO-001",
        customer: "Budi Santoso",
        phone: "081234567890",
        address: "Jl. Merdeka No. 123, Jakarta",
        date: "2023-10-15",
        deliveryDate: "2023-10-18",
        items: "Laptop, Mouse, Keyboard",
        total: 12500000,
        status: "delivered"
    },
    {
        id: "DO-002",
        customer: "Siti Aminah",
        phone: "081298765432",
        address: "Jl. Sudirman No. 456, Bandung",
        date: "2023-10-16",
        deliveryDate: "2023-10-20",
        items: "Smartphone, Charger",
        total: 8500000,
        status: "processing"
    },
    {
        id: "DO-003",
        customer: "Agus Wijaya",
        phone: "081312345678",
        address: "Jl. Thamrin No. 789, Surabaya",
        date: "2023-10-17",
        deliveryDate: "2023-10-22",
        items: "Monitor 27 inch, Kabel HDMI",
        total: 4200000,
        status: "pending"
    },
    {
        id: "DO-004",
        customer: "Rina Dewi",
        phone: "081365432198",
        address: "Jl. Gatot Subroto No. 321, Medan",
        date: "2023-10-18",
        deliveryDate: "",
        items: "Printer, Tinta",
        total: 2750000,
        status: "pending"
    },
    {
        id: "DO-005",
        customer: "Joko Prasetyo",
        phone: "081387654321",
        address: "Jl. Diponegoro No. 654, Semarang",
        date: "2023-10-12",
        deliveryDate: "2023-10-15",
        items: "Tablet, Stylus Pen",
        total: 6500000,
        status: "delivered"
    }
];

// DOM Elements
const ordersTableBody = document.getElementById('ordersTableBody');
const addOrderBtn = document.getElementById('addOrderBtn');
const orderModal = document.getElementById('orderModal');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const orderForm = document.getElementById('orderForm');
const modalTitle = document.getElementById('modalTitle');
const searchInput = document.getElementById('searchInput');
const filterStatus = document.getElementById('filterStatus');

// Stat elements
const totalOrdersEl = document.getElementById('totalOrders');
const pendingOrdersEl = document.getElementById('pendingOrders');
const processingOrdersEl = document.getElementById('processingOrders');
const deliveredOrdersEl = document.getElementById('deliveredOrders');

// Generate ID untuk order baru
function generateOrderId() {
    const lastId = orders.length > 0 ? parseInt(orders[orders.length - 1].id.split('-')[1]) : 0;
    return `DO-${String(lastId + 1).padStart(3, '0')}`;
}

// Format tanggal
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Update statistics
function updateStatistics() {
    const total = orders.length;
    const pending = orders.filter(order => order.status === 'pending').length;
    const processing = orders.filter(order => order.status === 'processing').length;
    const delivered = orders.filter(order => order.status === 'delivered').length;
    
    totalOrdersEl.textContent = total;
    pendingOrdersEl.textContent = pending;
    processingOrdersEl.textContent = processing;
    deliveredOrdersEl.textContent = delivered;
}

// Render orders table
function renderOrders(filteredOrders = orders) {
    ordersTableBody.innerHTML = '';
    
    if (filteredOrders.length === 0) {
        ordersTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px;">
                    <i class="fas fa-box-open" style="font-size: 48px; color: #ddd; margin-bottom: 15px; display: block;"></i>
                    <p style="color: var(--gray);">Tidak ada order yang ditemukan</p>
                </td>
            </tr>
        `;
        return;
    }
    
    filteredOrders.forEach(order => {
        const row = document.createElement('tr');
        
        // Status class
        let statusClass = '';
        let statusText = '';
        switch(order.status) {
            case 'pending':
                statusClass = 'pending';
                statusText = 'Pending';
                break;
            case 'processing':
                statusClass = 'processing';
                statusText = 'Processing';
                break;
            case 'delivered':
                statusClass = 'delivered';
                statusText = 'Delivered';
                break;
            case 'cancelled':
                statusClass = 'cancelled';
                statusText = 'Cancelled';
                break;
        }
        
        row.innerHTML = `
            <td><strong>${order.id}</strong></td>
            <td>
                <strong>${order.customer}</strong><br>
                <small>${order.phone}</small>
            </td>
            <td>${formatDate(order.date)}</td>
            <td>${order.address.substring(0, 30)}${order.address.length > 30 ? '...' : ''}</td>
            <td><strong>${formatCurrency(order.total)}</strong></td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>
                <div class="actions">
                    <button class="action-btn edit" onclick="editOrder('${order.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteOrder('${order.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        ordersTableBody.appendChild(row);
    });
    
    updateStatistics();
}

// Filter orders
function filterOrders() {
    const searchTerm = searchInput.value.toLowerCase();
    const statusFilter = filterStatus.value;
    
    let filteredOrders = orders;
    
    // Filter berdasarkan status
    if (statusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === statusFilter);
    }
    
    // Filter berdasarkan pencarian
    if (searchTerm) {
        filteredOrders = filteredOrders.filter(order => 
            order.id.toLowerCase().includes(searchTerm) ||
            order.customer.toLowerCase().includes(searchTerm) ||
            order.phone.toLowerCase().includes(searchTerm) ||
            order.address.toLowerCase().includes(searchTerm) ||
            order.items.toLowerCase().includes(searchTerm)
        );
    }
    
    renderOrders(filteredOrders);
}

// Open modal untuk tambah order
function openAddModal() {
    modalTitle.textContent = 'Tambah Order Baru';
    orderForm.reset();
    document.getElementById('orderId').value = '';
    document.getElementById('orderDate').valueAsDate = new Date();
    document.getElementById('orderStatus').value = 'pending';
    orderModal.style.display = 'flex';
}

// Open modal untuk edit order
function editOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    modalTitle.textContent = 'Edit Order';
    document.getElementById('orderId').value = order.id;
    document.getElementById('customerName').value = order.customer;
    document.getElementById('customerPhone').value = order.phone;
    document.getElementById('customerAddress').value = order.address;
    document.getElementById('orderDate').value = order.date;
    document.getElementById('deliveryDate').value = order.deliveryDate || '';
    document.getElementById('orderItems').value = order.items;
    document.getElementById('orderTotal').value = order.total;
    document.getElementById('orderStatus').value = order.status;
    
    orderModal.style.display = 'flex';
}

// Delete order
function deleteOrder(orderId) {
    if (confirm('Apakah Anda yakin ingin menghapus order ini?')) {
        orders = orders.filter(order => order.id !== orderId);
        renderOrders();
        filterOrders();
        
        // Tampilkan notifikasi
        showNotification('Order berhasil dihapus', 'success');
    }
}

// Tampilkan notifikasi
function showNotification(message, type) {
    // Hapus notifikasi sebelumnya jika ada
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Hapus notifikasi setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Handle form submission
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const orderId = document.getElementById('orderId').value;
    const isEditMode = orderId !== '';
    
    const orderData = {
        id: isEditMode ? orderId : generateOrderId(),
        customer: document.getElementById('customerName').value,
        phone: document.getElementById('customerPhone').value,
        address: document.getElementById('customerAddress').value,
        date: document.getElementById('orderDate').value,
        deliveryDate: document.getElementById('deliveryDate').value || '',
        items: document.getElementById('orderItems').value,
        total: parseInt(document.getElementById('orderTotal').value),
        status: document.getElementById('orderStatus').value
    };
    
    if (isEditMode) {
        // Update order yang sudah ada
        const index = orders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            orders[index] = orderData;
            showNotification('Order berhasil diperbarui', 'success');
        }
    } else {
        // Tambah order baru
        orders.push(orderData);
        showNotification('Order berhasil ditambahkan', 'success');
    }
    
    // Tutup modal dan render ulang data
    orderModal.style.display = 'none';
    renderOrders();
    filterOrders();
});

// Event listeners
addOrderBtn.addEventListener('click', openAddModal);
closeModal.addEventListener('click', () => {
    orderModal.style.display = 'none';
});
cancelModal.addEventListener('click', () => {
    orderModal.style.display = 'none';
});
searchInput.addEventListener('input', filterOrders);
filterStatus.addEventListener('change', filterOrders);

// Tutup modal saat klik di luar modal
window.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        orderModal.style.display = 'none';
    }
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    renderOrders();
    // Set tanggal default untuk form
    document.getElementById('orderDate').valueAsDate = new Date();
    
    // Set filter status default
    filterStatus.value = 'all';
});