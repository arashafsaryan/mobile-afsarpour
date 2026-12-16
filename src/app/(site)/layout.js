import Header from '@/components/navigation/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp/FloatingWhatsApp';

export default function SiteLayout({ children }) {
  return (
    <>
      <a href="#main-content" className="srOnly">
        رفتن به محتوای اصلی
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
