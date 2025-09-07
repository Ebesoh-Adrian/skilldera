import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProductsTable = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const products = [
    {
      id: 1,
      name: "Digital Marketing Masterclass",
      type: "Course",
      status: "Active",
      price: 45000,
      sales: 127,
      revenue: 5715000,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Logo Design Bundle",
      type: "Digital",
      status: "Active",
      price: 15000,
      sales: 89,
      revenue: 1335000,
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Business Strategy Ebook",
      type: "Ebook",
      status: "Draft",
      price: 8000,
      sales: 0,
      revenue: 0,
      image: "https://images.pixabay.com/photo/2016/11/29/06/15/book-1867171_1280.jpg?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "1-on-1 Coaching Session",
      type: "Service",
      status: "Active",
      price: 25000,
      sales: 34,
      revenue: 850000,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      name: "Skilldera T-Shirt",
      type: "Physical",
      status: "Active",
      price: 12000,
      sales: 56,
      revenue: 672000,
      image: "https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?w=400&h=300&fit=crop"
    }
  ];

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedProducts(products?.map(p => p?.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (productId, checked) => {
    if (checked) {
      setSelectedProducts([...selectedProducts, productId]);
    } else {
      setSelectedProducts(selectedProducts?.filter(id => id !== productId));
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedProducts = React.useMemo(() => {
    if (!sortConfig?.key) return products;

    return [...products]?.sort((a, b) => {
      if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [sortConfig]);

  const getStatusBadge = (status) => {
    const statusStyles = {
      Active: 'bg-success/10 text-success border-success/20',
      Draft: 'bg-warning/10 text-warning border-warning/20',
      Inactive: 'bg-error/10 text-error border-error/20'
    };

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${statusStyles?.[status]}`}>
        {status}
      </span>
    );
  };

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">Product Management</h3>
            <p className="text-sm text-muted-foreground">Manage your products and track performance</p>
          </div>
          <Button iconName="Plus" iconPosition="left">
            Add Product
          </Button>
        </div>
        
        {selectedProducts?.length > 0 && (
          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <span className="text-sm font-medium text-foreground">
              {selectedProducts?.length} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Edit">
                Edit
              </Button>
              <Button variant="outline" size="sm" iconName="Archive">
                Archive
              </Button>
              <Button variant="destructive" size="sm" iconName="Trash2">
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 w-12">
                <Checkbox
                  checked={selectedProducts?.length === products?.length}
                  indeterminate={selectedProducts?.length > 0 && selectedProducts?.length < products?.length}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Product</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('type')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Type</span>
                  <Icon name={getSortIcon('type')} size={14} color="currentColor" />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Status</span>
                  <Icon name={getSortIcon('status')} size={14} color="currentColor" />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('price')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Price</span>
                  <Icon name={getSortIcon('price')} size={14} color="currentColor" />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('sales')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Sales</span>
                  <Icon name={getSortIcon('sales')} size={14} color="currentColor" />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('revenue')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Revenue</span>
                  <Icon name={getSortIcon('revenue')} size={14} color="currentColor" />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedProducts?.map((product) => (
              <tr key={product?.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <Checkbox
                    checked={selectedProducts?.includes(product?.id)}
                    onChange={(e) => handleSelectProduct(product?.id, e?.target?.checked)}
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={product?.image} 
                        alt={product?.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/assets/images/no_image.png';
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{product?.name}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{product?.type}</span>
                </td>
                <td className="p-4">
                  {getStatusBadge(product?.status)}
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">
                    {product?.price?.toLocaleString()} XAF
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{product?.sales}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">
                    {product?.revenue?.toLocaleString()} XAF
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon">
                      <Icon name="Eye" size={16} color="currentColor" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="Edit" size={16} color="currentColor" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="MoreHorizontal" size={16} color="currentColor" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsTable;