import React, { useState, useEffect } from 'react';
import { Search, Filter, AlertTriangle, PackageCheck, PackageMinus, Hash, ChevronRight } from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const data = getAdminData();
    setProducts(data.products || []);
  }, []);

  const totalItemsInStock = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const outOfStockProducts = products.filter(p => p.stock === 0).length;
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 5).length;
  const totalSkus = products.length;

  const filteredProducts = products.filter(p => {
    const matchesSearch = (p.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                          (p.sku?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    
    let matchesStatus = true;
    if (statusFilter === 'In Stock') matchesStatus = p.stock >= 5;
    else if (statusFilter === 'Low Stock') matchesStatus = p.stock > 0 && p.stock < 5;
    else if (statusFilter === 'Out of Stock') matchesStatus = p.stock === 0;

    return matchesSearch && matchesStatus;
  });

  const getStockColor = (stock) => {
    if (stock === 0) return 'var(--admin-red)';
    if (stock < 5) return 'var(--admin-orange)';
    if (stock <= 20) return 'var(--admin-yellow)';
    return 'var(--admin-green)';
  };

  const getStockBgColor = (stock) => {
    if (stock === 0) return 'var(--admin-red-bg)';
    if (stock < 5) return 'var(--admin-orange-bg)';
    if (stock <= 20) return 'var(--admin-yellow-bg)';
    return 'var(--admin-green-bg)';
  };

  const getStatusText = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock < 5) return 'Low Stock';
    return 'In Stock';
  };

  return (
    <div className="w-full h-full flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)', color: 'var(--admin-text)' }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Monitor stock levels and manage product inventory.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Items in Stock', value: totalItemsInStock, icon: PackageCheck, color: 'var(--admin-blue)' },
          { title: 'Out of Stock Products', value: outOfStockProducts, icon: PackageMinus, color: 'var(--admin-red)' },
          { title: 'Low Stock (1-4)', value: lowStockProducts, icon: AlertTriangle, color: 'var(--admin-orange)' },
          { title: 'Total SKUs', value: totalSkus, icon: Hash, color: 'var(--admin-purple)' },
        ].map((card, i) => (
          <div key={i} className="rounded-[14px] p-5 flex items-center justify-between" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>{card.title}</p>
              <h3 className="text-2xl font-bold">{card.value}</h3>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${card.color}15`, color: card.color }}>
              <card.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Visual Stock Status */}
      <div className="rounded-[14px] p-5" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
        <h3 className="text-base font-semibold mb-4">Stock Levels Overview</h3>
        <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
          {products.slice(0, 15).map(p => {
            const percentage = Math.min((p.stock / 50) * 100, 100); // Assume 50 is max capacity for visual bar
            const barColor = getStockColor(p.stock);
            
            return (
              <div key={p.id} className="flex items-center gap-4 text-sm">
                <div className="w-32 truncate shrink-0" title={p.name}>{p.name}</div>
                <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: 'var(--admin-bg)' }}>
                  <div 
                    className="h-full rounded-full transition-all duration-500" 
                    style={{ width: `${percentage}%`, background: barColor }}
                  />
                </div>
                <div className="w-12 text-right font-mono font-medium shrink-0">{p.stock}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--admin-text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search by product name or SKU..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-[10px] text-sm focus:outline-none"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter size={16} style={{ color: 'var(--admin-text-secondary)' }} />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="pl-3 pr-8 py-2.5 rounded-[10px] text-sm focus:outline-none appearance-none cursor-pointer bg-no-repeat"
            style={{ 
              background: 'var(--admin-bg-secondary)', 
              border: '1px solid var(--admin-border)', 
              color: 'var(--admin-text)',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundPosition: 'right 12px center'
            }}
          >
            <option value="All">All Statuses</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="rounded-[14px] overflow-x-auto flex-1 bg-white dark:bg-transparent" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--admin-border)', background: 'var(--admin-bg)' }}>
              <th className="text-left font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>SKU</th>
              <th className="text-left font-medium p-4" style={{ color: 'var(--admin-text-secondary)' }}>Product Name</th>
              <th className="text-left font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>Category</th>
              <th className="text-left font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>Sizes Available</th>
              <th className="text-center font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>Stock Qty</th>
              <th className="text-left font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>Status</th>
              <th className="text-left font-medium p-4 whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No inventory items found matching your filters.</td>
              </tr>
            ) : (
              filteredProducts.map(p => {
                const isOutOfStock = p.stock === 0;
                const isLowStock = p.stock > 0 && p.stock < 5;
                
                let rowBg = 'transparent';
                if (isOutOfStock) rowBg = 'var(--admin-red-bg)';
                else if (isLowStock) rowBg = 'var(--admin-orange-bg)';

                return (
                  <tr key={p.id} className="transition-colors group hover:bg-black/5" style={{ borderBottom: '1px solid var(--admin-border)', backgroundColor: rowBg }}>
                    <td className="p-4 font-mono text-xs">{p.sku}</td>
                    <td className="p-4 font-medium">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-[6px] bg-black/5 overflow-hidden shrink-0">
                          {p.image ? <img src={p.image} alt={p.name} className="w-full h-full object-cover" /> : null}
                        </div>
                        <span className="truncate max-w-[200px]" title={p.name}>{p.name}</span>
                      </div>
                    </td>
                    <td className="p-4">{p.category}</td>
                    <td className="p-4">
                      <div className="flex gap-1 flex-wrap">
                        {p.sizes?.map((size, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-medium" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                            {size}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-center font-mono font-bold text-base">{p.stock}</td>
                    <td className="p-4">
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: getStockBgColor(p.stock), color: getStockColor(p.stock) }}>
                        {getStatusText(p.stock)}
                      </span>
                    </td>
                    <td className="p-4 text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                      {new Date(p.updatedAt || p.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
