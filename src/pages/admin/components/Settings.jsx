import React, { useState, useEffect } from 'react';
import { defaultSettings } from '../../../services/adminMockData';
import { Save, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('Store Info');
  const [settings, setSettings] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // If defaultSettings exists, use it, else mock
    setSettings(defaultSettings || {
      storeName: 'AURA Egypt',
      storeEmail: 'contact@aura.com.eg',
      storePhone: '+20100000000',
      storeDescription: 'Premium Egyptian Fashion Brand',
      instapayNumber: 'aura@instapay',
      freeShippingThreshold: '1000',
      shippingCosts: [
        { gov: 'Cairo', cost: '50' },
        { gov: 'Alexandria', cost: '60' },
        { gov: 'Giza', cost: '50' }
      ],
      socialMedia: {
        facebook: 'https://facebook.com/aura',
        instagram: 'https://instagram.com/aura',
        tiktok: 'https://tiktok.com/@aura',
        twitter: ''
      },
      returnPolicy: 'We accept returns within 14 days of purchase.',
      terms: 'Standard terms and conditions apply.'
    });
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    // In real app, save to backend here
    setToast('Settings saved successfully!');
    setTimeout(() => setToast(null), 3000);
  };

  const tabs = ['Store Info', 'Payment', 'Shipping', 'Social Media', 'Policies'];

  if (!settings.storeName) return null; // loading state

  return (
    <div className="space-y-6 animate-fade-in relative" style={{ fontFamily: 'var(--admin-font)', color: 'var(--admin-text)' }}>
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg animate-fade-in" style={{ background: 'var(--admin-green-bg)', color: 'var(--admin-green)', border: '1px solid var(--admin-green)' }}>
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <h2 className="text-xl font-bold">Settings</h2>

      {/* Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-6 border-b hide-scrollbar" style={{ borderColor: 'var(--admin-border)' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="pb-2 text-sm font-medium whitespace-nowrap transition-colors relative"
            style={{ 
              color: activeTab === tab ? 'var(--admin-text)' : 'var(--admin-text-secondary)',
            }}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full" style={{ background: 'var(--admin-text)' }} />
            )}
          </button>
        ))}
      </div>

      <div className="rounded-[14px] p-5 sm:p-6" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
        <form onSubmit={handleSave} className="space-y-6">
          
          {/* Store Info Tab */}
          {activeTab === 'Store Info' && (
            <div className="space-y-4 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Store Name</label>
                  <input 
                    type="text" 
                    value={settings.storeName}
                    onChange={(e) => setSettings({...settings, storeName: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Contact Email</label>
                  <input 
                    type="email" 
                    value={settings.storeEmail}
                    onChange={(e) => setSettings({...settings, storeEmail: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Contact Phone</label>
                <input 
                  type="text" 
                  value={settings.storePhone}
                  onChange={(e) => setSettings({...settings, storePhone: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Store Description</label>
                <textarea 
                  rows="3"
                  value={settings.storeDescription}
                  onChange={(e) => setSettings({...settings, storeDescription: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none resize-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
            </div>
          )}

          {/* Payment Tab */}
          {activeTab === 'Payment' && (
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium mb-1.5">InstaPay Handle / Number</label>
                <input 
                  type="text" 
                  value={settings.instapayNumber}
                  onChange={(e) => setSettings({...settings, instapayNumber: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
                <p className="mt-2 text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                  Note: QR Code upload for Instapay can be handled in a separate media manager or configured directly in the code for now.
                </p>
              </div>
            </div>
          )}

          {/* Shipping Tab */}
          {activeTab === 'Shipping' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium mb-1.5">Free Shipping Threshold (EGP)</label>
                <input 
                  type="number" 
                  value={settings.freeShippingThreshold}
                  onChange={(e) => setSettings({...settings, freeShippingThreshold: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-3">Governorate Shipping Costs (EGP)</h3>
                <div className="rounded-lg overflow-hidden border" style={{ borderColor: 'var(--admin-border)' }}>
                  <table className="w-full text-sm text-left">
                    <thead style={{ background: 'var(--admin-bg)' }}>
                      <tr>
                        <th className="px-4 py-3 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Governorate</th>
                        <th className="px-4 py-3 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Cost (EGP)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: 'var(--admin-border)' }}>
                      {(settings.shippingCosts || []).map((sc, idx) => (
                        <tr key={idx} style={{ background: 'var(--admin-bg-secondary)' }}>
                          <td className="px-4 py-2 font-medium">{sc.gov}</td>
                          <td className="px-4 py-2">
                            <input 
                              type="number" 
                              value={sc.cost}
                              onChange={(e) => {
                                const newCosts = [...settings.shippingCosts];
                                newCosts[idx].cost = e.target.value;
                                setSettings({...settings, shippingCosts: newCosts});
                              }}
                              className="w-24 px-2 py-1 rounded text-sm focus:outline-none"
                              style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'Social Media' && (
            <div className="space-y-4 max-w-2xl">
              {Object.keys(settings.socialMedia || {}).map(platform => (
                <div key={platform}>
                  <label className="block text-sm font-medium mb-1.5 capitalize">{platform}</label>
                  <input 
                    type="url" 
                    value={settings.socialMedia[platform]}
                    onChange={(e) => setSettings({
                      ...settings, 
                      socialMedia: { ...settings.socialMedia, [platform]: e.target.value }
                    })}
                    placeholder={`https://${platform}.com/...`}
                    className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Policies Tab */}
          {activeTab === 'Policies' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <label className="block text-sm font-medium mb-1.5">Return Policy</label>
                <textarea 
                  rows="5"
                  value={settings.returnPolicy}
                  onChange={(e) => setSettings({...settings, returnPolicy: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none resize-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Terms and Conditions</label>
                <textarea 
                  rows="5"
                  value={settings.terms}
                  onChange={(e) => setSettings({...settings, terms: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none resize-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-4 mt-6 border-t flex justify-end" style={{ borderColor: 'var(--admin-border)' }}>
            <button 
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
              style={{ background: 'var(--admin-text)', color: 'var(--admin-bg)' }}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
