
import React, { useState, useMemo, useEffect } from 'react';
import { Product, ViewType } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { useDebounce } from './hooks/useDebounce';
import { GridIcon, ListIcon, SearchIcon, PlusIcon, EditIcon, DeleteIcon } from './components/Icons';
import ProductFormModal from './components/ProductFormModal';
import Pagination from './components/Pagination';

const ITEMS_PER_PAGE = 6;

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [viewType, setViewType] = useState<ViewType>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const debouncedSearch = useDebounce(searchTerm, 500);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  // Reset pagination on search
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Pagination Logic
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleAddOrEdit = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...productData }
            : p
        )
      );
    } else {
      const newProduct: Product = {
        ...productData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now(),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">ProTrack</h1>
            </div>
            
            <div className="flex items-center gap-4 flex-1 max-w-xl mx-4">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all sm:text-sm"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <button
              onClick={openAddModal}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 font-medium"
            >
              <PlusIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Add Product</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Products Inventory</h2>
            <p className="text-slate-500 text-sm mt-1">Manage your catalog and stock levels seamlessly.</p>
          </div>

          <div className="flex items-center p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setViewType('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                viewType === 'grid' 
                ? 'bg-white shadow-sm text-indigo-600 font-medium' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <GridIcon className="w-4 h-4" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewType('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                viewType === 'list' 
                ? 'bg-white shadow-sm text-indigo-600 font-medium' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <ListIcon className="w-4 h-4" />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-slate-100 p-6 rounded-full mb-4">
              <SearchIcon className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900">No products found</h3>
            <p className="text-slate-500 mt-2 max-w-xs">We couldn't find any products matching "{debouncedSearch}". Try a different search term.</p>
          </div>
        ) : viewType === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProducts.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-indigo-50/50 hover:border-indigo-100 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full uppercase tracking-wider">
                      {product.category}
                    </span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => openEditModal(product)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <DeleteIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2 line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-2 min-h-[40px]">
                    {product.description || 'No description provided.'}
                  </p>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-slate-400 text-xs font-medium uppercase mb-0.5">Price</p>
                      <p className="text-xl font-bold text-slate-900">${product.price.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-xs font-medium uppercase mb-0.5">Stock</p>
                      <p className={`text-sm font-semibold ${product.stock < 10 ? 'text-orange-500' : 'text-slate-600'}`}>
                        {product.stock} units
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List (Table) View */
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {paginatedProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{product.name}</span>
                          <span className="text-xs text-slate-500 line-clamp-1 max-w-[200px]">{product.description}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 text-xs font-medium bg-indigo-50 text-indigo-700 rounded-md">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                        ${product.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-1.5 h-1.5 rounded-full mr-2 ${product.stock > 10 ? 'bg-green-500' : 'bg-orange-500'}`} />
                          <span className="text-sm text-slate-600">{product.stock} units</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end gap-3">
                          <button 
                            onClick={() => openEditModal(product)}
                            className="text-slate-400 hover:text-indigo-600 transition-colors"
                          >
                            <EditIcon className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(product.id)}
                            className="text-slate-400 hover:text-red-600 transition-colors"
                          >
                            <DeleteIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Footer / Pagination */}
        {filteredProducts.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalItems={filteredProducts.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        )}
      </main>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddOrEdit}
        product={editingProduct}
      />
    </div>
  );
};

export default App;
