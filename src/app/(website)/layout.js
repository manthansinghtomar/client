import Footer from "../component/common/Footer";
import Header from "../component/common/Header";


export default function WebsiteLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
