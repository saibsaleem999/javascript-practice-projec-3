console.log("------------Assignment Question # 01--------------");
let oneMile = 0.62;
let totalMiles = 209.21;
let convertTotalmiles_km = oneMile*209.21;
console.log("The distance of", convertTotalmiles_km, "Kilometers is equal to ",totalMiles,"Miles.");
console.log("");





console.log("------------Assignment Question # 02--------------");
let heightIninches = 1;
let weightInpounds = 2.2046;
let oneInchto_cm = `1 inch is equals to ${heightIninches*2.54}cm`;
let onePoundto_kilo = `2.2046 pounds is equals to ${weightInpounds/2.2046} kilo`;
console.log(oneInchto_cm);
console.log(onePoundto_kilo);
let heightInmeters = 2.54/100;
console.log(heightInmeters.toFixed(2));
let BMI = 1/(heightInmeters**2);
console.log(BMI.toFixed(2));
console.log("");






console.log("------------Assignment Question # 03--------------");
// Step 1: Declare item names, prices, quantities
let item1Name = "Apples";
let item1Price = 1.25;
let item1Qty = 4;

let item2Name = "Bread";
let item2Price = 2.50;
let item2Qty = 2;

let item3Name = "Milk";
let item3Price = 3.15;
let item3Qty = 1;

let item4Name = "Eggs";
let item4Price = 2.75;
let item4Qty = 1;

// Step 2: Calculate item totals
let item1Total = item1Price * item1Qty;
let item2Total = item2Price * item2Qty;
let item3Total = item3Price * item3Qty;
let item4Total = item4Price * item4Qty;

// Step 3: Calculate subtotal
let subtotal = item1Total + item2Total + item3Total + item4Total;

// Step 4: Apply tax (7%)
let taxRate = 0.07;
let tax = subtotal * taxRate;

// Step 5: Calculate grand total
let grandTotal = subtotal + tax;

// Step 6: Output itemized receipt
console.log(` Grocery Receipt
----------------------------
${item1Name} (Quantity = ${item1Qty} And price = $${item1Price.toFixed(2)}) = $${item1Total.toFixed(2)}
${item2Name}  (Quantity = ${item2Qty} And price = $${item2Price.toFixed(2)}) = $${item2Total.toFixed(2)}
${item3Name}   (Quantity = ${item3Qty} And price = $${item3Price.toFixed(2)}) = $${item3Total.toFixed(2)}
${item4Name}   (Quantity = ${item4Qty} And price = $${item4Price.toFixed(2)}) = $${item4Total.toFixed(2)}
----------------------------
Subtotal: $${subtotal.toFixed(2)}
Tax (7%): $${tax.toFixed(2)}
Grand Total: $${grandTotal.toFixed(2)}
`);
console.log("");





console.log("------------Assignment Question # 04--------------")
// // step 1
// let item1name = "Phone";
// let item1price = 29999;
// let item1qty = 6;

// let item2name = "Laptop";
// let item2price = 49500;
// let item2qty = 5;

// let item3name = "Headphones";
// let item3price = 1200;
// let item3qty = 1;

// // step 2
// let item1Discount = item1price * 0.10;
// item1price -= item1Discount;
// console.log(`10% discount percentages of ${item1name} is ${item1price}/-`);


// let item2Discount = item2price * 0.15;
// item2price -= item2Discount;
// console.log(`15% discount percentages of ${item2name} is ${item2price}/-`);

// let item3Discount = item3price * 0.20;
// item3price -= item3Discount;
// console.log(`20% discount percentages of ${item3name} is ${item3price}/-`);

// // step 3
// let customerSpending = 2000;
// if (customerSpending >= item1price) {
//   console.log("Customer is eligible for premium status");
// } else {
//   console.log("Customer is not eligible for premium status");
// };


// let customerSpending2 = 2000;
// if (customerSpending2 >= item2price) {
//   console.log("Customer is eligible for premium status");
// } else {
//   console.log("Customer is not eligible for premium status");
// };


// let customerSpending3 = 2000;
// if (customerSpending3 >= item3price) {
//   console.log("Customer is eligible for premium status");
// } else {
//   console.log("Customer is not eligible for premium status");
// }

// // step 4
// 1. Create 3 electronic items with prices and quantities
let phone = { price: 29999, quantity: 6 };
let laptop = { price: 49500, quantity: 5 };
let headphones = { price: 1200, quantity: 1 };

// Save original totals before discount
let originalPhoneTotal = phone.price * phone.quantity;
let originalLaptopTotal = laptop.price * laptop.quantity;
let originalHeadphonesTotal = headphones.price * headphones.quantity;
let originalTotal = originalPhoneTotal + originalLaptopTotal + originalHeadphonesTotal;

// 2. Apply discounts using assignment operators
phone.price -= phone.price * 0.10; // 10% discount
laptop.price -= laptop.price * 0.15; // 15% discount
if (headphones.quantity > 1) {
  headphones.price -= headphones.price * 0.20; // 20% discount if quantity > 1
}

// 3. Calculate discounted totals
let phoneTotal = phone.price * phone.quantity;
let laptopTotal = laptop.price * laptop.quantity;
let headphonesTotal = headphones.price * headphones.quantity;

let discountedTotal = phoneTotal + laptopTotal + headphonesTotal;
let totalItems = phone.quantity + laptop.quantity + headphones.quantity;

// 4. Check for premium customer
let isPremiumCustomer = discountedTotal > 2000;

// 5. Apply extra 5% discount if eligible
if (isPremiumCustomer && totalItems >= 4) {
  discountedTotal -= discountedTotal * 0.05;
}

// 6. Calculate tax and final total
let taxx = discountedTotal * 0.08;
let finalTotal = discountedTotal + tax;

// 7. Calculate total savings
let totalSavings = originalTotal - discountedTotal;

// 8. Display summary
console.log(`
--- Shopping Summary ---
Phone: $${phone.price.toFixed(2)} x ${phone.quantity} = $${phoneTotal.toFixed(2)}
Laptop: $${laptop.price.toFixed(2)} x ${laptop.quantity} = $${laptopTotal.toFixed(2)}
Headphones: $${headphones.price.toFixed(2)} x ${headphones.quantity} = $${headphonesTotal.toFixed(2)}

Subtotal after discounts: $${discountedTotal.toFixed(2)}
Premium customer status: ${isPremiumCustomer ? 'Yes' : 'No'}
Total items purchased: ${totalItems}
Extra discount applied: ${(isPremiumCustomer && totalItems >= 4) ? 'Yes (5%)' : 'No'}

Tax (8%): $${tax.toFixed(2)}
Final total: $${finalTotal.toFixed(2)}

You saved: $${totalSavings.toFixed(2)} today. Great deal!
`);
console.log("");





console.log("-----------Assignment Question # 05--------------")
// 1. Create variables for appetizer, 2 main courses, drinks, and dessert
let appetizer = { name: "Spring Rolls", price: 500, quantity: 2 };
let mainCourse1 = { name: "Chicken Curry", price: 800, quantity: 2 };
let mainCourse2 = { name: "Beef Steak", price: 1200, quantity: 1 };
let drinks = { name: "Soft Drink", price: 200, quantity: 4 };
let dessert = { name: "Ice Cream", price: 300, quantity: 2 };

// 2. Calculate category totals using arithmetic operators
let appetizerTotal = appetizer.price * appetizer.quantity;
let mainTotal = (mainCourse1.price * mainCourse1.quantity) + (mainCourse2.price * mainCourse2.quantity);
let drinksTotal = drinks.price * drinks.quantity;
let dessertTotal = dessert.price * dessert.quantity;

let foodTotal = appetizerTotal + mainTotal + dessertTotal;
let grandTotalBeforeDiscount = foodTotal + drinksTotal;

let totalItemss = appetizer.quantity + mainCourse1.quantity + mainCourse2.quantity + drinks.quantity + dessert.quantity;

// 3. Check for combo meal eligibility
let hasComboMeal = (appetizer.quantity > 0 && (mainCourse1.quantity > 0 || mainCourse2.quantity > 0) && dessert.quantity > 0);

// 4. Check for group discount eligibility
let isGroupEligible = totalItems >= 8;

// 5. Determine best discount using comparison operators
let comboDiscount = hasComboMeal ? foodTotal * 0.10 : 0;
let groupDiscount = isGroupEligible ? foodTotal * 0.15 : 0;

let bestDiscount = comboDiscount > groupDiscount ? comboDiscount : groupDiscount;
let discountLabel = comboDiscount > groupDiscount ? "Combo Meal (10%)" : (groupDiscount > 0 ? "Group Discount (15%)" : "No Discount");

// 6. Apply the best discount
let discountedFoodTotal = foodTotal - bestDiscount;
let discountedSubtotal = discountedFoodTotal + drinksTotal;

// 7. Add 12% service charge and 18% tip
let serviceCharge = discountedSubtotal * 0.12;
let tip = discountedSubtotal * 0.18;

let finalTotall = discountedSubtotal + serviceCharge + tip;

// 8. Display the detailed bill using template literals
console.log(`
------- Restaurant Bill Summary -------

Appetizer (${appetizer.name}): $${appetizer.price} x ${appetizer.quantity} = $${appetizerTotal}
Main Course 1 (${mainCourse1.name}): $${mainCourse1.price} x ${mainCourse1.quantity} = $${mainCourse1.price * mainCourse1.quantity}
Main Course 2 (${mainCourse2.name}): $${mainCourse2.price} x ${mainCourse2.quantity} = $${mainCourse2.price * mainCourse2.quantity}
Dessert (${dessert.name}): $${dessert.price} x ${dessert.quantity} = $${dessertTotal}
Drinks (${drinks.name}): $${drinks.price} x ${drinks.quantity} = $${drinksTotal}

Total food cost (before discount): $${foodTotal}
Drinks total: $${drinksTotal}

Best discount applied: ${discountLabel}
Amount discounted: -$${bestDiscount.toFixed(2)}

Subtotal after discount: $${discountedSubtotal.toFixed(2)}

Service charge (12%): $${serviceCharge.toFixed(2)}
Tip (18%): $${tip.toFixed(2)}

Final Total to Pay: $${finalTotal.toFixed(2)}

Total items ordered: ${totalItems}
Thank you for dining with us!
`);
console.log("");





console.log("-----------Assignment Question # 06--------------")
// 1. Create 4 clothing items with prices and quantities
let shirt = { name: "Shirt", price: 40, quantity: 2 };
let jeans = { name: "Jeans", price: 60, quantity: 1 };
let jacket = { name: "Jacket", price: 120, quantity: 1 };
let shoes = { name: "Shoes", price: 80, quantity: 2 };

// 2. Set membership level
let membershipLevel = "Gold"; // Options: Bronze, Silver, Gold, Platinum

// 3. Apply membership discounts
let membershipDiscountRate = 0;
if (membershipLevel === "Bronze") {
  membershipDiscountRate = 0.05;
} else if (membershipLevel === "Silver") {
  membershipDiscountRate = 0.10;
} else if (membershipLevel === "Gold") {
  membershipDiscountRate = 0.15;
} else if (membershipLevel === "Platinum") {
  membershipDiscountRate = 0.20;
}

// 4. Seasonal discount
let isSummerSale = true;
let seasonalDiscountRate = isSummerSale ? 0.25 : 0;

// 5. Quantity-based discount
let totalItemsss = shirt.quantity + jeans.quantity + jacket.quantity + shoes.quantity;
let quantityDiscountRate = 0;
if (totalItems >= 8) {
  quantityDiscountRate = 0.15; // 10% + 5%
} else if (totalItems >= 5) {
  quantityDiscountRate = 0.10;
}

// 6. Calculate original total
let totalBeforeDiscount =
  (shirt.price * shirt.quantity) +
  (jeans.price * jeans.quantity) +
  (jacket.price * jacket.quantity) +
  (shoes.price * shoes.quantity);

// 7. Determine best combined discount (but not stack all)
let bestDiscountRate = Math.max(membershipDiscountRate, seasonalDiscountRate, quantityDiscountRate);
let discountAmount = totalBeforeDiscount * bestDiscountRate;
let totalAfterDiscount = totalBeforeDiscount - discountAmount;

// 8. Loyalty points (1 point per $10 spent after discount)
let loyaltyPoints = Math.floor(totalAfterDiscount / 10);

// 9. Check free shipping (after discount)
let hasFreeShipping = totalAfterDiscount > 150;

// 10. Display results
console.log(`
--- Clothing Store Bill Summary ---

Items Purchased:
- ${shirt.name}: $${shirt.price} x ${shirt.quantity} = $${(shirt.price * shirt.quantity).toFixed(2)}
- ${jeans.name}: $${jeans.price} x ${jeans.quantity} = $${(jeans.price * jeans.quantity).toFixed(2)}
- ${jacket.name}: $${jacket.price} x ${jacket.quantity} = $${(jacket.price * jacket.quantity).toFixed(2)}
- ${shoes.name}: $${shoes.price} x ${shoes.quantity} = $${(shoes.price * shoes.quantity).toFixed(2)}

Membership Level: ${membershipLevel}
Seasonal Sale Active: ${isSummerSale ? 'Yes (25%)' : 'No'}
Quantity Discount Applied: ${quantityDiscountRate * 100}%
Best Discount Chosen: ${(bestDiscountRate * 100)}%
Total Before Discount: $${totalBeforeDiscount.toFixed(2)}
Discount Amount: -$${discountAmount.toFixed(2)}

Total After Discount: $${totalAfterDiscount.toFixed(2)}
Loyalty Points Earned: ${loyaltyPoints}
Free Shipping: ${hasFreeShipping ? "Yes" : "No"}
Total Items Purchased: ${totalItems}
`);
console.log("");





console.log("-----------Assignment Question # 07--------------")
