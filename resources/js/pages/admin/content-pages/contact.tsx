import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { z } from 'zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    IconDeviceFloppy,
    IconPlus,
    IconTrash,
    IconPhone,
    IconMail,
    IconMapPin,
    IconClock,
    IconGripVertical,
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

interface Props {
    content: Record<string, PageContentRecord>;
}

// Icon options for contact cards
const iconOptions = [
    { value: 'phone', label: '📞 Phone' },
    { value: 'email', label: '📧 Email' },
    { value: 'location', label: '📍 Location' },
    { value: 'clock', label: '🕐 Hours' },
    { value: 'chat', label: '💬 Chat' },
    { value: 'support', label: '🎧 Support' },
];

// Form Schema
const contactFormSchema = z.object({
    page_title: z.string().min(1, 'Title is required').max(255),
    page_subtitle: z.string().optional(),
    form_title: z.string().optional(),
    form_subtitle: z.string().optional(),
    hours_weekday: z.string().optional(),
    hours_weekend: z.string().optional(),
    map_embed: z.string().optional(),
    contact_cards: z.array(z.object({
        icon: z.string().optional(),
        title: z.string().min(1, 'Title is required'),
        details: z.array(z.string()).optional(),
    })).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactPage({ content }: Props) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('hero');

    // Parse hours from content
    let parsedHours = { weekday: '', weekend: '' };
    try {
        if (content.hours?.content) {
            parsedHours = JSON.parse(content.hours.content);
        }
    } catch {
        // ignore parse errors
    }

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            page_title: content.hero?.title || 'Contact Us',
            page_subtitle: content.hero?.subtitle || 'Have questions? We\'re here to help. Get in touch with our team.',
            form_title: content.form?.title || 'Send us a Message',
            form_subtitle: content.form?.subtitle || 'Fill out the form below and we\'ll get back to you as soon as possible.',
            hours_weekday: parsedHours.weekday || 'Mon-Fri: 9:00 AM - 6:00 PM',
            hours_weekend: parsedHours.weekend || 'Sat-Sun: 10:00 AM - 4:00 PM',
            map_embed: content.map?.content || '',
            contact_cards: (content.cards?.items as ContactFormValues['contact_cards']) || [
                { icon: 'phone', title: 'Phone', details: ['+880 1XXX-XXXXXX', '+880 1YYY-YYYYYY'] },
                { icon: 'email', title: 'Email', details: ['info@e-club.com', 'support@e-club.com'] },
                { icon: 'location', title: 'Location', details: ['123 Main Street', 'Dhaka 1000, Bangladesh'] },
            ],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'contact_cards',
    });

    const handleSave = (data: ContactFormValues) => {
        setIsSubmitting(true);
        router.post('/admin/content-pages/contact', data, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Contact page saved successfully');
            },
            onError: () => {
                toast.error('Failed to save contact page');
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    return (
        <AdminPageLayout>
            <Head title="Contact Page - Admin" />

            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <h1 className="text-3xl font-bold tracking-tight">Contact Page</h1>
                    <p className="text-muted-foreground">
                        Manage the contact page content and settings
                    </p>
                </motion.div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSave)}>
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                            <TabsList className="grid w-full grid-cols-4">
                                <TabsTrigger value="hero">Hero Section</TabsTrigger>
                                <TabsTrigger value="form">Contact Form</TabsTrigger>
                                <TabsTrigger value="cards">Contact Cards</TabsTrigger>
                                <TabsTrigger value="hours">Hours & Map</TabsTrigger>
                            </TabsList>

                            {/* Hero Section */}
                            <TabsContent value="hero">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Hero Section</CardTitle>
                                        <CardDescription>
                                            The main heading and introduction for the contact page
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="page_title"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Page Title</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Contact Us" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="page_subtitle"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Page Subtitle</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Have questions? We're here to help..."
                                                            rows={3}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="flex justify-end">
                                            <Button type="submit" disabled={isSubmitting}>
                                                <IconDeviceFloppy className="h-4 w-4 mr-2" />
                                                Save Hero Section
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Contact Form Settings */}
                            <TabsContent value="form">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Contact Form Settings</CardTitle>
                                        <CardDescription>
                                            Configure the contact form section
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="form_title"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Form Title</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Send us a Message" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="form_subtitle"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Form Subtitle</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Fill out the form below and we'll get back to you..."
                                                            rows={2}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="flex justify-end">
                                            <Button type="submit" disabled={isSubmitting}>
                                                <IconDeviceFloppy className="h-4 w-4 mr-2" />
                                                Save Form Settings
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Contact Cards */}
                            <TabsContent value="cards">
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <CardTitle>Contact Cards</CardTitle>
                                                <CardDescription>
                                                    Add contact methods like phone, email, address
                                                </CardDescription>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => append({ icon: 'phone', title: '', details: [''] })}
                                            >
                                                <IconPlus className="h-4 w-4 mr-2" />
                                                Add Card
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {fields.length === 0 && (
                                            <div className="text-center py-8 border-2 border-dashed rounded-lg">
                                                <p className="text-muted-foreground mb-2">No contact cards yet</p>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => append({ icon: 'phone', title: '', details: [''] })}
                                                >
                                                    <IconPlus className="h-4 w-4 mr-2" />
                                                    Add First Card
                                                </Button>
                                            </div>
                                        )}

                                        {fields.map((field, index) => (
                                            <motion.div
                                                key={field.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="p-4 border rounded-lg space-y-4"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <IconGripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                                        <span className="font-medium">Contact Card {index + 1}</span>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => remove(index)}
                                                    >
                                                        <IconTrash className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                                <div className="grid gap-4 sm:grid-cols-2">
                                                    <FormField
                                                        control={form.control}
                                                        name={`contact_cards.${index}.icon`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Icon</FormLabel>
                                                                <FormControl>
                                                                    <select
                                                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                                                        {...field}
                                                                    >
                                                                        {iconOptions.map((option) => (
                                                                            <option key={option.value} value={option.value}>
                                                                                {option.label}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        name={`contact_cards.${index}.title`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Title</FormLabel>
                                                                <FormControl>
                                                                    <Input placeholder="Phone" {...field} />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                                <FormField
                                                    control={form.control}
                                                    name={`contact_cards.${index}.details`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Details</FormLabel>
                                                            <FormControl>
                                                                <Textarea
                                                                    placeholder="Enter details (one per line)"
                                                                    rows={3}
                                                                    value={(field.value || []).join('\n')}
                                                                    onChange={(e) => field.onChange(e.target.value.split('\n'))}
                                                                />
                                                            </FormControl>
                                                            <FormDescription>
                                                                Enter each detail on a new line
                                                            </FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </motion.div>
                                        ))}

                                        <div className="flex justify-end mt-4">
                                            <Button type="submit" disabled={isSubmitting}>
                                                <IconDeviceFloppy className="h-4 w-4 mr-2" />
                                                Save Contact Cards
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Hours & Map */}
                            <TabsContent value="hours">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <IconClock className="h-5 w-5" />
                                            Business Hours
                                        </CardTitle>
                                        <CardDescription>
                                            Set your business operating hours
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="hours_weekday"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Weekday Hours</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Mon-Fri: 9:00 AM - 6:00 PM" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="hours_weekend"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Weekend Hours</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Sat-Sun: 10:00 AM - 4:00 PM" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="mt-6">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <IconMapPin className="h-5 w-5" />
                                            Map
                                        </CardTitle>
                                        <CardDescription>
                                            Embed a Google Map of your location
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="map_embed"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Google Maps Embed URL</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="https://www.google.com/maps/embed?pb=..."
                                                            rows={3}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormDescription>
                                                        Go to Google Maps, click Share → Embed a map, and paste the src URL here
                                                    </FormDescription>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        {form.watch('map_embed') && (
                                            <div className="aspect-video rounded-lg overflow-hidden border">
                                                <iframe
                                                    src={form.watch('map_embed')}
                                                    width="100%"
                                                    height="100%"
                                                    style={{ border: 0 }}
                                                    allowFullScreen
                                                    loading="lazy"
                                                    referrerPolicy="no-referrer-when-downgrade"
                                                />
                                            </div>
                                        )}
                                        <div className="flex justify-end">
                                            <Button type="submit" disabled={isSubmitting}>
                                                <IconDeviceFloppy className="h-4 w-4 mr-2" />
                                                Save Hours & Map
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </form>
                </Form>
            </div>
        </AdminPageLayout>
    );
}
