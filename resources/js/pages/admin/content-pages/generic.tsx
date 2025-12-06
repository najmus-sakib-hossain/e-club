import { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { z } from 'zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    IconDeviceFloppy,
    IconPlus,
    IconTrash,
    IconGripVertical,
    IconFileText,
} from '@tabler/icons-react';

import AdminPageLayout from '@/layouts/admin-page-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

// Types
interface PageContentRecord {
    id: number;
    page_slug: string;
    section_key: string;
    title: string | null;
    subtitle: string | null;
    content: string | null;
    image: string | null;
    items: Record<string, unknown>[] | null;
    is_active: boolean;
    sort_order: number;
}

interface SectionConfig {
    label: string;
    fields: string[];
    itemFields?: string[];
    richText?: boolean;
}

interface PageConfig {
    title: string;
    description: string;
    sections: Record<string, SectionConfig>;
}

interface Props {
    pageSlug: string;
    pageConfig: PageConfig;
    content: Record<string, PageContentRecord>;
}

// Form Schema
const sectionSchema = z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    content: z.string().optional(),
    items: z.array(z.record(z.string(), z.string())).optional(),
});

type SectionFormValues = z.infer<typeof sectionSchema>;

export default function GenericContentPage({ pageSlug, pageConfig, content }: Props) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState(Object.keys(pageConfig.sections)[0] || 'hero');

    // Reset active tab when page changes (when navigating between content pages)
    useEffect(() => {
        setActiveTab(Object.keys(pageConfig.sections)[0] || 'hero');
    }, [pageSlug, pageConfig.sections]);

    const handleSaveSection = (sectionKey: string, data: SectionFormValues) => {
        setIsSubmitting(true);
        router.post(`/admin/content-pages/${pageSlug}`, {
            sections: {
                [sectionKey]: data,
            },
        }, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Section saved successfully');
            },
            onError: () => {
                toast.error('Failed to save section');
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    return (
        <AdminPageLayout>
            <Head title={`${pageConfig.title} - Admin`} />

            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <h1 className="text-3xl font-bold tracking-tight">{pageConfig.title}</h1>
                    <p className="text-muted-foreground">
                        {pageConfig.description}
                    </p>
                </motion.div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList className="flex flex-wrap h-auto gap-1">
                        {Object.entries(pageConfig.sections).map(([key, section]) => (
                            <TabsTrigger key={key} value={key}>
                                {section.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {Object.entries(pageConfig.sections).map(([sectionKey, sectionConfig]) => (
                        <TabsContent key={sectionKey} value={sectionKey}>
                            <SectionEditor
                                sectionKey={sectionKey}
                                sectionConfig={sectionConfig}
                                initialData={content[sectionKey] || null}
                                onSave={(data) => handleSaveSection(sectionKey, data)}
                                isSubmitting={isSubmitting}
                            />
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </AdminPageLayout>
    );
}

// Section Editor Component
interface SectionEditorProps {
    sectionKey: string;
    sectionConfig: SectionConfig;
    initialData: PageContentRecord | null;
    onSave: (data: SectionFormValues) => void;
    isSubmitting: boolean;
}

function SectionEditor({ sectionKey, sectionConfig, initialData, onSave, isSubmitting }: SectionEditorProps) {
    const hasTitle = sectionConfig.fields.includes('title');
    const hasSubtitle = sectionConfig.fields.includes('subtitle');
    const hasContent = sectionConfig.fields.includes('content');
    const hasItems = sectionConfig.fields.includes('items');

    const form = useForm<SectionFormValues>({
        resolver: zodResolver(sectionSchema),
        defaultValues: {
            title: initialData?.title || '',
            subtitle: initialData?.subtitle || '',
            content: initialData?.content || '',
            items: (initialData?.items as Record<string, string>[]) || [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'items',
    });

    const createEmptyItem = (): Record<string, string> => {
        if (!sectionConfig.itemFields) return {};
        const item: Record<string, string> = {};
        sectionConfig.itemFields.forEach((field) => {
            item[field] = '';
        });
        return item;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <IconFileText className="h-5 w-5" />
                    {sectionConfig.label}
                </CardTitle>
                <CardDescription>
                    Manage the {sectionConfig.label.toLowerCase()} content
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSave)} className="space-y-6">
                        {hasTitle && (
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Title</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Section title" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        {hasSubtitle && (
                            <FormField
                                control={form.control}
                                name="subtitle"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Subtitle / Description</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Brief description..."
                                                rows={2}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        {hasContent && (
                            <FormField
                                control={form.control}
                                name="content"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Content</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Enter content..."
                                                rows={sectionConfig.richText ? 15 : 5}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            {sectionConfig.richText
                                                ? 'Enter the full content. Use line breaks for paragraphs.'
                                                : 'Enter section content'}
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        {hasItems && sectionConfig.itemFields && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <FormLabel>Items</FormLabel>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => append(createEmptyItem())}
                                    >
                                        <IconPlus className="h-4 w-4 mr-2" />
                                        Add Item
                                    </Button>
                                </div>

                                {fields.length === 0 && (
                                    <div className="text-center py-8 border-2 border-dashed rounded-lg">
                                        <IconFileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                                        <p className="text-muted-foreground mb-2">No items yet</p>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => append(createEmptyItem())}
                                        >
                                            <IconPlus className="h-4 w-4 mr-2" />
                                            Add First Item
                                        </Button>
                                    </div>
                                )}

                                {fields.map((field, index) => (
                                    <motion.div
                                        key={field.id}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="border rounded-lg p-4 space-y-4"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <IconGripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                                <span className="text-sm font-medium">
                                                    Item {index + 1}
                                                </span>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive"
                                                onClick={() => remove(index)}
                                            >
                                                <IconTrash className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            {sectionConfig.itemFields?.map((itemField) => (
                                                <FormField
                                                    key={itemField}
                                                    control={form.control}
                                                    name={`items.${index}.${itemField}`}
                                                    render={({ field: formField }) => (
                                                        <FormItem className={
                                                            ['description', 'content', 'tips', 'coverage', 'exclusions'].includes(itemField)
                                                                ? 'sm:col-span-2'
                                                                : ''
                                                        }>
                                                            <FormLabel className="capitalize">
                                                                {itemField.replace(/_/g, ' ')}
                                                            </FormLabel>
                                                            <FormControl>
                                                                {['description', 'content', 'tips', 'coverage', 'exclusions', 'areas'].includes(itemField) ? (
                                                                    <Textarea
                                                                        placeholder={`Enter ${itemField.replace(/_/g, ' ')}...`}
                                                                        rows={3}
                                                                        value={formField.value as string || ''}
                                                                        onChange={formField.onChange}
                                                                    />
                                                                ) : (
                                                                    <Input
                                                                        placeholder={`Enter ${itemField.replace(/_/g, ' ')}...`}
                                                                        value={formField.value as string || ''}
                                                                        onChange={formField.onChange}
                                                                    />
                                                                )}
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        <Separator />

                        <div className="flex justify-end">
                            <Button type="submit" disabled={isSubmitting}>
                                <IconDeviceFloppy className="h-4 w-4 mr-2" />
                                Save {sectionConfig.label}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
