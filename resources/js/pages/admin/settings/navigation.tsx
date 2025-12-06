import { Head, router, useForm } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
    IconMenu2,
    IconPlus,
    IconTrash,
    IconEdit,
    IconChevronRight,
    IconChevronDown,
    IconGripVertical,
    IconCheck,
    IconX,
    IconEye,
    IconEyeOff,
    IconRefresh,
} from '@tabler/icons-react';

import AdminPageLayout from '@/layouts/admin-page-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

interface NavigationItem {
    id: number;
    parent_id: number | null;
    name: string;
    slug: string;
    url: string | null;
    icon: string | null;
    type: 'main' | 'category' | 'subcategory' | 'item';
    location: string;
    is_active: boolean;
    open_in_new_tab: boolean;
    sort_order: number;
    children?: NavigationItem[];
}

interface Props {
    navigation: NavigationItem[];
}

interface FormData {
    [key: string]: any;
    parent_id: number | null;
    name: string;
    slug: string;
    url: string;
    icon: string;
    type: 'main' | 'category' | 'subcategory' | 'item';
    location: string;
    is_active: boolean;
    open_in_new_tab: boolean;
    sort_order: number;
}

const defaultFormData: FormData = {
    parent_id: null,
    name: '',
    slug: '',
    url: '',
    icon: '',
    type: 'main',
    location: 'primary',
    is_active: true,
    open_in_new_tab: false,
    sort_order: 0,
};

export default function NavigationSettings({ navigation }: Props) {
    const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
    const [deletingItem, setDeletingItem] = useState<NavigationItem | null>(null);
    const [formData, setFormData] = useState<FormData>(defaultFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const toggleExpand = (id: number) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedItems(newExpanded);
    };

    const expandAll = () => {
        const allIds = new Set<number>();
        const collectIds = (items: NavigationItem[]) => {
            items.forEach(item => {
                if (item.children && item.children.length > 0) {
                    allIds.add(item.id);
                    collectIds(item.children);
                }
            });
        };
        collectIds(navigation);
        setExpandedItems(allIds);
    };

    const collapseAll = () => {
        setExpandedItems(new Set());
    };

    const openAddDialog = (parentId: number | null = null, type: FormData['type'] = 'main') => {
        setEditingItem(null);
        setFormData({
            ...defaultFormData,
            parent_id: parentId,
            type: type,
        });
        setIsDialogOpen(true);
    };

    const openEditDialog = (item: NavigationItem) => {
        setEditingItem(item);
        setFormData({
            parent_id: item.parent_id,
            name: item.name,
            slug: item.slug || '',
            url: item.url || '',
            icon: item.icon || '',
            type: item.type,
            location: item.location,
            is_active: item.is_active,
            open_in_new_tab: item.open_in_new_tab,
            sort_order: item.sort_order,
        });
        setIsDialogOpen(true);
    };

    const openDeleteDialog = (item: NavigationItem) => {
        setDeletingItem(item);
        setIsDeleteDialogOpen(true);
    };

    const handleSubmit = async () => {
        if (!formData.name.trim()) {
            toast.error('Name is required');
            return;
        }

        setIsSubmitting(true);
        
        const url = editingItem 
            ? `/admin/navigation/${editingItem.id}`
            : '/admin/navigation';
        
        const method = editingItem ? 'put' : 'post';

        router[method](url, formData, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(editingItem ? 'Item updated successfully' : 'Item created successfully');
                setIsDialogOpen(false);
                setEditingItem(null);
                setFormData(defaultFormData);
            },
            onError: () => {
                toast.error('Failed to save item');
            },
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    const handleDelete = () => {
        if (!deletingItem) return;

        router.delete(`/admin/navigation/${deletingItem.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Item deleted successfully');
                setIsDeleteDialogOpen(false);
                setDeletingItem(null);
            },
            onError: () => {
                toast.error('Failed to delete item');
            },
        });
    };

    const toggleActive = (item: NavigationItem) => {
        router.post(`/admin/navigation/${item.id}/toggle`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Item ${item.is_active ? 'deactivated' : 'activated'}`);
            },
            onError: () => {
                toast.error('Failed to toggle status');
            },
        });
    };

    const seedDefaultNavigation = () => {
        if (navigation.length > 0) {
            toast.error('Navigation already has items. Please delete them first to seed defaults.');
            return;
        }

        router.post('/admin/navigation/bulk', {
            items: getDefaultNavigationData(),
        }, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Default navigation seeded successfully');
            },
            onError: () => {
                toast.error('Failed to seed navigation');
            },
        });
    };

    const renderNavigationItem = (item: NavigationItem, depth: number = 0) => {
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedItems.has(item.id);
        const paddingLeft = depth * 24 + 16;

        return (
            <div key={item.id}>
                <div 
                    className={`flex items-center gap-2 py-2 px-4 hover:bg-muted/50 border-b ${!item.is_active ? 'opacity-50' : ''}`}
                    style={{ paddingLeft: `${paddingLeft}px` }}
                >
                    {/* Expand/Collapse */}
                    <button
                        onClick={() => hasChildren && toggleExpand(item.id)}
                        className={`p-1 rounded hover:bg-muted ${hasChildren ? 'cursor-pointer' : 'cursor-default opacity-0'}`}
                    >
                        {hasChildren && (
                            isExpanded ? <IconChevronDown className="h-4 w-4" /> : <IconChevronRight className="h-4 w-4" />
                        )}
                    </button>

                    {/* Drag Handle */}
                    <IconGripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />

                    {/* Name */}
                    <span className="flex-1 font-medium">{item.name}</span>

                    {/* Type Badge */}
                    <Badge variant="outline" className="text-xs">
                        {item.type}
                    </Badge>

                    {/* URL */}
                    {item.url && (
                        <span className="text-xs text-muted-foreground max-w-[200px] truncate">
                            {item.url}
                        </span>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => toggleActive(item)}
                            title={item.is_active ? 'Deactivate' : 'Activate'}
                        >
                            {item.is_active ? (
                                <IconEye className="h-4 w-4" />
                            ) : (
                                <IconEyeOff className="h-4 w-4" />
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => openEditDialog(item)}
                        >
                            <IconEdit className="h-4 w-4" />
                        </Button>
                        {item.type === 'main' && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => openAddDialog(item.id, 'category')}
                                title="Add Category"
                            >
                                <IconPlus className="h-4 w-4" />
                            </Button>
                        )}
                        {item.type === 'category' && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => openAddDialog(item.id, 'item')}
                                title="Add Item"
                            >
                                <IconPlus className="h-4 w-4" />
                            </Button>
                        )}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => openDeleteDialog(item)}
                        >
                            <IconTrash className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Children */}
                {hasChildren && isExpanded && (
                    <div>
                        {item.children!.map(child => renderNavigationItem(child, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <AdminPageLayout>
            <Head title="Navigation Menu" />

            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-between"
                >
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Navigation Menu</h1>
                        <p className="text-muted-foreground">
                            Manage the main navigation structure (mega menu) for your website header
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={expandAll}>
                            Expand All
                        </Button>
                        <Button variant="outline" onClick={collapseAll}>
                            Collapse All
                        </Button>
                        <Button onClick={() => openAddDialog(null, 'main')}>
                            <IconPlus className="mr-2 h-4 w-4" />
                            Add Main Menu
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="space-y-6"
                >
                    {/* Info Alert */}
                    <Alert>
                        <IconMenu2 className="h-4 w-4" />
                        <AlertDescription>
                            <strong>Structure:</strong> Main Menu → Categories → Items. 
                            For example: "Tables & Desks" → "Family Tables & Desks" → "Study Tables", "Dining Tables", etc.
                            Click the + button on a main menu to add categories, or on a category to add items.
                        </AlertDescription>
                    </Alert>

                    {/* Navigation Tree */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <IconMenu2 className="h-5 w-5" />
                                Navigation Structure
                            </CardTitle>
                            <CardDescription>
                                {navigation.length === 0 
                                    ? 'No navigation items yet. Add your first main menu item or seed default navigation.'
                                    : `${navigation.length} main menu items`
                                }
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {navigation.length === 0 ? (
                                <div className="p-8 text-center">
                                    <IconMenu2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                    <h3 className="text-lg font-medium mb-2">No Navigation Items</h3>
                                    <p className="text-muted-foreground mb-4">
                                        Start by adding a main menu item or seed the default navigation structure.
                                    </p>
                                    <div className="flex items-center justify-center gap-4">
                                        <Button onClick={() => openAddDialog(null, 'main')}>
                                            <IconPlus className="mr-2 h-4 w-4" />
                                            Add Main Menu
                                        </Button>
                                        <Button variant="outline" onClick={seedDefaultNavigation}>
                                            <IconRefresh className="mr-2 h-4 w-4" />
                                            Seed Default Navigation
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="border-t">
                                    {navigation.map(item => renderNavigationItem(item))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Add/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>
                            {editingItem ? 'Edit Navigation Item' : 'Add Navigation Item'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingItem 
                                ? 'Update the navigation item details'
                                : `Add a new ${formData.type} item`
                            }
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g., Tables & Desks"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="slug">Slug</Label>
                            <Input
                                id="slug"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                placeholder="e.g., tables-desks (auto-generated if empty)"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="url">URL</Label>
                            <Input
                                id="url"
                                value={formData.url}
                                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                placeholder="e.g., /products?category=study-tables"
                            />
                            <p className="text-xs text-muted-foreground">
                                Leave empty to auto-generate based on slug: /products?category={formData.slug || '{slug}'}
                            </p>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="type">Type</Label>
                            <Select
                                value={formData.type}
                                onValueChange={(value: FormData['type']) => setFormData({ ...formData, type: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="main">Main Menu</SelectItem>
                                    <SelectItem value="category">Category</SelectItem>
                                    <SelectItem value="item">Item</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Active</Label>
                                <p className="text-xs text-muted-foreground">
                                    Show this item in the navigation
                                </p>
                            </div>
                            <Switch
                                checked={formData.is_active}
                                onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Open in New Tab</Label>
                                <p className="text-xs text-muted-foreground">
                                    Open link in a new browser tab
                                </p>
                            </div>
                            <Switch
                                checked={formData.open_in_new_tab}
                                onCheckedChange={(checked) => setFormData({ ...formData, open_in_new_tab: checked })}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : (editingItem ? 'Update' : 'Create')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Navigation Item</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{deletingItem?.name}"?
                            {deletingItem?.children && deletingItem.children.length > 0 && (
                                <span className="block mt-2 text-destructive font-medium">
                                    This will also delete all {deletingItem.children.length} child items!
                                </span>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AdminPageLayout>
    );
}

// Default navigation data for seeding
function getDefaultNavigationData() {
    const items: any[] = [];
    let sortOrder = 0;

    // Tables & Desks
    const tablesDesks = {
        name: 'Tables & Desks',
        slug: 'tables-desks',
        type: 'main',
        location: 'primary',
        sort_order: sortOrder++,
    };

    // More menu items would be added here...
    // This is a simplified version - the full seeder should have all items

    items.push(tablesDesks);

    return items;
}
