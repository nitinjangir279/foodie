import React, { useState } from 'react';
import flav from './pics/flav.jpg';
import flor from './pics/florCake.jpg';
import cup from './pics/cupcake.jpg';
import past from './pics/past1.jpg';
import choc from './pics/chocake.jpg';
import chock from './pics/chock.jpg';
import redVelvet from './pics/redv.jpg';
import noeagCake from './pics/noeagCake.jpg';

const Cake = () => {
  
  const cakes = [
    {
      id: 1,
      img: choc,
      name: 'Chocolate Cake',
      desc: 'Rich and moist chocolate goodness',
      time: 'Prep time: 45 mins',
      recipe: [
        'Preheat oven to 180°C (350°F).',
        'Mix 1.5 cups flour, 1 cup sugar, ½ cup cocoa powder, 1 tsp baking powder.',
        'Add 2 eggs, ½ cup milk, ½ cup oil, and whisk well.',
        'Pour batter into a greased tin and bake for 30-35 minutes.',
        'Cool, frost with chocolate ganache, and serve.'
      ]
    },
    {
      id: 2,
      img: chock,
      name: 'Chocolate',
      desc: 'Homemade chocolate with a rich taste',
      time: 'Prep Time: 20 mins | 12 pieces',
      recipe: [
        "Melt 1 cup cocoa butter or unsalted butter on low heat.",
        "Add 1 cup cocoa powder and stir until smooth and lump-free.",
        "Mix in ½ cup powdered sugar and a pinch of salt.",
        "Add 1 tsp vanilla essence.",
        "Pour mixture into molds or tray lined with butter paper.",
        "Optional: Sprinkle crushed nuts, dry fruits, or caramel.",
        "Refrigerate for 1-2 hours until set."
      ],
    },
    {
      id: 3,
      img: flav,
      name: 'Vanilla Cake',
      desc: 'Classic, light, and fluffy vanilla flavor',
      time: 'Prep time: 40 mins',
      recipe: [
        'Preheat oven to 180°C.',
        'Cream ½ cup butter and 1 cup sugar.',
        'Add 2 eggs and 1 tsp vanilla extract.',
        'Mix in 1.5 cups flour and ½ cup milk.',
        'Bake for 30-35 minutes and cool.'
      ]
    },
    {
      id: 4,
      img: flor,
      name: 'Pound Cake',
      desc: 'Dense, rich, and buttery classic cake',
      time: 'Prep time: 1 hour',
      recipe: [
        'Preheat oven to 170°C.',
        'Mix 1 cup butter and 1 cup sugar until fluffy.',
        'Add 4 eggs one at a time.',
        'Fold in 2 cups flour and ½ cup milk.',
        'Bake for 50-55 minutes until a toothpick comes out clean.'
      ]
    },
    {
      id: 5,
      img: cup,
      name: 'Vanilla Cupcake',
      desc: 'Mini treats perfect for every occasion',
      time: 'Prep time: 25 mins',
      recipe: [
        'Preheat oven to 180°C.',
        'Mix 1 cup flour, ½ cup sugar, 1 tsp baking powder.',
        'Add ½ cup milk, ¼ cup butter, 1 egg, and whisk.',
        'Pour batter into cupcake liners.',
        'Bake for 15-18 minutes.'
      ]
    },
    {
      id: 6,
      img: redVelvet,
      name: 'Red Velvet Cupcake',
      desc: 'Vibrant and delicious with cream cheese frosting',
      time: 'Prep time: 30 mins',
      recipe: [
        'Preheat oven to 175°C.',
        'Mix 1 cup flour, ½ cup sugar, 1 tbsp cocoa, and a pinch of salt.',
        'Add ½ cup buttermilk, ¼ cup oil, 1 egg, and red food color.',
        'Pour into liners and bake for 18-20 mins.',
        'Top with cream cheese frosting.'
      ]
    },
    {
      id: 7,
      img: past,
      name: 'Pastry',
      desc: 'Flaky layers filled with cream and sweetness',
      time: 'Prep time: 35 mins',
      recipe: [
        'Bake puff pastry sheets at 200°C until crispy.',
        'Whip cream with sugar and vanilla essence.',
        'Layer baked sheets with whipped cream.',
        'Top with chocolate syrup and serve chilled.'
      ]
    },
    {
      id: 8,
      img: noeagCake,
      name: "Eggless Chocolate Cake",
      desc: "Rich and moist chocolate cake without eggs",
      time: "50 mins",
      recipe: [
        "1.5 cups all-purpose flour",
        "1 cup sugar",
        "1/2 cup cocoa powder",
        "1 tsp baking soda",
        "1/2 tsp salt",
        "1 cup milk (or plant-based milk)",
        "1/2 cup vegetable oil",
        "1 tsp vanilla extract",
        "1 tbsp vinegar",
        "Preheat oven to 180°C (350°F). Grease a cake pan.",
        "Mix flour, sugar, cocoa powder, baking soda, and salt.",
        "Add milk, oil, vanilla, and vinegar. Mix until smooth.",
        "Pour batter into pan and bake 35-40 mins.",
        "Cool, frost, and serve."
      ]
    }
  ];

  const [selectedCake, setSelectedCake] = useState(null);

  return (
    <div className="py-10 pt-20 bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50">
      <h1 className="text-center text-3xl md:text-4xl font-bold mb-12 text-orange-600 drop-shadow-lg tracking-wide uppercase">
        Fan-Favorite Cakes
      </h1>

      <div className="flex flex-wrap justify-center gap-6 px-4">
        {cakes.map((cake) => (
          <div
            key={cake.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl p-4 cursor-pointer transform hover:-translate-y-1 transition-all"
          >
            <img
              src={cake.img}
              alt={cake.name}
              className="h-32 w-32 mx-auto rounded-lg object-cover mb-3"
            />
            <h2 className="text-lg font-semibold text-gray-800 mb-1">{cake.name}</h2>
            <p className="text-gray-600 text-sm mb-1">{cake.desc}</p>
            <p className="text-gray-500 text-sm mb-3">{cake.time}</p>
            <button
              onClick={() => setSelectedCake(cake)}
              className="px-3 py-1 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 transition-colors"
            >
              View Recipe
            </button>
          </div>
        ))}
      </div>

      {selectedCake && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl p-6 w-80 sm:w-96 shadow-2xl relative border-t-4 border-orange-400">
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 text-orange-600">
              {selectedCake.name} Recipe
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm sm:text-base">
              {selectedCake.recipe.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
            <button
              onClick={() => setSelectedCake(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-600 text-lg font-bold"
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cake;
