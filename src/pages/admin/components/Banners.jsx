import React, { useState, useEffect } from 'react';
import { getAdminData } from '../../../services/adminMockData';
import { Plus, Edit2, Trash2, X, Search, GripVertical } from 'lucide-react';

function Switch({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none"
      style={{ background: checked ? 'var(--admin-text)' : 'var(--admin-border)' }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none inline-block h-4 w-4 transform rounded-full shadow ring-0 transition duration-200 ease-in-out"
        style={{ transform: checked ? 'translateX(18px)' : 'translateX(2px)', background: 'var(--admin-bg)' }}
      />
    </button>
  );
}

export default function Banners() {
  const [banners, setBanners] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBanner, setNewBanner] = useState({ title: '', subtitle: '', link: '', position: 'hero' });

  useEffect(() => {
    const data = getAdminData();
    // Use some mock banners if none in data
    setBanners(data.banners || [
      { id: '1', title: 'Summer Collection', subtitle: 'Up to 50% off', link: '/summer', position: 'hero', active: true, order: 1 },
      { id: '2', title: 'New Arrivals', subtitle: 'Check out the latest', link: '/new', position: 'promo', active: true, order: 2 },
      { id: '3', title: 'Winter Clearance', subtitle: 'Final sale', link: '/sale', position: 'hero', active: false, order: 3 },
    ]);
  }, []);

  const handleToggle = (id) => {
    setBanners(banners.map(b => b.id === id ? { ...b, active: !b.active } : b));
  };

  const handleDelete = (id) => {
    setBanners(banners.filter(b => b.id !== id));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (newBanner.title && newBanner.link) {
      setBanners([...banners, {
        id: Date.now().toString(),
        title: newBanner.title,
        subtitle: newBanner.subtitle,
        link: newBanner.link,
        position: newBanner.position,
        active: true,
        order: banners.length + 1
      }]);
      setIsModalOpen(false);
      setNewBanner({ title: '', subtitle: '', link: '', position: 'hero' });
    }
  };

  const filteredBanners = banners.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.position.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6 animate-fade-in" style={{ fontFamily: 'var(--admin-font)', color: 'var(--admin-text)' }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold mb-1">Banners</h2>
          <p className="text-sm flex items-center gap-1" style={{ color: 'var(--admin-text-secondary)' }}>
            <GripVertical className="w-3 h-3" />
            Drag banners to reorder (Coming soon)
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--admin-text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search banners..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg text-sm focus:outline-none transition-shadow"
              style={{ 
                background: 'var(--admin-bg)', 
                border: '1px solid var(--admin-border)',
                color: 'var(--admin-text)'
              }}
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90 whitespace-nowrap"
            style={{ background: 'var(--admin-text)', color: 'var(--admin-bg)' }}
          >
            <Plus className="w-4 h-4" />
            Add Banner
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredBanners.map(banner => (
          <div key={banner.id} className="rounded-[14px] p-5 flex gap-4 items-start" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
            <div className="mt-1 cursor-grab" style={{ color: 'var(--admin-text-secondary)' }}>
              <GripVertical className="w-5 h-5 opacity-50 hover:opacity-100 transition-opacity" />
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-semibold">{banner.title}</h3>
                  {banner.subtitle && <p className="text-sm mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>{banner.subtitle}</p>}
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full uppercase tracking-wider" 
                  style={{ 
                    background: banner.position === 'hero' ? 'var(--admin-purple-bg)' : 'var(--admin-blue-bg)', 
                    color: banner.position === 'hero' ? 'var(--admin-purple)' : 'var(--admin-blue)' 
                  }}>
                  {banner.position}
                </span>
              </div>
              
              <p className="text-sm mb-4 truncate font-mono" style={{ color: 'var(--admin-text-secondary)' }}>
                {banner.link}
              </p>
              
              <div className="pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--admin-border)' }}>
                <div className="flex items-center gap-3">
                  <Switch checked={banner.active} onChange={() => handleToggle(banner.id)} />
                  <span className="text-sm font-medium" style={{ color: banner.active ? 'var(--admin-text)' : 'var(--admin-text-secondary)' }}>
                    {banner.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors" style={{ color: 'var(--admin-text-secondary)' }}>
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(banner.id)} className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors" style={{ color: 'var(--admin-red)' }}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredBanners.length === 0 && (
          <div className="col-span-full py-12 text-center" style={{ color: 'var(--admin-text-secondary)' }}>
            No banners found
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="rounded-[14px] p-6 w-full max-w-md" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold">Add New Banner</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ color: 'var(--admin-text-secondary)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Title</label>
                <input 
                  type="text" 
                  value={newBanner.title}
                  onChange={(e) => setNewBanner({...newBanner, title: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Subtitle (Optional)</label>
                <input 
                  type="text" 
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner({...newBanner, subtitle: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Link URL</label>
                <input 
                  type="text" 
                  value={newBanner.link}
                  onChange={(e) => setNewBanner({...newBanner, link: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Position</label>
                <select 
                  value={newBanner.position}
                  onChange={(e) => setNewBanner({...newBanner, position: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  <option value="hero">Hero Banner (Top)</option>
                  <option value="promo">Promo Banner (Middle)</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-medium"
                  style={{ background: 'var(--admin-text)', color: 'var(--admin-bg)' }}
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
