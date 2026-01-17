"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, Home, Camera, Phone, ChevronDown, FileText, MessageSquare } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // Mobile Menu
  const [isPelayananOpen, setIsPelayananOpen] = useState(false); // Dropdown Mobile
  const [hoverPelayanan, setHoverPelayanan] = useState(false); // Dropdown Desktop

  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Struktur Data Menu
  // Struktur Data Menu (Diupdate jadi #id)
  const menus = [
    { name: "Beranda", href: "/#home", icon: <Home size={18} /> },
    { name: "Kegiatan", href: "/#kegiatan", icon: <Camera size={18} /> },
    { 
      name: "Pelayanan", 
      href: "#", 
      icon: <FileText size={18} />,
      children: [
        // Pelayanan tetap lari ke halaman terpisah
        { name: "Pengaduan Warga", href: "/pengaduan", icon: <MessageSquare size={16} /> },
        { name: "Pengajuan Surat", href: "/layanan/surat", icon: <FileText size={16} /> }
      ]
    },
    { name: "Kontak", href: "/#kontak", icon: <Phone size={18} /> },
  ];

  if (!mounted) return null;

  return (
    <>
      {/* NAVBAR CONTAINER */}
      <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-white/70 dark:bg-black/60 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-lg shadow-black/5 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-4xl transition-all duration-300">
          
          {/* LOGO */}
          <Link href="/" className="font-bold text-lg tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-xs shadow-md">
              03
            </div>
            <span className="text-gray-800 dark:text-gray-100 hidden sm:block">
              Sobat<span className="text-blue-600">RT</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-full border border-gray-200/50 dark:border-gray-700/50">
            {menus.map((menu) => {
              const isActive = pathname === menu.href;
              
              // LOGIKA KHUSUS DROPDOWN (PELAYANAN)
              if (menu.children) {
                return (
                  <div 
                    key={menu.name} 
                    className="relative"
                    onMouseEnter={() => setHoverPelayanan(true)}
                    onMouseLeave={() => setHoverPelayanan(false)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                         hoverPelayanan || pathname.includes("/layanan") || pathname.includes("/pengaduan")
                         ? "text-blue-600 dark:text-blue-400" 
                         : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                      }`}
                    >
                      {menu.name}
                      <ChevronDown size={14} className={`transition-transform ${hoverPelayanan ? "rotate-180" : ""}`} />
                    </button>

                    {/* DESKTOP DROPDOWN CONTENT */}
                    <AnimatePresence>
                      {hoverPelayanan && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden p-2"
                        >
                          {menu.children.map((child) => (
                            <Link 
                              key={child.name} 
                              href={child.href}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 transition-colors"
                            >
                              <div className="text-blue-500">{child.icon}</div>
                              {child.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              // LOGIKA MENU BIASA
              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 relative ${
                    isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="bubble"
                      className="absolute inset-0 bg-white dark:bg-gray-700 rounded-full shadow-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      style={{ zIndex: -1 }}
                    />
                  )}
                  {menu.name}
                </Link>
              );
            })}
          </div>

          {/* ACTION BUTTONS (CUMA DARK MODE & MOBILE TOGGLE) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button 
              className="md:hidden p-2 text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-full"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-20 left-4 right-4 z-40 bg-white/90 dark:bg-black/90 backdrop-blur-2xl rounded-3xl p-4 shadow-2xl border border-gray-200 dark:border-gray-800 md:hidden overflow-hidden"
          >
            <div className="grid gap-2">
              {menus.map((menu) => {
                if (menu.children) {
                  return (
                    <div key={menu.name} className="space-y-1">
                      <button 
                        onClick={() => setIsPelayananOpen(!isPelayananOpen)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl font-medium transition-colors ${
                          pathname.includes("/layanan") || pathname.includes("/pengaduan")
                          ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                          : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                      >
                         <div className="flex items-center gap-3">
                           <div className="text-gray-400">{menu.icon}</div>
                           {menu.name}
                         </div>
                         <ChevronDown size={16} className={`transition-transform ${isPelayananOpen ? "rotate-180" : ""}`} />
                      </button>

                      <AnimatePresence>
                        {isPelayananOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden ml-4 pl-4 border-l border-gray-200 dark:border-gray-700"
                          >
                             {menu.children.map(child => (
                               <Link
                                 key={child.name}
                                 href={child.href}
                                 onClick={() => setIsOpen(false)}
                                 className="flex items-center gap-3 p-3 text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600"
                               >
                                  {child.icon}
                                  {child.name}
                               </Link>
                             ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                return (
                  <Link
                    key={menu.href}
                    href={menu.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-colors ${
                      pathname === menu.href 
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                      : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <div className={`${pathname === menu.href ? "text-blue-600" : "text-gray-400"}`}>
                      {menu.icon}
                    </div>
                    {menu.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}