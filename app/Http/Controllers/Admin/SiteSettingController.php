<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    /**
     * Display site settings
     */
    public function index(): Response
    {
        return Inertia::render('admin/settings/index', [
            'settings' => SiteSetting::getAllFlat(),
        ]);
    }

    /**
     * Display header settings
     */
    public function header(): Response
    {
        return Inertia::render('admin/settings/header', [
            'settings' => SiteSetting::getAllFlat(),
        ]);
    }

    /**
     * Display footer settings
     */
    public function footer(): Response
    {
        return Inertia::render('admin/settings/footer', [
            'settings' => SiteSetting::getAllFlat(),
        ]);
    }

    /**
     * Get all settings as JSON (for API)
     */
    public function list(): JsonResponse
    {
        return response()->json(SiteSetting::getAllFlat());
    }

    /**
     * Update settings (bulk update)
     */
    public function update(Request $request): RedirectResponse
    {
        $data = $request->all();
        
        // Define setting groups
        $settingGroups = [
            // General settings
            'site_name' => 'general',
            'site_tagline' => 'general',
            'site_description' => 'general',
            'site_logo' => 'general',
            'site_favicon' => 'general',
            // Contact settings
            'contact_email' => 'contact',
            'contact_phone' => 'contact',
            'contact_address' => 'contact',
            'contact_address_line2' => 'contact',
            'contact_phone_support' => 'contact',
            'contact_email_support' => 'contact',
            'contact_hours' => 'contact',
            'contact_page_title' => 'contact',
            'contact_page_subtitle' => 'contact',
            'contact_form_title' => 'contact',
            'contact_form_subtitle' => 'contact',
            'contact_hours_weekday' => 'contact',
            'contact_hours_weekend' => 'contact',
            // Social settings
            'social_facebook' => 'social',
            'social_instagram' => 'social',
            'social_twitter' => 'social',
            'social_linkedin' => 'social',
            'social_youtube' => 'social',
            // Footer settings - base
            'footer_text' => 'footer',
            'footer_copyright' => 'footer',
            'footer_about' => 'footer',
            // Footer settings - section titles
            'footer_follow_us_title' => 'footer',
            'footer_quick_links_title' => 'footer',
            'footer_customer_service_title' => 'footer',
            'footer_information_title' => 'footer',
            'footer_payment_title' => 'footer',
            // Footer settings - Quick Links labels
            'footer_link_home' => 'footer',
            'footer_link_products' => 'footer',
            'footer_link_categories' => 'footer',
            'footer_link_about' => 'footer',
            'footer_link_contact' => 'footer',
            'footer_link_help' => 'footer',
            // Footer settings - Customer Service labels
            'footer_link_account' => 'footer',
            'footer_link_order_tracking' => 'footer',
            'footer_link_wishlist' => 'footer',
            'footer_link_shipping' => 'footer',
            'footer_link_returns' => 'footer',
            'footer_link_faqs' => 'footer',
            // Footer settings - Information labels
            'footer_link_privacy' => 'footer',
            'footer_link_terms' => 'footer',
            'footer_link_warranty' => 'footer',
            'footer_link_care' => 'footer',
            'footer_link_stores' => 'footer',
            // Header settings
            'header_announcement' => 'header',
            'header_announcement_enabled' => 'header',
            'header_phone' => 'header',
            'header_email' => 'header',
            // Homepage settings
            'hero_title' => 'homepage',
            'hero_subtitle' => 'homepage',
            'new_arrivals_title' => 'homepage',
            'new_arrivals_subtitle' => 'homepage',
            'featured_title' => 'homepage',
            'featured_subtitle' => 'homepage',
            'collection_title' => 'homepage',
            'collection_subtitle' => 'homepage',
            // Store settings
            'currency' => 'store',
            'currency_symbol' => 'store',
            'tax_rate' => 'store',
            'free_shipping_threshold' => 'store',
            'shipping_cost' => 'store',
            // Feature flags
            'show_newsletter' => 'features',
            'show_reviews' => 'features',
            'maintenance_mode' => 'features',
        ];

        // Handle file uploads
        $fileFields = ['site_logo', 'site_favicon'];
        foreach ($fileFields as $field) {
            if ($request->hasFile($field)) {
                $file = $request->file($field);
                $path = $file->store('settings', 'public');
                SiteSetting::set($field, $path, 'image', 'general');
            }
        }

        foreach ($data as $key => $value) {
            // Skip file fields as they're handled above
            if (in_array($key, $fileFields)) {
                continue;
            }
            if (array_key_exists($key, $settingGroups)) {
                SiteSetting::set($key, $value ?? '', 'text', $settingGroups[$key]);
            }
        }

        return redirect()->back()->with('success', 'Settings updated successfully');
    }
}
