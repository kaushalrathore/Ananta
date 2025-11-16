import { useState } from "react";
import { Plus, Trash2, Calculator, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEstimateSchema, type InsertEstimate } from "@shared/schema";
import CountUp from "react-countup";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useFurnitureItems } from "@/hooks/use-furniture-items";

interface EstimateItem {
  itemId: string;
  itemName: string;
  squareFeet: number;
  pricePerSqft: number;
  totalPrice: number;
}

export default function GetEstimate() {
  const { toast } = useToast();
  const [selectedItem, setSelectedItem] = useState<string>("");
  const [squareFeet, setSquareFeet] = useState<string>("");
  const [estimateItems, setEstimateItems] = useState<EstimateItem[]>([]);

  const { data: furnitureItems, isLoading: isLoadingItems, isError: isItemsError } = useFurnitureItems();

  const form = useForm<InsertEstimate>({
    resolver: zodResolver(insertEstimateSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      items: [],
      totalCost: "0",
    },
  });

  const totalCost = estimateItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleAddItem = () => {
    if (!selectedItem || !squareFeet || parseFloat(squareFeet) <= 0) {
      toast({
        title: "Invalid Input",
        description: "Please select an item and enter valid square feet.",
        variant: "destructive",
      });
      return;
    }

    const item = furnitureItems?.find(i => i.id === selectedItem);
    if (!item) return;

    const sqft = parseFloat(squareFeet);
    const pricePerSqft = parseFloat(item.pricePerSqft);
    const totalPrice = sqft * pricePerSqft;

    const newItem: EstimateItem = {
      itemId: item.id,
      itemName: item.name,
      squareFeet: sqft,
      pricePerSqft,
      totalPrice,
    };

    setEstimateItems([...estimateItems, newItem]);
    setSelectedItem("");
    setSquareFeet("");

    toast({
      title: "Item Added",
      description: `${item.name} added to your estimate.`,
    });
  };

  const handleRemoveItem = (index: number) => {
    setEstimateItems(estimateItems.filter((_, i) => i !== index));
  };

  const estimateMutation = useMutation({
    mutationFn: async (data: InsertEstimate) => {
      const response = await apiRequest("POST", "/api/estimate", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Estimate Saved!",
        description: "We'll send the details to your email shortly.",
      });
      form.reset();
      setEstimateItems([]);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save estimate. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertEstimate) => {
    if (estimateItems.length === 0) {
      toast({
        title: "No Items",
        description: "Please add at least one item to your estimate.",
        variant: "destructive",
      });
      return;
    }

    const estimateData = {
      ...data,
      items: estimateItems,
      totalCost: totalCost.toFixed(2),
    };

    estimateMutation.mutate(estimateData);
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Cost Estimation</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Get Your
            <br />
            <span className="text-primary">Instant Estimate</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Calculate the cost of your dream furniture in minutes. Select items, enter dimensions, and get an accurate estimate instantly.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Item Selection */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <Calculator className="h-6 w-6 text-primary" />
                    Build Your Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Select Furniture Item</label>
                    {isLoadingItems ? (
                      <div className="flex items-center justify-center h-10 border rounded-md">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      </div>
                    ) : isItemsError ? (
                      <div className="text-sm text-destructive">Unable to load items. Please refresh the page.</div>
                    ) : (
                      <Select value={selectedItem} onValueChange={setSelectedItem}>
                        <SelectTrigger data-testid="select-furniture-item">
                          <SelectValue placeholder="Choose an item..." />
                        </SelectTrigger>
                        <SelectContent>
                          {furnitureItems?.map(item => (
                            <SelectItem key={item.id} value={item.id}>
                              {item.name} - ₹{item.pricePerSqft}/sqft
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Square Feet</label>
                    <Input
                      type="number"
                      placeholder="Enter square feet..."
                      value={squareFeet}
                      onChange={(e) => setSquareFeet(e.target.value)}
                      min="0"
                      step="0.1"
                      data-testid="input-square-feet"
                    />
                  </div>

                  <Button
                    onClick={handleAddItem}
                    className="w-full bg-primary text-primary-foreground font-accent font-semibold"
                    data-testid="button-add-item"
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Add to List
                  </Button>

                  {/* Items List */}
                  <div className="space-y-3 mt-8">
                    <h3 className="font-serif text-xl font-bold">Your Items</h3>
                    {estimateItems.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No items added yet. Start by selecting an item above.</p>
                    ) : (
                      <div className="space-y-2">
                        {estimateItems.map((item, index) => (
                          <Card key={index} className="hover-elevate" data-testid={`item-${index}`}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <h4 className="font-medium">{item.itemName}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {item.squareFeet} sqft × ₹{item.pricePerSqft}
                                  </p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline" className="font-accent font-bold">
                                    ₹{item.totalPrice.toFixed(2)}
                                  </Badge>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleRemoveItem(index)}
                                    data-testid={`button-remove-${index}`}
                                  >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl font-bold">Total Cost</span>
                        <span className="font-accent text-3xl font-bold text-primary" data-testid="text-total-cost">
                          ₹<CountUp end={totalCost} duration={0.5} decimals={2} />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </div>

            {/* Customer Details Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <Save className="h-6 w-6 text-primary" />
                    Save Your Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} data-testid="input-customer-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="customerEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} data-testid="input-customer-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="customerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 1234567890" {...field} data-testid="input-customer-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-primary text-primary-foreground font-accent font-semibold"
                        disabled={estimateMutation.isPending || estimateItems.length === 0}
                        data-testid="button-save-estimate"
                      >
                        {estimateMutation.isPending ? "Saving..." : "Save Estimate & Get Quote"}
                      </Button>

                      <p className="text-sm text-muted-foreground text-center">
                        We'll send the detailed estimate to your email within 24 hours
                      </p>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
