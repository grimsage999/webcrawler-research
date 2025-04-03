
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "WEBCRAWLER has transformed my academic research process. I can find relevant sources and insights in minutes instead of hours.",
    author: "Dr. Sarah Johnson",
    role: "Professor of Computer Science",
    avatar: "/placeholder.svg"
  },
  {
    quote: "As a student, this tool has been invaluable for my thesis research. The source management features alone have saved me countless hours of work.",
    author: "Michael Chen",
    role: "PhD Candidate",
    avatar: "/placeholder.svg"
  },
  {
    quote: "The ability to instantly access relevant research and generate properly formatted citations has streamlined our team's content creation process.",
    author: "Emily Rodriguez",
    role: "Content Strategist",
    avatar: "/placeholder.svg"
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Researchers Say</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Join thousands of students, professors, and professionals who are enhancing their research with WEBCRAWLER.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg bg-white dark:bg-slate-800">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-webcrawler-primary/30 dark:text-webcrawler-primary/20 mb-4" />
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <Avatar className="h-10 w-10 mr-3 border-2 border-webcrawler-primary/20">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{testimonial.author}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
