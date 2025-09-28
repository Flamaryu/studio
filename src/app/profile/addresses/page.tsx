import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MoreVertical, Plus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const addresses = [
    { id: 1, label: "Home", address: "1234 Main St, Anytown, CA 12345", isDefault: true },
    { id: 2, label: "Work", address: "5678 Office Park, Anytown, CA 12345", isDefault: false },
];

export default function AddressesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Delivery Addresses</CardTitle>
                    <CardDescription>Manage your saved delivery locations.</CardDescription>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add New
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {addresses.map(addr => (
                        <div key={addr.id} className="border p-4 rounded-lg flex justify-between items-start">
                           <div>
                                <p className="font-semibold">
                                    {addr.label}
                                    {addr.isDefault && <span className="text-xs font-normal text-primary ml-2">(Default)</span>}
                                </p>
                                <p className="text-muted-foreground">{addr.address}</p>
                           </div>
                           <DropdownMenu>
                               <DropdownMenuTrigger asChild>
                                   <Button variant="ghost" size="icon" className="h-8 w-8">
                                       <MoreVertical className="h-4 w-4" />
                                   </Button>
                               </DropdownMenuTrigger>
                               <DropdownMenuContent align="end">
                                   <DropdownMenuItem>Edit</DropdownMenuItem>
                                   <DropdownMenuItem>Set as Default</DropdownMenuItem>
                                   <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                               </DropdownMenuContent>
                           </DropdownMenu>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
