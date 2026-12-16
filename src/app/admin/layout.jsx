import '@/styles/admin-tokens.css';
import AdminLayout from '@/components/admin/layout/AdminLayout/AdminLayout';

export const metadata = {
  title: {
    default: 'پنل مدیریت',
    template: '%s | پنل مدیریت موبایل افسرپور',
  },
  description: 'پنل مدیریت محصولات فروشگاه موبایل افسرپور',
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = {
  themeColor: '#f5f6f8',
  width: 'device-width',
  initialScale: 1,
};

export default function AdminRootLayout({ children }) {
  return <AdminLayout>{children}</AdminLayout>;
}
