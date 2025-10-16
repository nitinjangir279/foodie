import React, { useState } from "react";
import Footer from "./Footer";

// Import placeholder food images (replace with your actual images)
import img1 from "./picsRec/Pizza.jpg";
import img2 from "./picsRec/pas.jpg";
import img3 from "./picsRec/cc.jpg";
import img4 from "./picsRec/Pbm.jpg";
import img5 from "./picsRec/ms.jpg";
import img6 from "./picsRec/momos.jpg";
import img7 from "./picsRec/b.jpg";
import img8 from "./picsRec/cb.jpg";
import img9 from "./picsRec/brgr.jpg";
import img10 from "./picsRec/samosa.jpg";
import img11 from "./picsRec/fs.jpg";
import img12 from "./picsRec/is.jpg";
import img13 from "./picsRec/ap.jpg";
import img14 from "./picsRec/f.jpg";
import img15 from "./picsRec/g.jpg";

const Recipes = () => {
  const [expandedRecipe, setExpandedRecipe] = useState(null);

  const recipes = [
    {
      id: 1,
      name: "Veggie Pizza",
      img: img1,
      ingredients: ["Pizza base", "Tomato sauce", "Cheese", "Veggies", "Oregano"],
      steps: [
        "Spread tomato sauce on the base.",
        "Add chopped veggies and cheese.",
        "Bake for 10 mins at 200°C.",
      ],
    },
    {
      id: 2,
      name: "Pasta Alfredo",
      img: img2,
      ingredients: ["Pasta", "Butter", "Garlic", "Cream", "Cheese"],
      steps: [
        "Boil pasta until soft.",
        "Sauté garlic in butter, add cream and cheese.",
        "Mix pasta with sauce and serve hot.",
      ],
    },
    {
      id: 3,
      name: "Chocolate Cake (Eggless)",
      img: img3,
      ingredients: [
        "Flour",
        "Cocoa powder",
        "Sugar",
        "Milk",
        "Butter",
        "Baking soda",
      ],
      steps: [
        "Mix dry ingredients.",
        "Add milk and butter to make smooth batter.",
        "Bake at 180°C for 25 minutes.",
      ],
    },
    {
      id: 4,
      name: "Paneer Butter Masala",
      img: img4,
      ingredients: [
        "Paneer",
        "Tomatoes",
        "Butter",
        "Cream",
        "Spices",
      ],
      steps: [
        "Make tomato gravy with spices.",
        "Add paneer cubes and butter.",
        "Cook for 10 minutes and garnish with cream.",
      ],
    },
    {
      id: 5,
      name: "Masala Dosa",
      img: img5,
      ingredients: [
        "Dosa batter",
        "Potatoes",
        "Onions",
        "Spices",
      ],
      steps: [
        "Prepare potato filling.",
        "Spread batter on a pan to make dosa.",
        "Stuff potato filling and serve with chutney.",
      ],
    },
    {
      id: 6,
      name: "Momos",
      img: img6,
      ingredients: [
        "Flour",
        "Vegetables",
        "Soy sauce",
        "Garlic",
      ],
      steps: [
        "Prepare vegetable filling.",
        "Fill and fold into dumplings.",
        "Steam for 15 minutes and serve hot.",
      ],
    },
    {
      id: 7,
      name: "Biryani",
      img: img7,
      ingredients: [
        "Basmati rice",
        "Vegetables or chicken",
        "Yogurt",
        "Spices",
      ],
      steps: [
        "Cook rice separately.",
        "Prepare spiced vegetable/chicken gravy.",
        "Layer rice and gravy, cook on low heat for 20 mins.",
      ],
    },
    {
      id: 8,
      name: "Chole Bhature",
      img: img8,
      ingredients: ["Chickpeas", "Flour", "Spices", "Onion", "Tomato"],
      steps: [
        "Cook chickpeas with spices.",
        "Prepare bhature dough and deep fry.",
        "Serve hot with onions and lemon.",
      ],
    },
    {
      id: 9,
      name: "Veg Burger",
      img: img9,
      ingredients: [
        "Burger buns",
        "Veg patties",
        "Cheese",
        "Veggies",
      ],
      steps: [
        "Grill veg patty.",
        "Assemble with buns, veggies, and cheese.",
        "Serve with fries or ketchup.",
      ],
    },
    {
      id: 10,
      name: "Samosa",
      img: img10,
      ingredients: [
        "Flour",
        "Potato filling",
        "Spices",
      ],
      steps: [
        "Prepare potato stuffing.",
        "Wrap stuffing in dough and fold into triangle.",
        "Deep fry until golden brown.",
      ],
    },
    {
      id: 11,
      name: "Fruit Salad",
      img: img11,
      ingredients: [
        "Seasonal fruits",
        "Honey",
        "Lemon juice",
        "Mint",
      ],
      steps: [
        "Chop fruits into small pieces.",
        "Mix honey and lemon juice.",
        "Garnish with mint and serve fresh.",
      ],
    },
    {
      id: 12,
      name: "Idli Sambar",
      img: img12,
      ingredients: [
        "Idli batter",
        "Lentils",
        "Tamarind",
        "Spices",
      ],
      steps: [
        "Steam idlis for 10 mins.",
        "Prepare sambar with lentils and tamarind.",
        "Serve hot with coconut chutney.",
      ],
    },
    {
      id: 13,
      name: "Aloo Paratha",
      img: img13,
      ingredients: [
        "Wheat flour",
        "Potatoes",
        "Spices",
      ],
      steps: [
        "Prepare potato stuffing.",
        "Roll and stuff paratha, then cook on tawa.",
        "Serve with curd or pickle.",
      ],
    },
    {
      id: 14,
      name: "Falooda",
      img: img14,
      ingredients: [
        "Vermicelli",
        "Milk",
        "Ice cream",
        "Basil seeds",
      ],
      steps: [
        "Boil vermicelli and cool.",
        "Layer with basil seeds, milk, and ice cream.",
        "Top with nuts and rose syrup.",
      ],
    },
    {
      id: 15,
      name: "Gulab Jamun",
      img: img15,
      ingredients: [
        "Milk powder",
        "Flour",
        "Sugar syrup",
        "Cardamom",
      ],
      steps: [
        "Prepare dough with milk powder and flour.",
        "Shape into balls and fry.",
        "Soak in sugar syrup with cardamom.",
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-100 min-h-screen pt-24">
      {/* Page Title */}
      <h1 className="text-center text-4xl font-extrabold mb-10 text-orange-700 drop-shadow-lg uppercase">
        🍳 Delicious Recipes Collection
      </h1>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-gradient-to-t from-orange-100 via-pink-50 to-yellow-50 
                       rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 
                       overflow-hidden border border-orange-200 flex flex-col"
          >
            {/* Recipe Image */}
            <img
              src={recipe.img}
              alt={recipe.name}
              className="h-40 w-full object-cover"
            />

            {/* Recipe Content */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-orange-800">{recipe.name}</h2>
                <p className="mt-2 text-gray-700 font-medium">Ingredients:</p>
                <ul className="list-disc list-inside text-sm text-gray-600">
                  {recipe.ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Expand/Collapse Button */}
              <button
                onClick={() =>
                  setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)
                }
                className="mt-4 px-3 py-1.5 bg-orange-500 text-white text-sm rounded-md 
                           hover:bg-orange-600 transition-all"
              >
                {expandedRecipe === recipe.id ? "Hide Steps" : "View Steps"}
              </button>
            </div>

            {/* Steps Section */}
            {expandedRecipe === recipe.id && (
              <div className="p-4 bg-orange-50 border-t border-orange-200">
                <h3 className="font-semibold text-gray-800 mb-2">Steps:</h3>
                <ol className="list-decimal list-inside text-sm text-gray-600">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Recipes;
