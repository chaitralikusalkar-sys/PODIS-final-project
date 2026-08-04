function FullScreenLoader() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col justify-center items-center z-50">

      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

      <p className="mt-5 text-xl font-semibold text-gray-700">
        Loading...
      </p>

    </div>
  );
}

export default FullScreenLoader;