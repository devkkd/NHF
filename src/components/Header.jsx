"use client";

import {
  useEffect,
  useState,
  useRef,
} from "react";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  getCart,
  CART_EVENT,
} from "@/lib/cart";

import {
  getWishlist,
  WISHLIST_EVENT,
} from "@/lib/wishlist";

import { useAuth } from "@/hooks/useAuth";


// ======================================================
// NAVIGATION
// ======================================================

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
   {
    label: "SALE",
    href: "/sale",
  },
  {
    label: "New Arrivals",
    href: "/new-arrivals",
  },
  {
    label: "Collection",
    href: "/collection",
  },
 
  // {
  //   label: "Wardrobe",
  //   href: "/wardrobe",
  // },
  {
    label: "Our Story",
    href: "/our-story",
  },
  {
    label: "Exhibition / Fair",
    href: "/exhibition",
  },
  {
    label: "Bulk Order",
    href: "/enquiry",
  },
  {
    label: "+ Customization",
    href: "/customization",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];


// ======================================================
// COLORS
// ======================================================

const SOLID_BG =
  "#fdfdf4";

const SOLID_FG =
  "#234D35";


// ======================================================
// FALLBACK COLLECTIONS (Used while API is loading or offline)
// ======================================================

const FALLBACK_COLLECTIONS = [
  {
    _id: "fb-1",
    name: "Kantha Bedcovers",
    slug: "kantha-bedcovers",
    image: "/images/category/1.png",
    children: [
      { _id: "fb-1-1", name: "Cotton Kantha Bedcovers", slug: "cotton-kantha-bedcovers" },
      { _id: "fb-1-2", name: "Silk Kantha Bedcovers", slug: "silk-kantha-bedcovers" },
      { _id: "fb-1-3", name: "Vintage Kantha Bedcovers", slug: "vintage-kantha-bedcovers" },
    ],
  },
  {
    _id: "fb-2",
    name: "Quilts",
    slug: "quilts",
    image: "/images/category/2.png",
    children: [
      { _id: "fb-2-1", name: "Jaipuri Razai", slug: "jaipuri-razai" },
      { _id: "fb-2-2", name: "Cotton Quilts", slug: "cotton-quilts" },
      { _id: "fb-2-3", name: "Reversible Quilts", slug: "reversible-quilts" },
    ],
  },
  {
    _id: "fb-3",
    name: "Bedsheets",
    slug: "bedsheets",
    image: "/images/category/3.png",
    children: [
      { _id: "fb-3-1", name: "Hand Block Printed Bedsheets", slug: "hand-block-percale-printed-bedsheet" },
      { _id: "fb-3-2", name: "Fitted Bedsheets", slug: "fitted-bedsheets" },
      { _id: "fb-3-3", name: "Flat Bedsheets", slug: "flat-bedsheets" },
    ],
  },
  {
    _id: "fb-4",
    name: "Jackets",
    slug: "jackets-bathrobes",
    image: "/images/category/4.png",
    children: [
      { _id: "fb-4-1", name: "Quilted Jackets", slug: "quilted-jackets" },
      { _id: "fb-4-2", name: "Cotton Bathrobes", slug: "cotton-bathrobes" },
    ],
  },
  {
    _id: "fb-5",
    name: "Bags & Pouches",
    slug: "bags-pouches",
    image: "/images/category/5.png",
    children: [
      { _id: "fb-5-1", name: "Tote Bags", slug: "tote-bags" },
      { _id: "fb-5-2", name: "Cosmetic Pouches", slug: "cosmetic-pouches" },
    ],
  },
  {
    _id: "fb-6",
    name: "Kaftans",
    slug: "kaftans",
    image: "/images/category/7.png",
    children: [
      { _id: "fb-6-1", name: "Short Kaftans", slug: "short-kaftans" },
      { _id: "fb-6-2", name: "Long Kaftans", slug: "long-kaftans" },
    ],
  },
  {
    _id: "fb-7",
    name: "Cushion Covers",
    slug: "cushion-covers",
    image: "/images/category/10.png",
    children: [
      { _id: "fb-7-1", name: "Embroidered Cushion Covers", slug: "embroidered-cushion-covers" },
      { _id: "fb-7-2", name: "Block Printed Cushion Covers", slug: "block-printed-cushion-covers" },
    ],
  },
  {
    _id: "fb-8",
    name: "Dohar",
    slug: "dohar",
    image: "/images/category/8.png",
    children: [
      { _id: "fb-8-1", name: "Single Dohar", slug: "single-dohar" },
      { _id: "fb-8-2", name: "Double Dohar", slug: "double-dohar" },
    ],
  },
  {
    _id: "fb-9",
    name: "Throws / Gudri",
    slug: "throws-gudri",
    image: "/images/category/9.png",
    children: [],
  },
];


// ======================================================
// HEADER
// ======================================================

export default function Header() {
  const pathname =
    usePathname();

  const router =
    useRouter();

  const isHome =
    pathname === "/";

  const [
    scrolled,
    setScrolled,
  ] = useState(false);

  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);

  const headerRef =
    useRef(null);

  const [
    headerHeight,
    setHeaderHeight,
  ] = useState(0);

  const {
    isAuthenticated,
  } = useAuth();

  const [
    cartCount,
    setCartCount,
  ] = useState(0);

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    results,
    setResults,
  ] = useState([]);

  const [
    showResults,
    setShowResults,
  ] = useState(false);

  const [
    wishlistCount,
    setWishlistCount,
  ] = useState(0);

  const isSolid =
    !isHome || scrolled;

  // ====================================================
  // COLLECTION HOVER & CATEGORY TREE STATES
  // ====================================================

  const [categoryTree, setCategoryTree] = useState(FALLBACK_COLLECTIONS);
  const [activeCategory, setActiveCategory] = useState(FALLBACK_COLLECTIONS[0] || null);
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(null);
  const collectionTimeoutRef = useRef(null);

  const handleCollectionEnter = () => {
    if (collectionTimeoutRef.current) {
      clearTimeout(collectionTimeoutRef.current);
      collectionTimeoutRef.current = null;
    }
    setIsCollectionOpen(true);
    if (!activeCategory && categoryTree.length > 0) {
      setActiveCategory(categoryTree[0]);
    }
  };

  const handleCollectionLeave = () => {
    collectionTimeoutRef.current = setTimeout(() => {
      setIsCollectionOpen(false);
    }, 180);
  };

  // ====================================================
  // CLOSE MENUS ON ROUTE CHANGE
  // ====================================================

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
    setIsCollectionOpen(false);
    setMobileCollectionOpen(false);
  }, [
    pathname,
  ]);

  // ====================================================
  // FETCH DYNAMIC CATEGORY TREE
  // ====================================================

  useEffect(() => {
    let mounted = true;

    const loadCategoryTree = async () => {
      try {
        const apiBase = (
          process.env.NEXT_PUBLIC_API_URL ||
          "http://localhost:5001/api/v1"
        ).replace(/\/$/, "");

        const res = await fetch(`${apiBase}/categories?tree=true`, {
          headers: {
            Accept: "application/json",
          },
        });

        if (!res.ok) {
          return;
        }

        const json = await res.json();
        const raw =
          json?.data?.categories ||
          json?.categories ||
          (Array.isArray(json?.data) ? json.data : []) ||
          [];

        const validParents = Array.isArray(raw)
          ? raw
              .filter((c) => c && !c.parent && c.isActive !== false)
              .sort(
                (a, b) =>
                  Number(a.sortOrder || 0) - Number(b.sortOrder || 0)
              )
          : [];

        if (mounted && validParents.length > 0) {
          setCategoryTree(validParents);
          setActiveCategory((prev) => {
            if (!prev) return validParents[0];
            const found = validParents.find(
              (p) => String(p._id) === String(prev._id) || p.slug === prev.slug
            );
            return found || validParents[0];
          });
        }
      } catch (err) {
        console.error("HEADER CATEGORY TREE FETCH ERROR:", err);
      }
    };

    loadCategoryTree();

    return () => {
      mounted = false;
      if (collectionTimeoutRef.current) {
        clearTimeout(collectionTimeoutRef.current);
      }
    };
  }, []);


  // ====================================================
  // HOME SCROLL
  // ====================================================

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const onScroll =
      () => {
        setScrolled(
          window.scrollY >
            10
        );
      };

    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );
    };
  }, [
    isHome,
  ]);


  // ====================================================
  // HEADER HEIGHT
  // ====================================================

  useEffect(() => {
    const updateHeight =
      () => {
        if (
          headerRef.current
        ) {
          setHeaderHeight(
            headerRef.current
              .offsetHeight
          );
        }
      };

    updateHeight();

    window.addEventListener(
      "resize",
      updateHeight
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateHeight
      );
    };
  }, [
    isSolid,
    menuOpen,
  ]);


  // ====================================================
  // CART COUNT
  // ====================================================

  // ====================================================
  // CART COUNT
  // ====================================================

  useEffect(() => {
    let mounted = true;

    const updateCartCount = async () => {
      try {
        const cart = await getCart();

        if (!mounted) {
          return;
        }

        /*
         * Only keep valid cart products.
         * Deleted / null / invalid products
         * should not appear in cart badge.
         */
        const validItems = Array.isArray(cart)
          ? cart.filter((item) => {
              const product = item?.product || item;

              return (
                product &&
                typeof product === "object" &&
                (product._id || product.slug)
              );
            })
          : [];

        /*
         * Count quantity only for valid products.
         */
        const total = validItems.reduce(
          (sum, item) => {
            return (
              sum +
              Number(item?.quantity || 0)
            );
          },
          0
        );

        setCartCount(total);
      } catch (error) {
        console.error(
          "HEADER CART COUNT ERROR:",
          error
        );

        if (mounted) {
          setCartCount(0);
        }
      }
    };

    // Initial cart count
    updateCartCount();

    // Update immediately whenever cart changes
    window.addEventListener(
      CART_EVENT,
      updateCartCount
    );

    /*
     * Re-check backend every 10 seconds.
     * If an admin deletes a product,
     * cart badge will automatically update.
     */
    const interval = setInterval(() => {
      updateCartCount();
    }, 10000);

    /*
     * Refresh when user comes back to the tab.
     */
    const handleFocus = () => {
      updateCartCount();
    };

    window.addEventListener(
      "focus",
      handleFocus
    );

    return () => {
      mounted = false;

      window.removeEventListener(
        CART_EVENT,
        updateCartCount
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );

      clearInterval(interval);
    };
  }, []);


   // ====================================================
  // WISHLIST COUNT
  // ====================================================

  useEffect(() => {
    let mounted = true;

    const updateWishlist = async () => {
      try {
        const items = await getWishlist();

        if (!mounted) {
          return;
        }

        /*
         * Only count valid products.
         * Deleted / null / invalid wishlist items
         * should NOT appear in the badge.
         */
        const validItems = Array.isArray(items)
          ? items.filter((product) => {
              return (
                product &&
                typeof product === "object" &&
                (product._id || product.slug)
              );
            })
          : [];

        /*
         * Remove duplicate products
         * before calculating the badge count.
         */
        const uniqueItems = validItems.filter(
          (product, index, array) => {
            const productKey =
              product._id?.toString() ||
              product.slug;

            return (
              array.findIndex((item) => {
                const itemKey =
                  item._id?.toString() ||
                  item.slug;

                return itemKey === productKey;
              }) === index
            );
          }
        );

        setWishlistCount(
          uniqueItems.length
        );
      } catch (error) {
        console.error(
          "HEADER WISHLIST COUNT ERROR:",
          error
        );

        if (mounted) {
          setWishlistCount(0);
        }
      }
    };

    // Initial count
    updateWishlist();

    // Update when wishlist changes
    window.addEventListener(
      WISHLIST_EVENT,
      updateWishlist
    );

    /*
     * Re-check periodically so if a product is
     * deleted from backend, the badge also clears.
     */
    const interval = setInterval(() => {
      updateWishlist();
    }, 10000);

    /*
     * Re-check when user returns to the tab.
     */
    const handleFocus = () => {
      updateWishlist();
    };

    window.addEventListener(
      "focus",
      handleFocus
    );

    return () => {
      mounted = false;

      window.removeEventListener(
        WISHLIST_EVENT,
        updateWishlist
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );

      clearInterval(interval);
    };
  }, []);


  // ====================================================
  // SEARCH
  // ====================================================

  useEffect(() => {
    if (
      !search.trim()
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      setShowResults(false);

      return;
    }

    const timer =
      setTimeout(
        async () => {
          try {
            const apiBase =
              (
                process.env
                  .NEXT_PUBLIC_API_URL ||
                "http://localhost:5001/api/v1"
              ).replace(
                /\/$/,
                ""
              );

            const res =
              await fetch(
                `${apiBase}/products?search=${encodeURIComponent(
                  search
                )}`,
                {
                  headers: {
                    Accept:
                      "application/json",
                  },
                }
              );

            if (!res.ok) {
              setResults([]);
              setShowResults(
                true
              );

              return;
            }

            const data =
              await res.json();

            setResults(
              data?.data
                ?.products ||
                []
            );

            setShowResults(
              true
            );
          } catch (
            error
          ) {
            console.error(
              "HEADER SEARCH ERROR:",
              error
            );

            setResults([]);
            setShowResults(
              false
            );
          }
        },
        300
      );

    return () =>
      clearTimeout(
        timer
      );
  }, [
    search,
  ]);


  // ====================================================
  // ACTIVE LINK
  // ====================================================

  const isActiveLink =
    (href) => {
      if (
        href === "/"
      ) {
        return (
          pathname ===
          "/"
        );
      }

      return pathname.startsWith(
        href
      );
    };


  // ====================================================
  // ICON CLASS
  // ====================================================

  const iconClass =
    isSolid
      ? "text-[#234D35] hover:text-[#173A27] transition-colors"
      : "text-white/80 hover:text-white transition-colors";


  // ====================================================
  // ACCOUNT
  // ====================================================

  const goToAccount =
    () => {
      if (
        !isAuthenticated
      ) {
        router.push(
          "/login?redirect=/profile"
        );

        return;
      }

      router.push(
        "/profile"
      );
    };


  // ====================================================
  // WISHLIST
  // ====================================================

  const goToWishlist =
    () => {
      if (
        !isAuthenticated
      ) {
        router.push(
          "/login?redirect=/saved"
        );

        return;
      }

      router.push(
        "/saved"
      );
    };


  // ====================================================
  // CART
  // ====================================================

  const goToCart =
    () => {
      if (
        !isAuthenticated
      ) {
        router.push(
          "/login?redirect=/cart"
        );

        return;
      }

      router.push(
        "/cart"
      );
    };


  // ====================================================
  // NAV LINK CLASS
  // ====================================================

  const navLinkClass =
    (href) => {
      const active =
        isActiveLink(
          href
        );

      const base =
        "text-[18px] font-semibold tracking-normal uppercase transition-colors duration-300 whitespace-nowrap border-b pb-0.5 font-['Poppins']";

      if (
        isSolid
      ) {
        return `${base} ${
          active
            ? "text-[#234D35] border-[#234D35]"
            : "text-[#234D35] border-transparent hover:border-[#234D35]/50"
        }`;
      }

      return `${base} ${
        active
          ? "text-white border-white"
          : "text-white border-transparent hover:text-white/70"
      }`;
    };


  return (
    <>
      <header
        ref={headerRef}
        className={`w-full top-0 left-0 z-50 transition-all duration-300 ${
          isSolid
            ? "fixed shadow-sm"
            : "absolute"
        }`}
        style={{
          backgroundColor:
            isSolid
              ? SOLID_BG
              : "transparent",
        }}
      >

        {/* ==================================================
            TOP BAR
        ================================================== */}

        <div
          className={`w-full px-4 sm:px-6 lg:px-10 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-300 ${
            isSolid
              ? ""
              : "bg-black/20 backdrop-blur-[2px]"
          }`}
        >

          {/* LEFT — SEARCH */}

          <div
            className={`flex items-center transition-colors duration-300 w-auto lg:w-[220px] ${
              isSolid
                ? "lg:border-b lg:border-[#8a9071]"
                : "lg:border-b lg:border-white/50"
            }`}
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke={
                isSolid
                  ? SOLID_FG
                  : "white"
              }
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 opacity-80"
            >
              <circle
                cx="11"
                cy="11"
                r="8"
              />

              <path d="m21 21-4.35-4.35" />
            </svg>

            <div className="relative w-full">

              <input
                type="text"
                placeholder="SEARCH"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target
                      .value
                  )
                }
                onFocus={() =>
                  setShowResults(
                    true
                  )
                }
                onBlur={() => {
                  setTimeout(
                    () =>
                      setShowResults(
                        false
                      ),
                    200
                  );
                }}
                className={`hidden lg:block bg-transparent text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.22em] uppercase outline-none w-full font-light transition-colors duration-300 ${
                  isSolid
                    ? "text-[#8a9071] placeholder-[#8a9071]/60"
                    : "text-white placeholder-white/70"
                }`}
              />

              {showResults && (
                <div className="absolute left-0 top-full mt-2 w-[380px] bg-white border border-gray-200 shadow-lg rounded-md max-h-[420px] overflow-y-auto z-[9999]">

                  {results.length >
                  0 ? (
                    results.map(
                      (
                        product
                      ) => (
                        <Link
                          key={
                            product._id
                          }
                          href={`/products/${product.slug}`}
                          onClick={() => {
                            setSearch(
                              ""
                            );

                            setShowResults(
                              false
                            );
                          }}
                          className="flex items-center gap-3 p-3 hover:bg-gray-100 transition"
                        >
                          <img
                            src={
                              product.mainImage
                            }
                            alt={
                              product.name
                            }
                            className="w-14 h-14 object-cover rounded"
                          />

                          <div className="flex-1">

                            <p className="text-sm font-medium text-gray-800 line-clamp-2">
                              {
                                product.name
                              }
                            </p>

                            <p className="text-xs text-[#8a9071] font-semibold mt-1">
                              ₹
                              {
                                product.price
                              }
                            </p>

                          </div>
                        </Link>
                      )
                    )
                  ) : (
                    search.trim() !==
                      "" && (
                      <div className="p-4 text-sm text-gray-500 text-center">
                        No products found
                      </div>
                    )
                  )}

                </div>
              )}

            </div>

          </div>


          {/* ==================================================
              CENTER — LOGO
          ================================================== */}

          <Link
            href="/"
            aria-label="Nikita Home Furnishings"
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 sm:gap-2.5 lg:gap-3 whitespace-nowrap"
          >
            <img
              src="/images/logo3.png"
              alt="Nikita Home Furnishings"
              className={`object-contain shrink-0 transition-all duration-300 w-[40px] h-[40px] sm:w-[40px] sm:h-[40px] lg:w-[48px] lg:h-[48px] ${
                isSolid
                  ? "header-logo-solid"
                  : ""
              }`}
            />

            <span
        className={`text-[12px] sm:text-[16px] lg:text-[22px] font-bold tracking-[0.08em] sm:tracking-[0.1em] uppercase transition-colors duration-300 ${
  isSolid
    ? "text-[#234D35]"
    : "text-white"
}`}
style={{
  fontFamily:
    '"Times New Roman", Times, serif',
  fontWeight: 700,
}}>
              NIKITA HOME FURNISHINGS
            </span>
          </Link>


          {/* ==================================================
              RIGHT — ACCOUNT / WISHLIST / CART / MENU
          ================================================== */}

          <div className="flex items-center gap-3 sm:gap-5">

            {/* ACCOUNT */}

            <button
              aria-label="Account"
              className={`hidden sm:block ${iconClass}`}
              onClick={
                goToAccount
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />

                <circle
                  cx="12"
                  cy="7"
                  r="4"
                />
              </svg>
            </button>


            {/* WISHLIST */}

            <button
              aria-label="Wishlist"
              className={`hidden sm:block ${iconClass} relative`}
              onClick={
                goToWishlist
              }
            >
              {wishlistCount >
                0 && (
                <span
                  style={{
                    position:
                      "absolute",
                    top: "-8px",
                    right: "-8px",
                    width:
                      "18px",
                    height:
                      "18px",
                    borderRadius:
                      "50%",
                    background:
                      "#8A8D67",
                    color:
                      "#fff",
                    fontSize:
                      "10px",
                    fontWeight:
                      "700",
                    display:
                      "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                  }}
                >
                  {
                    wishlistCount
                  }
                </span>
              )}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>


            {/* CART */}

            <button
              aria-label="Cart"
              className={`${iconClass} relative`}
              onClick={
                goToCart
              }
            >
              {cartCount >
                0 && (
                <span
                  style={{
                    position:
                      "absolute",
                    top: "-8px",
                    right: "-8px",
                    width:
                      "18px",
                    height:
                      "18px",
                    borderRadius:
                      "50%",
                    background:
                      "#8A8D67",
                    color:
                      "#fff",
                    fontSize:
                      "10px",
                    fontWeight:
                      "700",
                    display:
                      "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                  }}
                >
                  {
                    cartCount
                  }
                </span>
              )}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />

                <line
                  x1="3"
                  y1="6"
                  x2="21"
                  y2="6"
                />

                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </button>


            {/* HAMBURGER */}

            <button
              className={`lg:hidden ml-1 transition-colors ${iconClass}`}
              onClick={() =>
                setMenuOpen(
                  !menuOpen
                )
              }
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {menuOpen ? (
                  <>
                    <line
                      x1="18"
                      y1="6"
                      x2="6"
                      y2="18"
                    />

                    <line
                      x1="6"
                      y1="6"
                      x2="18"
                      y2="18"
                    />
                  </>
                ) : (
                  <>
                    <line
                      x1="3"
                      y1="6"
                      x2="21"
                      y2="6"
                    />

                    <line
                      x1="3"
                      y1="12"
                      x2="21"
                      y2="12"
                    />

                    <line
                      x1="3"
                      y1="18"
                      x2="21"
                      y2="18"
                    />
                  </>
                )}
              </svg>
            </button>

          </div>

        </div>


        {/* ==================================================
            DESKTOP NAV
        ================================================== */}

        <nav
          className={`hidden lg:flex w-full items-center justify-center gap-6 xl:gap-8 py-3 px-10 transition-all duration-300 relative ${
            isSolid
              ? ""
              : "bg-black/20 backdrop-blur-[2px]"
          }`}
        >
          {navLinks.map((link) => {
            if (link.label === "Collection") {
              return (
                <div
                  key={link.href}
                  className="relative flex items-center"
                  onMouseEnter={handleCollectionEnter}
                  onMouseLeave={handleCollectionLeave}
                >
                  <Link
                    href={link.href}
                    className={`${navLinkClass(link.href)} flex items-center gap-1.5`}
                    onClick={() => setIsCollectionOpen(false)}
                  >
                    {link.label}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-200 opacity-80 ${
                        isCollectionOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(link.href)}
              >
                {link.label}
              </Link>
            );
          })}

          {/* ==================================================
              COLLECTION HOVER MEGA DROPDOWN (DYNAMIC CATEGORY + SUBCATEGORY)
          ================================================== */}
          {isCollectionOpen && categoryTree.length > 0 && (
            <div
              className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 w-[880px] max-w-[calc(100vw-48px)] animate-in fade-in duration-200"
              onMouseEnter={handleCollectionEnter}
              onMouseLeave={handleCollectionLeave}
            >
              <div className="bg-[#fdfdf4] text-[#234D35] rounded-2xl shadow-[0_24px_50px_-12px_rgba(23,58,39,0.22)] border border-[#234D35]/15 overflow-hidden flex flex-col transition-all duration-200">
                {/* Header bar */}
                <div className="px-6 py-3 bg-[#f6f8ec] border-b border-[#234D35]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8a9071]" />
                    <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8a9071] font-['Mona_Sans',var(--font-inter),sans-serif]">
                      Collections Catalog
                    </span>
                  </div>
                  <Link
                    href="/collection"
                    onClick={() => setIsCollectionOpen(false)}
                    className="text-[12px] font-medium tracking-wider text-[#234D35] hover:text-[#8a9071] flex items-center gap-1.5 transition-colors group font-['Mona_Sans',var(--font-inter),sans-serif]"
                  >
                    <span className="border-b border-[#234D35]/25 group-hover:border-[#8a9071]">View All Collections</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                </div>

                {/* Two Columns Body: Categories on left, Subcategories on right */}
                <div className="flex min-h-[360px] max-h-[470px]">
                  {/* Left Column: Categories List */}
                  <div className="w-[280px] shrink-0 border-r border-[#234D35]/10 p-3 overflow-y-auto bg-[#faf8f5]/80">
                    <div className="text-[10px] font-semibold text-[#8a9071] uppercase tracking-[0.2em] px-3 pb-2 pt-1 font-['Mona_Sans',var(--font-inter),sans-serif]">
                      Categories ({categoryTree.length})
                    </div>
                    <div className="flex flex-col gap-1">
                      {categoryTree.map((cat) => {
                        const isCatActive =
                          activeCategory?._id === cat._id ||
                          activeCategory?.slug === cat.slug;
                        const subCount = cat.children?.length || 0;

                        return (
                          <Link
                            key={cat._id || cat.slug}
                            href={`/${cat.slug}`}
                            onMouseEnter={() => setActiveCategory(cat)}
                            onClick={() => setIsCollectionOpen(false)}
                            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-150 cursor-pointer text-[14px] tracking-[0.06em] uppercase font-['Tobias',var(--font-cormorant),Georgia,serif] ${
                              isCatActive
                                ? "bg-[#234D35] text-[#fdfdf4] shadow-sm font-medium"
                                : "text-[#234D35]/85 hover:text-[#234D35] hover:bg-[#234D35]/8"
                            }`}
                          >
                            <span className="truncate pr-2">{cat.name}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {subCount > 0 && (
                                <span
                                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full font-['Mona_Sans',var(--font-inter),sans-serif] ${
                                    isCatActive
                                      ? "bg-white/20 text-[#fdfdf4]"
                                      : "bg-[#234D35]/10 text-[#8a9071]"
                                  }`}
                                >
                                  {subCount}
                                </span>
                              )}
                              <svg
                                className={`w-3.5 h-3.5 transition-transform ${
                                  isCatActive
                                    ? "text-[#fdfdf4] translate-x-0.5"
                                    : "text-[#8a9071]"
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="m9 5 7 7-7 7"
                                />
                              </svg>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Subcategories & Info */}
                  <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto bg-white/60">
                    {activeCategory ? (
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          {/* Active Category Header */}
                          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#234D35]/10">
                            <div>
                              <h4 className="text-[20px] font-normal text-[#234D35] tracking-wide uppercase font-['Tobias',var(--font-cormorant),Georgia,serif]">
                                {activeCategory.name}
                              </h4>
                              <p className="text-[11px] text-[#8a9071] mt-0.5 font-medium tracking-wider uppercase font-['Mona_Sans',var(--font-inter),sans-serif]">
                                {activeCategory.children &&
                                activeCategory.children.length > 0
                                  ? `${activeCategory.children.length} subcategories available`
                                  : "Curated handcrafted pieces"}
                              </p>
                            </div>
                            <Link
                              href={`/${activeCategory.slug}`}
                              onClick={() => setIsCollectionOpen(false)}
                              className="text-[11px] font-semibold text-[#234D35] hover:text-[#8a9071] transition-colors flex items-center gap-1 uppercase tracking-[0.16em] group font-['Mona_Sans',var(--font-inter),sans-serif]"
                            >
                              <span className="border-b border-[#234D35]/25 group-hover:border-[#8a9071]">
                                Explore All {activeCategory.name}
                              </span>
                              <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                          </div>

                          {/* Subcategories grid */}
                          {activeCategory.children &&
                          activeCategory.children.length > 0 ? (
                            <div className="grid grid-cols-2 gap-2.5">
                              {activeCategory.children.map((sub) => (
                                <Link
                                  key={sub._id || sub.slug}
                                  href={`/${sub.slug}`}
                                  onClick={() => setIsCollectionOpen(false)}
                                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f5] hover:bg-[#234D35] border border-[#234D35]/10 hover:border-[#234D35] transition-all duration-200 group shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    {sub.image ? (
                                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#234D35]/15 bg-[#ecefdd]">
                                        <img
                                          src={sub.image}
                                          alt={sub.name}
                                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                      </div>
                                    ) : (
                                      <div className="w-7 h-7 rounded-lg bg-[#234D35]/8 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
                                        <svg
                                          className="w-3.5 h-3.5 text-[#234D35] group-hover:text-[#fdfdf4] transition-colors"
                                          viewBox="0 0 24 24"
                                          fill="currentColor"
                                        >
                                          <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                                        </svg>
                                      </div>
                                    )}
                                    <span className="text-[13px] font-medium text-[#2c2c2c] group-hover:text-[#fdfdf4] transition-colors truncate font-['Mona_Sans',var(--font-inter),sans-serif]">
                                      {sub.name}
                                    </span>
                                  </div>
                                  <svg
                                    className="w-3.5 h-3.5 text-[#8a9071] group-hover:text-[#fdfdf4] group-hover:translate-x-1 transition-all shrink-0 ml-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="m9 5 7 7-7 7"
                                    />
                                  </svg>
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <div className="py-10 flex flex-col items-center justify-center text-center px-4">
                              <p className="text-[14px] text-gray-600 mb-3 font-normal font-['Mona_Sans',var(--font-inter),sans-serif]">
                                Discover our premium handcrafted {activeCategory.name} products.
                              </p>
                              <Link
                                href={`/${activeCategory.slug}`}
                                onClick={() => setIsCollectionOpen(false)}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#234D35] text-[#fdfdf4] text-[11px] font-semibold uppercase tracking-wider hover:bg-[#173A27] transition-colors shadow-sm font-['Mona_Sans',var(--font-inter),sans-serif]"
                              >
                                <span>Browse Products</span>
                                <span>→</span>
                              </Link>
                            </div>
                          )}
                        </div>

                        {/* Bottom Feature Card if category has image */}
                        {activeCategory.image && (
                          <div className="mt-4 pt-3.5 border-t border-[#234D35]/10">
                            <Link
                              href={`/${activeCategory.slug}`}
                              onClick={() => setIsCollectionOpen(false)}
                              className="p-3 rounded-xl bg-gradient-to-r from-[#f4f2ea] to-[#faf8f5] border border-[#234D35]/12 hover:border-[#234D35]/30 transition-all duration-200 flex items-center justify-between group shadow-xs"
                            >
                              <div className="flex items-center gap-3.5">
                                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#234D35]/15 bg-[#ecefdd]">
                                  <img
                                    src={activeCategory.image}
                                    alt={activeCategory.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                                <div>
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a9071] font-['Mona_Sans',var(--font-inter),sans-serif] block">
                                    Featured Collection
                                  </span>
                                  <h5 className="text-[15px] font-normal text-[#234D35] uppercase font-['Tobias',var(--font-cormorant),Georgia,serif] tracking-wide mt-0.5">
                                    {activeCategory.name}
                                  </h5>
                                </div>
                              </div>
                              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#234D35] text-[#fdfdf4] text-[11px] font-semibold tracking-wider uppercase group-hover:bg-[#173A27] transition-colors shadow-xs font-['Mona_Sans',var(--font-inter),sans-serif]">
                                <span>Shop Now</span>
                                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                              </div>
                            </Link>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full text-sm text-gray-500 font-['Mona_Sans',var(--font-inter),sans-serif]">
                        Hover over a category on the left to see subcategories.
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer bar */}
                <div className="px-6 py-2.5 bg-[#f6f8ec] border-t border-[#234D35]/10 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#8a9071] font-medium tracking-wider uppercase font-['Mona_Sans',var(--font-inter),sans-serif]">
                    Handcrafted Luxury • Jaipur Heritage • Pure Cotton & Natural Fabrics
                  </span>
                  <Link
                    href="/collection"
                    onClick={() => setIsCollectionOpen(false)}
                    className="text-[12px] font-semibold tracking-wider uppercase text-[#234D35] hover:text-[#8a9071] transition-colors flex items-center gap-1 group font-['Mona_Sans',var(--font-inter),sans-serif]"
                  >
                    <span className="border-b border-[#234D35]/25 group-hover:border-[#8a9071]">Explore Entire Catalog</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>


        {/* ==================================================
            MOBILE MENU
        ================================================== */}

        {menuOpen && (
          <div
            className={`lg:hidden px-6 py-6 flex flex-col gap-4 transition-colors duration-300 ${
              isSolid
                ? "bg-[#fdfdf4] border-t border-[#8a9071]/20"
                : "bg-black/80 backdrop-blur-md"
            }`}
          >

            {/* ACCOUNT + WISHLIST */}

            <div className="flex items-center gap-5 pb-3 border-b border-current/10 sm:hidden">

              {/* ACCOUNT */}

              <button
                aria-label="Account"
                className={
                  iconClass
                }
                onClick={() => {
                  setMenuOpen(
                    false
                  );

                  goToAccount();
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />

                  <circle
                    cx="12"
                    cy="7"
                    r="4"
                  />
                </svg>
              </button>


              {/* WISHLIST */}

              <button
                aria-label="Wishlist"
                className={`${iconClass} relative`}
                onClick={() => {
                  setMenuOpen(
                    false
                  );

                  goToWishlist();
                }}
              >
                {wishlistCount >
                  0 && (
                  <span
                    style={{
                      position:
                        "absolute",
                      top: "-8px",
                      right: "-8px",
                      width:
                        "18px",
                      height:
                        "18px",
                      borderRadius:
                        "50%",
                      background:
                        "#8A8D67",
                      color:
                        "#fff",
                      fontSize:
                        "10px",
                      fontWeight:
                        "700",
                      display:
                        "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                    }}
                  >
                    {
                      wishlistCount
                    }
                  </span>
                )}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>

            </div>


            {/* NAV LINKS */}

            {navLinks.map((link) => {
              if (link.label === "Collection") {
                return (
                  <div key={link.href} className="flex flex-col border-b border-current/10 pb-2">
                    <div className="flex items-center justify-between py-1">
                      <Link
                        href={link.href}
                        className={`text-[14px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                          isSolid
                            ? isActiveLink(link.href)
                              ? "text-[#8a9071] border-b border-[#8a9071] pb-1 w-fit"
                              : "text-[#8a9071] hover:text-[#6f7459]"
                            : "text-white hover:text-white/70"
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                      </Link>

                      <button
                        type="button"
                        aria-label="Toggle Collections"
                        onClick={() => setMobileCollectionOpen((prev) => !prev)}
                        className={`p-1.5 transition-colors ${
                          isSolid ? "text-[#8a9071]" : "text-white"
                        }`}
                      >
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileCollectionOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m19 9-7 7-7-7"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Mobile Collections & Subcategories Accordion */}
                    {mobileCollectionOpen && categoryTree.length > 0 && (
                      <div className={`mt-2 pl-3 flex flex-col gap-2 border-l-2 ${
                        isSolid ? "border-[#8a9071]/30" : "border-white/30"
                      }`}>
                        {categoryTree.map((cat) => (
                          <div key={cat._id || cat.slug} className="flex flex-col">
                            <div className="flex items-center justify-between py-1">
                              <Link
                                href={`/${cat.slug}`}
                                onClick={() => setMenuOpen(false)}
                                className={`text-[13px] font-medium tracking-wide uppercase ${
                                  isSolid
                                    ? "text-[#234D35] hover:text-[#8a9071]"
                                    : "text-white/90 hover:text-white"
                                }`}
                              >
                                {cat.name}
                              </Link>

                              {cat.children && cat.children.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileCatOpen((prev) =>
                                      prev === (cat._id || cat.slug) ? null : (cat._id || cat.slug)
                                    )
                                  }
                                  className={`p-1 ${
                                    isSolid ? "text-[#8a9071]" : "text-white/80"
                                  }`}
                                >
                                  <svg
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                      mobileCatOpen === (cat._id || cat.slug) ? "rotate-180" : ""
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="m19 9-7 7-7-7"
                                    />
                                  </svg>
                                </button>
                              )}
                            </div>

                            {/* Subcategories */}
                            {mobileCatOpen === (cat._id || cat.slug) &&
                              cat.children &&
                              cat.children.length > 0 && (
                                <div className="pl-3 py-1 flex flex-col gap-1.5 border-l border-current/20">
                                  {cat.children.map((sub) => (
                                    <Link
                                      key={sub._id || sub.slug}
                                      href={`/${sub.slug}`}
                                      onClick={() => setMenuOpen(false)}
                                      className={`text-[12px] py-0.5 tracking-normal ${
                                        isSolid
                                          ? "text-gray-600 hover:text-[#234D35]"
                                          : "text-white/70 hover:text-white"
                                      }`}
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                          </div>
                        ))}

                        <Link
                          href="/collection"
                          onClick={() => setMenuOpen(false)}
                          className={`text-[12px] font-bold uppercase tracking-wider py-1.5 ${
                            isSolid ? "text-[#234D35] underline" : "text-white underline"
                          }`}
                        >
                          View All Collections →
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[14px] tracking-[0.15em] uppercase font-semibold transition-colors ${
                    isSolid
                      ? isActiveLink(link.href)
                        ? "text-[#8a9071] border-b border-[#8a9071] pb-1 w-fit"
                        : "text-[#8a9071] hover:text-[#6f7459]"
                      : "text-white hover:text-white/70"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}

          </div>
        )}

      </header>
    </>
  );
}