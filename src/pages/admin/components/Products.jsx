import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Filter,
  RotateCcw,
  Edit2,
  Trash2,
  Copy,
  Plus,
  Package,
  Eye,
  EyeOff,
  Tag,
  Archive,
  Star,
  Upload,
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

const GOLD = '#d99a3f';

/* ─────────────────────── Sparkline ─────────────────────── */
function Sparkline({ color }) {
  // A few slightly different squiggles so the 5 cards don't look identical
  const paths = [
    'M2 18 Q10 6, 18 14 T34 8 T50 2',
    'M2 16 Q10 18, 18 10 T34 12 T50 4',
    'M2 8 Q10 16, 18 10 T34 16 T50 6',
  ];
  const d = paths[Math.abs(color.charCodeAt(1) || 0) % paths.length];
  return (
    <svg className="w-14 h-7 overflow-visible shrink-0" viewBox="0 0 52 22" fill="none">
      <path d={d} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/* ─────────────────────── Toggle switch ─────────────────────── */
function ToggleSwitch({ checked, onChange, title }) {
  return (
    <button
      type="button"
      onClick={onChange}
      title={title}
      className="w-9 h-5 rounded-full flex items-center transition-colors shrink-0"
      style={{ background: checked ? '#22b573' : '#d7dade', padding: 2 }}
    >
      <span
        className="w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
        style={{ transform: checked ? 'translateX(16px)' : 'translateX(0px)' }}
      />
    </button>
  );
}

/* ─────────────────────── Category pill colors ─────────────────────── */
const CATEGORY_PALETTE = [
  { bg: '#eef0f2', color: '#3b4149' },
  { bg: '#e7f0ff', color: '#3766c9' },
  { bg: '#f1eafd', color: '#8b5cf6' },
  { bg: '#fdeee0', color: '#d97706' },
  { bg: '#fde7ef', color: '#db2777' },
  { bg: '#e3f8ec', color: '#16a34a' },
  { bg: '#e6f6fb', color: '#0891b2' },
];
function categoryStyle(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return CATEGORY_PALETTE[Math.abs(hash) % CATEGORY_PALETTE.length];
}

/* ─────────────────────── Category badge ─────────────────────── */
function CategoryBadge({ name }) {
  const style = categoryStyle(name);
  return (
    <span
      className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full"
      style={{ background: style.bg, color: style.color }}
    >
      {name || '—'}
    </span>
  );
}

/* ─────────────────────── Stock label ─────────────────────── */
function StockCell({ stock }) {
  let label = 'In Stock';
  let color = 'var(--admin-green)';
  if (stock === 0) { label = 'Out of Stock'; color = 'var(--admin-red)'; }
  else if (stock < 5) { label = 'Low Stock'; color = 'var(--admin-orange, #d97706)'; }
  return (
    <div className="leading-tight">
      <p className="text-xs font-bold" style={{ color: 'var(--admin-text)' }}>{stock}</p>
      <p className="text-[10px] font-medium" style={{ color }}>{label}</p>
    </div>
  );
}

const emptyForm = {
  name: '', sku: '', category: '', price: '', discount: '', stock: '', status: 'Draft', image: '',
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const pageSize = 8;
  const importInputRef = useRef(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('aura_admin_products');
      if (stored) {
        setProducts(JSON.parse(stored));
      } else {
        const data = getAdminData();
        const initial = (data.products || []).map((p) => ({ featured: false, ...p }));
        setProducts(initial);
        localStorage.setItem('aura_admin_products', JSON.stringify(initial));
      }
    } catch {
      const data = getAdminData();
      setProducts((data.products || []).map((p) => ({ featured: false, ...p })));
    }
    const data = getAdminData();
    setCategories(data.categories || []);
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('aura_admin_products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, statusFilter, stockFilter]);

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setSelectedIds((prev) => prev.filter((sid) => sid !== id));
    setConfirmDelete(null);
  };

  const toggleVisibility = (id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, status: p.status === 'Active' ? 'Hidden' : 'Active' } : p)));
  };

  const toggleFeatured = (id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)));
  };

  const handleDuplicate = (product) => {
    const newId = `PRD-${Date.now()}`;
    const clone = {
      ...product,
      id: newId,
      sku: `${product.sku}-COPY`,
      name: `${product.name} (Copy)`,
      status: 'Draft',
      featured: false,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      const next = [...prev];
      next.splice(idx + 1, 0, clone);
      return next;
    });
  };

  /* ── Add / Edit form ── */
  const openAddModal = () => {
    setEditingProduct(null);
    setForm({ ...emptyForm, category: categories[0]?.name || '' });
    setShowFormModal(true);
  };
  const openEditModal = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name || '',
      sku: product.sku || '',
      category: product.category || categories[0]?.name || '',
      price: product.price ?? '',
      discount: product.discount ?? '',
      stock: product.stock ?? '',
      status: product.status || 'Draft',
      image: product.image || '',
    });
    setShowFormModal(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.sku || !form.category) return;

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...form, price: Number(form.price) || 0, discount: Number(form.discount) || 0, stock: Number(form.stock) || 0 }
            : p
        )
      );
    } else {
      const newProduct = {
        id: `PRD-${Date.now()}`,
        ...form,
        price: Number(form.price) || 0,
        discount: Number(form.discount) || 0,
        stock: Number(form.stock) || 0,
        featured: false,
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setShowFormModal(false);
    setForm(emptyForm);
    setEditingProduct(null);
  };

  /* ── Filtering ── */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const q = searchTerm.toLowerCase();
      const matchesSearch =
        (p.name?.toLowerCase() || '').includes(q) ||
        (p.sku?.toLowerCase() || '').includes(q) ||
        (p.id?.toLowerCase?.() || '').includes(q);
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;

      let matchesStock = true;
      if (stockFilter === 'In Stock') matchesStock = p.stock >= 5;
      else if (stockFilter === 'Low Stock') matchesStock = p.stock > 0 && p.stock < 5;
      else if (stockFilter === 'Out of Stock') matchesStock = p.stock === 0;

      return matchesSearch && matchesCategory && matchesStatus && matchesStock;
    });
  }, [products, searchTerm, categoryFilter, statusFilter, stockFilter]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 3) return [1, 2, 3, '...', totalPages];
    if (currentPage >= totalPages - 2) return [1, '...', totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage, '...', totalPages];
  }, [totalPages, currentPage]);

  const resetFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setStockFilter('All');
  };

  /* ── Selection ── */
  const allOnPageSelected = paginatedProducts.length > 0 && paginatedProducts.every((p) => selectedIds.includes(p.id));
  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !paginatedProducts.some((p) => p.id === id)));
    } else {
      setSelectedIds((prev) => [...new Set([...prev, ...paginatedProducts.map((p) => p.id)])]);
    }
  };
  const toggleSelectOne = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  /* ── Stats ── */
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === 'Active').length;
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock < 5).length;
  const draftProducts = products.filter((p) => p.status === 'Draft').length;

  /* ── Export (CSV, no external dependency) ── */
  const handleExport = () => {
    const rows = filteredProducts.map((p) => ({
      ID: p.id,
      Name: p.name,
      SKU: p.sku,
      Category: p.category,
      Price: p.price,
      'Discount %': p.discount || 0,
      Stock: p.stock,
      Status: p.status,
      Featured: p.featured ? 'Yes' : 'No',
    }));
    if (rows.length === 0) return;
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(','),
      ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `products-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  /* ── Import (basic CSV: name,sku,category,price,stock) ── */
  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
      const imported = lines.slice(1).map((line) => {
        const cols = line.split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
        const row = {};
        headers.forEach((h, i) => { row[h] = cols[i]; });
        return {
          id: `PRD-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: row.name || 'Untitled Product',
          sku: row.sku || '',
          category: row.category || categories[0]?.name || '',
          price: Number(row.price) || 0,
          discount: Number(row.discount) || 0,
          stock: Number(row.stock) || 0,
          status: 'Draft',
          featured: false,
          createdAt: new Date().toISOString(),
        };
      });
      setProducts((prev) => [...imported, ...prev]);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="w-full h-full flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)', color: 'var(--admin-text)' }}>
      {/* ══ Header ══════════════════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Manage your store products</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-medium transition-colors hover:bg-gray-50"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <Download size={14} /> Export
          </button>
          <button
            onClick={() => importInputRef.current?.click()}
            className="flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-medium transition-colors hover:bg-gray-50"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <Upload size={14} /> Import
          </button>
          <input ref={importInputRef} type="file" accept=".csv" onChange={handleImportFile} className="hidden" />
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-[10px] text-xs font-semibold text-white transition-opacity hover:opacity-90 shadow-sm"
            style={{ background: GOLD }}
          >
            <Plus size={15} /> Add Product
          </button>
        </div>
      </div>

      {/* ══ Summary Cards ═══════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { title: 'Total Products', value: totalProducts, icon: Package, color: '#7c6ef2', bg: '#f1eefd', sub: 'All products in store' },
          { title: 'Active Products', value: activeProducts, icon: Eye, color: '#22b573', bg: '#e3f8ec', sub: 'Visible on store' },
          { title: 'Out of Stock', value: outOfStock, icon: EyeOff, color: '#f0a45c', bg: '#fef3e7', sub: 'Not available' },
          { title: 'Low Stock', value: lowStock, icon: Tag, color: '#5b8def', bg: '#ebf2ff', sub: 'Stock is running low' },
          { title: 'Draft Products', value: draftProducts, icon: Archive, color: '#f0605c', bg: '#feecec', sub: 'Not published' },
        ].map((card, i) => (
          <div key={i} className="rounded-[14px] p-5 flex flex-col gap-3" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center" style={{ background: card.bg, color: card.color }}>
                <card.icon size={18} />
              </div>
              <Sparkline color={card.color} />
            </div>
            <div>
              <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>{card.title}</p>
              <h3 className="text-2xl font-bold" style={{ color: 'var(--admin-text)' }}>{card.value}</h3>
            </div>
            <p className="text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>{card.sub}</p>
          </div>
        ))}
      </div>

      {/* ══ Filters ═════════════════════════════════════════════════ */}
      <div className="rounded-[14px] p-3.5 flex flex-wrap items-center gap-2.5" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={15} style={{ color: 'var(--admin-text-secondary)' }} />
          <input
            type="text"
            placeholder="Search by product name, SKU, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-[10px] text-xs focus:outline-none"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          />
        </div>

        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 rounded-[10px] text-xs focus:outline-none cursor-pointer"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <option value="All">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 rounded-[10px] text-xs focus:outline-none cursor-pointer"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Hidden">Hidden</option>
            <option value="Draft">Draft</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
        </div>

        <div className="relative">
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 rounded-[10px] text-xs focus:outline-none cursor-pointer"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <option value="All">Stock Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50"
          style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
        >
          <Filter size={13} /> Filter
        </button>

        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50"
          style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* ══ Table ═══════════════════════════════════════════════════ */}
      <div className="flex-1">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center rounded-[14px]" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)' }}>
            <Package size={48} style={{ color: 'var(--admin-text-secondary)' }} className="mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-1">No products found</h3>
            <p className="text-sm" style={{ color: 'var(--admin-text-secondary)' }}>Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="rounded-[14px] flex flex-col overflow-hidden" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm min-w-[1050px]">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: 'var(--admin-text-secondary)', borderBottom: '1px solid var(--admin-border)' }}>
                    <th className="p-4 w-10">
                      <input type="checkbox" checked={allOnPageSelected} onChange={toggleSelectAll} className="w-3.5 h-3.5 rounded cursor-pointer" />
                    </th>
                    <th className="p-4 font-semibold">Product</th>
                    <th className="p-4 font-semibold">SKU</th>
                    <th className="p-4 font-semibold">Category</th>
                    <th className="p-4 font-semibold">Price</th>
                    <th className="p-4 font-semibold">Discount</th>
                    <th className="p-4 font-semibold">Stock</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold">Featured</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map((p, idx) => (
                    <tr key={p.id} className="hover:bg-black/5 transition-colors" style={{ borderTop: idx === 0 ? 'none' : '1px solid var(--admin-border)' }}>
                      <td className="p-4">
                        <input type="checkbox" checked={selectedIds.includes(p.id)} onChange={() => toggleSelectOne(p.id)} className="w-3.5 h-3.5 rounded cursor-pointer" />
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-[8px] bg-black/5 flex items-center justify-center overflow-hidden shrink-0">
                            {p.image ? <img src={p.image} alt={p.name} className="w-full h-full object-cover" /> : <Package size={18} style={{ color: 'var(--admin-text-secondary)' }} />}
                          </div>
                          <div className="leading-tight">
                            <p className="font-semibold text-xs truncate max-w-[160px]" title={p.name}>{p.name}</p>
                            <p className="text-[10px] mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>ID: #{p.id}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 font-mono text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>{p.sku}</td>

                      <td className="p-4">
                        <CategoryBadge name={p.category} />
                      </td>

                      <td className="p-4 text-xs font-semibold" style={{ color: 'var(--admin-text)' }}>EGP {Number(p.price || 0).toFixed(2)}</td>

                      <td className="p-4 text-xs font-semibold" style={{ color: p.discount > 0 ? 'var(--admin-green)' : 'var(--admin-text-secondary)' }}>
                        {p.discount || 0}%
                      </td>

                      <td className="p-4"><StockCell stock={p.stock} /></td>

                      <td className="p-4">
                        {p.status === 'Draft' ? (
                          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}>
                            Draft
                          </span>
                        ) : (
                          <ToggleSwitch checked={p.status === 'Active'} onChange={() => toggleVisibility(p.id)} title="Toggle visibility" />
                        )}
                      </td>

                      <td className="p-4">
                        <button onClick={() => toggleFeatured(p.id)} title="Toggle featured">
                          <Star size={18} fill={p.featured ? '#f0a45c' : 'none'} style={{ color: p.featured ? '#f0a45c' : 'var(--admin-border)' }} />
                        </button>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5 relative">
                          <button onClick={() => openEditModal(p)} className="p-1.5 rounded-[7px] hover:bg-gray-100 transition-colors" style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }} title="Edit">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => handleDuplicate(p)} className="p-1.5 rounded-[7px] hover:bg-gray-100 transition-colors" style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }} title="Duplicate">
                            <Copy size={14} />
                          </button>
                          {confirmDelete === p.id ? (
                            <div className="flex items-center gap-1 rounded-[8px] p-1 absolute right-8 z-10 shadow-lg" style={{ background: '#fff', border: '1px solid #fbdada' }}>
                              <span className="text-[10px] px-1.5 font-medium" style={{ color: 'var(--admin-red)' }}>Delete?</span>
                              <button onClick={() => handleDelete(p.id)} className="px-2 py-1 text-white text-[10px] rounded-[4px]" style={{ background: 'var(--admin-red)' }}>Yes</button>
                              <button onClick={() => setConfirmDelete(null)} className="px-2 py-1 text-[10px] rounded-[4px]" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>No</button>
                            </div>
                          ) : (
                            <button onClick={() => setConfirmDelete(p.id)} className="p-1.5 rounded-[7px] hover:bg-rose-100 transition-colors" style={{ border: '1px solid #fbdada', color: '#d13f3b', background: '#feecec' }} title="Delete">
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer / Pagination */}
            <div className="p-4 flex items-center justify-between text-xs flex-wrap gap-3" style={{ borderTop: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}>
              <div>
                Showing <span className="font-semibold" style={{ color: 'var(--admin-text)' }}>
                  {filteredProducts.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                </span> to{' '}
                <span className="font-semibold" style={{ color: 'var(--admin-text)' }}>{Math.min(currentPage * pageSize, filteredProducts.length)}</span> of{' '}
                <span className="font-semibold" style={{ color: 'var(--admin-text)' }}>{filteredProducts.length}</span> products
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
                  style={{ border: '1px solid var(--admin-border)' }}
                >
                  <ChevronLeft size={14} />
                </button>

                {pageNumbers.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => typeof p === 'number' && setCurrentPage(p)}
                    disabled={p === '...'}
                    className="w-7 h-7 rounded-[8px] flex items-center justify-center text-xs font-semibold transition-colors"
                    style={{
                      background: currentPage === p ? GOLD : 'transparent',
                      color: currentPage === p ? '#ffffff' : 'var(--admin-text)',
                      border: currentPage === p ? 'none' : p === '...' ? 'none' : '1px solid var(--admin-border)',
                      cursor: p === '...' ? 'default' : 'pointer',
                    }}
                  >
                    {p}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
                  style={{ border: '1px solid var(--admin-border)' }}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ══ Modal: Add / Edit Product ══════════════════════════════════ */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[16px] p-6 shadow-2xl flex flex-col gap-4" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', fontFamily: 'var(--admin-font)' }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-base font-bold">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
              <button onClick={() => setShowFormModal(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium">Product Name *</label>
                <input
                  type="text" required placeholder="e.g. AURA Pharaoh T-Shirt"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">SKU *</label>
                <input
                  type="text" required placeholder="AUR-TS-001"
                  value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 font-medium">Price (EGP) *</label>
                  <input
                    type="number" required min="0" placeholder="499"
                    value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Discount %</label>
                  <input
                    type="number" min="0" max="100" placeholder="0"
                    value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Stock *</label>
                  <input
                    type="number" required min="0" placeholder="45"
                    value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Status</label>
                <select
                  value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  <option value="Draft">Draft (not published)</option>
                  <option value="Active">Active (visible)</option>
                  <option value="Hidden">Hidden</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-4 pt-3 border-t" style={{ borderColor: 'var(--admin-border)' }}>
                <button type="button" onClick={() => setShowFormModal(false)} className="px-4 py-2 rounded-[8px] font-medium" style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-[8px] font-medium text-white" style={{ background: GOLD }}>
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;