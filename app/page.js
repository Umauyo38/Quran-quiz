
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f0fdf4",
      textAlign: "center",
      padding: "40px 20px",
      fontFamily: "Arial"
    }}>
      <h1 style={{color: "#166534"}}>
        القرآن الكريم
      </h1>

      <h2>Al-Qur'an Quiz</h2>

      <p>Test Your Knowledge of the Holy Qur'an</p>
      <p>Gwada sanin Surorin Al-Qur'ani</p>

      <button style={{
        background: "#166534",
        color: "white",
        padding: "15px 35px",
        border: "none",
        borderRadius: "8px",
        fontSize: "18px"
      }}>
        Start Quiz
      </button>

      <p style={{marginTop: "40px"}}>
        Surah 43 – Surah 114
      </p>
    </main>
  );
}
