class BankAccount {
    public holderName: string;
    private balance: number; // বাইরের কেউ সরাসরি টাকা দেখতে পারবে না

    constructor(name: string, initialBalance: number) {
        this.holderName = name;
        this.balance = initialBalance;
    }

    showBalance() {
        console.log(`Balance: ${this.balance}`);
    }
}

const myAccount = new BankAccount("Munna", 5000);
console.log(myAccount.holderName); // কাজ করবে
// console.log(myAccount.balance); // এরর দিবে (private হওয়ায়)





class Cart {
    constructor() {
        this.items = []; // কতগুলো আইটেম আছে তার লিস্ট
    }

    addToCart(product) {
        this.items.push(product);
        console.log(`${product.name} কার্টে যোগ করা হয়েছে।`);
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}

// ব্যবহার করার নিয়ম (Object creation)
const myCart = new Cart();
myCart.addToCart({name: "T-Shirt", price: 500});
console.log("মোট খরচ:", myCart.getTotalPrice());