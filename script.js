let products = [];

// Load dữ liệu từ db.json
fetch('db.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        displayProducts(products);
    })
    .catch(error => console.error('Lỗi khi load dữ liệu:', error));

// Hiển thị sản phẩm
function displayProducts(productList) {
    const productBody = document.getElementById('productBody');
    productBody.innerHTML = '';
    productList.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.price} VND</td>
        `;
        productBody.appendChild(row);
    });
}

// Tìm kiếm theo tên
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
}

// Sắp xếp theo tên
function sortByName(order) {
    const sortedProducts = [...products].sort((a, b) => {
        if (order === 'asc') {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    });
    displayProducts(sortedProducts);
}

// Sắp xếp theo giá
function sortByPrice(order) {
    const sortedProducts = [...products].sort((a, b) => {
        if (order === 'asc') {
            return a.price - b.price;
        } else {
            return b.price - a.price;
        }
    });
    displayProducts(sortedProducts);
}
