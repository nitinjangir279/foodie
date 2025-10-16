import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  // ---------- Admin Credentials ----------
  const ADMIN_ID = "admin@foodie.com";
  const ADMIN_PASSWORD = "admin123";

  // ---------- States ----------
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ id: "", password: "" });
  const [reviews, setReviews] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editData, setEditData] = useState({ name: "", comment: "", rating: 0 });

  // ---------- Load Reviews ----------
  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(storedReviews);
  }, []);

  // ---------- Handle Admin Login ----------
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.id === ADMIN_ID && loginData.password === ADMIN_PASSWORD) {
      alert("✅ Login successful! Welcome Admin.");
      setIsLoggedIn(true);
    } else {
      alert("❌ Invalid ID or Password. Access Denied!");
    }
  };

  // ---------- Delete Review ----------
  const deleteReview = (index) => {
    if (window.confirm("⚠️ Are you sure you want to delete this review?")) {
      const updated = reviews.filter((_, i) => i !== index);
      setReviews(updated);
      localStorage.setItem("reviews", JSON.stringify(updated));
    }
  };

  // ---------- Edit Review ----------
  const startEdit = (index) => {
    setEditingIndex(index);
    setEditData(reviews[index]);
  };

  const saveEdit = () => {
    const updatedReviews = [...reviews];
    updatedReviews[editingIndex] = editData;
    setReviews(updatedReviews);
    localStorage.setItem("reviews", JSON.stringify(updatedReviews));
    setEditingIndex(null);
  };

  // ---------- Logout ----------
  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ id: "", password: "" });
  };

  // ---------- Login Page ----------
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-100 via-orange-50 to-yellow-100">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm">
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
            👮 Admin Login
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Admin ID"
              value={loginData.id}
              onChange={(e) => setLoginData({ ...loginData, id: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ---------- Dashboard Page ----------
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-purple-700">
            👑 Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        <p className="text-gray-600 mb-6">
          Manage all reviews below — you can edit or delete any review directly.
        </p>

        {reviews.length === 0 ? (
          <p className="text-center text-gray-500 italic">No reviews available 😔</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="border border-gray-200 shadow-md rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between"
              >
                {editingIndex === index ? (
                  <div className="w-full">
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                      className="w-full border p-2 rounded-lg mb-2"
                    />
                    <textarea
                      value={editData.comment}
                      onChange={(e) =>
                        setEditData({ ...editData, comment: e.target.value })
                      }
                      className="w-full border p-2 rounded-lg mb-2"
                    ></textarea>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={editData.rating}
                      onChange={(e) =>
                        setEditData({ ...editData, rating: parseInt(e.target.value) })
                      }
                      className="w-full border p-2 rounded-lg mb-2"
                    />
                    <div className="flex space-x-3">
                      <button
                        onClick={saveEdit}
                        className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingIndex(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-purple-700">
                        {review.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        ⭐ {review.rating} Stars
                      </p>
                      <p className="text-gray-700">{review.comment}</p>
                      <p className="text-gray-400 text-sm mt-1">{review.date}</p>
                    </div>
                    <div className="flex space-x-3 mt-3 md:mt-0">
                      <button
                        onClick={() => startEdit(index)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteReview(index)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
