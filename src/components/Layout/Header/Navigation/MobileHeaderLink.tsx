"use client"
import { useState } from 'react';
import Link from 'next/link';
import { HeaderItem } from '../../../../types/menu';
import { usePathname } from 'next/navigation';

const MobileHeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const path = usePathname();

  const isActive =
    path === item.href ||
    (path.startsWith("/blog") && item.href === "/blog") ||
    (path.startsWith("/portfolio") && item.href === "/portfolio");

  const toggleSubmenu = () => {
    if (item.submenu) {
      setSubmenuOpen(!submenuOpen);
    }
  };

  return (
    <div className="w-full">
      
      {/* Main Item */}
      {item.submenu ? (
        <button
          onClick={toggleSubmenu}
          className={`
            flex items-center justify-between w-full
            py-3 px-4
            rounded-xl
            text-[15px] font-medium
            transition-all duration-300
            ${isActive
              ? "bg-orange-500 text-white"
              : "text-slate-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600"
            }
          `}
        >
          {item.label}

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.3em"
            height="1.3em"
            viewBox="0 0 24 24"
            className={`transition-transform duration-300 ${submenuOpen ? "rotate-180" : ""
              }`}
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m7 10l5 5l5-5"
            />
          </svg>
        </button>
      ) : (
        <Link
          href={item.href}
          className={`
            block py-3 px-4 rounded-xl
            text-[15px] font-medium
            transition-all duration-300
            ${isActive
              ? "bg-orange-500 text-white"
              : "text-slate-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600"
            }
          `}
        >
          {item.label}
        </Link>
      )}

      {/* Submenu */}
      {submenuOpen && item.submenu && (
        <div className="mt-2 space-y-1 pl-3 border-l-2 border-orange-200 dark:border-slate-700">
          {item.submenu.map((subItem, index) => {
            const isSubActive = path === subItem.href;

            return (
              <Link
                key={index}
                href={subItem.href}
                className={`
                  block py-2.5 px-4 rounded-lg text-[14px] font-medium
                  transition-all duration-300
                  ${isSubActive
                    ? "bg-orange-500 text-white"
                    : "text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600"
                  }
                `}
              >
                {subItem.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MobileHeaderLink;