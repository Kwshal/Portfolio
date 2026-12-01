
import { Moon, Sun } from 'lucide-react';

const Header = ({ theme, setTheme }) => {
     const handleThemeSwitch = () => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
     };

     const navLinks = [
          { href: '#about', label: 'About' },
          { href: '#skills', label: 'Skills' },
          { href: '#projects', label: 'Projects' },
          { href: '#contact', label: 'Contact' },
     ];

     return (
          <header className="header">
               <nav className="header-nav">
                    <a href="#" className="header-logo">MyPortfolio</a>
                    <div className="header-links">
                         {navLinks.map((link) => (
                              <a key={link.href} href={link.href} className="header-link">
                                   {link.label}
                              </a>
                         ))}
                    </div>
                    <div className="header-actions">
                         <button onClick={handleThemeSwitch} className="header-theme-btn" aria-label="Toggle theme">
                              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                         </button>
                         <button className="header-menu-btn">
                              {/* Mobile menu icon */}
                         </button>
                    </div>
               </nav>
          </header>
     );
};

export default Header;
