import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import emailjs from "emailjs-com";

const Review = () => {
  // ---------- Review Data ----------
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem("reviews");
    return savedReviews ? JSON.parse(savedReviews) : [
      {
        name: "Amit Sharma",
        rating: 5,
        comment: "Amazing experience! The food was absolutely delicious 😋",
        date: "2025-09-20",
      },
      {
        name: "Priya Verma",
        rating: 4,
        comment: "Great taste and wonderful service. Highly recommend!",
        date: "2025-09-18",
      },
    ];
  });

  const [form, setForm] = useState({ name: "", rating: 0, comment: "" });

  const [showModal, setShowModal] = useState(false);
  const [recipeRequest, setRecipeRequest] = useState({ name: "", email: "", recipe: "" });

  // ---------- Save to Local Storage ----------
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  // ---------- Handle Review Submit ----------
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!form.name || form.rating === 0 || !form.comment) {
      alert("⚠️ Please fill all fields and select a rating!");
      return;
    }

    const newReview = {
      ...form,
      date: new Date().toISOString().split("T")[0],
    };

    // 1️⃣ Add to local state + localStorage
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // 2️⃣ Send to Email
    sendReviewToEmail(newReview);

    // 3️⃣ Reset form
    setForm({ name: "", rating: 0, comment: "" });
  };

  // ---------- EmailJS Function ----------
  const sendReviewToEmail = (review) => {
    const templateParams = {
      name: review.name,
      rating: review.rating,
      comment: review.comment,
      date: review.date,
      to_email: "jangirji279@gmail.com",
    };

    emailjs
      .send(
        "service_nxa4fur", // Replace this
        "template_kul9cm9", // Replace this
        templateParams,
        "PXyasPl-N9mwiT_8x"   // Replace this
      )
      .then(() => {
  alert("✅ Thank you! Your review has been submitted and emailed successfully.");
})

      .then(
        () => {
          console.log("✅ Review sent to email!");
        },
        (error) => {
          console.error("❌ Failed to send email:", error);
        }
      );
  };

  // ---------- Handle Recipe Request ----------
  const handleRecipeRequest = (e) => {
    e.preventDefault();
    if (!recipeRequest.name || !recipeRequest.email || !recipeRequest.recipe) {
      alert("⚠️ Please fill out all fields!");
      return;
    }
    alert(`✅ Recipe request submitted successfully!\nRecipe: ${recipeRequest.recipe}`);
    setRecipeRequest({ name: "", email: "", recipe: "" });
    setShowModal(false);
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-yellow-100 min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-center text-4xl font-extrabold text-orange-600 mb-10">
          Customer Reviews ✨
        </h1>

        {/* ----------- Review Form ----------- */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Leave a Review 📝</h2>
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            <div className="flex items-center space-x-2">
              <span className="font-semibold">Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  onClick={() => setForm({ ...form, rating: star })}
                  className={`cursor-pointer text-2xl transition-colors duration-200 ${
                    form.rating >= star ? "text-yellow-500" : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <textarea
              placeholder="Write your review..."
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>

            <div className="flex justify-between items-center">
              <button
                type="submit"
                className="bg-orange-600 text-white px-6 py-2 rounded-xl hover:bg-orange-700 transition-all duration-300"
              >
                Submit Review
              </button>

              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-all duration-300"
              >
                Request a Recipe 🍲
              </button>
            </div>
          </form>
        </div>

        {/* ----------- Review List ----------- */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">What People Say 💬</h2>
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-5 flex items-start space-x-4 hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                {review.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-semibold text-lg text-gray-800">{review.name}</h3>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <div className="flex mb-2">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ----------- Recipe Request Modal ----------- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Request a Recipe 🍳
            </h2>
            <form onSubmit={handleRecipeRequest} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={recipeRequest.name}
                onChange={(e) =>
                  setRecipeRequest({ ...recipeRequest, name: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={recipeRequest.email}
                onChange={(e) =>
                  setRecipeRequest({ ...recipeRequest, email: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <textarea
                placeholder="Which recipe would you like us to add?"
                value={recipeRequest.recipe}
                onChange={(e) =>
                  setRecipeRequest({ ...recipeRequest, recipe: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded-xl hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Review;
