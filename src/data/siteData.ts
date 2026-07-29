export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    title: "Machine Embroidery",
    description: "High-precision computerized embroidery for intricate designs with consistent quality across bulk orders.",
    icon: "Cpu",
    features: ["Multi-head machines", "100+ thread colors", "Custom digitizing"],
  },
  {
    id: 2,
    title: "Machine Aari Works",
    description: "Traditional aari craftsmanship enhanced with modern machine precision for stunning results.",
    icon: "Sparkles",
    features: ["Chain stitch perfection", "Bead & stone work", "Silk thread specialty"],
  },
  {
    id: 3,
    title: "Custom Blouse Designs",
    description: "Personalized blouse embroidery designs tailored to your style, fabric, and occasion.",
    icon: "Shirt",
    features: ["Neck & back designs", "Sleeve patterns", "Full blouse coverage"],
  },
  {
    id: 4,
    title: "Logo Embroidery",
    description: "Professional logo reproduction on uniforms, caps, bags, and corporate merchandise.",
    icon: "BadgeCheck",
    features: ["HD digitizing", "Color matching", "Bulk production"],
  },
  {
    id: 5,
    title: "Name Embroidery",
    description: "Elegant name and monogram embroidery for personalized gifts and garments.",
    icon: "Type",
    features: ["50+ font styles", "Custom sizing", "Gift packaging"],
  },
  {
    id: 6,
    title: "Bridal Designs",
    description: "Exquisite bridal embroidery with zardosi, kundan, pearl, and mirror work for your special day.",
    icon: "Crown",
    features: ["Zardosi & kundan", "Pearl detailing", "Premium fabrics"],
  },
  {
    id: 7,
    title: "Boutique Orders",
    description: "Custom embroidery solutions for boutiques and fashion designers with quick turnaround.",
    icon: "Store",
    features: ["Designer collaboration", "Sample production", "Trend adaptation"],
  },
  {
    id: 8,
    title: "Bulk Orders",
    description: "Large-scale embroidery production with consistent quality and competitive pricing.",
    icon: "Boxes",
    features: ["Volume discounts", "Quality assurance", "Timely delivery"],
  },
  {
    id: 9,
    title: "Uniform Embroidery",
    description: "Professional uniform embroidery for schools, hospitals, corporates, and organizations.",
    icon: "Users",
    features: ["Logo placement", "Batch processing", "Durable stitching"],
  },
  {
    id: 10,
    title: "Wedding Collections",
    description: "Complete wedding embroidery solutions from invitation cards to bridal trousseau.",
    icon: "Heart",
    features: ["Full collection design", "Family matching", "Rush orders available"],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Chennai",
    rating: 5,
    text: "Absolutely stunning bridal blouse embroidery! The zardosi work was flawless and exceeded my expectations. Mahathi Mithra delivered on time and the quality was exceptional.",
    type: "google",
    avatar: "PS",
  },
  {
    id: 2,
    name: "Lakshmi Devi",
    location: "Bangalore",
    rating: 5,
    text: "I sent a Pinterest design and they replicated it perfectly! The attention to detail in the aari work was incredible. Will definitely order again for my daughter's wedding.",
    type: "google",
    avatar: "LD",
  },
  {
    id: 3,
    name: "Meera Krishnan",
    location: "Coimbatore",
    rating: 5,
    text: "Best embroidery service I've used! The machine embroidery on my saree borders was so precise and beautiful. The peacock design was exactly what I wanted.",
    type: "instagram",
    avatar: "MK",
  },
  {
    id: 4,
    name: "Anitha Rajan",
    location: "Madurai",
    rating: 4,
    text: "Got uniform embroidery done for our entire office staff. Quality was consistent across all 50 pieces. Very professional and reasonable pricing.",
    type: "google",
    avatar: "AR",
  },
  {
    id: 5,
    name: "Deepa Venkatesh",
    location: "Hyderabad",
    rating: 5,
    text: "The custom blouse design for my reception was a masterpiece! Everyone asked where I got it done. The stone work and mirror work were absolutely gorgeous.",
    type: "instagram",
    avatar: "DV",
  },
  {
    id: 6,
    name: "Kavitha Sundaram",
    location: "Trichy",
    rating: 5,
    text: "I've been a regular customer for 3 years now. Consistent quality, fair pricing, and wonderful customer service. They truly care about their craft.",
    type: "google",
    avatar: "KS",
  },
];

export const faqData = [
  {
    category: "General",
    questions: [
      {
        q: "How many days does it take to complete an order?",
        a: "Completion time depends on the design complexity. Simple designs take 1-2 days, medium complexity 3-4 days, and elaborate bridal/heavy work takes 5-7 days. Rush orders can be accommodated with prior arrangement.",
      },
      {
        q: "Can I courier my fabric to you?",
        a: "Yes, absolutely! We accept fabrics via courier from anywhere in India. We provide detailed packing instructions to ensure your fabric arrives safely. Once the work is complete, we carefully pack and courier it back to you.",
      },
      {
        q: "Can I send a Pinterest or Instagram design?",
        a: "Yes! You can share any reference image — Pinterest, Instagram, photo, or even a hand drawing. Our designers will review it and provide a detailed quote with estimated completion time.",
      },
      {
        q: "Do you deliver across India?",
        a: "Yes, we deliver to all major cities and towns across India through trusted courier partners. Delivery typically takes 2-5 business days depending on your location.",
      },
    ],
  },
  {
    category: "Pricing",
    questions: [
      {
        q: "How is the price calculated?",
        a: "Price depends on several factors: design complexity, size of the embroidery area, type of thread (regular, metallic, silk), stone/mirror/pearl work, and fabric type. Use our Price Estimator tool for an instant estimate.",
      },
      {
        q: "Do you offer bulk order discounts?",
        a: "Yes! We offer significant discounts for bulk orders (10+ pieces). The discount percentage increases with order size. Contact us for a custom bulk pricing quote.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept UPI, bank transfer, cards (credit/debit), and net banking. For orders above ₹5,000, we require a 50% advance payment with the balance due before delivery.",
      },
    ],
  },
  {
    category: "Customization",
    questions: [
      {
        q: "Can I customize the colors?",
        a: "Absolutely! We have over 100 thread colors available and can match specific shades. Our Color Visualizer tool lets you preview different color combinations on your chosen design.",
      },
      {
        q: "Do you provide design consultation?",
        a: "Yes, we offer free design consultations via WhatsApp video call or in person. Our designers help you choose the right design, colors, and techniques for your fabric and occasion.",
      },
      {
        q: "Can you replicate an existing design?",
        a: "Yes, we can replicate most designs from photos or reference images. Our digitizing team recreates the design for machine embroidery while maintaining the original look and feel.",
      },
    ],
  },
  {
    category: "Process",
    questions: [
      {
        q: "What is your quality assurance process?",
        a: "Every piece goes through a multi-step quality check: thread tension verification, color accuracy check, design alignment inspection, fabric quality assessment, and final finishing review before delivery.",
      },
      {
        q: "What if I'm not satisfied with the work?",
        a: "We offer revision until you're satisfied. If there's a genuine quality issue, we redo the work at no additional cost. Your satisfaction is our top priority.",
      },
    ],
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "Top 10 Bridal Embroidery Trends for 2025",
    excerpt: "Discover the latest bridal embroidery trends from 3D florals to contemporary minimalism that's redefining wedding fashion.",
    category: "Bridal Trends",
    readTime: "5 min read",
    date: "Jan 15, 2025",
    image: "/images/gallery/bridal.jpg",
  },
  {
    id: 2,
    title: "Machine vs Hand Embroidery: Which is Right for You?",
    excerpt: "Understanding the differences, advantages, and ideal use cases for machine and hand embroidery techniques.",
    category: "Tips & Guides",
    readTime: "4 min read",
    date: "Jan 8, 2025",
    image: "/images/gallery/floral.jpg",
  },
  {
    id: 3,
    title: "Complete Guide to Aari Work Designs",
    excerpt: "Everything you need to know about aari work — history, techniques, modern adaptations, and how to choose the right design.",
    category: "Aari Design",
    readTime: "6 min read",
    date: "Dec 28, 2024",
    image: "/images/gallery/peacock.jpg",
  },
  {
    id: 4,
    title: "Thread Selection: How to Choose the Perfect Thread",
    excerpt: "A comprehensive guide to selecting the right embroidery thread — silk, metallic, cotton, or polyester — for your project.",
    category: "Tips & Guides",
    readTime: "3 min read",
    date: "Dec 20, 2024",
    image: "/images/gallery/sleeve.jpg",
  },
  {
    id: 5,
    title: "Color Matching Secrets for Stunning Embroidery",
    excerpt: "Learn the art of color coordination — complementary shades, contrast techniques, and seasonal palettes for embroidery.",
    category: "Color Matching",
    readTime: "4 min read",
    date: "Dec 12, 2024",
    image: "/images/gallery/neck.jpg",
  },
  {
    id: 6,
    title: "Caring for Your Embroidered Garments",
    excerpt: "Essential care tips to preserve the beauty and longevity of your embroidered clothing — washing, storage, and maintenance.",
    category: "Care Instructions",
    readTime: "3 min read",
    date: "Dec 5, 2024",
    image: "/images/gallery/border.jpg",
  },
];

export const workProcessSteps = [
  {
    step: 1,
    title: "Upload Design",
    description: "Share your design reference — Pinterest image, photo, sketch, or describe your vision.",
    icon: "Upload",
  },
  {
    step: 2,
    title: "Consultation",
    description: "Our designers review your design and discuss fabric, colors, techniques, and customizations.",
    icon: "MessageCircle",
  },
  {
    step: 3,
    title: "Price Quote",
    description: "Receive a detailed quotation with design specifications, timeline, and transparent pricing.",
    icon: "Receipt",
  },
  {
    step: 4,
    title: "Approval",
    description: "Review and approve the design preview, colors, and final specifications before we begin.",
    icon: "CheckCircle",
  },
  {
    step: 5,
    title: "Advance Payment",
    description: "Secure your order with a 50% advance payment via UPI, bank transfer, or card.",
    icon: "CreditCard",
  },
  {
    step: 6,
    title: "Embroidery",
    description: "Our skilled artisans bring your design to life with precision machine embroidery and finishing.",
    icon: "Scissors",
  },
  {
    step: 7,
    title: "Quality Check",
    description: "Every piece undergoes rigorous quality inspection for stitch perfection and color accuracy.",
    icon: "Shield",
  },
  {
    step: 8,
    title: "Delivery",
    description: "Carefully packaged and delivered to your doorstep via trusted courier partners across India.",
    icon: "Truck",
  },
];
