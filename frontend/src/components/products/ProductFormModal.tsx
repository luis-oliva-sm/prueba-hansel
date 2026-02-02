import { FormEvent } from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { CreateProductData } from '../../types/product.types';

interface ProductFormModalProps {
  formData: CreateProductData;
  setFormData: (data: CreateProductData) => void;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
  isEditing: boolean;
  loading: boolean;
}

export const ProductFormModal = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isEditing,
  loading,
}: ProductFormModalProps) => {
  return (
    <Card className="mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        {isEditing ? 'Edit Product' : 'Create Product'}
      </h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Name"
          placeholder="Product name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price"
            type="number"
            placeholder="0.00"
            value={String(formData.price)}
            onChange={(e) =>
              setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
            }
            required
          />
          <Input
            label="Stock"
            type="number"
            placeholder="0"
            value={String(formData.stock)}
            onChange={(e) =>
              setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })
            }
            required
          />
        </div>
        <div className="flex space-x-3">
          <Button type="submit" loading={loading}>
            {isEditing ? 'Update' : 'Create'}
          </Button>
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
};
