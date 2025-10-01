
'use client';

import Link from 'next/link';
import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ArrowLeft, Search } from 'lucide-react';
import {
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandYoutube,
  IconBrandTiktok,
  IconBrandFacebook,
  IconBrandWhatsapp,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconBrandSnapchat,
  IconBrandSpotify,
  IconBrandThreads,
  IconStar,
  IconBrandPinterest,
} from '@/components/icons/platforms';

const servicesByCategory = [
  {
    category: 'Instagram',
    icon: IconBrandInstagram,
    services: [
      { name: 'Followers', price: 10 },
      { name: 'Likes', price: 5 },
      { name: 'Views (Reels/Posts/Stories)', price: 2 },
      { name: 'Comments', price: 15 },
      { name: 'Saves', price: 8 },
    ],
  },
  {
    category: 'YouTube',
    icon: IconBrandYoutube,
    services: [
      { name: 'Subscribers', price: 20 },
      { name: 'Views', price: 5 },
      { name: 'Likes', price: 8 },
      { name: 'Watch Hours', price: 50 },
      { name: 'Comments', price: 12 },
    ],
  },
  {
    category: 'TikTok',
    icon: IconBrandTiktok,
    services: [
      { name: 'Followers', price: 12 },
      { name: 'Views', price: 1 },
      { name: 'Likes', price: 4 },
      { name: 'Shares', price: 8 },
      { name: 'Comments', price: 10 },
    ],
  },
  {
    category: 'Twitter (X)',
    icon: IconBrandTwitter,
    services: [
      { name: 'Followers', price: 10 },
      { name: 'Likes', price: 5 },
      { name: 'Retweets', price: 7 },
    ],
  },
  {
    category: 'Facebook',
    icon: IconBrandFacebook,
    services: [
      { name: 'Page Likes', price: 15 },
      { name: 'Post Likes', price: 5 },
      { name: 'Followers', price: 12 },
      { name: 'Comments', price: 8 },
    ],
  },
  {
    category: 'LinkedIn',
    icon: IconBrandLinkedin,
    services: [
      { name: 'Connections', price: 25 },
      { name: 'Followers', price: 20 },
      { name: 'Post Reactions', price: 10 },
    ],
  },
  {
    category: 'Telegram',
    icon: IconBrandTelegram,
    services: [
      { name: 'Channel Members', price: 18 },
      { name: 'Post Views', price: 3 },
    ],
  },
  {
    category: 'Spotify',
    icon: IconBrandSpotify,
    services: [
      { name: 'Playlist Followers', price: 15 },
      { name: 'Track Plays', price: 5 },
    ],
  },
  {
    category: 'Threads',
    icon: IconBrandThreads,
    services: [{ name: 'Followers', price: 10 }, { name: 'Likes', price: 5 }],
  },
  {
    category: 'Pinterest',
    icon: IconBrandPinterest,
    services: [{ name: 'Followers', price: 10 }, { name: 'Repins', price: 5 }],
  },
  {
    category: 'Snapchat',
    icon: IconBrandSnapchat,
    services: [
      { name: 'Followers', price: 15 },
      { name: 'Story Views', price: 5 },
    ],
  },
  {
    category: 'WhatsApp',
    icon: IconBrandWhatsapp,
    services: [{ name: 'Channel Members', price: 20 }],
  },
  {
    category: 'Google Reviews',
    icon: IconStar,
    services: [{ name: '5-Star Reviews', price: 30 }],
  },
];


type Service = { category: string; service: { name: string; price: number } };

export default function NewOrderPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [quantity, setQuantity] = useState(100);
  const [link, setLink] = useState('');
  const [accordionValue, setAccordionValue] = useState<string | undefined>();

  useEffect(() => {
    const lastSelection = localStorage.getItem('lastOrderSelection');
    if (lastSelection) {
      const parsed: Service = JSON.parse(lastSelection);
      setSelectedService(parsed);
      setAccordionValue(parsed.category);
    }
  }, []);

  const handleServiceSelect = (category: string, service: Service['service']) => {
    const newSelection = { category, service };
    setSelectedService(newSelection);
    localStorage.setItem('lastOrderSelection', JSON.stringify(newSelection));
  };

  const filteredServices = useMemo(() => {
    if (!searchTerm) return servicesByCategory;
    const lowercasedFilter = searchTerm.toLowerCase();
    return servicesByCategory
      .map(category => {
        const filtered = category.services.filter(service =>
          service.name.toLowerCase().includes(lowercasedFilter)
        );
        if (
          filtered.length > 0 ||
          category.category.toLowerCase().includes(lowercasedFilter)
        ) {
          return { ...category, services: filtered.length > 0 ? filtered : category.services };
        }
        return null;
      })
      .filter((c): c is typeof servicesByCategory[0] => c !== null);
  }, [searchTerm]);
  
  const charge = selectedService ? (selectedService.service.price / 1000) * quantity : 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/orders">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Orders</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">New Order</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Select a Service</CardTitle>
              <CardDescription>
                Search or browse our service catalog.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search services..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Accordion
                type="single"
                collapsible
                className="w-full max-h-[60vh] overflow-y-auto"
                value={accordionValue}
                onValueChange={setAccordionValue}
              >
                {filteredServices.map(cat => (
                  <AccordionItem value={cat.category} key={cat.category}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-3">
                        <cat.icon className="w-5 h-5" />
                        <span className="font-semibold">{cat.category}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-1 pl-4">
                        {cat.services.map(service => (
                          <Button
                            key={service.name}
                            variant={
                              selectedService?.category === cat.category &&
                              selectedService?.service.name === service.name
                                ? 'secondary'
                                : 'ghost'
                            }
                            className="w-full justify-start"
                            onClick={() => handleServiceSelect(cat.category, service)}
                          >
                            <span className="flex-1 text-left">{service.name}</span>
                            <span className="text-xs text-muted-foreground">${service.price}/1k</span>
                          </Button>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
                {filteredServices.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center p-4">No services found.</p>
                )}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
              <CardDescription>
                Provide the necessary information for your selected service.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedService ? (
                <form className="space-y-6">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Selected Service</p>
                    <p className="font-semibold">{selectedService.category} - {selectedService.service.name}</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="link">Link</Label>
                    <Input
                      id="link"
                      placeholder="e.g., https://instagram.com/yourprofile"
                      required
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="1000"
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                    />
                    <p className="text-sm text-muted-foreground">Min: 100, Max: 10,000</p>
                  </div>
                   <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2 border">
                      <div className="flex justify-between">
                          <span>Charge:</span>
                          <span className="font-medium">${charge.toFixed(2)}</span>
                      </div>
                       <div className="flex justify-between text-primary">
                          <span>Your Balance:</span>
                          <span className="font-medium">$150.75</span>
                      </div>
                  </div>
                  <Button type="submit" className="w-full">
                    Place Order
                  </Button>
                </form>
              ) : (
                <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
                  <p className="text-muted-foreground">
                    Please select a service to continue.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

    