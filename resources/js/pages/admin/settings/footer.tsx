import { Head, router } from '@inertiajs/react';
import { motion } from 'motion/react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    IconBuildingStore,
    IconPhone,
    IconMail,
    IconMapPin,
    IconClock,
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandTwitter,
    IconBrandLinkedin,
    IconBrandYoutube,
    IconCopyright,
    IconLink,
    IconLayoutGrid,
    IconEye,
} from '@tabler/icons-react';

import AdminPageLayout from '@/layouts/admin-page-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface SiteSettings {
    site_name?: string;
    site_tagline?: string;
    site_description?: string;
    footer_about?: string;
    footer_text?: string;
    footer_copyright?: string;
    contact_email?: string;
    contact_phone?: string;
    contact_address?: string;
    contact_hours?: string;
    social_facebook?: string;
    social_instagram?: string;
    social_twitter?: string;
    social_linkedin?: string;
    social_youtube?: string;
    // Section titles
    footer_follow_us_title?: string;
    footer_quick_links_title?: string;
    footer_customer_service_title?: string;
    footer_information_title?: string;
    footer_payment_title?: string;
    // Visibility toggles
    footer_show_quick_links?: boolean;
    footer_show_customer_service?: boolean;
    footer_show_information?: boolean;
    footer_show_payment_methods?: boolean;
    footer_show_social_links?: boolean;
    // Quick Links labels
    footer_link_home?: string;
    footer_link_products?: string;
    footer_link_categories?: string;
    footer_link_about?: string;
    footer_link_contact?: string;
    footer_link_help?: string;
    // Quick Links URLs
    footer_link_home_url?: string;
    footer_link_products_url?: string;
    footer_link_categories_url?: string;
    footer_link_about_url?: string;
    footer_link_contact_url?: string;
    footer_link_help_url?: string;
    // Customer Service labels
    footer_link_account?: string;
    footer_link_order_tracking?: string;
    footer_link_wishlist?: string;
    footer_link_shipping?: string;
    footer_link_returns?: string;
    footer_link_faqs?: string;
    // Customer Service URLs
    footer_link_account_url?: string;
    footer_link_order_tracking_url?: string;
    footer_link_wishlist_url?: string;
    footer_link_shipping_url?: string;
    footer_link_returns_url?: string;
    footer_link_faqs_url?: string;
    // Information labels
    footer_link_privacy?: string;
    footer_link_terms?: string;
    footer_link_warranty?: string;
    footer_link_care?: string;
    footer_link_stores?: string;
    // Information URLs
    footer_link_privacy_url?: string;
    footer_link_terms_url?: string;
    footer_link_warranty_url?: string;
    footer_link_care_url?: string;
    footer_link_stores_url?: string;
}

interface Props {
    settings: SiteSettings;
}

const footerSchema = z.object({
    // Company Info
    site_name: z.string().min(1, 'Site name is required'),
    site_tagline: z.string().optional(),
    site_description: z.string().optional(),
    footer_about: z.string().optional(),
    footer_copyright: z.string().optional(),
    // Contact Info
    contact_email: z.string().email().optional().or(z.literal('')),
    contact_phone: z.string().optional(),
    contact_address: z.string().optional(),
    contact_hours: z.string().optional(),
    // Social Links
    social_facebook: z.string().url().optional().or(z.literal('')),
    social_instagram: z.string().url().optional().or(z.literal('')),
    social_twitter: z.string().url().optional().or(z.literal('')),
    social_linkedin: z.string().url().optional().or(z.literal('')),
    social_youtube: z.string().url().optional().or(z.literal('')),
    // Section Titles
    footer_follow_us_title: z.string().optional(),
    footer_quick_links_title: z.string().optional(),
    footer_customer_service_title: z.string().optional(),
    footer_information_title: z.string().optional(),
    footer_payment_title: z.string().optional(),
    // Visibility Toggles
    footer_show_quick_links: z.boolean().optional(),
    footer_show_customer_service: z.boolean().optional(),
    footer_show_information: z.boolean().optional(),
    footer_show_payment_methods: z.boolean().optional(),
    footer_show_social_links: z.boolean().optional(),
    // Quick Links Labels
    footer_link_home: z.string().optional(),
    footer_link_products: z.string().optional(),
    footer_link_categories: z.string().optional(),
    footer_link_about: z.string().optional(),
    footer_link_contact: z.string().optional(),
    footer_link_help: z.string().optional(),
    // Quick Links URLs
    footer_link_home_url: z.string().optional(),
    footer_link_products_url: z.string().optional(),
    footer_link_categories_url: z.string().optional(),
    footer_link_about_url: z.string().optional(),
    footer_link_contact_url: z.string().optional(),
    footer_link_help_url: z.string().optional(),
    // Customer Service Labels
    footer_link_account: z.string().optional(),
    footer_link_order_tracking: z.string().optional(),
    footer_link_wishlist: z.string().optional(),
    footer_link_shipping: z.string().optional(),
    footer_link_returns: z.string().optional(),
    footer_link_faqs: z.string().optional(),
    // Customer Service URLs
    footer_link_account_url: z.string().optional(),
    footer_link_order_tracking_url: z.string().optional(),
    footer_link_wishlist_url: z.string().optional(),
    footer_link_shipping_url: z.string().optional(),
    footer_link_returns_url: z.string().optional(),
    footer_link_faqs_url: z.string().optional(),
    // Information Labels
    footer_link_privacy: z.string().optional(),
    footer_link_terms: z.string().optional(),
    footer_link_warranty: z.string().optional(),
    footer_link_care: z.string().optional(),
    footer_link_stores: z.string().optional(),
    // Information URLs
    footer_link_privacy_url: z.string().optional(),
    footer_link_terms_url: z.string().optional(),
    footer_link_warranty_url: z.string().optional(),
    footer_link_care_url: z.string().optional(),
    footer_link_stores_url: z.string().optional(),
});

type FooterFormValues = z.infer<typeof footerSchema>;

export default function FooterSettings({ settings }: Props) {
    const form = useForm<FooterFormValues>({
        resolver: zodResolver(footerSchema),
        defaultValues: {
            // Company Info
            site_name: settings.site_name || 'E-Club Store',
            site_tagline: settings.site_tagline || '',
            footer_about: settings.footer_about || '',
            footer_copyright: settings.footer_copyright || `© ${new Date().getFullYear()} ${settings.site_name || 'E-Club Store'}. All rights reserved.`,
            // Contact Info
            contact_email: settings.contact_email || '',
            contact_phone: settings.contact_phone || '',
            contact_address: settings.contact_address || '',
            contact_hours: settings.contact_hours || '',
            // Social Links
            social_facebook: settings.social_facebook || '',
            social_instagram: settings.social_instagram || '',
            social_twitter: settings.social_twitter || '',
            social_linkedin: settings.social_linkedin || '',
            social_youtube: settings.social_youtube || '',
            // Section Titles
            footer_follow_us_title: settings.footer_follow_us_title || 'Follow Us',
            footer_quick_links_title: settings.footer_quick_links_title || 'Quick Links',
            footer_customer_service_title: settings.footer_customer_service_title || 'Customer Service',
            footer_information_title: settings.footer_information_title || 'Information',
            footer_payment_title: settings.footer_payment_title || 'Secure Payment Methods',
            // Quick Links Labels
            footer_link_home: settings.footer_link_home || 'Home',
            footer_link_products: settings.footer_link_products || 'All Products',
            footer_link_categories: settings.footer_link_categories || 'Categories',
            footer_link_about: settings.footer_link_about || 'About Us',
            footer_link_contact: settings.footer_link_contact || 'Contact Us',
            footer_link_help: settings.footer_link_help || 'Help Center',
            // Customer Service Labels
            footer_link_account: settings.footer_link_account || 'My Account',
            footer_link_order_tracking: settings.footer_link_order_tracking || 'Order Tracking',
            footer_link_wishlist: settings.footer_link_wishlist || 'Wishlist',
            footer_link_shipping: settings.footer_link_shipping || 'Shipping Policy',
            footer_link_returns: settings.footer_link_returns || 'Returns & Exchanges',
            footer_link_faqs: settings.footer_link_faqs || 'FAQs',
            // Information Labels
            footer_link_privacy: settings.footer_link_privacy || 'Privacy Policy',
            footer_link_terms: settings.footer_link_terms || 'Terms & Conditions',
            footer_link_warranty: settings.footer_link_warranty || 'Warranty Information',
            footer_link_care: settings.footer_link_care || 'Care & Maintenance',
            footer_link_stores: settings.footer_link_stores || 'Store Locator',
            // Site Description
            site_description: settings.site_description || 'Premium quality e-club for your home and office.',
            // Visibility Toggles
            footer_show_quick_links: settings.footer_show_quick_links ?? true,
            footer_show_customer_service: settings.footer_show_customer_service ?? true,
            footer_show_information: settings.footer_show_information ?? true,
            footer_show_payment_methods: settings.footer_show_payment_methods ?? true,
            footer_show_social_links: settings.footer_show_social_links ?? true,
            // Quick Links URLs
            footer_link_home_url: settings.footer_link_home_url || '/',
            footer_link_products_url: settings.footer_link_products_url || '/products',
            footer_link_categories_url: settings.footer_link_categories_url || '/categories',
            footer_link_about_url: settings.footer_link_about_url || '/about',
            footer_link_contact_url: settings.footer_link_contact_url || '/contact',
            footer_link_help_url: settings.footer_link_help_url || '/help',
            // Customer Service URLs
            footer_link_account_url: settings.footer_link_account_url || '/account',
            footer_link_order_tracking_url: settings.footer_link_order_tracking_url || '/account/orders',
            footer_link_wishlist_url: settings.footer_link_wishlist_url || '/account/wishlist',
            footer_link_shipping_url: settings.footer_link_shipping_url || '/shipping',
            footer_link_returns_url: settings.footer_link_returns_url || '/returns',
            footer_link_faqs_url: settings.footer_link_faqs_url || '/faqs',
            // Information URLs
            footer_link_privacy_url: settings.footer_link_privacy_url || '/privacy',
            footer_link_terms_url: settings.footer_link_terms_url || '/terms',
            footer_link_warranty_url: settings.footer_link_warranty_url || '/warranty',
            footer_link_care_url: settings.footer_link_care_url || '/care',
            footer_link_stores_url: settings.footer_link_stores_url || '/stores',
        },
    });

    const onSubmit = (values: FooterFormValues) => {
        const formData = new FormData();
        formData.append('section', 'footer');

        Object.entries(values).forEach(([key, value]) => {
            if (typeof value === 'boolean') {
                formData.append(key, value ? '1' : '0');
            } else if (value !== null && value !== undefined) {
                formData.append(key, String(value));
            }
        });

        router.post('/admin/settings', formData, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Footer settings saved successfully');
            },
            onError: () => {
                toast.error('Failed to save footer settings');
            },
        });
    };

    return (
        <AdminPageLayout>
            <Head title="Footer Settings" />

            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <h1 className="text-3xl font-bold tracking-tight">Footer Settings</h1>
                    <p className="text-muted-foreground">
                        Customize your website footer content, links, contact info, and social media
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="space-y-6"
                >
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <Tabs defaultValue="company" className="space-y-6">
                                <TabsList className="flex flex-wrap h-auto gap-1">
                                    <TabsTrigger value="company">Company Info</TabsTrigger>
                                    <TabsTrigger value="contact">Contact</TabsTrigger>
                                    <TabsTrigger value="social">Social Media</TabsTrigger>
                                    <TabsTrigger value="sections">Section Titles</TabsTrigger>
                                    <TabsTrigger value="visibility">Visibility</TabsTrigger>
                                    <TabsTrigger value="quick-links">Quick Links</TabsTrigger>
                                    <TabsTrigger value="customer-service">Customer Service</TabsTrigger>
                                    <TabsTrigger value="information">Information</TabsTrigger>
                                </TabsList>

                                {/* Company Information Tab */}
                                <TabsContent value="company">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconBuildingStore className="h-5 w-5" />
                                                Company Information
                                            </CardTitle>
                                            <CardDescription>
                                                Your store name and description shown in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <FormField
                                                control={form.control}
                                                name="site_name"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Store Name</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Your E-Club Store" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="site_tagline"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Tagline</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Quality E-Club for Modern Living" {...field} />
                                                        </FormControl>
                                                        <FormDescription>
                                                            A short tagline describing your business
                                                        </FormDescription>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="footer_about"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>About Us (Footer)</FormLabel>
                                                        <FormControl>
                                                            <Textarea
                                                                placeholder="We provide premium quality e-club with exceptional craftsmanship..."
                                                                rows={4}
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormDescription>
                                                            A brief description about your company shown in the footer
                                                        </FormDescription>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="footer_copyright"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="flex items-center gap-2">
                                                            <IconCopyright className="h-4 w-4" />
                                                            Copyright Text
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder={`© ${new Date().getFullYear()} E-Club Store. All rights reserved.`}
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormDescription>
                                                            The copyright notice displayed at the bottom of the footer
                                                        </FormDescription>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Contact Information Tab */}
                                <TabsContent value="contact">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconPhone className="h-5 w-5" />
                                                Contact Information
                                            </CardTitle>
                                            <CardDescription>
                                                Your business contact details displayed in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2">
                                                <FormField
                                                    control={form.control}
                                                    name="contact_phone"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Phone Number</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconPhone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="+880 1XXX-XXXXXX"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="contact_email"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Email Address</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconMail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="info@e-club.com"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <FormField
                                                control={form.control}
                                                name="contact_address"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Business Address</FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <IconMapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                <Textarea
                                                                    className="pl-9"
                                                                    placeholder="123 E-Club Street, Dhaka, Bangladesh"
                                                                    rows={2}
                                                                    {...field}
                                                                />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="contact_hours"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Business Hours</FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <IconClock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                <Input
                                                                    className="pl-9"
                                                                    placeholder="Sat - Thu: 10:00 AM - 8:00 PM"
                                                                    {...field}
                                                                />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Social Media Tab */}
                                <TabsContent value="social">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconBrandFacebook className="h-5 w-5" />
                                                Social Media Links
                                            </CardTitle>
                                            <CardDescription>
                                                Add your social media profile links to display in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2">
                                                <FormField
                                                    control={form.control}
                                                    name="social_facebook"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Facebook</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconBrandFacebook className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="https://facebook.com/yourpage"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="social_instagram"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Instagram</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconBrandInstagram className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="https://instagram.com/yourpage"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="social_twitter"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Twitter / X</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconBrandTwitter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="https://twitter.com/yourpage"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="social_linkedin"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>LinkedIn</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconBrandLinkedin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="https://linkedin.com/company/yourcompany"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="social_youtube"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>YouTube</FormLabel>
                                                            <FormControl>
                                                                <div className="relative">
                                                                    <IconBrandYoutube className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                                    <Input
                                                                        className="pl-9"
                                                                        placeholder="https://youtube.com/@yourchannel"
                                                                        {...field}
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Section Titles Tab */}
                                <TabsContent value="sections">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconLayoutGrid className="h-5 w-5" />
                                                Footer Section Titles
                                            </CardTitle>
                                            <CardDescription>
                                                Customize the heading titles for each section in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2">
                                                <FormField
                                                    control={form.control}
                                                    name="footer_follow_us_title"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Follow Us Section Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Follow Us" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_quick_links_title"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Quick Links Section Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Quick Links" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_customer_service_title"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Customer Service Section Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Customer Service" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_information_title"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Information Section Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Information" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_payment_title"
                                                    render={({ field }) => (
                                                        <FormItem className="md:col-span-2">
                                                            <FormLabel>Payment Methods Section Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Secure Payment Methods" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Quick Links Tab */}
                                <TabsContent value="quick-links">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconLink className="h-5 w-5" />
                                                Quick Links Labels
                                            </CardTitle>
                                            <CardDescription>
                                                Customize the text labels for quick navigation links in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_home"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Home Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Home" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_products"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Products Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="All Products" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /products</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_categories"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Categories Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Categories" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /categories</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_about"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>About Us Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="About Us" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /about</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_contact"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Contact Us Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Contact Us" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /contact</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_help"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Help Center Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Help Center" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /help</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Customer Service Tab */}
                                <TabsContent value="customer-service">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconLink className="h-5 w-5" />
                                                Customer Service Link Labels
                                            </CardTitle>
                                            <CardDescription>
                                                Customize the text labels for customer service links in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_account"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>My Account Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="My Account" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /account</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_order_tracking"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Order Tracking Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Order Tracking" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /account/orders</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_wishlist"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Wishlist Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Wishlist" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /account/wishlist</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_shipping"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Shipping Policy Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Shipping Policy" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /shipping</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_returns"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Returns & Exchanges Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Returns & Exchanges" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /returns</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_faqs"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>FAQs Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="FAQs" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /faqs</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                {/* Information Tab */}
                                <TabsContent value="information">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <IconLink className="h-5 w-5" />
                                                Information Link Labels
                                            </CardTitle>
                                            <CardDescription>
                                                Customize the text labels for information/policy links in the footer
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_privacy"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Privacy Policy Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Privacy Policy" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /privacy</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_terms"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Terms & Conditions Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Terms & Conditions" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /terms</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_warranty"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Warranty Information Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Warranty Information" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /warranty</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_care"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Care & Maintenance Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Care & Maintenance" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /care</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="footer_link_stores"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Store Locator Link</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="Store Locator" {...field} />
                                                            </FormControl>
                                                            <FormDescription className="text-xs">Links to: /stores</FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>
                            </Tabs>

                            <Separator />

                            <div className="flex justify-end">
                                <Button type="submit" size="lg">
                                    Save Footer Settings
                                </Button>
                            </div>
                        </form>
                    </Form>
                </motion.div>
            </div>
        </AdminPageLayout>
    );
}
