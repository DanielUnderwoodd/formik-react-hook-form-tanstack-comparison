export interface User {
	id?: number;
	firstName: string;
	lastName: string;
}

export const defaultUserValue: User = {
	firstName: "John",
	lastName: "Doe",
};

export const defaultUserValues: User[] = [
	{ id: 1, firstName: "John", lastName: "Doe" },
	{ id: 2, firstName: "Jane", lastName: "Smith" },
	{ id: 3, firstName: "Alice", lastName: "Johnson" },
];

export const defaultUserValuesWithOutId: User[] = [
	{ firstName: "John", lastName: "Doe" },
	{ firstName: "Jane", lastName: "Smith" },
	{ firstName: "Alice", lastName: "Johnson" },
];
