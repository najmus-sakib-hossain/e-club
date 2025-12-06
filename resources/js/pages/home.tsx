import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    BriefcaseBusiness,
    CalendarRange,
    Globe2,
    HandHeart,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';

import { SiteLayout } from '@/components/site';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const stats = [
    { label: 'Advisors', value: '04' },
    { label: 'Governing Body', value: '05' },
    { label: 'Founders', value: '20' },
    { label: 'EC Members', value: '15' },
    { label: 'General Members', value: '520' },
    { label: 'Women Entrepreneur', value: '81' },
    { label: 'Standing Committee', value: '80' },
    { label: 'Projects', value: '05' },
    { label: 'District', value: '10' },
];

const values = [
    {
        title: 'Inclusive leadership',
        description: 'Community-led governance with advisors, founders, EC members, and standing committees.',
        icon: ShieldCheck,
    },
    {
        title: 'Opportunities that travel',
        description: 'Programs, projects, and exposure that connect Bangladesh to the global stage.',
        icon: Globe2,
    },
    {
        title: 'Women-first innovation',
        description: '81+ women entrepreneurs shaping policy, mentorship, and the next generation of leaders.',
        icon: HandHeart,
    },
];

const benefits = [
    {
        title: 'Membership certificate',
        description: 'Get an official E-Club certificate that validates your journey as an entrepreneur or professional.',
        icon: Award,
    },
    {
        title: 'Programs & events',
        description: 'Workshops, pitch nights, cross-district projects, and curated networking for founders and leaders.',
        icon: CalendarRange,
    },
    {
        title: 'Mentorship & peer circles',
        description: 'Guidance from advisors, governing body, and peers to accelerate your ideas and execution.',
        icon: Users,
    },
    {
        title: 'Business support desk',
        description: 'Resource sharing, policy know-how, and partnerships to help you scale responsibly.',
        icon: BriefcaseBusiness,
    },
];

const programs = [
    {
        title: 'National footprint',
        body: '10 districts represented with founders, general members, and women entrepreneurs collaborating.',
    },
    {
        title: 'Standing committees',
        body: '80 committee initiatives driving policy, training, sustainability, and community impact.',
    },
    {
        title: 'Flagship projects',
        body: 'Social impact, capacity building, and business growth projects run by the E-Club network.',
    },
];

const anchorIds = [
    'home',
    'overview',
    'latest-updates',
    'join-now',
    'committee',
    'leadership',
    'advisory-council',
    'governing-body',
    'standing-committee',
    'representation',
    'women-entrepreneur',
    'district-chapters',
    'founders-ec-members',
    'membership',
    'pathways',
    'general-members',
    'ec-members',
    'women-entrepreneurs',
    'credentials',
    'membership-certificate',
    'benefits',
    'mentorship',
    'programs',
    'engagement',
    'events-meetups',
    'workshops-training',
    'mentorship-circles',
    'impact',
    'projects',
    'social-impact',
    'policy-advocacy',
    'media',
    'stories',
    'member-stories',
    'news-updates',
    'gallery',
    'resources',
    'press-kit',
    'downloads',
    'contact',
    'connect',
    'contact-us',
    'visit-office',
    'support-desk',
    'districts',
    'certificate',
];

export default function Home() {
    return (
        <SiteLayout>
            <Head title="E-Club | Entrepreneurs Club of Bangladesh" />

            <div className="sr-only" aria-hidden>
                {anchorIds.map((id) => (
                    <span key={id} id={id} />
                ))}
            </div>

            <section id="home" className="bg-gradient-to-br from-primary/10 via-background to-background">
                <span id="overview" className="sr-only" aria-hidden />
                <span id="join-now" className="sr-only" aria-hidden />
                <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.2fr_1fr] md:items-center">
                    <div className="space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="secondary" className="bg-primary/15 text-primary">
                                Notice
                            </Badge>
                            <span className="text-sm text-muted-foreground">Applications open for 2025 membership cohort.</span>
                        </div>

                        <div className="space-y-4">
                            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Entrepreneurs Club of Bangladesh</p>
                            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                                To make a better future get <span className="text-primary">E-Club</span> Membership Certificate.
                            </h1>
                            <p className="max-w-2xl text-lg text-muted-foreground">
                                A national community of business owners, founders, professionals, and dreamers building the next era of Bangladeshi entrepreneurship.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg" className="gap-2" asChild>
                                <Link href="/register">
                                    Join as Member
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/login">Member Login</Link>
                            </Button>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Sparkles className="h-4 w-4 text-primary" />
                                <span>Recognized by 500+ founders & professionals</span>
                            </div>
                        </div>

                        <div className="grid gap-4 rounded-xl border bg-card p-4 shadow-sm sm:grid-cols-3" id="women-entrepreneur">
                            {values.map((item) => (
                                <div key={item.title} className="flex gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="font-semibold text-foreground">{item.title}</p>
                                        <p className="text-sm text-muted-foreground leading-snug">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative overflow-hidden rounded-2xl border bg-card shadow-xl">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-primary/20" />
                            <img
                                src="https://images.unsplash.com/photo-1595475207225-428b62bda831?auto=format&fit=crop&w=1200&q=80"
                                alt="E-Club members"
                                className="h-full w-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute left-4 right-4 bottom-4 flex flex-wrap gap-3 rounded-xl bg-background/80 p-4 shadow-lg backdrop-blur">
                                <div className="flex flex-1 items-center gap-3 min-w-[180px]">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                        <Users className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Community strength</p>
                                        <p className="text-lg font-semibold">520+ active members</p>
                                    </div>
                                </div>
                                <Separator orientation="vertical" className="hidden h-12 sm:block" />
                                <div className="flex flex-1 items-center gap-3 min-w-[180px]">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                                        <Award className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Certificate ready</p>
                                        <p className="text-lg font-semibold">Join & get verified</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y bg-card/40" id="latest-updates">
                <div className="container mx-auto grid gap-6 px-4 py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-9">
                    {stats.map((item) => (
                        <div key={item.label} className="flex flex-col items-center justify-center rounded-lg bg-background p-4 text-center shadow-sm">
                            <p className="text-3xl font-bold text-primary">{item.value}</p>
                            <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-14" id="committee">
                <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                    <div className="space-y-4">
                        <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">About E-Club</Badge>
                        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">A trusted network for entrepreneurs, professionals, and business owners.</h2>
                        <p className="text-lg text-muted-foreground">
                            The Entrepreneurs Club of Bangladesh (E-Club) brings together founders, women entrepreneurs, professionals, and business owners under one inclusive banner. We mentor, build, collaborate, and certify to elevate Bangladeshi businesses at home and abroad.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
                                <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-semibold text-foreground">Ethical, accountable, inclusive</p>
                                    <p className="text-sm text-muted-foreground">Guided by advisors, founders, and EC members focused on fairness and transparency.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
                                <Globe2 className="mt-1 h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-semibold text-foreground">Local roots, global reach</p>
                                    <p className="text-sm text-muted-foreground">District chapters and international partners unlocking opportunity for members.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Card className="border-primary/20 bg-primary/5" id="certificate">
                        <CardHeader>
                            <div className="flex items-center gap-2 text-primary">
                                <Sparkles className="h-4 w-4" />
                                <span className="text-sm font-semibold uppercase tracking-wide">Membership perks</span>
                            </div>
                            <CardTitle className="text-2xl text-foreground">A certificate that carries weight</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-muted-foreground">
                            <p>Every member receives a verifiable certificate, curated mentorship, and access to programs that help your business thrive.</p>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                                    Credible recognition backed by advisors & governing body.
                                </li>
                                <li className="flex items-start gap-2">
                                    <CalendarRange className="mt-0.5 h-4 w-4 text-primary" />
                                    Invitations to flagship E-Club programs and projects.
                                </li>
                                <li className="flex items-start gap-2">
                                    <Users className="mt-0.5 h-4 w-4 text-primary" />
                                    Peer circles, mentorship tracks, and district cohorts.
                                </li>
                            </ul>
                            <Button className="w-full" asChild>
                                <Link href="/register">
                                    Claim your certificate
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <section className="bg-secondary/30 py-14" id="membership">
                <div className="container mx-auto space-y-8 px-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div className="space-y-2">
                            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">Why join</Badge>
                            <h3 className="text-3xl font-semibold text-foreground">Benefits designed for members</h3>
                            <p className="text-muted-foreground">From recognition to resources, E-Club is built to move your ideas forward.</p>
                        </div>
                        <Button variant="ghost" className="gap-2" asChild>
                            <Link href="/contact">
                                Talk to our team
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit) => (
                            <Card key={benefit.title} className="h-full border-border/60">
                                <CardHeader className="space-y-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <benefit.icon className="h-5 w-5" />
                                    </div>
                                    <CardTitle className="text-lg text-foreground">{benefit.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-14" id="programs">
                <div className="container mx-auto space-y-8 px-4">
                    <div className="space-y-2">
                        <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">Programs</Badge>
                        <h3 className="text-3xl font-semibold text-foreground">Built by members, for members</h3>
                        <p className="text-muted-foreground">We activate the collective strength of the club through programs that are practical and action-oriented.</p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-3">
                        {programs.map((program) => (
                            <Card key={program.title} className="border-border/70">
                                <CardHeader>
                                    <CardTitle className="text-xl text-foreground">{program.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">{program.body}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-primary/10 py-14" id="media">
                <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                    <div className="space-y-4">
                        <Badge variant="secondary" className="bg-primary text-primary-foreground">Join now</Badge>
                        <h3 className="text-3xl font-semibold text-foreground sm:text-4xl">Ready to stand with the Entrepreneurs Club of Bangladesh?</h3>
                        <p className="text-lg text-muted-foreground">
                            Secure your E-Club membership certificate, unlock programs, and meet people who will champion your journey.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button size="lg" asChild>
                                <Link href="/register">Apply for membership</Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/contact">Need more details?</Link>
                            </Button>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                            <span>Verified certificate · Community-led governance · Women-first innovation</span>
                        </div>
                    </div>

                    <Card className="border-primary/30 bg-background shadow-lg">
                        <CardHeader>
                            <div className="flex items-center gap-2 text-primary">
                                <HandHeart className="h-4 w-4" />
                                <span className="text-sm font-semibold uppercase tracking-wide">Voices from the community</span>
                            </div>
                            <CardTitle className="text-2xl text-foreground">“E-Club gave me the confidence to expand beyond my district.”</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-muted-foreground">
                            <p>
                                Members collaborate on projects, share resources, and help each other achieve real growth. From women entrepreneurs launching their first store to founders closing their next deal—E-Club is their circle.
                            </p>
                            <div className="rounded-lg border bg-card p-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-primary/15 text-primary flex items-center justify-center font-semibold">EC</div>
                                    <div>
                                        <p className="font-semibold text-foreground">Farhana Rahman</p>
                                        <p className="text-xs text-muted-foreground">Founder, Standing Committee Member</p>
                                    </div>
                                </div>
                                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                                    “The certificate, the mentorship, and the friendships I’ve made at E-Club changed how I build my business. It feels like home.”
                                </p>
                            </div>
                            <Button variant="ghost" className="gap-2" asChild>
                                <Link href="/projects">
                                    Explore member stories
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </SiteLayout>
    );
}
