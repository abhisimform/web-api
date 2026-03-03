## Web API Practice Assignment

I used DummyJSON product APIs, The main goal was to understand how APIs work and how different HTTP methods behave.

---

## APIs Used

Base URL:

```
https://dummyjson.com/products
```

### APIs Tested:

* **GET** – Fetch all products
  `/products`

* **GET (Single Product)** –
  `/products/1`

* **POST** – Add new product
  `/products/add`

* **PUT** – Update full product
  `/products/150`

* **PATCH** – Update partial product
  `/products/1`

* **DELETE** – Delete product
  `/products/1`

---

## What Was Tested

I tested all major CRUD operations:

### 1. Create (POST)

* Added a new product with title, price, category, etc.
* Checked if new product ID is returned.

### 2. Read (GET)

* Fetched all products.
* Fetched single product using ID.

### 3. Update (PUT & PATCH)

* Updated full product using PUT.
* Updated specific fields (like price and stock) using PATCH.
* Checked updated response.

### 4. Delete (DELETE)

* Deleted product by ID.
* Verified `isDeleted: true` in response.

---

## Errors Observed

I intentionally tested some wrong API calls to see error handling:

1. **Wrong Product ID**

   * Used `/products/11111`
   * Got 404 Not Found

2. **Wrong Endpoint**

   * Used `/productssss`
   * Got 404 error

3. **Invalid Data Type**

   * Sent string instead of number in price

4. **Invalid JSON Format**

   * Removed closing bracket
   * Got JSON parsing error

5. **Wrong HTTP Method**

   * Used PATCH without ID
   * Got error response

---

## Learnings

* APIs return proper status codes like 200, 400, 404.
* PUT updates full data, PATCH updates partial data.
* Headers like `Content-Type: application/json` are important.
* JSON format must be correct.
* Proper validation is required before sending request.

---

Overall, this project helped me understand how REST APIs work and how to test them properly using Postman.