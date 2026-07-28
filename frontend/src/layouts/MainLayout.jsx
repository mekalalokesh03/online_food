import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function MainLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <Navbar />
      <main className="flex-grow-1 w-100">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
