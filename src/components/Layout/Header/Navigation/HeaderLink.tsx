"use client"
import { useState } from 'react';
import Link from 'next/link';
import { HeaderItem } from '../../../../types/menu';
import { usePathname } from 'next/navigation';

const HeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const path = usePathname();

  const isActive =
    path === item.href ||
    (path.startsWith("/blog") && item.href === "/blog") ||
    (path.startsWith("/portfolio") && item.href === "/portfolio");

  return (
    <div
      className="relative"
      onMouseEnter={() => item.submenu && setSubmenuOpen(true)}
      onMouseLeave={() => setSubmenuOpen(false)}
    >
      {/* Main Link */}
      <Link
        href={item.href}
        className={`
          relative flex items-center gap-1
          text-[15px] font-semibold py-2
          transition-all duration-300

          ${isActive
            ? "text-[#FF9933]" // saffron active
            : "text-slate-700 dark:text-slate-300 hover:text-[#FF9933]"
          }

          after:absolute after:left-0 after:-bottom-1
          after:h-[2px] after:w-0
          after:bg-gradient-to-r after:from-[#FF9933] after:to-[#138808]
          after:transition-all after:duration-300
          hover:after:w-full
          ${isActive ? "after:w-full" : ""}
        `}
      >
        {item.label}

        {item.submenu && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.1em"
            height="1.1em"
            viewBox="0 0 24 24"
            className={`transition-transform duration-300 ${
              submenuOpen ? "rotate-180 text-[#138808]" : ""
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
        )}
      </Link>

      {/* Dropdown */}
      {submenuOpen && item.submenu && (
        <div
          className="
            absolute left-0 top-10 w-60
            py-3
            bg-white dark:bg-slate-900
            shadow-2xl rounded-xl
            border border-gray-100 dark:border-slate-700
            backdrop-blur-lg
            transition-all duration-300
          "
        >
          {item.submenu.map((subItem, index) => {
            const isSubActive = path === subItem.href;

            return (
              <Link
                key={index}
                href={subItem.href}
                className={`
                  block px-5 py-2.5 text-[14px] font-medium
                  transition-all duration-300
                  rounded-lg mx-2

                  ${isSubActive
                    ? "bg-[#138808] text-white shadow-md"
                    : "text-slate-700 dark:text-slate-300 hover:bg-[#FFF5E6] dark:hover:bg-slate-800 hover:text-[#FF9933]"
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

export default HeaderLink;