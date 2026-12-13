const allProducts = [
    {
        name: "Sauce Labs Backpack",
        price: "$29.99"
    },
    {
        name: "Sauce Labs Bike Light",
        price: "$9.99"
    },
    {
        name: "Sauce Labs Bolt T-Shirt",
        price: "$15.99"
    },
    {
        name: "Sauce Labs Fleece Jacket",
        price: "$49.99"
    },
    {
        name: "Sauce Labs Onesie",
        price: "$7.99"
    },
    {
        name: "Test.allTheThings() T-Shirt (Red)",
        price: "$15.99"
    }
];

const caseProductTest = {
    "1 item": {
        add: [0],
        itemTotal: "$29.99",
        tax: "$2.40",
        total: "$32.39"
    },
    "3 items": {
        add: [0, 1, 2],
        itemTotal: "$55.97",
        tax: "$4.48",
        total: "$60.45"
    },
    "6 items": {
        add: [0, 1, 2, 3, 4, 5],
        itemTotal: "$129.94",
        tax: "$10.40",
        total: "$140.34"
    }
}



module.exports = {
    allProducts,
    caseProductTest,
}