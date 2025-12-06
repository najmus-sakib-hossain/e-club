import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    IconPlus,
    IconSearch,
    IconEdit,
    IconTrash,
    IconMapPin,
    IconPhone,
    IconMail,
    IconClock,
    IconStar,
    IconX,
} from '@tabler/icons-react';

import AdminPageLayout from '@/layouts/admin-page-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

// Types
interface StoreLocation {
    id: number;
    name: string;
    type: string;
    address: string;
    phone: string | null;
    email: string | null;
    hours: string | null;
    features: string[] | null;
    is_open: boolean;
    rating: number;
    map_url: string | null;
    city: string;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

interface Props {
    stores: StoreLocation[];
}

// Store Types
const storeTypes = [
    'Flagship Store',
    'Premium Store',
    'Standard Store',
    'Outlet Store',
    'Regional Store',
    'Express Store',
];

// Cities
const cities = [
    'Dhaka',
    'Chittagong',
    'Sylhet',
    'Rajshahi',
    'Khulna',
    'Barisal',
    'Rangpur',
    'Mymensingh',
];

// Common Features
const commonFeatures = [
    'Free Parking',
    'Design Consultation',
    'Delivery Service',
    'Financing Available',
    'VIP Lounge',
    'Interior Design Service',
    'Home Trial',
    'Premium Collections',
    'Exchange Policy',
    'Assembly Service',
    'Clearance Items',
    'Budget-Friendly',
    'Quick Delivery',
];

// Form Schema
const storeSchema = z.object({
    name: z.string().min(1, 'Name is required').max(255),
    type: z.string().min(1, 'Store type is required'),
    address: z.string().min(1, 'Address is required'),
    phone: z.string().max(50).nullable().optional(),
    email: z.string().email('Invalid email').max(255).nullable().optional().or(z.literal('')),
    hours: z.string().max(255).nullable().optional(),
    features: z.array(z.string()).optional(),
    is_open: z.boolean(),
    rating: z.number().min(0).max(5),
    map_url: z.string().url('Invalid URL').max(500).nullable().optional().or(z.literal('')),
    city: z.string().min(1, 'City is required'),
    is_active: z.boolean(),
    sort_order: z.number().min(0),
});

type StoreFormValues = z.infer<typeof storeSchema>;

export default function StoresPage({ stores }: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [cityFilter, setCityFilter] = useState('all');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedStore, setSelectedStore] = useState<StoreLocation | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [customFeature, setCustomFeature] = useState('');

    const form = useForm<StoreFormValues>({
        resolver: zodResolver(storeSchema),
        defaultValues: {
            name: '',
            type: 'Standard Store',
            address: '',
            phone: '',
            email: '',
            hours: 'Sat-Thu: 10AM - 8PM, Friday: Closed',
            features: [],
            is_open: true,
            rating: 4.5,
            map_url: '',
            city: 'Dhaka',
            is_active: true,
            sort_order: 0,
        },
    });

    // Filter stores
    const filteredStores = stores.filter((store) => {
        const matchesSearch =
            store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            store.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            store.city.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCity = cityFilter === 'all' || store.city === cityFilter;
        
        return matchesSearch && matchesCity;
    });

    const openAddDialog = () => {
        setSelectedStore(null);
        setSelectedFeatures([]);
        form.reset({
            name: '',
            type: 'Standard Store',
            address: '',
            phone: '',
            email: '',
            hours: 'Sat-Thu: 10AM - 8PM, Friday: Closed',
            features: [],
            is_open: true,
            rating: 4.5,
            map_url: '',
            city: 'Dhaka',
            is_active: true,
            sort_order: stores.length,
        });
        setIsDialogOpen(true);
    };

    const openEditDialog = (store: StoreLocation) => {
        setSelectedStore(store);
        setSelectedFeatures(store.features || []);
        form.reset({
            name: store.name,
            type: store.type,
            address: store.address,
            phone: store.phone || '',
            email: store.email || '',
            hours: store.hours || '',
            features: store.features || [],
            is_open: store.is_open,
            rating: store.rating,
            map_url: store.map_url || '',
            city: store.city,
            is_active: store.is_active,
            sort_order: store.sort_order,
        });
        setIsDialogOpen(true);
    };

    const handleSubmit = (data: StoreFormValues) => {
        setIsSubmitting(true);
        
        const formData = {
            ...data,
            features: selectedFeatures,
            email: data.email || null,
            map_url: data.map_url || null,
        };

        const url = selectedStore
            ? `/admin/content-pages/stores/${selectedStore.id}`
            : '/admin/content-pages/stores';

        router.post(url, selectedStore ? { ...formData, _method: 'PUT' } : formData, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(selectedStore ? 'Store updated successfully' : 'Store added successfully');
                setIsDialogOpen(false);
            },
            onError: (errors) => {
                toast.error('Failed to save store');
                console.error(errors);
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    const handleDelete = () => {
        if (!selectedStore) return;

        setIsSubmitting(true);
        router.delete(`/admin/content-pages/stores/${selectedStore.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Store deleted successfully');
                setIsDeleteDialogOpen(false);
                setSelectedStore(null);
            },
            onError: () => {
                toast.error('Failed to delete store');
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    const toggleFeature = (feature: string) => {
        setSelectedFeatures((prev) =>
            prev.includes(feature)
                ? prev.filter((f) => f !== feature)
                : [...prev, feature]
        );
    };

    const addCustomFeature = () => {
        if (customFeature.trim() && !selectedFeatures.includes(customFeature.trim())) {
            setSelectedFeatures([...selectedFeatures, customFeature.trim()]);
            setCustomFeature('');
        }
    };

    return (
        <AdminPageLayout>
            <Head title="Store Locations - Admin" />

            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <h1 className="text-3xl font-bold tracking-tight">Store Locations</h1>
                    <p className="text-muted-foreground">
                        Manage store locations shown on the Store Locator page
                    </p>
                </motion.div>

                {/* Filters */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search stores..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-9"
                                />
                            </div>
                            <Select value={cityFilter} onValueChange={setCityFilter}>
                                <SelectTrigger className="w-full sm:w-[180px]">
                                    <SelectValue placeholder="Filter by city" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Cities</SelectItem>
                                    {cities.map((city) => (
                                        <SelectItem key={city} value={city}>{city}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button onClick={openAddDialog}>
                                <IconPlus className="h-4 w-4 mr-2" />
                                Add Store
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Stores Table */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <IconMapPin className="h-5 w-5" />
                            Store Locations ({filteredStores.length})
                        </CardTitle>
                        <CardDescription>
                            Manage store locations and their details
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Store</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>City</TableHead>
                                    <TableHead>Rating</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredStores.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                            No stores found. Add your first store location.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredStores.map((store) => (
                                        <TableRow key={store.id}>
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">{store.name}</p>
                                                    <p className="text-sm text-muted-foreground truncate max-w-[250px]">
                                                        {store.address}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{store.type}</Badge>
                                            </TableCell>
                                            <TableCell>{store.city}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    <IconStar className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                                    <span>{store.rating}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1">
                                                    <Badge variant={store.is_active ? 'default' : 'secondary'}>
                                                        {store.is_active ? 'Active' : 'Inactive'}
                                                    </Badge>
                                                    {store.is_open ? (
                                                        <span className="text-xs text-green-600">Open</span>
                                                    ) : (
                                                        <span className="text-xs text-red-600">Closed</span>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => openEditDialog(store)}
                                                    >
                                                        <IconEdit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => {
                                                            setSelectedStore(store);
                                                            setIsDeleteDialogOpen(true);
                                                        }}
                                                    >
                                                        <IconTrash className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Add/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {selectedStore ? 'Edit Store' : 'Add Store'}
                        </DialogTitle>
                        <DialogDescription>
                            {selectedStore
                                ? 'Update store location details'
                                : 'Add a new store location'}
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Store Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Dhanmondi Showroom" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="type"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Store Type</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {storeTypes.map((type) => (
                                                        <SelectItem key={type} value={type}>{type}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Address</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="House #12, Road #5, Dhanmondi, Dhaka 1205"
                                                {...field}
                                                rows={2}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="city"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>City</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select city" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {cities.map((city) => (
                                                        <SelectItem key={city} value={city}>{city}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone</FormLabel>
                                            <FormControl>
                                                <Input placeholder="+880 1XXX-XXXXXX" {...field} value={field.value || ''} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input placeholder="store@e-club.com" {...field} value={field.value || ''} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="hours"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Working Hours</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Sat-Thu: 10AM - 8PM" {...field} value={field.value || ''} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="map_url"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Google Maps URL</FormLabel>
                                        <FormControl>
                                            <Input placeholder="https://maps.google.com/?q=..." {...field} value={field.value || ''} />
                                        </FormControl>
                                        <FormDescription>Link to Google Maps location</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="space-y-2">
                                <FormLabel>Features</FormLabel>
                                <div className="flex flex-wrap gap-2">
                                    {commonFeatures.map((feature) => (
                                        <Badge
                                            key={feature}
                                            variant={selectedFeatures.includes(feature) ? 'default' : 'outline'}
                                            className="cursor-pointer"
                                            onClick={() => toggleFeature(feature)}
                                        >
                                            {feature}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2 mt-2">
                                    <Input
                                        placeholder="Add custom feature..."
                                        value={customFeature}
                                        onChange={(e) => setCustomFeature(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                addCustomFeature();
                                            }
                                        }}
                                    />
                                    <Button type="button" variant="outline" onClick={addCustomFeature}>
                                        Add
                                    </Button>
                                </div>
                                {selectedFeatures.filter(f => !commonFeatures.includes(f)).length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {selectedFeatures
                                            .filter(f => !commonFeatures.includes(f))
                                            .map((feature) => (
                                                <Badge key={feature} variant="default" className="gap-1">
                                                    {feature}
                                                    <IconX
                                                        className="h-3 w-3 cursor-pointer"
                                                        onClick={() => toggleFeature(feature)}
                                                    />
                                                </Badge>
                                            ))}
                                    </div>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <FormField
                                    control={form.control}
                                    name="rating"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Rating (0-5)</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    step="0.1"
                                                    min={0}
                                                    max={5}
                                                    {...field}
                                                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="sort_order"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Sort Order</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    min={0}
                                                    {...field}
                                                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="is_open"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                                            <div className="space-y-0.5">
                                                <FormLabel>Currently Open</FormLabel>
                                                <FormDescription>
                                                    Is the store currently open for business?
                                                </FormDescription>
                                            </div>
                                            <FormControl>
                                                <Switch
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="is_active"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                                            <div className="space-y-0.5">
                                                <FormLabel>Active</FormLabel>
                                                <FormDescription>
                                                    Show this store on the website?
                                                </FormDescription>
                                            </div>
                                            <FormControl>
                                                <Switch
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving...' : selectedStore ? 'Update Store' : 'Add Store'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Store</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{selectedStore?.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AdminPageLayout>
    );
}
