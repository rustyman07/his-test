import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { Search, Plus, Filter, Edit, Archive } from 'lucide-react';
import { itemService } from '@/services/item.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const mockItems = [
  {
    id: 1,
    item_code: 'MED-001',
    item_name: 'Paracetamol 500mg',
    category: 'Medication',
    unit: 'Tablet',
    selling_price: 5.0,
    status: 'Active',
  },
  {
    id: 2,
    item_code: 'MED-002',
    item_name: 'Amoxicillin 500mg',
    category: 'Medication',
    unit: 'Capsule',
    selling_price: 12.5,
    status: 'Active',
  },
  {
    id: 3,
    item_code: 'LAB-001',
    item_name: 'Complete Blood Count',
    category: 'Laboratory',
    unit: 'Test',
    selling_price: 250.0,
    status: 'Active',
  },
  {
    id: 4,
    item_code: 'SUP-001',
    item_name: 'Surgical Gloves (Pair)',
    category: 'Supplies',
    unit: 'Pair',
    selling_price: 15.0,
    status: 'Active',
  },
];

export function ItemListPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredItems = mockItems.filter((item) => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (search && !item.item_name.toLowerCase().includes(search.toLowerCase()) && !item.item_code.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Item Masterlist</h1>
          <p className="text-sm text-gray-600 mt-1">Manage inventory items and pricing</p>
        </div>
        <Button asChild className="bg-blue-600 hover:bg-blue-700">
          <Link to="/item-masterlist/new">
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by item name or code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Medication">Medication</SelectItem>
                <SelectItem value="Laboratory">Laboratory</SelectItem>
                <SelectItem value="Supplies">Supplies</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Items Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="font-semibold">ITEM CODE</TableHead>
                  <TableHead className="font-semibold">ITEM NAME</TableHead>
                  <TableHead className="font-semibold">CATEGORY</TableHead>
                  <TableHead className="font-semibold">UNIT</TableHead>
                  <TableHead className="font-semibold">PRICE</TableHead>
                  <TableHead className="font-semibold">STATUS</TableHead>
                  <TableHead className="font-semibold text-right">ACTIONS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-blue-600">
                      {item.item_code}
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      {item.item_name}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-gray-50">
                        {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">{item.unit}</TableCell>
                    <TableCell className="font-medium">
                      ${item.selling_price.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          item.status === 'Active'
                            ? 'bg-green-100 text-green-700 hover:bg-green-100'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link to={`/item-masterlist/${item.id}/edit`}>
                            <Edit className="w-4 h-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-orange-600 hover:text-orange-700"
                        >
                          <Archive className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">Showing {filteredItems.length} items</p>
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            Previous
          </Button>
          <Button variant="outline">Next</Button>
        </div>
      </div>
    </div>
  );
}
