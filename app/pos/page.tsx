// app/pos/page.js - High-Speed POS Checkout Terminal
"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import ThermalReceiptModal from "@/components/ThermalReceiptModal";
import BarcodeScannerModal from "@/components/BarcodeScannerModal";

function PosProductImage({ src, alt }) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (hasError || !src) {
    return (
      <div className="pos-img-fallback">
        <Icons.Package size={22} color="#64748B" />
        <span className="pos-fallback-text">No image</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || "Product"}
      className="product-img"
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}

function POSContent() {
  const searchParams = useSearchParams();
  const [storeState, setStoreState] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [discountType, setDiscountType] = useState("FLAT"); // FLAT or PERCENT
  const [discountValue, setDiscountValue] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("CASH"); // CASH, UPI, CARD, CREDIT, SPLIT
  const [cashTendered, setCashTendered] = useState("");
  const [variantModalProduct, setVariantModalProduct] = useState(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [completedSale, setCompletedSale] = useState(null);
  const [parkedSalesModalOpen, setParkedSalesModalOpen] = useState(false);
  const [newCustomerModalOpen, setNewCustomerModalOpen] = useState(false);
  const [newCustName, setNewCustName] = useState("");
  const [newCustPhone, setNewCustPhone] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const searchInputRef = useRef(null);

  // Lock body scroll when cart drawer is open on mobile/tablet
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));

    // Check if barcode passed via query param
    const scanParam = searchParams.get("scan");
    if (scanParam) {
      handleBarcodeScan(scanParam);
    }

    // Auto-focus product search
    searchInputRef.current?.focus();

    // Hotkeys: F2 to focus search, Esc to close cart drawer
    const handleKeyDown = (e) => {
      if (e.key === "F2") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      unsub();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchParams, isCartOpen]);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const products = storeState.products || [];
  const categories = storeState.categories || [];
  const customers = storeState.customers || [];
  const parkedSales = storeState.parkedSales || [];

  // Filter products
  const q = searchQuery.toLowerCase().trim();
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "ALL" || p.category === selectedCategory;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      (p.barcode && p.barcode.includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  // Add product to cart
  const addToCart = (product, variant = null) => {
    store.playBeep();

    if (product.hasVariants && !variant) {
      setVariantModalProduct(product);
      return;
    }

    const itemKey = variant ? `${product.id}_${variant.id}` : product.id;
    const existingIdx = cart.findIndex((i) => i.itemKey === itemKey);

    const unitPrice = variant ? variant.sellingPrice : product.sellingPrice;
    const costPrice = variant ? variant.purchasePrice : product.purchasePrice;
    const sku = variant ? variant.sku : product.sku;
    const name = variant ? `${product.name} (${variant.name})` : product.name;

    if (existingIdx !== -1) {
      const updated = [...cart];
      updated[existingIdx].quantity += 1;
      updated[existingIdx].total = updated[existingIdx].quantity * unitPrice;
      setCart(updated);
    } else {
      const newItem = {
        itemKey,
        productId: product.id,
        variantId: variant ? variant.id : null,
        productName: name,
        sku,
        quantity: 1,
        unitPrice,
        costPrice,
        taxRate: product.taxRate || 0,
        discount: 0,
        total: unitPrice,
      };
      setCart([...cart, newItem]);
    }
  };

  const handleBarcodeScan = (code) => {
    const found = products.find(
      (p) =>
        p.barcode === code ||
        p.sku.toLowerCase() === code.toLowerCase() ||
        (p.variants && p.variants.some((v) => v.barcode === code || v.sku === code))
    );

    if (found) {
      if (found.hasVariants) {
        const matchingVar = found.variants?.find(
          (v) => v.barcode === code || v.sku === code
        );
        addToCart(found, matchingVar || null);
      } else {
        addToCart(found);
      }
      setSearchQuery("");
    } else {
      alert(`No product found with barcode / SKU: ${code}`);
    }
  };

  const updateQuantity = (itemKey, delta) => {
    const updated = cart
      .map((item) => {
        if (item.itemKey === itemKey) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return {
            ...item,
            quantity: newQty,
            total: newQty * item.unitPrice - (item.discount || 0),
          };
        }
        return item;
      })
      .filter(Boolean);
    setCart(updated);
  };

  const removeItem = (itemKey) => {
    setCart(cart.filter((i) => i.itemKey !== itemKey));
  };

  // Cart totals calculations
  const totalItemsCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const subtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
  
  let calculatedDiscount = 0;
  if (discountType === "PERCENT") {
    calculatedDiscount = Math.round((subtotal * (Number(discountValue) || 0)) / 100);
  } else {
    calculatedDiscount = Number(discountValue) || 0;
  }

  // Tax calculation (GST)
  let calculatedTax = 0;
  cart.forEach((item) => {
    const itemSub = item.unitPrice * item.quantity;
    calculatedTax += (itemSub * (item.taxRate || 0)) / 100;
  });

  const grandTotal = Math.max(0, subtotal - calculatedDiscount + Math.round(calculatedTax));

  // Change return for cash
  const tenderedNum = Number(cashTendered) || 0;
  const changeDue = Math.max(0, tenderedNum - grandTotal);

  // Selected customer
  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

  // Complete Checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty! Add products before checkout.");
      return;
    }

    if (paymentMethod === "CREDIT" && !selectedCustomerId) {
      alert("Please select a registered customer for Udhar / Credit billing.");
      return;
    }

    const saleRecord = store.completeSale({
      customerId: selectedCustomerId || null,
      customerName: selectedCustomer ? selectedCustomer.name : "Walk-in Customer",
      customerPhone: selectedCustomer ? selectedCustomer.phone : "",
      items: cart,
      subtotal,
      discountTotal: calculatedDiscount,
      taxTotal: Math.round(calculatedTax),
      grandTotal,
      paymentMethod,
      notes: "POS checkout",
    });

    // Reset checkout state
    setCart([]);
    setSelectedCustomerId("");
    setDiscountValue(0);
    setCashTendered("");
    setIsCartOpen(false);
    setCompletedSale(saleRecord);
  };

  // Hold / Park sale
  const handleParkSale = () => {
    if (cart.length === 0) return;
    store.parkSale({
      customerName: selectedCustomer ? selectedCustomer.name : "Walk-in",
      customerId: selectedCustomerId || null,
      items: cart,
      subtotal,
      grandTotal,
    });
    setCart([]);
    setSelectedCustomerId("");
    setDiscountValue(0);
    setIsCartOpen(false);
    alert("Cart successfully parked! You can resume it anytime from 'Parked Carts'.");
  };

  // Resume parked sale
  const handleResumeSale = (parkedId) => {
    const resumed = store.resumeParkedSale(parkedId);
    if (resumed) {
      setCart(resumed.items || []);
      setSelectedCustomerId(resumed.customerId || "");
      setParkedSalesModalOpen(false);
      setIsCartOpen(true);
    }
  };

  const handleCreateCustomer = (e) => {
    e.preventDefault();
    if (!newCustName.trim()) return;
    const created = store.addCustomer({
      name: newCustName.trim(),
      phone: newCustPhone.trim(),
    });
    setSelectedCustomerId(created.id);
    setNewCustomerModalOpen(false);
    setNewCustName("");
    setNewCustPhone("");
  };

  return (
    <div className="pos-layout">
      {/* LEFT COLUMN: Product Catalog & Search */}
      <div className="catalog-column">
        {/* Search & Barcode Scan Bar */}
        <div className="catalog-top-bar">
          <div className="pos-search-box">
            <Icons.Search size={18} className="search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search products, SKU or barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="clear-search"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          <button
            className="btn-camera-scan"
            onClick={() => setScannerOpen(true)}
            title="Open Camera Scanner"
          >
            <Icons.Camera size={18} />
            <span className="scan-btn-label">Scan</span>
          </button>
          <button
            type="button"
            className="btn-top-cart"
            onClick={() => setIsCartOpen(true)}
            title="Open Cart"
            aria-label="Open Cart"
          >
            <Icons.ShoppingCart size={18} />
            {totalItemsCount > 0 && (
              <span className="top-cart-badge">{totalItemsCount}</span>
            )}
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="category-scroll">
          <button
            className={`cat-chip ${selectedCategory === "ALL" ? "cat-active" : ""}`}
            onClick={() => setSelectedCategory("ALL")}
          >
            🛒 All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`cat-chip ${
                selectedCategory === cat.id ? "cat-active" : ""
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <div className="empty-catalog">
              <Icons.Package size={40} color="#94A3B8" />
              <p>No products found matching &ldquo;{searchQuery}&rdquo;</p>
            </div>
          ) : (
            filteredProducts.map((p) => {
              const isOut = p.stock <= 0;
              const isLow = p.stock <= (p.minStock || 10);
              return (
                <div
                  key={p.id}
                  className={`product-card ${isOut ? "card-out" : ""}`}
                  onClick={() => addToCart(p)}
                >
                  <div className="card-thumb-wrapper">
                    <PosProductImage src={p.image} alt={p.name} />
                    <span
                      className={`stock-indicator ${
                        isOut ? "st-out" : isLow ? "st-low" : "st-ok"
                      }`}
                    >
                      {isOut ? "OUT" : `${p.stock} in stock`}
                    </span>
                    {p.hasVariants && (
                      <span className="variant-tag">Variants</span>
                    )}
                  </div>
                  <div className="card-content">
                    <h3 className="card-prod-title">{p.name}</h3>
                    <div className="card-meta">
                      <span className="card-sku">{p.sku}</span>
                      <span className="card-price">{currency}{p.sellingPrice}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Drawer backdrop for tablet/mobile */}
      {isCartOpen && (
        <div
          className="cart-drawer-backdrop"
          onClick={() => setIsCartOpen(false)}
          aria-label="Close cart backdrop"
        />
      )}

      {/* RIGHT COLUMN: Current Sale Cart & Checkout */}
      <div className={`cart-column ${isCartOpen ? "cart-drawer-open" : ""}`}>
        {/* Cart Header: Title & Close Button on Mobile/Tablet */}
        <div className="cart-header">
          <div className="cart-header-top-bar">
            <div className="cart-title-meta">
              <Icons.ShoppingCart size={18} color="#4F46E5" />
              <span className="cart-title-heading">Current Sale</span>
              <span className="cart-count-pill">
                {totalItemsCount} {totalItemsCount === 1 ? "item" : "items"}
              </span>
            </div>
            <button
              type="button"
              className="btn-close-cart-drawer"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart drawer"
              title="Close cart"
            >
              ✕
            </button>
          </div>

          <div className="customer-select-row">
            <div className="cust-input-group">
              <Icons.Users size={16} color="#64748B" />
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="customer-select"
              >
                <option value="">👤 Walk-in Customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.phone || "No phone"}) • Udhar: ₹{c.outstandingBalance}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn-add-cust"
              onClick={() => setNewCustomerModalOpen(true)}
              title="Add New Customer"
            >
              + Add
            </button>
          </div>

          {/* Park / Hold & Parked Queue Trigger */}
          <div className="cart-top-actions">
            <button
              className="cart-action-btn"
              onClick={handleParkSale}
              disabled={cart.length === 0}
              title="Hold this sale in background"
            >
              <Icons.PauseCircle size={14} /> Hold Cart
            </button>
            <button
              className="cart-action-btn"
              onClick={() => setParkedSalesModalOpen(true)}
            >
              <Icons.PlayCircle size={14} /> Parked ({parkedSales.length})
            </button>
            <button
              className="cart-action-btn btn-clear"
              onClick={() => setCart([])}
              disabled={cart.length === 0}
              title="Clear Cart"
            >
              <Icons.Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Selected Customer Udhar Notice if applicable */}
        {selectedCustomer && selectedCustomer.outstandingBalance > 0 && (
          <div className="customer-udhar-alert">
            <span>
              ℹ️ Previous Udhar Due: <strong>{currency}{selectedCustomer.outstandingBalance}</strong>
            </span>
          </div>
        )}

        {/* Cart Item Lines */}
        <div className="cart-items-scroll">
          {cart.length === 0 ? (
            <div className="cart-empty-view">
              <Icons.ShoppingCart size={44} color="#CBD5E1" />
              <p className="empty-title">Cart is empty</p>
              <p className="empty-sub">Scan a barcode or click products to start billing</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.itemKey} className="cart-item-row">
                <div className="cart-item-main">
                  <span className="cart-item-name">{item.productName}</span>
                  <span className="cart-item-unit">
                    {currency}{item.unitPrice} each
                  </span>
                </div>
                <div className="cart-item-qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.itemKey, -1)}
                  >
                    -
                  </button>
                  <span className="qty-val">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.itemKey, 1)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  {currency}{item.total}
                </div>
                <button
                  className="btn-del-item"
                  onClick={() => removeItem(item.itemKey)}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Billing Calculations & Discounts */}
        <div className="cart-calculations">
          <div className="calc-row">
            <span className="calc-label">Subtotal</span>
            <span className="calc-val">{currency}{subtotal.toFixed(2)}</span>
          </div>

          {/* Discount Field */}
          <div className="calc-row discount-row">
            <div className="discount-inputs">
              <span className="calc-label">Discount:</span>
              <button
                type="button"
                className={`disc-toggle ${discountType === "FLAT" ? "disc-active" : ""}`}
                onClick={() => setDiscountType("FLAT")}
              >
                ₹ Flat
              </button>
              <button
                type="button"
                className={`disc-toggle ${discountType === "PERCENT" ? "disc-active" : ""}`}
                onClick={() => setDiscountType("PERCENT")}
              >
                %
              </button>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={discountValue || ""}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
                className="disc-input"
              />
            </div>
            <span className="calc-val text-success">
              -{currency}{calculatedDiscount.toFixed(2)}
            </span>
          </div>

          {/* Taxes (GST) */}
          <div className="calc-row">
            <span className="calc-label">GST / Taxes</span>
            <span className="calc-val">{currency}{calculatedTax.toFixed(2)}</span>
          </div>

          <div className="calc-divider"></div>

          {/* Grand Total */}
          <div className="calc-row total-row">
            <span className="total-label">TOTAL AMOUNT</span>
            <span className="total-val">{currency}{grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="payment-section">
          <div className="payment-tabs">
            <button
              className={`pay-tab ${paymentMethod === "CASH" ? "pay-active" : ""}`}
              onClick={() => setPaymentMethod("CASH")}
            >
              💵 Cash
            </button>
            <button
              className={`pay-tab ${paymentMethod === "UPI" ? "pay-active" : ""}`}
              onClick={() => setPaymentMethod("UPI")}
            >
              📱 UPI QR
            </button>
            <button
              className={`pay-tab ${paymentMethod === "CARD" ? "pay-active" : ""}`}
              onClick={() => setPaymentMethod("CARD")}
            >
              💳 Card
            </button>
            <button
              className={`pay-tab ${paymentMethod === "CREDIT" ? "pay-active" : ""}`}
              onClick={() => setPaymentMethod("CREDIT")}
            >
              📒 Udhar
            </button>
          </div>

          {/* Cash Tender Calculation Helper */}
          {paymentMethod === "CASH" && (
            <div className="cash-tender-area">
              <div className="tender-input-row">
                <span className="tender-label">Cash Received:</span>
                <input
                  type="number"
                  placeholder={`e.g. ${grandTotal}`}
                  value={cashTendered}
                  onChange={(e) => setCashTendered(e.target.value)}
                  className="tender-input"
                />
                <span className="change-text">
                  Change: <strong>{currency}{changeDue.toFixed(2)}</strong>
                </span>
              </div>
              <div className="quick-denominations">
                <button type="button" onClick={() => setCashTendered(String(grandTotal))} className="denom-btn">
                  Exact (₹{grandTotal})
                </button>
                <button type="button" onClick={() => setCashTendered(String(Math.ceil(grandTotal / 100) * 100))} className="denom-btn">
                  ₹{Math.ceil(grandTotal / 100) * 100 || 100}
                </button>
                <button type="button" onClick={() => setCashTendered("500")} className="denom-btn">
                  ₹500
                </button>
                <button type="button" onClick={() => setCashTendered("2000")} className="denom-btn">
                  ₹2000
                </button>
              </div>
            </div>
          )}

          {/* UPI QR Display */}
          {paymentMethod === "UPI" && (
            <div className="upi-qr-box">
              <Icons.QrCode size={36} color="#4F46E5" />
              <div className="upi-info">
                <span className="upi-vpa">{storeState.settings?.upiId || "shopsavy@upi"}</span>
                <span className="upi-amt">Scan to pay <strong>{currency}{grandTotal}</strong> via GPay/PhonePe/Paytm</span>
              </div>
            </div>
          )}

          {/* Complete Sale Button */}
          <button
            className="btn-complete-sale"
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            <Icons.CheckCircle size={20} />
            <span>COMPLETE SALE ({currency}{grandTotal})</span>
          </button>
        </div>
      </div>

      {/* STICKY FLOATING CART BAR FOR TABLET & MOBILE */}
      <div className="mobile-cart-bar">
        <div className="mobile-cart-bar-left" onClick={() => setIsCartOpen(true)}>
          <div className="mobile-cart-icon-badge">
            <Icons.ShoppingCart size={20} color="#ffffff" />
            {totalItemsCount > 0 && (
              <span className="mobile-cart-badge-count">{totalItemsCount}</span>
            )}
          </div>
          <div className="mobile-cart-text-info">
            <span className="mobile-cart-info-count">
              {totalItemsCount} {totalItemsCount === 1 ? "item" : "items"} in cart
            </span>
            <span className="mobile-cart-info-total">
              {currency}{grandTotal.toFixed(2)}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="btn-mobile-view-cart"
          onClick={() => setIsCartOpen(true)}
        >
          <span>View Cart</span>
          <span className="cart-arrow">&rarr;</span>
        </button>
      </div>

      {/* Variant Selector Modal */}
      {variantModalProduct && (
        <div className="modal-overlay" onClick={() => setVariantModalProduct(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Select Variant: {variantModalProduct.name}</h3>
              <button className="modal-close" onClick={() => setVariantModalProduct(null)}>✕</button>
            </div>
            <div className="variant-list">
              {variantModalProduct.variants?.map((v) => (
                <div key={v.id} className="variant-item-card" onClick={() => {
                  addToCart(variantModalProduct, v);
                  setVariantModalProduct(null);
                }}>
                  <div className="var-info">
                    <span className="var-name">{v.name}</span>
                    <span className="var-sku">SKU: {v.sku} • Stock: {v.stock}</span>
                  </div>
                  <div className="var-price-btn">
                    <span>{currency}{v.sellingPrice}</span>
                    <button className="btn-select-var">+ Add</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Parked Sales Drawer Modal */}
      {parkedSalesModalOpen && (
        <div className="modal-overlay" onClick={() => setParkedSalesModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Parked Sales Carts ({parkedSales.length})</h3>
              <button className="modal-close" onClick={() => setParkedSalesModalOpen(false)}>✕</button>
            </div>
            <div className="parked-list">
              {parkedSales.length === 0 ? (
                <div className="empty-parked">No parked carts found.</div>
              ) : (
                parkedSales.map((p) => (
                  <div key={p.id} className="parked-card">
                    <div>
                      <strong>{p.customerName}</strong>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>
                        {p.items?.length} items • {currency}{p.grandTotal} • {new Date(p.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button className="btn-primary" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => handleResumeSale(p.id)}>
                        Resume
                      </button>
                      <button className="btn-danger" onClick={() => store.deleteParkedSale(p.id)}>
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Add Customer Modal */}
      {newCustomerModalOpen && (
        <div className="modal-overlay" onClick={() => setNewCustomerModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleCreateCustomer}>
              <div className="modal-header">
                <h3 className="modal-title">Quick Register Customer</h3>
                <button type="button" className="modal-close" onClick={() => setNewCustomerModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={newCustName}
                    onChange={(e) => setNewCustName(e.target.value)}
                    className="form-input"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. 9876500001"
                    value={newCustPhone}
                    onChange={(e) => setNewCustPhone(e.target.value)}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Save & Select Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Barcode Camera Modal */}
      {scannerOpen && (
        <BarcodeScannerModal
          onScan={handleBarcodeScan}
          onClose={() => setScannerOpen(false)}
        />
      )}

      {/* Thermal Receipt Print Modal */}
      {completedSale && (
        <ThermalReceiptModal
          sale={completedSale}
          settings={storeState.settings}
          onClose={() => setCompletedSale(null)}
        />
      )}

      <style jsx>{`
        .pos-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(370px, 420px);
          gap: 16px;
          height: calc(100vh - 105px);
          max-height: calc(100vh - 105px);
          width: 100%;
          max-width: 100%;
          min-width: 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .catalog-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .catalog-top-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 0;
          flex-shrink: 0;
        }

        .pos-search-box {
          position: relative;
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          background: transparent;
          border: none;
          padding: 0;
          box-shadow: none;
        }

        .pos-search-box:focus-within {
          border: none;
          box-shadow: none;
        }

        .clear-search {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 2px 6px;
          font-size: 14px;
          flex-shrink: 0;
        }

        .clear-search:hover {
          color: #0f172a;
        }

        .btn-camera-scan {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          flex-shrink: 0;
          min-height: 40px;
          transition: all 0.15s;
        }

        .btn-camera-scan:hover {
          background: #f8fafc;
          border-color: #94a3b8;
        }

        .btn-top-cart {
          display: none;
          align-items: center;
          justify-content: center;
          position: relative;
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
          min-height: 40px;
          transition: background 0.15s;
        }

        .btn-top-cart:hover {
          background: #4338ca;
        }

        .top-cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #ef4444;
          color: #ffffff;
          font-size: 10px;
          font-weight: 800;
          min-width: 18px;
          height: 18px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .category-scroll {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          overflow-y: hidden;
          padding-bottom: 4px;
          flex-shrink: 0;
          white-space: nowrap;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
          width: 100%;
          min-width: 0;
        }

        .category-scroll::-webkit-scrollbar {
          display: none;
        }

        .cat-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          color: #475569;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          transition: all 0.15s;
          min-height: 32px;
        }

        .cat-chip:hover {
          border-color: #cbd5e1;
          background: #f8fafc;
        }

        .cat-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
          gap: 12px;
          overflow-y: auto;
          padding-right: 4px;
          padding-bottom: 8px;
          flex: 1;
          min-height: 0;
          align-content: start;
        }

        .product-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: transform 0.1s, border-color 0.1s, box-shadow 0.1s;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          user-select: none;
        }

        .product-card:hover {
          border-color: #4f46e5;
          box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.15);
          transform: translateY(-2px);
        }

        .card-out {
          opacity: 0.6;
        }

        .card-thumb-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          height: auto;
          background: #f1f5f9;
          overflow: hidden;
        }

        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .stock-indicator {
          position: absolute;
          top: 6px;
          right: 6px;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          z-index: 2;
          white-space: nowrap;
          max-width: calc(100% - 12px);
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .st-ok { background: rgba(16, 185, 129, 0.92); color: #ffffff; }
        .st-low { background: rgba(245, 158, 11, 0.92); color: #ffffff; }
        .st-out { background: rgba(239, 68, 68, 0.92); color: #ffffff; }

        .variant-tag {
          position: absolute;
          bottom: 6px;
          left: 6px;
          background: rgba(15, 23, 42, 0.75);
          color: #ffffff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
          z-index: 2;
        }

        .card-content {
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          justify-content: space-between;
        }

        .card-prod-title {
          font-size: 12px;
          font-weight: 600;
          color: #0f172a;
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          word-break: break-word;
        }

        .card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 4px;
          gap: 4px;
        }

        .card-sku {
          font-size: 10px;
          color: #64748b;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .card-price {
          font-size: 14px;
          font-weight: 800;
          color: #4f46e5;
          white-space: nowrap;
        }

        .empty-catalog {
          grid-column: 1 / -1;
          text-align: center;
          padding: 50px 20px;
          color: #94a3b8;
          font-size: 13px;
        }

        /* Cart Column - Desktop Default */
        .cart-column {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .cart-header {
          padding: 10px 14px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .cart-header-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-title-meta {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cart-title-heading {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .cart-count-pill {
          background: #eef2ff;
          color: #4f46e5;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 10px;
        }

        .btn-close-cart-drawer {
          display: none;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          width: 30px;
          height: 30px;
          font-size: 14px;
          color: #64748b;
          cursor: pointer;
        }

        .btn-close-cart-drawer:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .customer-select-row {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 0;
        }

        .cust-input-group {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 10px;
          box-sizing: border-box;
        }

        .customer-select {
          flex: 1;
          min-width: 0;
          width: 100%;
          border: none;
          outline: none;
          font-size: 12px;
          font-weight: 600;
          color: #1e293b;
          background: transparent;
          text-overflow: ellipsis;
        }

        .btn-add-cust {
          background: #eef2ff;
          color: #4f46e5;
          border: 1px solid #c7d2fe;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          min-height: 32px;
        }

        .cart-top-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .cart-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 5px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          min-height: 28px;
        }

        .cart-action-btn:hover:not(:disabled) {
          border-color: #94a3b8;
          background: #f8fafc;
        }

        .cart-action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-clear {
          margin-left: auto;
          color: #ef4444;
        }

        .customer-udhar-alert {
          background: #fffbeb;
          border-bottom: 1px solid #fef3c7;
          padding: 6px 12px;
          font-size: 11px;
          color: #b45309;
          flex-shrink: 0;
        }

        .cart-items-scroll {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          -webkit-overflow-scrolling: touch;
        }

        .cart-empty-view {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: #94a3b8;
          text-align: center;
          padding: 20px;
        }

        .empty-title {
          font-size: 14px;
          font-weight: 700;
          color: #64748b;
          margin-top: 8px;
        }

        .empty-sub {
          font-size: 12px;
          margin-top: 2px;
        }

        .cart-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          background: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 8px;
          gap: 8px;
        }

        .cart-item-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .cart-item-name {
          font-size: 12px;
          font-weight: 600;
          color: #0f172a;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cart-item-unit {
          font-size: 11px;
          color: #64748b;
        }

        .cart-item-qty-controls {
          display: flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 2px 4px;
          flex-shrink: 0;
        }

        .qty-btn {
          width: 24px;
          height: 24px;
          border: none;
          background: transparent;
          font-weight: bold;
          color: #334155;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .qty-btn:hover {
          background: #f1f5f9;
          border-radius: 4px;
        }

        .qty-val {
          font-size: 12px;
          font-weight: 700;
          min-width: 18px;
          text-align: center;
        }

        .cart-item-total {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          min-width: 50px;
          text-align: right;
          flex-shrink: 0;
        }

        .btn-del-item {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          font-size: 14px;
          flex-shrink: 0;
        }

        .btn-del-item:hover {
          color: #ef4444;
        }

        .cart-calculations {
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex-shrink: 0;
        }

        .calc-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          gap: 6px;
          flex-wrap: wrap;
        }

        .calc-label {
          color: #64748b;
          font-weight: 500;
        }

        .calc-val {
          font-weight: 600;
          color: #1e293b;
        }

        .discount-inputs {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .disc-toggle {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          min-height: 24px;
        }

        .disc-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .disc-input {
          width: 54px;
          border: 1px solid #cbd5e1;
          border-radius: 4px;
          padding: 2px 6px;
          font-size: 11px;
          outline: none;
        }

        .calc-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 2px 0;
        }

        .total-row {
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
        }

        .total-val {
          color: #4f46e5;
          font-size: 18px;
        }

        .payment-section {
          padding: 10px 14px 14px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .payment-tabs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 6px;
        }

        .pay-tab {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          padding: 8px 4px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          color: #334155;
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 38px;
          white-space: nowrap;
        }

        .pay-tab:hover {
          background: #e2e8f0;
        }

        .pay-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .cash-tender-area {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .tender-input-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          flex-wrap: wrap;
        }

        .tender-input {
          width: 90px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 4px 8px;
          font-size: 13px;
          font-weight: 700;
          outline: none;
        }

        .change-text {
          color: #047857;
          margin-left: auto;
          font-size: 11px;
        }

        .quick-denominations {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .denom-btn {
          flex: 1 1 calc(25% - 4px);
          min-width: 48px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 5px 4px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 600;
          color: #1e293b;
          cursor: pointer;
          text-align: center;
          min-height: 28px;
        }

        .denom-btn:hover {
          background: #f1f5f9;
        }

        .upi-qr-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
        }

        .upi-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .upi-vpa {
          font-size: 12px;
          font-weight: 700;
          color: #4f46e5;
          word-break: break-all;
        }

        .upi-amt {
          font-size: 11px;
          color: #64748b;
        }

        .btn-complete-sale {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
          transition: all 0.15s;
          min-height: 46px;
          width: 100%;
        }

        .btn-complete-sale:hover {
          background: #059669;
          transform: translateY(-1px);
        }

        .btn-complete-sale:disabled {
          background: #94a3b8;
          box-shadow: none;
          cursor: not-allowed;
          transform: none;
        }

        /* Mobile Bottom Floating Bar (Hidden on Desktop/Laptop) */
        .mobile-cart-bar {
          display: none;
        }

        .cart-drawer-backdrop {
          display: none;
        }

        /* Modals */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          flex-shrink: 0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          font-size: 16px;
          padding: 2px 6px;
        }

        .variant-list, .parked-list {
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-height: 350px;
          overflow-y: auto;
        }

        .variant-item-card, .parked-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          cursor: pointer;
          gap: 8px;
        }

        .variant-item-card:hover {
          border-color: #4f46e5;
          background: #eef2ff;
        }

        .var-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .var-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .var-sku {
          font-size: 11px;
          color: #64748b;
        }

        .var-price-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 800;
          color: #4f46e5;
          flex-shrink: 0;
        }

        .btn-select-var {
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
        }

        .pos-img-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0f172a;
          color: #64748b;
          gap: 2px;
          user-select: none;
        }

        .pos-fallback-text {
          font-size: 10px;
          font-weight: 500;
          color: #64748b;
        }

        /* ============================================================
           RESPONSIVE BREAKPOINTS
           ============================================================ */

        /* LAPTOP (900px - 1199px) */
        @media (max-width: 1199px) and (min-width: 900px) {
          .pos-layout {
            grid-template-columns: minmax(0, 1.35fr) minmax(320px, 350px);
            gap: 12px;
            height: calc(100vh - 95px);
            max-height: calc(100vh - 95px);
          }

          .product-grid {
            grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
            gap: 10px;
          }

          .cart-header,
          .cart-calculations,
          .payment-section {
            padding: 8px 10px;
          }

          .pay-tab {
            font-size: 10px;
            padding: 6px 2px;
          }

          .quick-denominations {
            gap: 3px;
          }

          .denom-btn {
            font-size: 9px;
            padding: 4px 2px;
          }
        }

        /* TABLET & MOBILE (<900px) */
        @media (max-width: 899px) {
          .pos-layout {
            grid-template-columns: 1fr;
            height: auto;
            max-height: none;
            overflow: visible;
            padding-bottom: 84px; /* Clearance for sticky mobile cart bar */
          }

          .catalog-column {
            height: auto;
            overflow: visible;
          }

          .product-grid {
            overflow-y: visible;
            max-height: none;
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 10px;
          }

          /* Show Cart Trigger in Top Bar */
          .btn-top-cart {
            display: inline-flex;
          }

          /* Sticky Mobile / Tablet Bottom Cart Floating Bar */
          .mobile-cart-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: fixed;
            bottom: 68px; /* sits right above mobile-bottom-nav */
            left: 12px;
            right: 12px;
            background: #0f172a;
            color: #ffffff;
            padding: 8px 12px;
            border-radius: 12px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
            z-index: 95;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }

          .mobile-cart-bar-left {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            flex: 1;
            min-width: 0;
          }

          .mobile-cart-icon-badge {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 38px;
            height: 38px;
            background: #4f46e5;
            border-radius: 10px;
            flex-shrink: 0;
          }

          .mobile-cart-badge-count {
            position: absolute;
            top: -4px;
            right: -4px;
            background: #ef4444;
            color: #ffffff;
            font-size: 10px;
            font-weight: 800;
            min-width: 18px;
            height: 18px;
            border-radius: 9px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 4px;
          }

          .mobile-cart-text-info {
            display: flex;
            flex-direction: column;
            min-width: 0;
          }

          .mobile-cart-info-count {
            font-size: 11px;
            color: #94a3b8;
          }

          .mobile-cart-info-total {
            font-size: 15px;
            font-weight: 800;
            color: #ffffff;
          }

          .btn-mobile-view-cart {
            display: flex;
            align-items: center;
            gap: 6px;
            background: #10b981;
            color: #ffffff;
            border: none;
            padding: 8px 14px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            flex-shrink: 0;
            min-height: 40px;
            transition: background 0.15s;
          }

          .btn-mobile-view-cart:hover {
            background: #059669;
          }

          /* Cart Drawer Overlay & Container */
          .cart-drawer-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(4px);
            z-index: 998;
          }

          .cart-column {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 90vh;
            max-height: 90vh;
            border-radius: 16px 16px 0 0;
            z-index: 999;
            box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.3);
            transform: translateY(105%);
            transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            flex-direction: column;
          }

          .cart-column.cart-drawer-open {
            transform: translateY(0);
          }

          .btn-close-cart-drawer {
            display: flex;
          }

          .payment-tabs {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* MOBILE (<600px) */
        @media (max-width: 599px) {
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .card-thumb-wrapper {
            aspect-ratio: 16 / 11;
          }

          .scan-btn-label {
            display: none;
          }

          .btn-camera-scan {
            padding: 8px 10px;
          }

          .btn-top-cart {
            padding: 8px 10px;
          }

          .pos-search-input {
            font-size: 13px;
          }

          .cart-column {
            height: 94vh;
            max-height: 94vh;
          }

          .mobile-cart-bar {
            bottom: 66px;
            left: 8px;
            right: 8px;
            padding: 6px 10px;
          }

          .btn-mobile-view-cart {
            padding: 7px 10px;
            font-size: 12px;
          }
        }

        /* VERY SMALL MOBILE (<380px) */
        @media (max-width: 379px) {
          .product-grid {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 8px;
          }

          .pos-search-box {
            padding: 0;
          }

          .pos-search-input {
            font-size: 12px;
          }

          .cat-chip {
            padding: 5px 10px;
            font-size: 11px;
          }

          .cart-column {
            height: 100vh;
            max-height: 100vh;
            border-radius: 0;
          }

          .denom-btn {
            flex: 1 1 calc(50% - 4px);
          }

          .btn-complete-sale {
            font-size: 13px;
            padding: 10px;
          }
        }

        /* ============================================================
           DARK THEME OVERRIDES
           ============================================================ */
        :global([data-theme="dark"]) .pos-catalog-panel,
        :global([data-theme="dark"]) .cart-column {
          background: #111827 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .catalog-toolbar,
        :global([data-theme="dark"]) .cart-header,
        :global([data-theme="dark"]) .cart-calculations {
          background: #090d16 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .pos-search-box {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }

        :global([data-theme="dark"]) .search-box-pos,
        :global([data-theme="dark"]) .cust-input-group,
        :global([data-theme="dark"]) .cash-tender-area,
        :global([data-theme="dark"]) .upi-qr-box {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .pos-search-input,
        :global([data-theme="dark"]) .search-input-pos,
        :global([data-theme="dark"]) .customer-select,
        :global([data-theme="dark"]) .tender-input,
        :global([data-theme="dark"]) .disc-input {
          color: #f8fafc !important;
          background: transparent !important;
        }

        :global([data-theme="dark"]) .product-card {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .card-thumb-wrapper {
          background: #0f172a !important;
        }

        :global([data-theme="dark"]) .card-prod-title,
        :global([data-theme="dark"]) .card-price,
        :global([data-theme="dark"]) .cart-item-name,
        :global([data-theme="dark"]) .cart-title-heading,
        :global([data-theme="dark"]) .total-row,
        :global([data-theme="dark"]) .calc-val,
        :global([data-theme="dark"]) .empty-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .card-sku,
        :global([data-theme="dark"]) .cart-item-unit,
        :global([data-theme="dark"]) .calc-label,
        :global([data-theme="dark"]) .empty-sub,
        :global([data-theme="dark"]) .empty-catalog {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .cart-item-row {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .cart-item-qty-controls {
          background: #090d16 !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .qty-btn,
        :global([data-theme="dark"]) .qty-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .cart-item-total {
          color: #818cf8 !important;
        }

        :global([data-theme="dark"]) .cart-action-btn,
        :global([data-theme="dark"]) .denom-btn,
        :global([data-theme="dark"]) .disc-toggle,
        :global([data-theme="dark"]) .pay-tab,
        :global([data-theme="dark"]) .btn-camera-scan,
        :global([data-theme="dark"]) .btn-close-cart-drawer {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .cat-chip,
        :global([data-theme="dark"]) .category-chip {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .cat-active,
        :global([data-theme="dark"]) .chip-active {
          background: #4f46e5 !important;
          border-color: #4f46e5 !important;
          color: #ffffff !important;
        }

        :global([data-theme="dark"]) .btn-add-cust {
          background: #312e81 !important;
          border-color: #4338ca !important;
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .cart-count-pill {
          background: #312e81 !important;
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .customer-udhar-alert {
          background: #451a03 !important;
          border-color: #78350f !important;
          color: #fde68a !important;
        }

        :global([data-theme="dark"]) .variant-modal-box,
        :global([data-theme="dark"]) .modal-box {
          background: #111827 !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .variant-header,
        :global([data-theme="dark"]) .modal-header {
          background: #090d16 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .variant-title,
        :global([data-theme="dark"]) .modal-title,
        :global([data-theme="dark"]) .var-name {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .variant-item-card,
        :global([data-theme="dark"]) .parked-card {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .variant-item-card:hover,
        :global([data-theme="dark"]) .parked-card:hover {
          background: #312e81 !important;
          border-color: #6366f1 !important;
        }

        :global([data-theme="dark"]) .mobile-cart-bar {
          background: #1e293b !important;
          border-color: #374151 !important;
        }
      `}</style>
    </div>
  );
}

export default function POSPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          <Icons.POS size={36} color="#4F46E5" />
          <p style={{ marginTop: "12px", fontWeight: "600" }}>Launching POS Terminal...</p>
        </div>
      }
    >
      <POSContent />
    </Suspense>
  );
}
