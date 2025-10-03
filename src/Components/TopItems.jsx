import React, { useState } from 'react';
import maggie from './maggie.jpg';
import pasta from './pasta.jpg';
import pizza from './piza.jpg';
import sandwich from './sandwitch.jpg';

const TopItems = () => {
  const foodItems = [
    {
      id: 1,
      name: 'Maggi',
      img: maggie,
      desc: 'Loved for its easy preparation and delicious flavor.',
      time: 'Prepare it in 4 min..',
      recipe: [
        '2 cups water',
        '1 packet Maggi noodles',
        '1 tablespoon oil',
        'Vegetables of your choice',
        '1 teaspoon salt',
        'Maggi Masala or spices as needed',
        'Boil water, add noodles & spices, cook for 4 minutes, serve hot.'
      ],
    },
    {
      id: 2,
      name: 'Pasta',
      img: pasta,
      desc: 'Creamy and tasty, perfect for a quick snack or meal.',
      time: 'Prepare it in 8 min..',
      recipe: [
        '200g pasta',
        '2 cups water',
        '1 tablespoon olive oil',
        'Vegetables like capsicum, tomato',
        '1 teaspoon salt',
        'Pasta sauce as needed',
        'Boil pasta, sauté vegetables, mix with sauce, serve hot.'
      ],
    },
    {
      id: 3,
      name: 'Pizza',
      img: pizza,
      desc: 'Cheesy delight with your favorite toppings.',
      time: 'Prepare it in 15 min..',
      recipe: [
        '1 pizza base',
        '2 tablespoons tomato sauce',
        '50g mozzarella cheese',
        'Toppings like capsicum, onion, olives',
        'Preheat oven to 200°C',
        'Spread sauce, add toppings & cheese, bake for 10-15 minutes.'
      ],
    },
    {
      id: 4,
      name: 'Sandwich',
      img: sandwich,
      desc: 'Simple, healthy, and full of flavor.',
      time: 'Prepare it in 5 min..',
      recipe: [
        '2 slices of bread',
        'Butter or mayonnaise',
        'Vegetables like cucumber, tomato, lettuce',
        'Salt and pepper as needed',
        'Assemble ingredients between bread slices, toast if required, serve fresh.'
      ],
    },
  ];

  const [selectedItem, setSelectedItem] = useState(null);

  const handleOpenRecipe = (item) => setSelectedItem(item);
  const handleCloseRecipe = () => setSelectedItem(null);

  return (
    <div className="py-16 relative bg-gradient-to-r from-orange-100 via-pink-100 to-purple-100">
      {/* Heading */}
      <h1 className="text-center text-4xl font-extrabold mb-16 text-orange-600 tracking-wide drop-shadow-lg">
        Fan-Favorite Bites
      </h1>

      {/* Food Cards */}
      <div className="flex justify-center flex-wrap gap-8">
        {foodItems.map((item) => (
          <div
            key={item.id}
            className="text-center w-[260px] h-[370px] rounded-3xl shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300 bg-white/90 backdrop-blur-lg p-5 border border-white/30"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.name}
              className="h-36 w-36 mx-auto rounded-xl object-cover mb-4 shadow-md"
            />

            {/* Content */}
            <h2 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h2>
            <p className="text-gray-600 text-sm mb-2">{item.desc}</p>
            <p className="font-semibold text-gray-700 mb-4">{item.time}</p>

            {/* Button */}
            <button
              onClick={() => handleOpenRecipe(item)}
              className="px-5 py-2 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors"
            >
              View Recipe
            </button>
          </div>
        ))}
      </div>

      {/* Recipe Modal */}
      {selectedItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl relative border-t-4 border-orange-400">
            <h2 className="text-2xl font-bold text-center mb-4 text-orange-600">
              {selectedItem.name} Recipe
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {selectedItem.recipe.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>

            {/* Close Button */}
            <button
              onClick={handleCloseRecipe}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-600 text-lg font-bold"
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopItems;
