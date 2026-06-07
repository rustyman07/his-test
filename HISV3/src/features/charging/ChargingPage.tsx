import { useState } from 'react';
import { Search, Plus, Trash2, FileText, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { format } from 'date-fns';

const mockPatient = {
  pid: 'PID-10293',
  name: 'John Smith',
  admission_number: 'ADM-001234',
  room: '201-A',
  admission_date: '2024-06-01',
};

const mockCharges = [
  {
    id: 1,
    charge_date: '2024-06-05',
    item_code: 'MED-001',
    description: 'Paracetamol 500mg',
    quantity: 10,
    unit_price: 5.0,
    amount: 50.0,
  },
  {
    id: 2,
    charge_date: '2024-06-05',
    item_code: 'LAB-001',
    description: 'Complete Blood Count',
    quantity: 1,
    unit_price: 250.0,
    amount: 250.0,
  },
  {
    id: 3,
    charge_date: '2024-06-06',
    item_code: 'SUP-001',
    description: 'Surgical Gloves (Pair)',
    quantity: 5,
    unit_price: 15.0,
    amount: 75.0,
  },
];

export function ChargingPage() {
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [charges, setCharges] = useState(mockCharges);
  const [isAddChargeOpen, setIsAddChargeOpen] = useState(false);

  const [newCharge, setNewCharge] = useState({
    item_code: '',
    description: '',
    quantity: 1,
    unit_price: 0,
  });

  const handleSearchPatient = () => {
    if (patientSearch) {
      setSelectedPatient(mockPatient);
    }
  };

  const handleAddCharge = () => {
    const amount = newCharge.quantity * newCharge.unit_price;
    const charge = {
      id: charges.length + 1,
      charge_date: format(new Date(), 'yyyy-MM-dd'),
      ...newCharge,
      amount,
    };
    setCharges([...charges, charge]);
    setIsAddChargeOpen(false);
    setNewCharge({
      item_code: '',
      description: '',
      quantity: 1,
      unit_price: 0,
    });
  };

  const handleRemoveCharge = (id: number) => {
    setCharges(charges.filter((c) => c.id !== id));
  };

  const grossAmount = charges.reduce((sum, charge) => sum + charge.amount, 0);
  const discounts = 0;
  const netAmount = grossAmount - discounts;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Charging & Billing</h1>
        <p className="text-sm text-gray-600 mt-1">Manage patient charges and generate billing statements</p>
      </div>

      {/* Patient Lookup */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Lookup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value="pid" onValueChange={() => {}}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Search by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pid">PID</SelectItem>
                <SelectItem value="admission">Admission Number</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Enter PID or Admission Number"
              value={patientSearch}
              onChange={(e) => setPatientSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchPatient()}
              className="flex-1"
            />
            <Button onClick={handleSearchPatient}>
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>

          {selectedPatient && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">PID:</span>{' '}
                  <span className="font-medium">{selectedPatient.pid}</span>
                </div>
                <div>
                  <span className="text-gray-600">Name:</span>{' '}
                  <span className="font-medium">{selectedPatient.name}</span>
                </div>
                <div>
                  <span className="text-gray-600">Admission:</span>{' '}
                  <span className="font-medium">{selectedPatient.admission_number}</span>
                </div>
                <div>
                  <span className="text-gray-600">Room:</span>{' '}
                  <span className="font-medium">{selectedPatient.room}</span>
                </div>
                <div>
                  <span className="text-gray-600">Admitted:</span>{' '}
                  <span className="font-medium">
                    {format(new Date(selectedPatient.admission_date), 'MMM dd, yyyy')}
                  </span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedPatient && (
        <>
          {/* Charges Table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Charges</CardTitle>
              <Dialog open={isAddChargeOpen} onOpenChange={setIsAddChargeOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Charge
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Charge</DialogTitle>
                    <DialogDescription>Add a new charge item to the patient's bill</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label htmlFor="item_code">Item Code</Label>
                      <Input
                        id="item_code"
                        value={newCharge.item_code}
                        onChange={(e) =>
                          setNewCharge({ ...newCharge, item_code: e.target.value })
                        }
                        placeholder="e.g. MED-001"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        value={newCharge.description}
                        onChange={(e) =>
                          setNewCharge({ ...newCharge, description: e.target.value })
                        }
                        placeholder="Item description"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          min="1"
                          value={newCharge.quantity}
                          onChange={(e) =>
                            setNewCharge({ ...newCharge, quantity: parseInt(e.target.value) })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit_price">Unit Price</Label>
                        <Input
                          id="unit_price"
                          type="number"
                          step="0.01"
                          value={newCharge.unit_price}
                          onChange={(e) =>
                            setNewCharge({
                              ...newCharge,
                              unit_price: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddChargeOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleAddCharge}>Add Charge</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">CHARGE DATE</TableHead>
                      <TableHead className="font-semibold">ITEM CODE</TableHead>
                      <TableHead className="font-semibold">DESCRIPTION</TableHead>
                      <TableHead className="font-semibold text-center">QTY</TableHead>
                      <TableHead className="font-semibold text-right">UNIT PRICE</TableHead>
                      <TableHead className="font-semibold text-right">AMOUNT</TableHead>
                      <TableHead className="font-semibold text-right">ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {charges.map((charge) => (
                      <TableRow key={charge.id}>
                        <TableCell>{format(new Date(charge.charge_date), 'MMM dd, yyyy')}</TableCell>
                        <TableCell className="font-medium text-blue-600">
                          {charge.item_code}
                        </TableCell>
                        <TableCell>{charge.description}</TableCell>
                        <TableCell className="text-center">{charge.quantity}</TableCell>
                        <TableCell className="text-right">${charge.unit_price.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-medium">
                          ${charge.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleRemoveCharge(charge.id)}
                            >
                              <Trash2 className="w-4 h-4" />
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

          {/* Billing Summary */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Gross Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  ${grossAmount.toFixed(2)}
                </div>
                <p className="text-sm text-gray-500 mt-1">Total before discounts</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Discounts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600">
                  ${discounts.toFixed(2)}
                </div>
                <p className="text-sm text-gray-500 mt-1">Applied discounts</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-base text-blue-900">Net Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">
                  ${netAmount.toFixed(2)}
                </div>
                <p className="text-sm text-blue-700 mt-1">Total amount due</p>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Generate Billing
            </Button>
            <Button variant="outline">
              <Printer className="w-4 h-4 mr-2" />
              Print Statement
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Save Charges</Button>
          </div>
        </>
      )}
    </div>
  );
}
