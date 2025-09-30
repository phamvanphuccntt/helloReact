import React from 'react';

function App() {
  // Mảng chứa nhiều text
  const texts = [
    "Xin chào 👋",
    "Chúc bạn một ngày tốt lành 🌞",
    "Học React vui thật đấy 🚀",
    "Bạn đã ấn nút rồi 😄",
  ];

  // State để lưu index hiện tại
  const [index, setIndex] = React.useState(0);

  // Hàm chuyển sang text tiếp theo
  const handleNextText = () => {
    setIndex((prevIndex) => (prevIndex + 1) % texts.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Hiển thị text theo index */}
      <h1>{texts[index]}</h1>

      {/* Button phía dưới */}
      <button onClick={handleNextText}>
        Đổi text tiếp theo
      </button>
    </div>
  );
}

export default App;