
export const metadata = {
  title: "Al-Qur'an Quiz",
  description: "Arabic and Hausa Quran Quiz",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
