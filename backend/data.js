let users = [
  { _id: "user1", name: "Test User", email: "test@test.com", password: "$2a$10$dummyhashedpassword" }
];

let products = [
  { _id: "p1", name: "Smartphone", price: 599, image: "/images/smartphone.png", category: "Electronics" },
  { _id: "p2", name: "Laptop", price: 999, image: "/images/laptop.png", category: "Electronics" },
  { _id: "p3", name: "T-Shirt", price: 20, image: "/images/tshirt.png", category: "Clothing" },
  { _id: "p4", name: "Jeans", price: 40, image: "/images/jeans.png", category: "Clothing" },
  { _id: "p5", name: "Sneakers", price: 80, image: "/images/sneakers.png", category: "Shoes" },
  { _id: "p6", name: "Smartwatch", price: 199, image: "/images/smartwatch.png", category: "Electronics" },
  { _id: "p7", name: "Wireless Earbuds", price: 129, image: "/images/earbuds.png", category: "Electronics" },
  { _id: "p8", name: "Winter Jacket", price: 110, image: "/images/jacket.png", category: "Clothing" },
  { _id: "p9", name: "Tablet", price: 349, image: "/images/tablet.png", category: "Electronics" }
];

module.exports = { users, products };
