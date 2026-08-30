// app/products/page.js - High-Performance SaaS Inventory & Products Management
"use client";

import React, { useState, useEffect, useRef } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";

// Reusable Image Component with Graceful Fallback
function ProductImageWithFallback({ src, alt, className = "", style = {} }) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (hasError || !src) {
    return (
      <div className={`img-fallback-container ${className}`} style={style}>
        <Icons.Package size={28} color="#64748B" />
        <span className="fallback-caption">Image unavailable</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || "Product"}
      className={className}
      style={style}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}

export default function ProductsPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [stockFilter, setStockFilter] = useState("ALL"); // ALL, IN_STOCK, LOW_STOCK, OUT_OF_STOCK
  const [viewMode, setViewMode] = useState("CARDS"); // CARDS | TABLE
  
  // Modals State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [detailsModalProduct, setDetailsModalProduct] = useState(null);
  const [barcodePrintModalProduct, setBarcodePrintModalProduct] = useState(null);
  const [barcodeLabelCount, setBarcodeLabelCount] = useState(12);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    barcode: "",
    category: "cat_staples",
    brand: "",
    description: "",
    image: "",
    purchasePrice: 0,
    sellingPrice: 0,
    mrp: 0,
    taxRate: 5,
    stock: 0,
    minStock: 10,
    reorderQuantity: 30,
    unit: "pcs",
    supplierId: "",
    location: "",
    hasVariants: false,
    variants: [],
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const products = storeState.products || [];
  const categories = storeState.categories || [];
  const suppliers = storeState.suppliers || [];
  const canViewCost = store.can("VIEW_COST_PRICE");
  const canEdit = store.can("EDIT_PRICES");

  // Dynamic counts for inventory status
  const totalCount = products.length;
  const inStockCount = products.filter((p) => p.stock > (p.minStock || 10)).length;
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= (p.minStock || 10)).length;
  const outOfStockCount = products.filter((p) => p.stock <= 0).length;

  // Filtering Logic
  const q = searchQuery.toLowerCase().trim();
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      p.sku?.toLowerCase().includes(q) ||
      (p.barcode && p.barcode.includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q));

    const matchesCategory =
      categoryFilter === "ALL" || p.category === categoryFilter;

    let matchesStock = true;
    if (stockFilter === "IN_STOCK") matchesStock = p.stock > (p.minStock || 10);
    else if (stockFilter === "LOW_STOCK")
      matchesStock = p.stock > 0 && p.stock <= (p.minStock || 10);
    else if (stockFilter === "OUT_OF_STOCK") matchesStock = p.stock <= 0;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const clearAllFilters = () => {
    setSearchQuery("");
    setCategoryFilter("ALL");
    setStockFilter("ALL");
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      sku: `SKU-${Date.now().toString().slice(-4)}`,
      barcode: `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
      category: categories[0]?.id || "cat_staples",
      brand: "",
      description: "",
      image: "",
      purchasePrice: 0,
      sellingPrice: 0,
      mrp: 0,
      taxRate: 5,
      stock: 0,
      minStock: 10,
      reorderQuantity: 30,
      unit: "pcs",
      supplierId: suppliers[0]?.id || "",
      location: "Aisle 1",
      hasVariants: false,
      variants: [],
    });
    setProductModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingProduct(p);
    setFormData({
      name: p.name || "",
      sku: p.sku || "",
      barcode: p.barcode || "",
      category: p.category || categories[0]?.id,
      brand: p.brand || "",
      description: p.description || "",
      image: p.image || "",
      purchasePrice: p.purchasePrice || 0,
      sellingPrice: p.sellingPrice || 0,
      mrp: p.mrp || p.sellingPrice || 0,
      taxRate: p.taxRate || 0,
      stock: p.stock || 0,
      minStock: p.minStock || 10,
      reorderQuantity: p.reorderQuantity || 30,
      unit: p.unit || "pcs",
      supplierId: p.supplierId || "",
      location: p.location || "",
      hasVariants: Boolean(p.hasVariants),
      variants: p.variants || [],
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingProduct) {
      store.updateProduct(editingProduct.id, formData);
    } else {
      store.addProduct(formData);
    }
    setProductModalOpen(false);
  };

  const handleDelete = (p) => {
    if (confirm(`Are you sure you want to delete "${p.name}"?`)) {
      store.deleteProduct(p.id);
      if (detailsModalProduct?.id === p.id) {
        setDetailsModalProduct(null);
      }
    }
  };

  // Variant rows management
  const addVariantRow = () => {
    const newVar = {
      id: `var_${Date.now()}`,
      sku: `${formData.sku || "SKU"}-V${formData.variants.length + 1}`,
      name: "Standard Variant",
      barcode: `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
      purchasePrice: formData.purchasePrice,
      sellingPrice: formData.sellingPrice,
      stock: 5,
    };
    setFormData({
      ...formData,
      variants: [...formData.variants, newVar],
    });
  };

  const updateVariantRow = (idx, field, val) => {
    const updated = [...formData.variants];
    updated[idx] = { ...updated[idx], [field]: val };
    setFormData({ ...formData, variants: updated });
  };

  const removeVariantRow = (idx) => {
    setFormData({
      ...formData,
      variants: formData.variants.filter((_, i) => i !== idx),
    });
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      "Product Name",
      "SKU",
      "Barcode",
      "Category",
      "Brand",
      "Cost Price",
      "Selling Price",
      "MRP",
      "Tax Rate %",
      "Stock",
      "Min Stock",
      "Unit",
      "Location",
    ];

    const rows = products.map((p) => [
      `"${p.name}"`,
      `"${p.sku}"`,
      `"${p.barcode}"`,
      `"${categories.find((c) => c.id === p.category)?.name || p.category}"`,
      `"${p.brand || ""}"`,
      p.purchasePrice,
      p.sellingPrice,
      p.mrp,
      p.taxRate,
      p.stock,
      p.minStock,
      p.unit,
      `"${p.location || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `shopsavy_inventory_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (typeof text === "string") {
        const lines = text.split("\n").filter((l) => l.trim());
        let importedCount = 0;
        for (let i = 1; i < lines.length; i++) {
          const cols = lines[i].split(",").map((c) => c.replace(/^"|"$/g, "").trim());
          if (cols[0] && cols[5]) {
            store.addProduct({
              name: cols[0],
              sku: cols[1] || `SKU-${Date.now()}-${i}`,
              barcode: cols[2] || `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
              purchasePrice: Number(cols[5]) || 0,
              sellingPrice: Number(cols[6]) || 0,
              mrp: Number(cols[7]) || Number(cols[6]) || 0,
              stock: Number(cols[9]) || 10,
              unit: cols[11] || "pcs",
            });
            importedCount++;
          }
        }
        alert(`Successfully imported ${importedCount} products into your catalogue!`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="products-container">
      {/* 1. Header & Quick Metrics */}
      <header className="inventory-header">
        <div className="header-text-block">
          <div className="title-row">
            <h1 className="inventory-title">Products</h1>
            <span className="inventory-stat-badge">
              <strong>{totalCount}</strong> products •{" "}
              <span className={lowStockCount > 0 ? "stat-warn" : ""}>
                {lowStockCount} low stock
              </span>
              {outOfStockCount > 0 && (
                <> • <span className="stat-danger">{outOfStockCount} out of stock</span></>
              )}
            </span>
          </div>
          <p className="inventory-subtitle">
            Manage catalogue, stock thresholds, barcodes, supplier purchasing, and multi-store inventory
          </p>
        </div>

        <div className="header-actions-group">
          <button className="btn-action-neutral" onClick={handleExportCSV} title="Export inventory to CSV">
            <Icons.Download size={15} /> <span>Export CSV</span>
          </button>
          <button className="btn-action-neutral" onClick={handleImportClick} title="Import products from CSV">
            <Icons.Upload size={15} /> <span>Import</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv"
            style={{ display: "none" }}
          />
          {canEdit && (
            <button className="btn-action-primary" onClick={openAddModal}>
              <Icons.Plus size={16} /> <span>Add Product</span>
            </button>
          )}
        </div>
      </header>

      {/* 2. SaaS Filter & Search Toolbar */}
      <div className="inventory-toolbar">
        {/* Left Section: Search Input */}
        <div className="search-field-wrapper">
          <Icons.Search size={16} className="search-field-icon" color="#94A3B8" />
          <input
            type="text"
            placeholder="Search products by name, SKU, or barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-field-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="btn-clear-search"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Center Section: Stock Level Filter Tabs */}
        <div className="stock-filter-tabs">
          <button
            type="button"
            className={`tab-chip ${stockFilter === "ALL" ? "tab-active" : ""}`}
            onClick={() => setStockFilter("ALL")}
          >
            All <span className="chip-count">{totalCount}</span>
          </button>
          <button
            type="button"
            className={`tab-chip ${stockFilter === "IN_STOCK" ? "tab-active" : ""}`}
            onClick={() => setStockFilter("IN_STOCK")}
          >
            In Stock <span className="chip-count chip-ok">{inStockCount}</span>
          </button>
          <button
            type="button"
            className={`tab-chip ${stockFilter === "LOW_STOCK" ? "tab-active" : ""}`}
            onClick={() => setStockFilter("LOW_STOCK")}
          >
            Low Stock <span className="chip-count chip-warn">{lowStockCount}</span>
          </button>
          <button
            type="button"
            className={`tab-chip ${stockFilter === "OUT_OF_STOCK" ? "tab-active" : ""}`}
            onClick={() => setStockFilter("OUT_OF_STOCK")}
          >
            Out of Stock <span className="chip-count chip-danger">{outOfStockCount}</span>
          </button>
        </div>

        {/* Right Section: Category Filter & View Toggle */}
        <div className="toolbar-controls-right">
          <Dropdown
            label=""
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { value: "ALL", label: `All Categories (${categories.length})`, icon: "📁" },
              ...categories.map((c) => ({
                value: c.id,
                label: c.name,
                icon: c.icon || "📦",
                badge: `${products.filter((p) => p.category === c.id).length}`,
              })),
            ]}
            placeholder="All Categories"
            minWidth="175px"
          />

          {/* Cards / Table View Toggle */}
          <div className="view-mode-switch">
            <button
              type="button"
              className={`view-btn ${viewMode === "CARDS" ? "view-btn-active" : ""}`}
              onClick={() => setViewMode("CARDS")}
              title="Cards Grid View"
              aria-label="Cards Grid View"
            >
              <Icons.Grid size={16} />
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === "TABLE" ? "view-btn-active" : ""}`}
              onClick={() => setViewMode("TABLE")}
              title="Table View"
              aria-label="Table View"
            >
              <Icons.List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Content: Cards Grid or Table View */}
      {filteredProducts.length === 0 ? (
        /* Empty State */
        <div className="empty-inventory-state">
          <div className="empty-icon-circle">
            <Icons.Search size={32} color="#64748B" />
          </div>
          <h3 className="empty-state-title">No products found</h3>
          <p className="empty-state-sub">
            {searchQuery
              ? `We couldn't find any products matching "${searchQuery}".`
              : "No products match the selected category or stock filters."}
          </p>
          <button type="button" onClick={clearAllFilters} className="btn-action-neutral" style={{ marginTop: "12px" }}>
            <Icons.RotateCcw size={14} /> <span>Clear all filters</span>
          </button>
        </div>
      ) : viewMode === "CARDS" ? (
        /* 3A. Modern SaaS Cards Grid */
        <div className="products-grid-layout">
          {filteredProducts.map((p) => {
            const cat = categories.find((c) => c.id === p.category);
            const isOut = p.stock <= 0;
            const isLow = p.stock > 0 && p.stock <= (p.minStock || 10);

            let stockBadgeLabel = `${p.stock} in stock`;
            let stockBadgeClass = "badge-healthy";
            if (isOut) {
              stockBadgeLabel = "Out of stock";
              stockBadgeClass = "badge-out";
            } else if (isLow) {
              stockBadgeLabel = `${p.stock} left`;
              stockBadgeClass = "badge-low";
            }

            return (
              <div key={p.id} className="inventory-card">
                {/* Image Section */}
                <div className="card-media-wrapper">
                  <ProductImageWithFallback
                    src={p.image}
                    alt={p.name}
                    className="card-product-img"
                  />

                  {/* Stock Status Badge */}
                  <span className={`stock-floating-badge ${stockBadgeClass}`}>
                    {stockBadgeLabel}
                  </span>

                  {/* Variants Tag */}
                  {p.hasVariants && (
                    <span className="floating-variant-tag">Variants</span>
                  )}

                  {/* Hover Actions Bar */}
                  <div className="card-hover-actions">
                    <button
                      type="button"
                      onClick={() => setDetailsModalProduct(p)}
                      className="hover-action-btn"
                      title="View Details"
                    >
                      <Icons.Eye size={14} /> <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBarcodePrintModalProduct(p)}
                      className="hover-action-btn"
                      title="Print Barcode"
                    >
                      <Icons.Barcode size={14} />
                    </button>
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="hover-action-btn"
                        title="Edit Product"
                      >
                        <Icons.Edit3 size={14} />
                      </button>
                    )}
                    {store.can("DELETE_PRODUCT") && (
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        className="hover-action-btn btn-action-danger"
                        title="Delete Product"
                      >
                        <Icons.Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Card Content Section */}
                <div className="card-info-block" onClick={() => setDetailsModalProduct(p)}>
                  <div className="card-meta-row">
                    <span className="card-category-label">{cat?.name || "General"}</span>
                    {p.brand && <span className="card-brand-label">• {p.brand}</span>}
                  </div>

                  <h3 className="card-title-text" title={p.name}>
                    {p.name}
                  </h3>

                  <div className="card-sku-row">
                    <span className="card-sku-code">{p.sku}</span>
                    {p.barcode && <span className="card-barcode-code">{p.barcode}</span>}
                  </div>

                  {/* Card Footer: Price and Stock */}
                  <div className="card-footer-row">
                    <div className="price-stack">
                      <span className="card-price-amount">
                        {currency}{p.sellingPrice}
                      </span>
                      {p.mrp > p.sellingPrice && (
                        <span className="card-mrp-crossed">
                          {currency}{p.mrp}
                        </span>
                      )}
                    </div>
                    <span className="card-unit-label">
                      {p.stock} {p.unit}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* 3B. High-Density SaaS Inventory Table */
        <div className="inventory-table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th style={{ width: "320px" }}>Product</th>
                <th>SKU / Barcode</th>
                <th>Category</th>
                <th style={{ textAlign: "center" }}>Stock</th>
                {canViewCost && <th>Cost</th>}
                <th>Selling Price</th>
                <th>MRP</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => {
                const cat = categories.find((c) => c.id === p.category);
                const isOut = p.stock <= 0;
                const isLow = p.stock > 0 && p.stock <= (p.minStock || 10);
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="table-prod-cell">
                        <div className="table-img-wrapper">
                          <ProductImageWithFallback
                            src={p.image}
                            alt={p.name}
                            className="table-prod-thumbnail"
                          />
                        </div>
                        <div className="table-prod-details">
                          <span
                            className="table-prod-name"
                            onClick={() => setDetailsModalProduct(p)}
                            title={p.name}
                          >
                            {p.name}
                          </span>
                          <div className="table-prod-sub">
                            {p.brand && <span>{p.brand} • </span>}
                            <span>{p.unit}</span>
                            {p.hasVariants && <span className="table-variant-pill">Variants</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="table-sku-cell">
                        <span className="table-sku-val">{p.sku}</span>
                        <span className="table-barcode-val">{p.barcode || "—"}</span>
                      </div>
                    </td>
                    <td>
                      <span className="table-cat-badge">{cat?.name || "General"}</span>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <span
                        className={`table-stock-qty ${
                          isOut ? "stock-val-danger" : isLow ? "stock-val-warn" : "stock-val-ok"
                        }`}
                      >
                        <strong>{p.stock}</strong> {p.unit}
                      </span>
                      <div className="table-min-threshold">Min: {p.minStock}</div>
                    </td>
                    {canViewCost && (
                      <td>
                        <span className="table-cost-val">{currency}{p.purchasePrice}</span>
                      </td>
                    )}
                    <td>
                      <span className="table-selling-price">
                        {currency}{p.sellingPrice}
                      </span>
                    </td>
                    <td>
                      <span className="table-mrp-val">{currency}{p.mrp}</span>
                    </td>
                    <td>
                      <span
                        className={`table-status-pill ${
                          isOut
                            ? "pill-danger"
                            : isLow
                            ? "pill-warn"
                            : "pill-ok"
                        }`}
                      >
                        ● {isOut ? "Out of Stock" : isLow ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div className="table-actions-cell">
                        <button
                          className="table-action-icon-btn"
                          onClick={() => setDetailsModalProduct(p)}
                          title="View Product Details"
                        >
                          <Icons.Eye size={15} />
                        </button>
                        <button
                          className="table-action-icon-btn"
                          onClick={() => setBarcodePrintModalProduct(p)}
                          title="Print Barcode Labels"
                        >
                          <Icons.Barcode size={15} />
                        </button>
                        {canEdit && (
                          <button
                            className="table-action-icon-btn"
                            onClick={() => openEditModal(p)}
                            title="Edit Product"
                          >
                            <Icons.Edit3 size={15} />
                          </button>
                        )}
                        {store.can("DELETE_PRODUCT") && (
                          <button
                            className="table-action-icon-btn btn-del"
                            onClick={() => handleDelete(p)}
                            title="Delete Product"
                          >
                            <Icons.Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. Product Quick Details Modal */}
      {detailsModalProduct && (
        <div className="modal-backdrop" onClick={() => setDetailsModalProduct(null)}>
          <div className="modal-container-md" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-header">
              <div>
                <span className="modal-kicker">Product Overview</span>
                <h3 className="modal-main-title">{detailsModalProduct.name}</h3>
              </div>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setDetailsModalProduct(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-content-body">
              <div className="product-details-layout">
                {/* Media Column */}
                <div className="details-media-col">
                  <div className="details-img-box">
                    <ProductImageWithFallback
                      src={detailsModalProduct.image}
                      alt={detailsModalProduct.name}
                      className="details-img"
                    />
                  </div>

                  <div className="details-barcode-preview">
                    <div className="barcode-visual-bars">||| | |||| | ||| |||| | ||</div>
                    <span className="barcode-string">
                      {detailsModalProduct.barcode || detailsModalProduct.sku}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn-action-neutral"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => {
                      const p = detailsModalProduct;
                      setDetailsModalProduct(null);
                      setBarcodePrintModalProduct(p);
                    }}
                  >
                    <Icons.Barcode size={16} /> <span>Print Barcode Labels</span>
                  </button>
                </div>

                {/* Details Grid Column */}
                <div className="details-data-col">
                  <div className="details-props-grid">
                    <div className="prop-item">
                      <span className="prop-label">SKU Code</span>
                      <span className="prop-val font-mono">{detailsModalProduct.sku}</span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Category</span>
                      <span className="prop-val">
                        {categories.find((c) => c.id === detailsModalProduct.category)?.name || "General"}
                      </span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Brand / Manufacturer</span>
                      <span className="prop-val">{detailsModalProduct.brand || "—"}</span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Store Location / Aisle</span>
                      <span className="prop-val">{detailsModalProduct.location || "Aisle 1"}</span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Selling Price (Retail)</span>
                      <span className="prop-val prop-highlight">
                        {currency}{detailsModalProduct.sellingPrice}
                      </span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">MRP (Max Retail Price)</span>
                      <span className="prop-val">{currency}{detailsModalProduct.mrp}</span>
                    </div>

                    {canViewCost && (
                      <div className="prop-item">
                        <span className="prop-label">Purchase Cost Price</span>
                        <span className="prop-val">{currency}{detailsModalProduct.purchasePrice}</span>
                      </div>
                    )}

                    <div className="prop-item">
                      <span className="prop-label">GST Tax Rate</span>
                      <span className="prop-val">{detailsModalProduct.taxRate || 0}%</span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Available Inventory</span>
                      <span className="prop-val font-bold">
                        {detailsModalProduct.stock} {detailsModalProduct.unit}
                      </span>
                    </div>

                    <div className="prop-item">
                      <span className="prop-label">Min Stock Threshold</span>
                      <span className="prop-val">{detailsModalProduct.minStock} {detailsModalProduct.unit}</span>
                    </div>
                  </div>

                  {/* Description */}
                  {detailsModalProduct.description && (
                    <div className="prop-description-box">
                      <span className="prop-label">Item Description</span>
                      <p>{detailsModalProduct.description}</p>
                    </div>
                  )}

                  {/* Variants Table if present */}
                  {detailsModalProduct.hasVariants && detailsModalProduct.variants?.length > 0 && (
                    <div className="details-variants-section">
                      <span className="prop-label">Item Variants ({detailsModalProduct.variants.length})</span>
                      <div className="mini-variants-table-wrap">
                        <table className="mini-variants-table">
                          <thead>
                            <tr>
                              <th>Variant</th>
                              <th>SKU</th>
                              <th>Price</th>
                              <th>Stock</th>
                            </tr>
                          </thead>
                          <tbody>
                            {detailsModalProduct.variants.map((v) => (
                              <tr key={v.id}>
                                <td>{v.name}</td>
                                <td className="font-mono">{v.sku}</td>
                                <td>{currency}{v.sellingPrice}</td>
                                <td><strong>{v.stock}</strong></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-bottom-actions">
              {store.can("DELETE_PRODUCT") && (
                <button
                  type="button"
                  className="btn-danger-outline"
                  onClick={() => handleDelete(detailsModalProduct)}
                >
                  <Icons.Trash2 size={15} /> Delete
                </button>
              )}
              <div style={{ marginLeft: "auto", display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  className="btn-action-neutral"
                  onClick={() => setDetailsModalProduct(null)}
                >
                  Close
                </button>
                {canEdit && (
                  <button
                    type="button"
                    className="btn-action-primary"
                    onClick={() => {
                      const p = detailsModalProduct;
                      setDetailsModalProduct(null);
                      openEditModal(p);
                    }}
                  >
                    <Icons.Edit3 size={15} /> Edit Product
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="modal-backdrop" onClick={() => setProductModalOpen(false)}>
          <div className="modal-container-lg" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSaveProduct}>
              <div className="modal-top-header">
                <div>
                  <span className="modal-kicker">Catalogue Master</span>
                  <h3 className="modal-main-title">
                    {editingProduct ? `Edit: ${editingProduct.name}` : "Add New Product"}
                  </h3>
                </div>
                <button
                  type="button"
                  className="btn-modal-close"
                  onClick={() => setProductModalOpen(false)}
                >
                  ✕
                </button>
              </div>

              <div className="modal-scroll-area">
                <div className="modal-form-grid">
                  <div className="grid-full">
                    <label className="form-field-label">Product Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Coca Cola Bottle (500ml)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-field-input"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="form-field-select"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-field-label">Brand / Manufacturer</label>
                    <input
                      type="text"
                      placeholder="e.g. Nestle, Amul"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="form-field-input"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">SKU Code</label>
                    <input
                      type="text"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="form-field-input font-mono"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">Barcode (EAN-13 / UPC)</label>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <input
                        type="text"
                        value={formData.barcode}
                        onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                        className="form-field-input font-mono"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            barcode: `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
                          })
                        }
                        className="btn-action-neutral"
                        style={{ padding: "6px 10px", fontSize: "11px" }}
                      >
                        Generate
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="form-field-label">Unit of Measure</label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="form-field-select"
                    >
                      <option value="pcs">Pieces (pcs)</option>
                      <option value="kg">Kilograms (kg)</option>
                      <option value="g">Grams (g)</option>
                      <option value="ltr">Litres (ltr)</option>
                      <option value="ml">Millilitres (ml)</option>
                      <option value="box">Box / Carton</option>
                      <option value="pack">Pack</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-field-label">Store Location / Shelf</label>
                    <input
                      type="text"
                      placeholder="e.g. Aisle 3 - Shelf B"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="form-field-input"
                    />
                  </div>

                  <div className="grid-full">
                    <label className="form-field-label">Product Image URL</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="form-field-input"
                    />
                  </div>

                  {/* Pricing Sub-Section */}
                  <div>
                    <label className="form-field-label">Cost / Purchase Price ({currency})</label>
                    <input
                      type="number"
                      step="any"
                      min={0}
                      value={formData.purchasePrice}
                      onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                      className="form-field-input font-bold"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">Selling Price ({currency}) *</label>
                    <input
                      type="number"
                      step="any"
                      min={0}
                      required
                      value={formData.sellingPrice}
                      onChange={(e) => setFormData({ ...formData, sellingPrice: Number(e.target.value) })}
                      className="form-field-input font-bold"
                      style={{ color: "#818cf8" }}
                    />
                  </div>

                  <div>
                    <label className="form-field-label">MRP (Max Retail Price)</label>
                    <input
                      type="number"
                      step="any"
                      min={0}
                      value={formData.mrp}
                      onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                      className="form-field-input"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">GST Tax Rate (%)</label>
                    <select
                      value={formData.taxRate}
                      onChange={(e) => setFormData({ ...formData, taxRate: Number(e.target.value) })}
                      className="form-field-select"
                    >
                      <option value={0}>0% (Exempt)</option>
                      <option value={5}>5%</option>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                      <option value={28}>28%</option>
                    </select>
                  </div>

                  {/* Stock Thresholds */}
                  <div>
                    <label className="form-field-label">Opening Stock (Quantity)</label>
                    <input
                      type="number"
                      min={0}
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="form-field-input font-bold"
                    />
                  </div>

                  <div>
                    <label className="form-field-label">Low Stock Alert Threshold</label>
                    <input
                      type="number"
                      min={1}
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) })}
                      className="form-field-input"
                    />
                  </div>

                  <div className="grid-full">
                    <label className="form-field-label">Description / Ingredients / Notes</label>
                    <textarea
                      rows={2}
                      placeholder="Brief notes about product, packaging, or usage..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="form-field-textarea"
                    />
                  </div>

                  {/* Variants Switch */}
                  <div className="grid-full" style={{ marginTop: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
                        <input
                          type="checkbox"
                          checked={formData.hasVariants}
                          onChange={(e) => setFormData({ ...formData, hasVariants: e.target.checked })}
                        />
                        This product has multiple variants (Size, Color, Flavour)
                      </label>
                      {formData.hasVariants && (
                        <button type="button" onClick={addVariantRow} className="btn-action-neutral" style={{ fontSize: "11px", padding: "4px 8px" }}>
                          + Add Variant
                        </button>
                      )}
                    </div>

                    {formData.hasVariants && (
                      <div className="variant-editor-table-wrap">
                        <table className="variant-editor-table">
                          <thead>
                            <tr>
                              <th>Variant Name</th>
                              <th>SKU</th>
                              <th>Price ({currency})</th>
                              <th>Stock</th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            {formData.variants.map((v, idx) => (
                              <tr key={v.id || idx}>
                                <td>
                                  <input
                                    type="text"
                                    value={v.name}
                                    onChange={(e) => updateVariantRow(idx, "name", e.target.value)}
                                    className="form-field-input"
                                    style={{ padding: "4px 8px" }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    value={v.sku}
                                    onChange={(e) => updateVariantRow(idx, "sku", e.target.value)}
                                    className="form-field-input font-mono"
                                    style={{ padding: "4px 8px" }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="number"
                                    value={v.sellingPrice}
                                    onChange={(e) => updateVariantRow(idx, "sellingPrice", Number(e.target.value))}
                                    className="form-field-input"
                                    style={{ width: "80px", padding: "4px 8px" }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="number"
                                    value={v.stock}
                                    onChange={(e) => updateVariantRow(idx, "stock", Number(e.target.value))}
                                    className="form-field-input"
                                    style={{ width: "65px", padding: "4px 8px" }}
                                  />
                                </td>
                                <td>
                                  <button
                                    type="button"
                                    className="btn-del-var"
                                    onClick={() => removeVariantRow(idx)}
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="modal-bottom-actions">
                <button type="button" className="btn-action-neutral" onClick={() => setProductModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-action-primary">
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Barcode Print Sheet Modal */}
      {barcodePrintModalProduct && (
        <div className="modal-backdrop" onClick={() => setBarcodePrintModalProduct(null)}>
          <div className="modal-container-md" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-header">
              <div>
                <span className="modal-kicker">Barcode Printing</span>
                <h3 className="modal-main-title">{barcodePrintModalProduct.name}</h3>
              </div>
              <button className="btn-modal-close" onClick={() => setBarcodePrintModalProduct(null)}>✕</button>
            </div>
            <div style={{ padding: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
                <label className="form-field-label" style={{ margin: 0 }}>Number of Stickers:</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={barcodeLabelCount}
                  onChange={(e) => setBarcodeLabelCount(Number(e.target.value))}
                  className="form-field-input"
                  style={{ width: "80px" }}
                />
                <button className="btn-action-primary" onClick={() => window.print()}>
                  <Icons.Printer size={16} /> <span>Print Sheet</span>
                </button>
              </div>

              <div className="barcode-stickers-grid">
                {Array.from({ length: Math.min(24, barcodeLabelCount) }).map((_, i) => (
                  <div key={i} className="barcode-sticker">
                    <span className="stk-shop">{storeState.settings?.shopName || "ShopSavy"}</span>
                    <span className="stk-name">{barcodePrintModalProduct.name}</span>
                    <div className="stk-barcode">||| | |||| | ||| |||| |</div>
                    <span className="stk-code">{barcodePrintModalProduct.barcode || barcodePrintModalProduct.sku}</span>
                    <span className="stk-price">MRP: {currency}{barcodePrintModalProduct.sellingPrice}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .products-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
          color: var(--text-main, #f8fafc);
        }

        /* 1. Header */
        .inventory-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
        }

        .header-text-block {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .inventory-title {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text-main, #f8fafc);
          margin: 0;
        }

        .inventory-stat-badge {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted, #94a3b8);
          background: var(--bg-muted, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 4px 10px;
          border-radius: 20px;
        }

        .stat-warn {
          color: #f59e0b;
        }

        .stat-danger {
          color: #ef4444;
        }

        .inventory-subtitle {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          margin: 0;
        }

        .header-actions-group {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .btn-action-neutral {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          color: var(--text-main, #f8fafc);
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-action-neutral:hover {
          background: var(--bg-muted, #1e293b);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .btn-action-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #4f46e5;
          border: 1px solid #4f46e5;
          color: #ffffff;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        .btn-action-primary:hover {
          background: #4338ca;
          transform: translateY(-1px);
        }

        /* 2. Toolbar */
        .inventory-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          padding: 10px 14px;
          gap: 12px;
          flex-wrap: wrap;
        }

        .search-field-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 260px;
          flex: 1;
          max-width: 380px;
        }

        :global(.search-field-icon) {
          position: absolute;
          left: 12px;
          pointer-events: none;
        }

        .search-field-input {
          width: 100%;
          height: 38px;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 8px;
          padding: 0 32px 0 36px;
          font-size: 13px;
          color: var(--text-main, #f8fafc);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .search-field-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        .btn-clear-search {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          cursor: pointer;
          font-size: 12px;
        }

        .stock-filter-tabs {
          display: flex;
          align-items: center;
          gap: 4px;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 3px;
          border-radius: 8px;
          overflow-x: auto;
        }

        .tab-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s ease;
        }

        .tab-chip:hover {
          color: var(--text-main, #f8fafc);
        }

        .tab-active {
          background: var(--bg-card, #151c27);
          color: var(--text-main, #f8fafc);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        }

        .chip-count {
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
        }

        .chip-ok {
          color: #10b981;
        }

        .chip-warn {
          color: #f59e0b;
        }

        .chip-danger {
          color: #ef4444;
        }

        .toolbar-controls-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .view-mode-switch {
          display: flex;
          align-items: center;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 2px;
          border-radius: 8px;
        }

        .view-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .view-btn-active {
          background: var(--bg-card, #151c27);
          color: #818cf8;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        }

        /* 3A. Modern SaaS Cards Grid */
        .products-grid-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }

        .inventory-card {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
          position: relative;
        }

        .inventory-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
        }

        :global([data-theme="dark"]) .inventory-card:hover {
          border-color: #6366f1;
        }

        .card-media-wrapper {
          position: relative;
          width: 100%;
          height: 150px;
          background: #0b0f14;
          overflow: hidden;
        }

        :global(.card-product-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 250ms ease;
        }

        .inventory-card:hover :global(.card-product-img) {
          transform: scale(1.03);
        }

        :global(.img-fallback-container) {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0f172a;
          color: #64748b;
          gap: 4px;
          user-select: none;
        }

        :global(.fallback-caption) {
          font-size: 11px;
          font-weight: 500;
          color: #64748b;
        }

        .stock-floating-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          font-size: 10px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 12px;
          backdrop-filter: blur(4px);
          z-index: 2;
        }

        .badge-healthy {
          background: rgba(16, 185, 129, 0.9);
          color: #ffffff;
        }

        .badge-low {
          background: rgba(245, 158, 11, 0.9);
          color: #ffffff;
        }

        .badge-out {
          background: rgba(239, 68, 68, 0.9);
          color: #ffffff;
        }

        .floating-variant-tag {
          position: absolute;
          top: 8px;
          left: 8px;
          background: rgba(15, 23, 42, 0.85);
          color: #ffffff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          z-index: 2;
        }

        .card-hover-actions {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 8px;
          background: linear-gradient(to top, rgba(11, 15, 20, 0.95) 0%, rgba(11, 15, 20, 0) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 180ms ease, transform 180ms ease;
          z-index: 3;
        }

        .inventory-card:hover .card-hover-actions {
          opacity: 1;
          transform: translateY(0);
        }

        .hover-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(30, 41, 59, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(4px);
          transition: background 0.15s ease;
        }

        .hover-action-btn:hover {
          background: #4f46e5;
          border-color: #6366f1;
        }

        .btn-action-danger:hover {
          background: #dc2626 !important;
          border-color: #ef4444 !important;
        }

        .card-info-block {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
          cursor: pointer;
        }

        .card-meta-row {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .card-category-label {
          font-weight: 600;
        }

        .card-brand-label {
          color: var(--text-muted, #64748b);
        }

        .card-title-text {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #f8fafc);
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 36px;
          margin: 0;
        }

        .card-sku-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          color: var(--text-muted, #64748b);
          font-family: monospace;
        }

        .card-sku-code {
          color: #94a3b8;
        }

        .card-barcode-code {
          color: #64748b;
        }

        .card-footer-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 8px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .price-stack {
          display: flex;
          align-items: baseline;
          gap: 6px;
        }

        .card-price-amount {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
        }

        .card-mrp-crossed {
          font-size: 11px;
          color: var(--text-muted, #64748b);
          text-decoration: line-through;
        }

        .card-unit-label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-muted, #94a3b8);
        }

        /* 3B. High-Density SaaS Inventory Table */
        .inventory-table-container {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          overflow-x: auto;
        }

        .inventory-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        .inventory-table th {
          background: var(--bg-muted, #111827);
          color: var(--text-muted, #94a3b8);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
        }

        .inventory-table td {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.05));
          color: var(--text-main, #f8fafc);
        }

        .inventory-table tbody tr:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .table-prod-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .table-img-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 8px;
          overflow: hidden;
          background: #0b0f14;
          flex-shrink: 0;
        }

        :global(.table-prod-thumbnail) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .table-prod-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .table-prod-name {
          font-weight: 600;
          color: var(--text-main, #f8fafc);
          cursor: pointer;
        }

        .table-prod-name:hover {
          color: #818cf8;
        }

        .table-prod-sub {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .table-variant-pill {
          background: rgba(99, 102, 241, 0.15);
          color: #818cf8;
          font-size: 9px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 4px;
        }

        .table-sku-cell {
          display: flex;
          flex-direction: column;
          font-family: monospace;
          font-size: 12px;
        }

        .table-sku-val {
          color: var(--text-main, #f8fafc);
        }

        .table-barcode-val {
          font-size: 11px;
          color: var(--text-muted, #64748b);
        }

        .table-cat-badge {
          background: var(--bg-muted, #1e293b);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          color: var(--text-muted, #cbd5e1);
        }

        .table-stock-qty {
          font-size: 13px;
        }

        .stock-val-ok {
          color: #10b981;
        }

        .stock-val-warn {
          color: #f59e0b;
        }

        .stock-val-danger {
          color: #ef4444;
        }

        .table-min-threshold {
          font-size: 10px;
          color: var(--text-muted, #64748b);
        }

        .table-cost-val {
          color: var(--text-muted, #94a3b8);
          font-family: monospace;
        }

        .table-selling-price {
          font-weight: 700;
          color: var(--text-main, #f8fafc);
        }

        .table-mrp-val {
          color: var(--text-muted, #64748b);
          font-size: 12px;
        }

        .table-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 12px;
        }

        .pill-ok {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }

        .pill-warn {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }

        .pill-danger {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .table-actions-cell {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
        }

        .table-action-icon-btn {
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-muted, #1e293b);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          color: var(--text-muted, #cbd5e1);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .table-action-icon-btn:hover {
          background: #4f46e5;
          color: #ffffff;
          border-color: #6366f1;
        }

        .table-action-icon-btn.btn-del:hover {
          background: #dc2626 !important;
          border-color: #ef4444 !important;
        }

        /* Empty State */
        .empty-inventory-state {
          background: var(--bg-card, #151c27);
          border: 1px dashed var(--border-subtle, rgba(255, 255, 255, 0.15));
          border-radius: 14px;
          padding: 50px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .empty-icon-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--bg-muted, #1e293b);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .empty-state-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
          margin: 0;
        }

        .empty-state-sub {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          max-width: 360px;
          margin: 6px 0 0;
        }

        /* Modals */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(11, 15, 20, 0.75);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          padding: 16px;
        }

        .modal-container-md {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 14px;
          width: 100%;
          max-width: 600px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          overflow: hidden;
        }

        .modal-container-lg {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 14px;
          width: 100%;
          max-width: 720px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          overflow: hidden;
        }

        .modal-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          background: var(--bg-muted, #111827);
        }

        .modal-kicker {
          font-size: 11px;
          font-weight: 700;
          color: #818cf8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .modal-main-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
          margin: 2px 0 0;
        }

        .btn-modal-close {
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          font-size: 16px;
          cursor: pointer;
        }

        .modal-content-body {
          padding: 20px;
          max-height: 75vh;
          overflow-y: auto;
        }

        .modal-scroll-area {
          padding: 20px;
          max-height: 70vh;
          overflow-y: auto;
        }

        .modal-bottom-actions {
          padding: 14px 20px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          background: var(--bg-muted, #111827);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }

        .btn-danger-outline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Product Details Layout */
        .product-details-layout {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 20px;
        }

        .details-media-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .details-img-box {
          width: 100%;
          height: 180px;
          border-radius: 10px;
          overflow: hidden;
          background: #0b0f14;
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
        }

        :global(.details-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .details-barcode-preview {
          text-align: center;
          padding: 10px;
          background: var(--bg-muted, #111827);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 8px;
        }

        .barcode-visual-bars {
          font-family: monospace;
          font-size: 16px;
          letter-spacing: 2px;
          color: var(--text-main, #f8fafc);
        }

        .barcode-string {
          font-family: monospace;
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .details-data-col {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .details-props-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .prop-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .prop-label {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .prop-val {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #f8fafc);
        }

        .prop-highlight {
          color: #818cf8;
          font-size: 15px;
        }

        .prop-description-box {
          background: var(--bg-muted, #111827);
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .prop-description-box p {
          font-size: 12px;
          color: var(--text-body, #cbd5e1);
          margin: 4px 0 0;
          line-height: 1.5;
        }

        .details-variants-section {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .mini-variants-table-wrap {
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 6px;
          overflow: hidden;
        }

        .mini-variants-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11px;
        }

        .mini-variants-table th {
          background: var(--bg-muted, #111827);
          padding: 6px 10px;
          text-align: left;
          color: var(--text-muted, #94a3b8);
        }

        .mini-variants-table td {
          padding: 6px 10px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.05));
        }

        /* Form Grid in Modal */
        .modal-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .grid-full {
          grid-column: span 2;
        }

        .form-field-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-body, #cbd5e1);
          margin-bottom: 5px;
        }

        .form-field-input,
        .form-field-select,
        .form-field-textarea {
          width: 100%;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 13px;
          color: var(--text-main, #f8fafc);
          outline: none;
          box-sizing: border-box;
          font-family: inherit;
        }

        .form-field-input:focus,
        .form-field-select:focus,
        .form-field-textarea:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        .font-mono {
          font-family: monospace;
        }

        .font-bold {
          font-weight: 700;
        }

        .variant-editor-table-wrap {
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 8px;
          overflow: hidden;
          background: var(--bg-app, #0b0f14);
        }

        .variant-editor-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }

        .variant-editor-table th {
          background: var(--bg-muted, #111827);
          padding: 8px 10px;
          text-align: left;
          color: var(--text-muted, #94a3b8);
        }

        .variant-editor-table td {
          padding: 8px 10px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .btn-del-var {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-size: 13px;
        }

        /* Barcode Stickers Print Sheet */
        .barcode-stickers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 8px;
          max-height: 400px;
          overflow-y: auto;
          padding: 10px;
          background: #ffffff;
          border-radius: 8px;
        }

        .barcode-sticker {
          border: 1px dashed #cbd5e1;
          padding: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          color: #0f172a;
        }

        .stk-shop {
          font-size: 9px;
          font-weight: 800;
        }

        .stk-name {
          font-size: 9px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 110px;
        }

        .stk-barcode {
          font-family: monospace;
          font-size: 12px;
          letter-spacing: 1px;
          margin: 2px 0;
        }

        .stk-code {
          font-family: monospace;
          font-size: 8px;
        }

        .stk-price {
          font-size: 9px;
          font-weight: 800;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .products-grid-layout {
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .inventory-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .search-field-wrapper {
            max-width: 100%;
          }

          .stock-filter-tabs {
            justify-content: flex-start;
          }

          .toolbar-controls-right {
            justify-content: space-between;
          }

          .product-details-layout {
            grid-template-columns: 1fr;
          }

          .modal-form-grid {
            grid-template-columns: 1fr;
          }

          .grid-full {
            grid-column: span 1;
          }
        }

        @media (max-width: 640px) {
          .products-grid-layout {
            grid-template-columns: 1fr;
          }

          .header-actions-group {
            width: 100%;
            justify-content: stretch;
          }

          .btn-action-neutral,
          .btn-action-primary {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
