// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products gồm ít nhất 6 sản phẩm với 2 danh mục khác nhau
const products = [
  new Product(1, "iPhone 15", 25000000, 5, "Electronics", true),
  new Product(2, "Samsung Galaxy S24", 22000000, 3, "Electronics", true),
  new Product(3, "iPad Pro", 32000000, 2, "Electronics", true),
  new Product(4, "Phone Case", 500000, 15, "Accessories", true),
  new Product(5, "Screen Protector", 300000, 0, "Accessories", false),
  new Product(6, "USB Cable", 200000, 8, "Accessories", true),
  new Product(7, "AirPods Pro", 8000000, 4, "Electronics", true),
  new Product(8, "Phone Stand", 150000, 20, "Accessories", true)
];

console.log("========== DANH SÁCH SẢN PHẨM BAN ĐẦU ==========");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa: name, price của mỗi sản phẩm
console.log("\n========== CÂU 3: Tạo mảng mới chỉ chứa name và price ==========");
const productNamePrice = products.map(product => ({
  name: product.name,
  price: product.price
}));
console.log(productNamePrice);

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
console.log("\n========== CÂU 4: Sản phẩm còn hàng (quantity > 0) ==========");
const productsInStock = products.filter(product => product.quantity > 0);
console.log(productsInStock);

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30.000.000 hay không
console.log("\n========== CÂU 5: Kiểm tra giá sản phẩm >= 30.000.000 ==========");
const hasPriceOver30M = products.some(product => product.price >= 30000000);
console.log(`Có sản phẩm có giá >= 30.000.000: ${hasPriceOver30M}`);
if (hasPriceOver30M) {
  const expensiveProducts = products.filter(p => p.price >= 30000000);
  console.log("Sản phẩm:", expensiveProducts);
}

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán (isAvailable = true) hay không
console.log("\n========== CÂU 6: Kiểm tra sản phẩm Accessories đang bán ==========");
const allAccessoriesAvailable = products
  .filter(product => product.category === "Accessories")
  .every(product => product.isAvailable === true);
console.log(`Tất cả Accessories đang được bán (isAvailable = true): ${allAccessoriesAvailable}`);
const accessoriesProducts = products.filter(p => p.category === "Accessories");
console.log("Sản phẩm Accessories:", accessoriesProducts);

// Câu 7: Tính tổng giá trị kho hàng. Giá trị kho = price × quantity
console.log("\n========== CÂU 7: Tính tổng giá trị kho hàng ==========");
const totalInventoryValue = products.reduce((sum, product) => {
  return sum + (product.price * product.quantity);
}, 0);
console.log(`Tổng giá trị kho hàng: ${totalInventoryValue.toLocaleString('vi-VN')} VND`);
console.log("Chi tiết:");
products.forEach(product => {
  const value = product.price * product.quantity;
  console.log(`  ${product.name}: ${value.toLocaleString('vi-VN')} VND`);
});

// Câu 8: Dùng for...of để duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log("\n========== CÂU 8: Duyệt mảng với for...of ==========");
for (const product of products) {
  const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${product.name} - ${product.category} - ${status}`);
}

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
console.log("\n========== CÂU 9: Duyệt thuộc tính với for...in ==========");
console.log("Sản phẩm đầu tiên (Product 1):");
const firstProduct = products[0];
for (const key in firstProduct) {
  console.log(`  ${key}: ${firstProduct[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
console.log("\n========== CÂU 10: Sản phẩm đang bán và còn hàng ==========");
const availableAndInStock = products
  .filter(product => product.isAvailable === true && product.quantity > 0)
  .map(product => product.name);
console.log("Danh sách sản phẩm:");
availableAndInStock.forEach((name, index) => {
  console.log(`  ${index + 1}. ${name}`);
});
console.log(`Tổng số sản phẩm đang bán và còn hàng: ${availableAndInStock.length}`);
