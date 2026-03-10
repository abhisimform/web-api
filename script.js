const API_BASE = "https://dummyjson.com/products";

const filters = {
  searchQuery: '',
  page: 1,
  limit: 5,
  total: 0
};

function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  }
}

const handleSearch = debounce(function () {
  filters.searchQuery = $("#searchInput").val();
  filters.page = 1;
  loadProducts();
}, 400);

$("#searchInput").on("input", handleSearch);

function updateRecordInfo() {
  if (filters.total === 0) {
    $("#recordInfo").text("Showing 0 to 0 of 0 records");
    return;
  }

  const start = (filters.page - 1) * filters.limit + 1;
  const end = Math.min(filters.page * filters.limit, filters.total);

  $("#recordInfo").text(`Showing ${start} to ${end} of ${filters.total} records`);
}

function updateButtons() {
  $("#prevBtn").prop("disabled", filters.page === 1);

  const totalPages = Math.ceil(filters.total / filters.limit);
  $("#nextBtn").prop("disabled", filters.page >= totalPages);
}

$("#perPageSelect").on("change", function () {
  filters.limit = parseInt($(this).val());
  filters.page = 1;
  loadProducts();
});

$("#prevBtn").on("click", function () {
  if (filters.page > 1) {
    filters.page--;
    loadProducts();
  }
});

$("#nextBtn").on("click", function () {
  const totalPages = Math.ceil(filters.total / filters.limit);
  if (filters.page < totalPages) {
    filters.page++;
    loadProducts();
  }
});

function isLoading(load) {
  if (load === true) {
    $("#productTableBody").html(`<tr><td colspan="6" class="text-center text-secondary">Loading...</td></tr>`);
  } else {
    $("#productTableBody").html();
  }
}

async function loadProducts() {
  let url = "";
  isLoading(true);

  if (filters.searchQuery) {
    url = `${API_BASE}/search?q=${filters.searchQuery}&limit=${filters.limit}&skip=${(filters.page - 1) * filters.limit}`;
  } else {
    url = `${API_BASE}?limit=${filters.limit}&skip=${(filters.page - 1) * filters.limit}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    filters.total = data.total;

    createTable(data.products);
    updateRecordInfo();
    updateButtons();

  } catch (error) {
    console.log("Error loading products");
  }
}

function createTable(products) {

  let output = "";

  if (products.length === 0) {
    output = `<tr><td colspan="6" class="text-center text-secondary">No Records Found</td></tr>`;
  } else {
    $.each(products, function (index, product) {
      output += `
        <tr>
          <td>${product.id}</td>
          <td>${product.title}</td>
          <td>₹${product.price}</td>
          <td>${product.category}</td>
          <td>
            <img src="${product.thumbnail}" 
                 class="img-fluid rounded" 
                 style="width:60px;height:60px;">
          </td>
          <td>
            <button class="btn btn-sm btn-warning viewBtn" data-id="${product.id}">View</button>
            <button class="btn btn-sm btn-danger deleteBtn" data-id="${product.id}">Delete</button>
          </td>
        </tr>
      `;
    });
  }

  isLoading(false);
  $("#productTableBody").html(output);
}

loadProducts();
