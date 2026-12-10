// src/frontend/stores/retailStore.ts
// Production-grade reactive State & Business Logic Engine for ShopSavy Retail OS (PostgreSQL-backed)

"use client";

class RetailStore {
  listeners: Set<(state: any) => void>;
  state: any;
  hydrated: boolean;

  constructor() {
    this.listeners = new Set();
    this.hydrated = false;
    this.state = this.getInitialState();
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("shopsavy_retail_store_v2");
      } catch {}
      void this.hydrateFromDatabase();
    }
  }

  async hydrateFromDatabase() {
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.success && json.data) {
        this.state = {
          ...this.getInitialState(),
          ...json.data,
          currentStaffId: json.data.staff?.[0]?.id || "staff_1",
        };
      }
    } catch (e) {
      console.warn("Failed to hydrate store from PostgreSQL:", e);
    } finally {
      this.hydrated = true;
      this.notify();
    }
  }

  async syncToDatabase(action: string, payload: any) {
    if (typeof window === "undefined") return;
    try {
      await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, payload }),
      });
    } catch (e) {
      console.error(`Failed to sync ${action} to PostgreSQL:`, e);
    }
  }

  getInitialState() {
    return {
      settings: {
        shopName: "ShopSavy SuperMart",
        tagline: "",
        ownerName: "",
        phone: "",
        email: "",
        gstin: "",
        address: "",
        currency: "₹",
        currencyCode: "INR",
        timezone: "Asia/Kolkata",
        invoicePrefix: "INV-",
        defaultTaxRate: 5,
        taxInclusive: true,
        receiptFooter: "Thank you for shopping with us!",
        upiId: "",
        allowNegativeStock: false,
        defaultReorderThreshold: 10,
        expiryWarningDays: 7,
        activeStoreId: "default_store",
        stores: [],
      },
      staff: [],
      currentStaffId: "staff_1",
      categories: [],
      suppliers: [],
      customers: [],
      products: [],
      batches: [],
      purchaseOrders: [],
      sales: [],
      stockMovements: [],
      expenses: [],
      udharTransactions: [],
      supplierTransactions: [],
      activityLogs: [],
      parkedSales: [],
      soundEnabled: true,
    };
  }

  saveState() {
    this.notify();
  }

  subscribe(listener: (state: any) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  getState() {
    return this.state;
  }

  // --- AUDIO FEEDBACK ---
  playBeep() {
    if (!this.state.soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }

  playSuccessChime() {
    if (!this.state.soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.25);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    this.saveState();
  }

  // --- USER & RBAC ---
  getCurrentStaff() {
    return (
      this.state.staff.find((s) => s.id === this.state.currentStaffId) ||
      this.state.staff[0]
    );
  }

  setCurrentStaff(staffId) {
    this.state.currentStaffId = staffId;
    const staff = this.getCurrentStaff();
    this.logActivity("STAFF_SWITCH", `Switched active user to ${staff.name} (${staff.role})`);
    this.saveState();
  }

  // Check role capabilities: OWNER, MANAGER, CASHIER, INVENTORY_MANAGER, ACCOUNTANT
  can(action) {
    const role = this.getCurrentStaff()?.role || "CASHIER";
    if (role === "OWNER") return true;

    const matrix = {
      VIEW_COST_PRICE: ["OWNER", "MANAGER", "ACCOUNTANT"],
      VIEW_PROFIT: ["OWNER", "MANAGER", "ACCOUNTANT"],
      DELETE_SALE: ["OWNER"],
      DELETE_PRODUCT: ["OWNER", "MANAGER"],
      EDIT_PRICES: ["OWNER", "MANAGER"],
      PERFORM_STOCK_COUNT: ["OWNER", "MANAGER", "INVENTORY_MANAGER"],
      CREATE_PO: ["OWNER", "MANAGER", "INVENTORY_MANAGER"],
      MANAGE_STAFF: ["OWNER"],
      MANAGE_SETTINGS: ["OWNER"],
      VIEW_REPORTS: ["OWNER", "MANAGER", "ACCOUNTANT"],
      RECORD_EXPENSES: ["OWNER", "MANAGER", "ACCOUNTANT"],
      PROCESS_POS: ["OWNER", "MANAGER", "CASHIER", "INVENTORY_MANAGER", "ACCOUNTANT"],
      MANAGE_CUSTOMERS: ["OWNER", "MANAGER", "CASHIER", "ACCOUNTANT"],
    };

    return (matrix[action] || []).includes(role);
  }

  // --- AUDIT LOG ---
  logActivity(action, details) {
    const staff = this.getCurrentStaff();
    const newLog = {
      id: `act_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
      actor: staff.name,
      role: staff.role,
      action,
      details,
    };
    this.state.activityLogs = [newLog, ...this.state.activityLogs.slice(0, 199)];
  }

  // --- ATOMIC STOCK MOVEMENT LEDGER ---
  recordStockMovement({
    productId,
    productName,
    sku,
    type, // SALE, SALE_RETURN, PURCHASE, PURCHASE_RETURN, DAMAGE, LOSS, THEFT, EXPIRED, STOCK_COUNT, MANUAL_ADJUSTMENT, TRANSFER_IN, TRANSFER_OUT
    quantityDelta,
    previousStock,
    newStock,
    reference = "",
    reason = "",
    storeId = null,
  }) {
    const staff = this.getCurrentStaff();
    const movement = {
      id: `mov_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      date: new Date().toISOString(),
      productId,
      productName,
      sku,
      type,
      quantityDelta,
      previousStock,
      newStock,
      reference,
      reason,
      staffName: staff.name,
      storeId: storeId || this.state.settings.activeStoreId,
    };
    this.state.stockMovements = [movement, ...this.state.stockMovements];
    return movement;
  }

  // --- PRODUCTS & VARIANTS ---
  addProduct(productData) {
    const id = `prod_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const product = {
      id,
      sku: productData.sku || `SKU-${Date.now().toString().slice(-4)}`,
      barcode: productData.barcode || `${Math.floor(1000000000000 + Math.random() * 9000000000000)}`,
      name: productData.name,
      category: productData.category || "cat_staples",
      brand: productData.brand || "General",
      description: productData.description || "",
      image: productData.image || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&auto=format&fit=crop&q=60",
      purchasePrice: Number(productData.purchasePrice) || 0,
      sellingPrice: Number(productData.sellingPrice) || 0,
      mrp: Number(productData.mrp) || Number(productData.sellingPrice) || 0,
      taxRate: Number(productData.taxRate) || 0,
      stock: Number(productData.stock) || 0,
      minStock: Number(productData.minStock) || this.state.settings.defaultReorderThreshold,
      reorderQuantity: Number(productData.reorderQuantity) || 20,
      unit: productData.unit || "pcs",
      supplierId: productData.supplierId || "",
      location: productData.location || "General Shelf",
      hasVariants: Boolean(productData.hasVariants),
      variants: productData.variants || [],
      hasBatches: Boolean(productData.hasBatches),
      status: Number(productData.stock) <= 0 ? "OUT_OF_STOCK" : Number(productData.stock) <= (Number(productData.minStock) || 10) ? "LOW_STOCK" : "IN_STOCK",
      avgDailySales: 5,
      storeStocks: {
        [this.state.settings.activeStoreId]: Number(productData.stock) || 0,
      },
    };

    this.state.products = [product, ...this.state.products];
    if (product.stock > 0) {
      this.recordStockMovement({
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        type: "MANUAL_ADJUSTMENT",
        quantityDelta: product.stock,
        previousStock: 0,
        newStock: product.stock,
        reason: "Initial product creation stock",
      });
    }
    this.logActivity("PRODUCT_CREATED", `Added new product ${product.name} (SKU: ${product.sku}, Stock: ${product.stock})`);
    this.saveState();
    void this.syncToDatabase("ADD_PRODUCT", product);
    return product;
  }

  updateProduct(id, updates) {
    const idx = this.state.products.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const old = this.state.products[idx];
    const prevStock = old.stock;
    const newStock = updates.stock !== undefined ? Number(updates.stock) : prevStock;

    if (newStock !== prevStock) {
      this.recordStockMovement({
        productId: old.id,
        productName: updates.name || old.name,
        sku: updates.sku || old.sku,
        type: "MANUAL_ADJUSTMENT",
        quantityDelta: newStock - prevStock,
        previousStock: prevStock,
        newStock: newStock,
        reason: updates.stockAdjustmentReason || "Manual stock adjustment in product details",
      });
    }

    const updated = {
      ...old,
      ...updates,
      stock: newStock,
      status: newStock <= 0 ? "OUT_OF_STOCK" : newStock <= (updates.minStock ?? old.minStock) ? "LOW_STOCK" : "IN_STOCK",
    };

    this.state.products[idx] = updated;
    this.logActivity("PRODUCT_UPDATED", `Updated product ${updated.name} (Price: ₹${updated.sellingPrice}, Stock: ${updated.stock})`);
    this.saveState();
    void this.syncToDatabase("UPDATE_PRODUCT", { id, ...updates, stock: newStock, status: updated.status });
    return updated;
  }

  deleteProduct(id) {
    const prod = this.state.products.find((p) => p.id === id);
    if (!prod) return false;
    this.state.products = this.state.products.filter((p) => p.id !== id);
    this.logActivity("PRODUCT_DELETED", `Deleted product ${prod.name} (SKU: ${prod.sku})`);
    this.saveState();
    void this.syncToDatabase("DELETE_PRODUCT", { id });
    return true;
  }

  // --- POS CHECKOUT & ATOMIC SALES ---
  completeSale({
    customerId = null,
    customerName = "Walk-in Customer",
    customerPhone = "",
    items, // [{ productId, variantId, productName, sku, quantity, unitPrice, costPrice, discount, taxRate, total }]
    subtotal,
    discountTotal = 0,
    taxTotal = 0,
    grandTotal,
    paymentMethod = "CASH", // CASH, UPI, CARD, CREDIT (Udhar), SPLIT
    notes = "",
  }) {
    const staff = this.getCurrentStaff();
    const invoiceNumber = `${this.state.settings.invoicePrefix}${Math.floor(10000 + Math.random() * 90000)}`;
    const saleId = `sale_${Date.now()}`;

    // 1. Atomically deduct inventory & write StockMovement records
    for (const item of items) {
      const prodIdx = this.state.products.findIndex((p) => p.id === item.productId);
      if (prodIdx !== -1) {
        const prod = this.state.products[prodIdx];
        const prevStock = prod.stock;
        const newStock = Math.max(0, prevStock - item.quantity);

        // Handle variant stock if variant purchased
        let variants = prod.variants;
        if (item.variantId && Array.isArray(variants)) {
          variants = variants.map((v) =>
            v.id === item.variantId ? { ...v, stock: Math.max(0, (v.stock || 0) - item.quantity) } : v
          );
        }

        this.state.products[prodIdx] = {
          ...prod,
          stock: newStock,
          variants,
          status: newStock <= 0 ? "OUT_OF_STOCK" : newStock <= prod.minStock ? "LOW_STOCK" : "IN_STOCK",
        };

        this.recordStockMovement({
          productId: prod.id,
          productName: item.productName || prod.name,
          sku: item.sku || prod.sku,
          type: "SALE",
          quantityDelta: -item.quantity,
          previousStock: prevStock,
          newStock: newStock,
          reference: invoiceNumber,
          reason: `Sold via POS (${paymentMethod})`,
        });
      }
    }

    // 2. Handle Customer Udhar (Credit) and Loyalty Points
    if (customerId) {
      const custIdx = this.state.customers.findIndex((c) => c.id === customerId);
      if (custIdx !== -1) {
        const cust = this.state.customers[custIdx];
        const earnedPoints = Math.floor(grandTotal / 100);
        let newBalance = cust.outstandingBalance;

        if (paymentMethod === "CREDIT") {
          newBalance += grandTotal;
          // Record Udhar entry
          const udharTx = {
            id: `udh_${Date.now()}`,
            customerId: cust.id,
            customerName: cust.name,
            date: new Date().toISOString(),
            type: "CREDIT_PURCHASE",
            amount: grandTotal,
            balanceAfter: newBalance,
            reference: invoiceNumber,
            notes: `Purchase on credit (Bill #${invoiceNumber})`,
          };
          this.state.udharTransactions = [udharTx, ...this.state.udharTransactions];
        }

        this.state.customers[custIdx] = {
          ...cust,
          totalPurchases: (cust.totalPurchases || 0) + grandTotal,
          orderCount: (cust.orderCount || 0) + 1,
          loyaltyPoints: (cust.loyaltyPoints || 0) + earnedPoints,
          outstandingBalance: newBalance,
          lastPurchaseDate: new Date().toISOString(),
        };
      }
    }

    // 3. Create Sale record
    const saleRecord = {
      id: saleId,
      invoiceNumber,
      customerId,
      customerName,
      customerPhone,
      cashierName: staff.name,
      cashierId: staff.id,
      date: new Date().toISOString(),
      items,
      subtotal,
      discountTotal,
      taxTotal,
      grandTotal,
      paymentMethod,
      paymentStatus: paymentMethod === "CREDIT" ? "PENDING_UDHAR" : "PAID",
      storeId: this.state.settings.activeStoreId,
      status: "COMPLETED",
      notes,
    };

    this.state.sales = [saleRecord, ...this.state.sales];
    this.logActivity("INVOICE_CREATED", `Completed sale #${invoiceNumber} for ₹${grandTotal} (${paymentMethod}) to ${customerName}`);
    this.playSuccessChime();
    this.saveState();
    void this.syncToDatabase("CREATE_SALE", saleRecord);

    return saleRecord;
  }

  // --- HOLD / PARK & RESUME SALES ---
  parkSale(cartData) {
    const parked = {
      id: `park_${Date.now()}`,
      timestamp: new Date().toISOString(),
      customerName: cartData.customerName || "Walk-in",
      customerId: cartData.customerId || null,
      items: cartData.items || [],
      subtotal: cartData.subtotal || 0,
      grandTotal: cartData.grandTotal || 0,
    };
    this.state.parkedSales = [parked, ...this.state.parkedSales];
    this.logActivity("SALE_HELD", `Parked cart for ${parked.customerName} (${parked.items.length} items)`);
    this.saveState();
    return parked;
  }

  resumeParkedSale(parkedId) {
    const parked = this.state.parkedSales.find((p) => p.id === parkedId);
    if (!parked) return null;
    this.state.parkedSales = this.state.parkedSales.filter((p) => p.id !== parkedId);
    this.logActivity("SALE_RESUMED", `Resumed parked cart for ${parked.customerName}`);
    this.saveState();
    return parked;
  }

  deleteParkedSale(parkedId) {
    this.state.parkedSales = this.state.parkedSales.filter((p) => p.id !== parkedId);
    this.saveState();
  }

  // --- RETURNS & REFUNDS ---
  processReturn({
    invoiceNumber,
    items, // [{ productId, quantity, returnToStock: boolean, refundAmount, reason }]
    refundTotal,
    refundMethod = "CASH",
    notes = "",
  }) {
    const staff = this.getCurrentStaff();

    // 1. If returnToStock is true, add items back to inventory
    for (const item of items) {
      if (item.returnToStock) {
        const prodIdx = this.state.products.findIndex((p) => p.id === item.productId);
        if (prodIdx !== -1) {
          const prod = this.state.products[prodIdx];
          const prevStock = prod.stock;
          const newStock = prevStock + item.quantity;

          this.state.products[prodIdx] = {
            ...prod,
            stock: newStock,
            status: newStock <= 0 ? "OUT_OF_STOCK" : newStock <= prod.minStock ? "LOW_STOCK" : "IN_STOCK",
          };

          this.recordStockMovement({
            productId: prod.id,
            productName: prod.name,
            sku: prod.sku,
            type: "SALE_RETURN",
            quantityDelta: item.quantity,
            previousStock: prevStock,
            newStock: newStock,
            reference: invoiceNumber,
            reason: `Return refund: ${item.reason || "Customer Return"}`,
          });
        }
      }
    }

    // 2. Update sale record status
    const saleIdx = this.state.sales.findIndex((s) => s.invoiceNumber === invoiceNumber);
    if (saleIdx !== -1) {
      this.state.sales[saleIdx] = {
        ...this.state.sales[saleIdx],
        status: "REFUNDED",
        refundNotes: notes,
        refundedAt: new Date().toISOString(),
        refundTotal,
      };
    }

    this.logActivity("REFUND_PROCESSED", `Processed refund for ${invoiceNumber} (₹${refundTotal} via ${refundMethod})`);
    this.saveState();
  }

  // --- STOCK COUNTS & RECONCILIATIONS ---
  applyStockCountAdjustment({
    counts, // [{ productId, systemCount, physicalCount, difference, reason }]
    notes = "",
  }) {
    const staff = this.getCurrentStaff();
    const countId = `count_${Date.now()}`;

    for (const item of counts) {
      if (item.difference !== 0) {
        const prodIdx = this.state.products.findIndex((p) => p.id === item.productId);
        if (prodIdx !== -1) {
          const prod = this.state.products[prodIdx];
          const prevStock = prod.stock;
          const newStock = Math.max(0, item.physicalCount);

          const movementType =
            item.reason === "Damaged"
              ? "DAMAGE"
              : item.reason === "Missing"
              ? "LOSS"
              : item.reason === "Expired"
              ? "EXPIRED"
              : "STOCK_COUNT";

          this.state.products[prodIdx] = {
            ...prod,
            stock: newStock,
            status: newStock <= 0 ? "OUT_OF_STOCK" : newStock <= prod.minStock ? "LOW_STOCK" : "IN_STOCK",
          };

          this.recordStockMovement({
            productId: prod.id,
            productName: prod.name,
            sku: prod.sku,
            type: movementType,
            quantityDelta: item.difference,
            previousStock: prevStock,
            newStock: newStock,
            reference: countId,
            reason: `Physical Count: ${item.reason} (${notes})`,
          });
        }
      }
    }

    this.logActivity("STOCK_COUNT", `Applied physical stock count adjustment for ${counts.length} products`);
    this.saveState();
  }

  // --- PURCHASE ORDERS & RECEIVING ---
  createPurchaseOrder(poData) {
    const poNumber = `PO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const po = {
      id: `po_${Date.now()}`,
      poNumber,
      supplierId: poData.supplierId,
      supplierName: poData.supplierName,
      expectedDate: poData.expectedDate || new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
      orderDate: new Date().toISOString().split("T")[0],
      status: "ORDERED",
      items: poData.items || [],
      subtotal: poData.subtotal || 0,
      tax: poData.tax || 0,
      grandTotal: poData.grandTotal || 0,
      notes: poData.notes || "",
      storeId: this.state.settings.activeStoreId,
      createdAt: new Date().toISOString(),
    };

    this.state.purchaseOrders = [po, ...this.state.purchaseOrders];
    this.logActivity("PO_CREATED", `Created PO #${poNumber} for ${po.supplierName} (₹${po.grandTotal})`);
    this.saveState();
    return po;
  }

  receivePurchaseOrder(poId, receivedItems) {
    const poIdx = this.state.purchaseOrders.findIndex((p) => p.id === poId);
    if (poIdx === -1) return false;

    const po = this.state.purchaseOrders[poIdx];
    let totalReceivedValue = 0;

    // Increment stock for received items
    for (const item of receivedItems) {
      const qty = Number(item.receivedQuantity) || 0;
      if (qty > 0) {
        const prodIdx = this.state.products.findIndex((p) => p.id === item.productId);
        if (prodIdx !== -1) {
          const prod = this.state.products[prodIdx];
          const prevStock = prod.stock;
          const newStock = prevStock + qty;

          this.state.products[prodIdx] = {
            ...prod,
            stock: newStock,
            status: newStock <= 0 ? "OUT_OF_STOCK" : newStock <= prod.minStock ? "LOW_STOCK" : "IN_STOCK",
          };

          this.recordStockMovement({
            productId: prod.id,
            productName: prod.name,
            sku: prod.sku,
            type: "PURCHASE",
            quantityDelta: qty,
            previousStock: prevStock,
            newStock: newStock,
            reference: po.poNumber,
            reason: `Goods receipt from ${po.supplierName}`,
          });

          totalReceivedValue += qty * (item.costPrice || prod.purchasePrice);
        }
      }
    }

    // Update Supplier Balance
    const supIdx = this.state.suppliers.findIndex((s) => s.id === po.supplierId);
    if (supIdx !== -1) {
      const sup = this.state.suppliers[supIdx];
      const newBal = (sup.outstandingBalance || 0) + totalReceivedValue;
      this.state.suppliers[supIdx] = {
        ...sup,
        outstandingBalance: newBal,
      };

      const supTx = {
        id: `sup_tx_${Date.now()}`,
        supplierId: sup.id,
        supplierName: sup.name,
        date: new Date().toISOString(),
        type: "PURCHASE_BILL",
        amount: totalReceivedValue,
        balanceAfter: newBal,
        reference: po.poNumber,
        notes: `Received items against ${po.poNumber}`,
      };
      this.state.supplierTransactions = [supTx, ...this.state.supplierTransactions];
    }

    this.state.purchaseOrders[poIdx] = {
      ...po,
      status: "RECEIVED",
      receivedAt: new Date().toISOString(),
      items: receivedItems,
    };

    this.logActivity("PO_RECEIVED", `Received goods for PO #${po.poNumber} from ${po.supplierName} (₹${totalReceivedValue})`);
    this.playSuccessChime();
    this.saveState();
    return true;
  }

  // --- CUSTOMERS & UDHAR PAYMENTS ---
  addCustomer(customerData) {
    const cust = {
      id: `cust_${Date.now()}`,
      name: customerData.name,
      phone: customerData.phone || "",
      email: customerData.email || "",
      address: customerData.address || "",
      outstandingBalance: Number(customerData.openingBalance) || 0,
      creditLimit: Number(customerData.creditLimit) || 5000,
      loyaltyPoints: 0,
      totalPurchases: 0,
      orderCount: 0,
      lastPurchaseDate: null,
      notes: customerData.notes || "",
      createdAt: new Date().toISOString(),
    };
    this.state.customers = [cust, ...this.state.customers];
    if (cust.outstandingBalance > 0) {
      this.state.udharTransactions = [
        {
          id: `udh_${Date.now()}`,
          customerId: cust.id,
          customerName: cust.name,
          date: new Date().toISOString(),
          type: "OPENING_BALANCE",
          amount: cust.outstandingBalance,
          balanceAfter: cust.outstandingBalance,
          reference: "OPENING",
          notes: "Initial balance upon customer creation",
        },
        ...this.state.udharTransactions,
      ];
    }
    this.logActivity("CUSTOMER_CREATED", `Added customer ${cust.name} (${cust.phone})`);
    this.saveState();
    void this.syncToDatabase("ADD_CUSTOMER", cust);
    return cust;
  }

  recordUdharPayment(customerId, amount, paymentMode = "CASH", notes = "") {
    const custIdx = this.state.customers.findIndex((c) => c.id === customerId);
    if (custIdx === -1) return false;

    const cust = this.state.customers[custIdx];
    const prevBal = cust.outstandingBalance;
    const newBal = Math.max(0, prevBal - Number(amount));

    this.state.customers[custIdx] = {
      ...cust,
      outstandingBalance: newBal,
    };

    const udharTx = {
      id: `udh_${Date.now()}`,
      customerId: cust.id,
      customerName: cust.name,
      date: new Date().toISOString(),
      type: "PAYMENT_RECEIVED",
      amount: -Number(amount),
      balanceAfter: newBal,
      reference: `REC-${Date.now().toString().slice(-4)}`,
      notes: `${paymentMode} payment received: ${notes}`,
    };
    this.state.udharTransactions = [udharTx, ...this.state.udharTransactions];

    this.logActivity("UDHAR_PAYMENT", `Received Udhar payment of ₹${amount} (${paymentMode}) from ${cust.name}. Balance: ₹${newBal}`);
    this.playSuccessChime();
    this.saveState();
    return true;
  }

  // --- SUPPLIERS & SUPPLIER PAYMENTS ---
  addSupplier(supplierData) {
    const sup = {
      id: `sup_${Date.now()}`,
      name: supplierData.name,
      contactPerson: supplierData.contactPerson || "",
      phone: supplierData.phone || "",
      email: supplierData.email || "",
      gstin: supplierData.gstin || "",
      address: supplierData.address || "",
      paymentTerms: supplierData.paymentTerms || "Net 15",
      outstandingBalance: Number(supplierData.openingBalance) || 0,
      categoriesSupplied: supplierData.categoriesSupplied || [],
      rating: 4.8,
      createdAt: new Date().toISOString(),
    };
    this.state.suppliers = [sup, ...this.state.suppliers];
    this.logActivity("SUPPLIER_CREATED", `Added supplier ${sup.name}`);
    this.saveState();
    void this.syncToDatabase("ADD_SUPPLIER", sup);
    return sup;
  }

  recordSupplierPayment(supplierId, amount, paymentMode = "Bank Transfer", notes = "") {
    const supIdx = this.state.suppliers.findIndex((s) => s.id === supplierId);
    if (supIdx === -1) return false;

    const sup = this.state.suppliers[supIdx];
    const prevBal = sup.outstandingBalance;
    const newBal = Math.max(0, prevBal - Number(amount));

    this.state.suppliers[supIdx] = {
      ...sup,
      outstandingBalance: newBal,
    };

    const supTx = {
      id: `sup_tx_${Date.now()}`,
      supplierId: sup.id,
      supplierName: sup.name,
      date: new Date().toISOString(),
      type: "PAYMENT_MADE",
      amount: -Number(amount),
      balanceAfter: newBal,
      reference: `PMT-${Date.now().toString().slice(-4)}`,
      notes: `${paymentMode} payment: ${notes}`,
    };
    this.state.supplierTransactions = [supTx, ...this.state.supplierTransactions];

    this.logActivity("SUPPLIER_PAYMENT", `Paid ₹${amount} to ${sup.name} via ${paymentMode}. Balance: ₹${newBal}`);
    this.saveState();
    return true;
  }

  // --- EXPENSES ---
  addExpense(expenseData) {
    const exp = {
      id: `exp_${Date.now()}`,
      category: expenseData.category || "Miscellaneous",
      amount: Number(expenseData.amount) || 0,
      date: expenseData.date || new Date().toISOString().split("T")[0],
      paymentMode: expenseData.paymentMode || "Cash",
      paidTo: expenseData.paidTo || "",
      description: expenseData.description || "",
      storeId: this.state.settings.activeStoreId,
    };
    this.state.expenses = [exp, ...this.state.expenses];
    this.logActivity("EXPENSE_ADDED", `Recorded expense: ₹${exp.amount} for ${exp.category} (${exp.description})`);
    this.saveState();
    void this.syncToDatabase("ADD_EXPENSE", exp);
    return exp;
  }

  deleteExpense(id) {
    this.state.expenses = this.state.expenses.filter((e) => e.id !== id);
    this.saveState();
  }

  // --- SETTINGS & BUSINESS CONFIG ---
  updateSettings(updates) {
    this.state.settings = { ...this.state.settings, ...updates };
    this.logActivity("SETTINGS_UPDATED", `Updated shop settings`);
    this.saveState();
  }

  setActiveStore(storeId) {
    this.state.settings.activeStoreId = storeId;
    this.saveState();
  }

  // --- BACKUP, RESTORE & RESET ---
  exportBackupJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.state, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `shopsavy_backup_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  importBackupJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.products && parsed.settings) {
        this.state = parsed;
        this.saveState();
        return true;
      }
    } catch (e) {
      console.error("Invalid backup JSON file:", e);
    }
    return false;
  }

  resetToDemoData() {
    this.state = this.getInitialState();
    this.saveState();
  }
}

// Singleton store instance
let storeInstance: RetailStore | null = null;

export function getRetailStore() {
  if (!storeInstance) {
    storeInstance = new RetailStore();
  }
  return storeInstance;
}

export default getRetailStore;
