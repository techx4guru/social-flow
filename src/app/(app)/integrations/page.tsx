import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, PlusCircle } from "lucide-react";

const integrations = [
    { name: "Instagram", connected: true, description: "Manage posts and view analytics." },
    { name: "TikTok", connected: true, description: "Schedule videos and track performance." },
    { name: "X / Twitter", connected: false, description: "Post tweets and analyze engagement." },
    { name: "YouTube", connected: false, description: "Upload videos and monitor channel growth." },
    { name: "Facebook Pages", connected: false, description: "Manage your business page content." },
];

export default function IntegrationsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Integrations</h1>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Connect Your Accounts</CardTitle>
                    <CardDescription>
                        Link your social media profiles to unlock all of SocialFlow's features.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    {integrations.map(integration => (
                        <div key={integration.name} className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                                <div className="text-2xl font-bold w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                    {integration.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{integration.name}</p>
                                    <p className="text-sm text-muted-foreground">{integration.description}</p>
                                </div>
                            </div>
                            {integration.connected ? (
                                <Button variant="secondary" disabled>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Connected
                                </Button>
                            ) : (
                                <Button>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Connect
                                </Button>
                            )}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
