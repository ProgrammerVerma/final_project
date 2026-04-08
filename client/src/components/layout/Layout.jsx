import Navbar from './Navbar';
import Sidebar from './Sidebar';

/**
 * Layer: React Client — Layout (Build Step 7)
 * Outer shell for all authenticated pages.
 */

const Layout = ({ children }) => (
  <div className="layout">
    <Sidebar />
    <div className="layout-main">
      <Navbar />
      <main className="layout-content" role="main">
        {children}
      </main>
    </div>
  </div>
);

export default Layout;
