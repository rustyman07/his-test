import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Save, X } from 'lucide-react';
import { itemSchema, type ItemFormData } from '@/schemas';
import { itemService } from '@/services/item.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export function ItemFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      status: 'Active',
    },
  });

  const { data: item } = useQuery({
    queryKey: ['item', id],
    queryFn: () => itemService.getItem(Number(id)),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (item) {
      Object.entries(item).forEach(([key, value]) => {
        setValue(key as keyof ItemFormData, value);
      });
    }
  }, [item, setValue]);

  const createMutation = useMutation({
    mutationFn: itemService.createItem,
    onSuccess: () => {
      toast.success('Item created successfully');
      navigate('/item-masterlist');
    },
    onError: () => {
      toast.error('Failed to create item');
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: ItemFormData) => itemService.updateItem(Number(id), data),
    onSuccess: () => {
      toast.success('Item updated successfully');
      navigate('/item-masterlist');
    },
    onError: () => {
      toast.error('Failed to update item');
    },
  });

  const onSubmit = (data: ItemFormData) => {
    if (isEditMode) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const category = watch('category');
  const status = watch('status');

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Edit Item' : 'Add New Item'}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {isEditMode ? 'Update item details' : 'Add a new item to the masterlist'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Item Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="item_code">Item Code *</Label>
                <Input
                  id="item_code"
                  {...register('item_code')}
                  placeholder="e.g. MED-001"
                />
                {errors.item_code && (
                  <p className="text-sm text-red-600 mt-1">{errors.item_code.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="item_name">Item Name *</Label>
                <Input
                  id="item_name"
                  {...register('item_name')}
                  placeholder="e.g. Paracetamol 500mg"
                />
                {errors.item_name && (
                  <p className="text-sm text-red-600 mt-1">{errors.item_name.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Enter item description..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Input
                  id="category"
                  {...register('category')}
                  placeholder="e.g. Medication, Laboratory, Supplies"
                />
                {errors.category && (
                  <p className="text-sm text-red-600 mt-1">{errors.category.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="unit">Unit *</Label>
                <Input
                  id="unit"
                  {...register('unit')}
                  placeholder="e.g. Tablet, ml, Box"
                />
                {errors.unit && (
                  <p className="text-sm text-red-600 mt-1">{errors.unit.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cost_price">Cost Price *</Label>
                <Input
                  id="cost_price"
                  type="number"
                  step="0.01"
                  {...register('cost_price', { valueAsNumber: true })}
                  placeholder="0.00"
                />
                {errors.cost_price && (
                  <p className="text-sm text-red-600 mt-1">{errors.cost_price.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="selling_price">Selling Price *</Label>
                <Input
                  id="selling_price"
                  type="number"
                  step="0.01"
                  {...register('selling_price', { valueAsNumber: true })}
                  placeholder="0.00"
                />
                {errors.selling_price && (
                  <p className="text-sm text-red-600 mt-1">{errors.selling_price.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="status">Status *</Label>
              <Select
                value={status}
                onValueChange={(value) => setValue('status', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/item-masterlist')}
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>

          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            {isEditMode ? 'Update Item' : 'Save Item'}
          </Button>
        </div>
      </form>
    </div>
  );
}
