// Solution for Exercise 1: Complex User Management

// Address type
type Address = {
	street: string;
	city: string;
	zip: string;
};

// Base user type
type UserBase = {
	id: number;
	name: string;
	email: string;
	address: Address;
};

// Admin type
type Admin = UserBase & {
	role: 'admin';
	permissions: string[];
};

// Regular user type
type RegularUser = UserBase & {
	role: 'user';
	subscription?: 'free' | 'premium';
};

// User union type
type User = Admin | RegularUser;

const printUserInfo = (user: User): void => {
	console.log(`ID: ${user.id}`);
	console.log(`Name: ${user.name}`);
	console.log(`Email: ${user.email}`);
	console.log(
		`Address: ${user.address.street}, ${user.address.city}, ${user.address.zip}`
	);
	console.log(`Role: ${user.role}`);
	if (user.role === 'admin') {
		console.log(`Permissions: ${user.permissions.join(', ')}`);
	} else if (user.subscription) {
		console.log(`Subscription: ${user.subscription}`);
	} else {
		console.log('No subscription');
	}
};

// Example usage
const admin: Admin = {
	id: 1,
	name: 'Alice',
	email: 'alice@example.com',
	address: { street: '123 Main St', city: 'Paris', zip: '75000' },
	role: 'admin',
	permissions: ['manage-users', 'edit-content'],
};

const user: RegularUser = {
	id: 2,
	name: 'Bob',
	email: 'bob@example.com',
	address: { street: '456 Side St', city: 'Lyon', zip: '69000' },
	role: 'user',
	subscription: 'premium',
};

printUserInfo(admin);
printUserInfo(user);
