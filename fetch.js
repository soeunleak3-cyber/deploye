let demo = document.getElementById('demo');

async function fetchData() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');

        const products = await response.json();

        demo.innerHTML = ""; // Clear previous content

        products.slice(0, 5).forEach(product => {
            demo.innerHTML += `
                <tr class="align-middle">
                    <td>${product.id}</td>
                    <td>${product.title}</td>
                    <td>${product.price}</td>
                    <td>${product.qty}</td>
                    <td>
                        <img src="${product.image}" width="80" alt="${product.title}">
                    </td>
                    <td>
                        <button class="btn btn-info">View</button>
                        <button class="btn btn-warning">Edit</button>
                        <button class="btn btn-danger">Delete</button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error('Error fetching products:', error);
        demo.innerHTML = `<tr><td colspan="6" class="text-danger">Failed to load products.</td></tr>`;
    }
}

fetchData();