// Product data
const products = [
    {
        id: 1,
        name: "Fresh Croissant",
        description: "Flaky, buttery perfection baked daily",
        price: 3.50,
        image: "../images/products/croissant.jpg",
        category: "pastries"
    },
    {
        id: 2,
        name: "Sourdough Bread",
        description: "Artisan sourdough with crispy crust",
        price: 5.00,
        image: "../images/products/sourdough.jpg",
        category: "breads"
    },
    {
        id: 3,
        name: "Chocolate Cake",
        description: "Rich, decadent chocolate delight",
        price: 22.00,
        image: "../images/products/chocolate-cake.jpg",
        category: "cakes"
    },
    {
        id: 4,
        name: "Blueberry Muffin",
        description: "Bursting with fresh blueberries",
        price: 2.75,
        image: "../images/products/blueberry-muffin.jpg",
        category: "pastries"
    },
    {
        id: 5,
        name: "French Baguette",
        description: "Traditional French style baguette",
        price: 4.00,
        image: "../images/products/baguette.jpg",
        category: "breads"
    },
    {
        id: 6,
        name: "Strawberry Tart",
        description: "Fresh strawberries on sweet pastry",
        price: 6.50,
        image: "../images/products/strawberry-tart.jpg",
        category: "pastries"
    },
    {
        id: 7,
        name: "Vanilla Cake",
        description: "Classic vanilla with buttercream frosting",
        price: 20.00,
        image: "../images/products/vanilla-cake.jpg",
        category: "cakes"
    },
    {
        id: 8,
        name: "Whole Wheat Bread",
        description: "Nutritious whole grain bread",
        price: 4.50,
        image: "../images/products/whole-wheat.jpg",
        category: "breads"
    },
    {
        id: 9,
        name: "Apple Turnover",
        description: "Warm apple filling in flaky pastry",
        price: 3.25,
        image: "../images/products/apple-turnover.jpg",
        category: "pastries"
    }
];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    setupFilterButtons();
});

// Display products in the grid
function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found matching your selection.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">$${product.price.toFixed(2)}</p>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Setup filter buttons
function setupFilterButtons() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter products
            const category = button.getAttribute('data-category');
            let filteredProducts;

            if (category === 'all') {
                filteredProducts = products;
            } else {
                filteredProducts = products.filter(product => product.category === category);
            }

            displayProducts(filteredProducts);
        });
    });
}