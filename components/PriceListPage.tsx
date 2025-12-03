import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";

export function PriceListPage() {
  const services = [
    {
      category: "Face Services",
      treatments: [
        { name: "Mini facial", price: "£50" },
        { name: "Superfacial", price: "£50" },
        { name: "Miracle mask", price: "£50" },
        {
          name: "Clay mask (add ons – chemical peel or dermaplaning)",
          price: "£45 – £55",
        },
        {
          name: "Oxy pro facial (add ons – chemical peel)",
          price: "£45 – £55",
        },
        {
          name: "Immaculate peel (add ons – dermaplaning)",
          price: "£45 – £65",
        },
        { name: "Microneedling", price: "£80" },
        { name: "Dermaplaning", price: "£50" },
        { name: "Dermaplaning + microneedling", price: "£125" },
      ],
    },

    {
      category: "Body Services",
      treatments: [
        { name: "Hand rejuvenation", price: "£80" },
        { name: "Back facial", price: "£60" },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl mb-4">Price List</h1>
          <p className="text-muted-foreground text-lg">
            Discover our range of treatments and services
          </p>
        </motion.div>

        <div className="space-y-8">
          {services.map((serviceCategory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-border/50 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="bg-secondary/20">
                  <CardTitle className="text-3xl text-primary">
                    {serviceCategory.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {serviceCategory.treatments.map((treatment, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1">
                            <h4 className="mb-1">{treatment.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {treatment.duration}
                            </p>
                          </div>
                          <div className="text-primary shrink-0">
                            {treatment.price}
                          </div>
                        </div>
                        {idx < serviceCategory.treatments.length - 1 && (
                          <Separator className="mt-4" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 p-6 bg-secondary/20 rounded-lg text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-muted-foreground">
            * All prices are subject to change. First-time clients receive 10%
            off their first service.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
