// Solution for Exercise 2: Product Cart & Discounts

// Categories as const array and type
const categories = ['Book', 'Electronics', 'Clothing'] as const;
type Category = (typeof categories)[number];

// Product type
type Product = {
	name: string;
	price: number;
	category: Category;
	tags?: string[];
};

// CartItem type
type CartItem = {
	product: Product;
	quantity: number;
};

// Cart type
type Cart = CartItem[];

// Discount type: number (percentage) or function
const applyDiscount = (
	cart: Cart,
	discount: number | ((product: Product) => number)
): Cart =>
	cart.map((item) => {
		const discountValue =
			typeof discount === 'number'
				? item.product.price * (discount / 100)
				: discount(item.product);

		return {
			...item,
			product: {
				...item.product,
				price: Math.max(0, item.product.price - discountValue),
			},
		};
	});

// Example products
const book: Product = { name: 'Book A', price: 20, category: 'Book' };
const headphones: Product = {
	name: 'Headphones',
	price: 50,
	category: 'Electronics',
	tags: ['audio'],
};
const tshirt: Product = { name: 'T-shirt', price: 15, category: 'Clothing' };

// Example cart
const cart: Cart = [
	{ product: book, quantity: 2 },
	{ product: headphones, quantity: 1 },
	{ product: tshirt, quantity: 3 },
];

// Apply a 10% discount to all products
const discountedCart = applyDiscount(cart, 10);

// Apply a custom discount function
const customDiscountCart = applyDiscount(cart, (product) =>
	product.category === 'Electronics' ? 20 : 5
);

console.log(discountedCart);
console.log(customDiscountCart);
