"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryTree, getAllCategories } from "@/lib/api";

const FALLBACK_CATEGORIES = [
  {
    _id: "fb-1",
    name: "Kantha Bedcovers",
    slug: "kantha-bedcovers",
    image: "/images/category/1.png",
    sortOrder: 1,
    children: [
      { _id: "fb-1-1", name: "Cotton Kantha Bedcovers", slug: "cotton-kantha-bedcovers" },
      { _id: "fb-1-2", name: "Silk Kantha Bedcovers", slug: "silk-kantha-bedcovers" },
    ],
  },
  {
    _id: "fb-2",
    name: "Quilts",
    slug: "quilts",
    image: "/images/category/2.png",
    sortOrder: 2,
    children: [
      { _id: "fb-2-1", name: "Jaipuri Razai", slug: "jaipuri-razai" },
      { _id: "fb-2-2", name: "Cotton Quilts", slug: "cotton-quilts" },
    ],
  },
  {
    _id: "fb-3",
    name: "Bedsheets",
    slug: "bedsheets",
    image: "/images/category/3.png",
    sortOrder: 3,
    children: [
      { _id: "fb-3-1", name: "Percale Printed Bedsheets", slug: "hand-block-percale-printed-bedsheet" },
      { _id: "fb-3-2", name: "Fitted Bedsheets", slug: "fitted-bedsheets" },
    ],
  },
  {
    _id: "fb-4",
    name: "Jackets",
    slug: "jackets-bathrobes",
    image: "/images/category/4.png",
    sortOrder: 4,
    children: [],
  },
  {
    _id: "fb-5",
    name: "Bags & Pouches",
    slug: "bags-pouches",
    image: "/images/category/5.png",
    sortOrder: 5,
    children: [],
  },
  {
    _id: "fb-6",
    name: "Scarves",
    slug: "scarves",
    image: "/images/category/6.png",
    sortOrder: 6,
    children: [],
  },
  {
    _id: "fb-7",
    name: "Kaftans",
    slug: "kaftans",
    image: "/images/category/7.png",
    sortOrder: 7,
    children: [],
  },
  {
    _id: "fb-8",
    name: "Dohar",
    slug: "dohar",
    image: "/images/category/8.png",
    sortOrder: 8,
    children: [],
  },
  {
    _id: "fb-9",
    name: "Throws / Gudri",
    slug: "throws-gudri",
    image: "/images/category/9.png",
    sortOrder: 9,
    children: [],
  },
  {
    _id: "fb-10",
    name: "Cushion Covers",
    slug: "cushion-covers",
    image: "/images/category/10.png",
    sortOrder: 10,
    children: [],
  },
  {
    _id: "fb-11",
    name: "Rugs & Dhurries",
    slug: "rugs-dhurries",
    image: "/images/category/11.png",
    sortOrder: 11,
    children: [],
  },
  {
    _id: "fb-12",
    name: "Table Covers & Runners",
    slug: "table-covers-runners",
    image: "/images/category/12.png",
    sortOrder: 12,
    children: [],
  },
];

export default function CollectionGrid({
  categories: initialCategories = [],
}) {
  const [categories, setCategories] = useState(
    Array.isArray(initialCategories) && initialCategories.length > 0
      ? initialCategories
      : []
  );

  const [loading, setLoading] = useState(
    !Array.isArray(initialCategories) || initialCategories.length === 0
  );

  useEffect(() => {
    if (Array.isArray(initialCategories) && initialCategories.length > 0) {
      return;
    }

    let mounted = true;

    async function loadClientCategories() {
      try {
        let data = await getCategoryTree();
        if (!Array.isArray(data) || data.length === 0) {
          data = await getAllCategories();
        }

        const valid = (Array.isArray(data) ? data : [])
          .filter((c) => c && !c.parent && c.isActive !== false)
          .sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0));

        if (mounted) {
          if (valid.length > 0) {
            setCategories(valid);
          } else {
            setCategories(FALLBACK_CATEGORIES);
          }
        }
      } catch (err) {
        console.error("Client collection categories error:", err);
        if (mounted) {
          setCategories(FALLBACK_CATEGORIES);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadClientCategories();

    return () => {
      mounted = false;
    };
  }, [initialCategories]);

  const displayCategories =
    categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  if (loading && categories.length === 0) {
    return (
      <div className="col-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="col-card">
            <div className="col-img-wrap animate-pulse" style={{ background: "#e8e9da" }} />
            <div className="col-card-meta">
              <span className="col-serial">•</span>
              <div style={{ height: "20px", width: "120px", background: "#e8e9da", borderRadius: "4px" }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="col-grid">
      {displayCategories.map(
        (category, index) => {
          const children =
            Array.isArray(
              category.children
            )
              ? category.children
              : [];

          const catName = category.name || category.title || "Category";

          return (
            <Link
              key={
                category._id || category.slug || index
              }
              href={`/${category.slug}`}
              className="col-card-link"
            >
              <div className="col-card">
                <div className="col-img-wrap">
                  <Image
                    src={
                      category.image ||
                      category.thumbnail ||
                      category.banner ||
                      `/images/category/${
                        (index %
                          12) +
                        1
                      }.png`
                    }
                    alt={
                      catName
                    }
                    fill
                    sizes="
                      (max-width: 480px) 50vw,
                      (max-width: 768px) 50vw,
                      25vw
                    "
                    style={{
                      objectFit:
                        "cover",
                    }}
                  />
                </div>

                <div className="col-card-meta">
                  <span className="col-serial">
                    {category.sortOrder || index + 1}
                  </span>

                  <h3 className="col-cat-name">
                    {
                      catName
                    }{" "}
                    →
                  </h3>
                </div>

                {children.length >
                  0 && (
                  <p className="col-sub-count">
                    {children.length}{" "}
                    Subcategor
                    {children.length ===
                    1
                      ? "y"
                      : "ies"}
                  </p>
                )}

                {category.description && (
                  <p className="col-cat-desc">
                    {
                      category.description
                    }
                  </p>
                )}
              </div>
            </Link>
          );
        }
      )}

      <style jsx>{`
        /* ==================================================
           MAIN CATEGORY GRID
        ================================================== */

        .col-grid {
          display: grid;

          /* DESKTOP = 4 CARDS IN ONE ROW */
          grid-template-columns: repeat(
            4,
            minmax(0, 1fr)
          );

          gap: 48px 24px;

          padding: 0 40px 80px;

          max-width: 1400px;

          margin: 0 auto;

          box-sizing: border-box;
        }

        /* ==================================================
           CARD LINK
        ================================================== */

        .col-card-link {
          text-decoration: none;
          display: block;
          min-width: 0;
        }

        /* ==================================================
           CARD
        ================================================== */

        .col-card {
          text-align: center;
          cursor: pointer;
          min-width: 0;
        }

        /* ==================================================
           CATEGORY IMAGE
        ================================================== */

        .col-img-wrap {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
          background: #e8e9da;
        }

        /* ==================================================
           CATEGORY NAME
        ================================================== */

        .col-cat-name {
          margin: 0;

          font-family:
            "Mona Sans",
            sans-serif;

          font-size: 22px;

          font-weight: 500;

          color: #000000;

          line-height: 1.4;

          transition:
            color 0.2s ease;
        }

        .col-card:hover
          .col-cat-name {
          color: #636649;
        }

        /* ==================================================
           META
        ================================================== */

        .col-card-meta {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 9px;

          margin-top: 18px;

          min-width: 0;
        }

        /* ==================================================
           SERIAL
        ================================================== */

        .col-serial {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          width: 22px;
          height: 22px;

          flex-shrink: 0;

          border-radius: 50%;

          background: #ecefdd;

          color: #000000;

          font-family:
            "Mona Sans",
            sans-serif;

          font-size: 11px;

          font-weight: 700;
        }

        /* ==================================================
           SUBCATEGORY COUNT
        ================================================== */

        .col-sub-count {
          font-family:
            "Mona Sans",
            sans-serif;

          font-size: 13px;

          color: #000000;

          margin:
            8px 0 0;

          text-transform:
            uppercase;

          letter-spacing:
            0.05em;

          line-height:
            1.4;
        }

        /* ==================================================
           DESCRIPTION
        ================================================== */

        .col-cat-desc {
          font-family:
            "Mona Sans",
            sans-serif;

          font-size: 14px;

          color: #000000;

          margin:
            7px 0 0;

          line-height: 1.6;

          overflow: hidden;

          text-overflow: ellipsis;

          display: -webkit-box;

          -webkit-line-clamp: 2;

          -webkit-box-orient: vertical;
        }

        /* ==================================================
           TABLET
        ================================================== */

        @media (max-width: 1024px) {
          .col-grid {
            /*
             * Keep 4 columns on larger tablets /
             * smaller desktop screens.
             */
            grid-template-columns: repeat(
              4,
              minmax(0, 1fr)
            );

            gap:
              32px 16px;

            padding:
              0 30px 70px;
          }

          .col-img-wrap {
            height:
              250px;
          }

          .col-cat-name {
            font-size:
              19px;
          }

          .col-card-meta {
            gap:
              7px;

            margin-top:
              14px;
          }
        }

        /* ==================================================
           MOBILE
        ================================================== */

        @media (max-width: 768px) {
          .col-grid {
            /*
             * MOBILE = 2 CARDS IN ONE ROW
             */
            grid-template-columns: repeat(
              2,
              minmax(0, 1fr)
            );

            gap:
              20px;

            padding:
              0 20px 60px;

            max-width:
              100%;
          }

          .col-img-wrap {
            height:
              200px;
          }

          .col-cat-name {
            font-size:
              16px;

            line-height:
              1.35;
          }

          .col-card-meta {
            margin-top:
              12px;

            gap:
              6px;
          }

          .col-sub-count {
            font-size:
              10px;

            line-height:
              1.35;
          }

          .col-cat-desc {
            font-size:
              12px;
          }
        }

        /* ==================================================
           SMALL MOBILE
        ================================================== */

        @media (max-width: 480px) {
          .col-grid {
            grid-template-columns: repeat(
              2,
              minmax(0, 1fr)
            );

            gap:
              16px;

            padding:
              0 16px 48px;
          }

          .col-img-wrap {
            height:
              160px;
          }

          .col-cat-name {
            font-size:
              14px;

            line-height:
              1.35;
          }

          .col-serial {
            width:
              19px;

            height:
              19px;

            font-size:
              9px;
          }

          .col-card-meta {
            gap:
              5px;

            margin-top:
              10px;
          }

          .col-sub-count {
            font-size:
              9px;
          }

          .col-cat-desc {
            font-size:
              11px;

            line-height:
              1.5;
          }
        }
      `}</style>
    </div>
  );
}