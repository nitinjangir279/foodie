import React, { useState } from "react";
import Footer from "./Footer";

// Placeholder images
import resto1Img from "./RestaurantsPics/theChocolate.jpg";
import resto2Img from "./RestaurantsPics/barbeque.jpg";
import resto3Img from "./RestaurantsPics/biryaniBlues.jpg";
import resto4Img from "./RestaurantsPics/pizzaHut.jpg";

const Restaurants = () => {
  const restaurants = [
    {
      id: 1,
      name: "The Chocolate Room",
      location: "Delhi",
      mapLink: "https://www.google.com/maps?q=The+Chocolate+Room+Delhi",
      popularItems: ["Chocolate Lava Cake", "Mocha Frappe"],
      img: resto1Img,
    },
    {
      id: 2,
      name: "Barbeque Nation",
      location: "Mumbai",
      mapLink: "https://www.google.com/maps?q=Barbeque+Nation+Mumbai",
      popularItems: ["Grilled Chicken", "Paneer Tikka"],
      img: resto2Img,
    },
    {
      id: 3,
      name: "Biryani Blues",
      location: "Hyderabad",
      mapLink: "https://www.google.com/maps?q=Biryani+Blues+Hyderabad",
      popularItems: ["Chicken Biryani", "Mutton Biryani"],
      img: resto3Img,
    },
    {
      id: 4,
      name: "Pizza Hut",
      location: "Bangalore",
      mapLink: "https://www.google.com/maps?q=Pizza+Hut+Bangalore",
      popularItems: ["Veg Extravaganza", "Cheese Burst"],
      img: resto4Img,
    },
  ];

  const [selectedResto, setSelectedResto] = useState(null);

  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-pink-50 min-h-screen pt-24">
      {/* Title */}
      <h1 className="text-center text-4xl font-extrabold mb-10 text-orange-700 drop-shadow-md uppercase relative">
        <span className="relative z-10">🍴 Top Restaurants</span>
        <span className="absolute left-1/2 -bottom-2 w-24 h-1 bg-orange-400 transform -translate-x-1/2 rounded-full"></span>
      </h1>

      {/* Restaurant List */}
      <div className="flex flex-col gap-6 px-6 max-w-5xl mx-auto">
        {restaurants.map((resto) => (
          <div
            key={resto.id}
            className="flex flex-col md:flex-row items-center bg-gradient-to-r from-orange-100 via-pink-50 to-yellow-50 
                       rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 
                       overflow-hidden border border-orange-100"
            style={{ height: "160px" }}
          >
            {/* Restaurant Image */}
            <div
              className="md:w-1/3 w-full h-full cursor-pointer"
              onClick={() => setSelectedResto(resto)}
            >
              <img
                src={resto.img}
                alt={resto.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Restaurant Info */}
            <div className="flex flex-col justify-between p-4 md:w-2/3 h-full">
              <div>
                <h2 className="text-xl font-bold text-orange-800">{resto.name}</h2>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Location:</span> {resto.location}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-semibold">Popular:</span> {resto.popularItems.join(", ")}
                </p>
              </div>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => setSelectedResto(resto)}
                  className="px-3 py-1.5 text-sm bg-orange-500 text-white rounded-md shadow 
                             hover:bg-orange-600 transition-all"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedResto && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Blurred Background */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setSelectedResto(null)}
          ></div>

          {/* Modal Card */}
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-11/12 p-6 z-10 transform scale-95 animate-modalOpen transition-all">
            <h2 className="text-2xl font-bold text-center mb-4 text-orange-600">
              {selectedResto.name}
            </h2>
            <img
              src={selectedResto.img}
              alt={selectedResto.name}
              className="w-full rounded-xl mb-4 shadow-md"
            />
            <p className="text-gray-700 mb-2 font-medium">
              <strong>Location:</strong> {selectedResto.location}
            </p>
            <p className="text-gray-700 mb-4 font-medium">
              <strong>Popular Items:</strong> {selectedResto.popularItems.join(", ")}
            </p>
            <div className="flex justify-between mt-4">
              <a
                href={selectedResto.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-2 mr-2 bg-green-500 text-white rounded-xl shadow hover:bg-green-600 transition"
              >
                📍 View on Map
              </a>
              <button
                onClick={() => setSelectedResto(null)}
                className="flex-1 text-center px-4 py-2 ml-2 bg-red-500 text-white rounded-xl shadow hover:bg-red-600 transition"
              >
                ✖ Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Restaurants;
