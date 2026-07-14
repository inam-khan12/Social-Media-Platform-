function AuthButton({ text, loading }) {
  return (
    <button
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
    >
      {loading ? "Loading..." : text}
    </button>
  );
}

export default AuthButton;
