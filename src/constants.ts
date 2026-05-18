import { Service, Testimonial } from './types';

export const CONTACT_INFO = {
  phone: '915-555-0199',
  email: 'info@innovativeplumbingep.com',
  address: '1234 Sun City Blvd, El Paso, TX 79936',
  hours: {
    weekday: '7:00 AM - 7:00 PM',
    weekend: '8:00 AM - 4:00 PM',
    emergency: '24/7 Available'
  }
};

export const SERVICES: Service[] = [
  {
    id: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    shortDescription: '24/7 rapid response for burst pipes, major leaks, and urgent plumbing crises.',
    fullDescription: 'Plumbing disasters don\'t wait for business hours. Our El Paso emergency team is ready 24/7 to tackle burst pipes, flooding, and gas leaks to protect your home from extensive damage.',
    icon: 'Zap',
    imageUrl: 'https://images.unsplash.com/photo-1595231712325-9fecd0393278?q=80&w=1200&auto=format&fit=crop',
    features: ['30-minute average response', 'Licensed & Insured technicians', 'Upfront pricing', 'Advanced diagnostic tools'],
    process: ['Call our 24/7 dispatch', 'Technician arrival & assessment', 'Immediate containment', 'Permanent repair'],
    faqs: [
      { question: 'How quickly can you arrive?', answer: 'We typically have a technician on-site within 30-60 minutes in the El Paso area.' },
      { question: 'Do you charge more for nights?', answer: 'We provide flat-rate emergency pricing so you know the cost before we start.' }
    ]
  },
  {
    id: 'water-heater-installation',
    title: 'Water Heater Installation',
    shortDescription: 'Expert installation and replacement of traditional and tankless water heaters.',
    fullDescription: 'From high-efficiency tank systems to modern tankless solutions, we provide the best water heating technology for your home size and budget.',
    icon: 'Thermometer',
    imageUrl: 'https://images.unsplash.com/photo-1542013936-693-884638332954?q=80&w=1200&auto=format&fit=crop',
    features: ['Tankless experts', 'Gas & Electric systems', 'Haul-away service included', 'Warranty protection'],
    process: ['Free in-home consultation', 'System selection', 'Installation & Testing', 'Safety inspection'],
    faqs: [
      { question: 'Should I go tankless?', answer: 'Tankless systems offer endless hot water and lower energy bills, but higher initial cost. We can help you decide.' }
    ]
  },
  {
    id: 'leak-detection',
    title: 'Leak Detection',
    shortDescription: 'Non-invasive acoustic and thermal imaging to find hidden leaks.',
    fullDescription: 'Mystery water bill hike? Damp spots? We use non-destructive technology to pinpoint leaks behind walls, under slabs, and underground without tearing your house apart.',
    icon: 'Radar',
    imageUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=1200&auto=format&fit=crop',
    features: ['Ultrasonic sound detection', 'Thermal imaging', 'Slab leak specialization', 'Minimal property damage'],
    process: ['System pressure test', 'Electronic listening', 'Location marking', 'Repair plan'],
    faqs: [
      { question: 'Will you have to break my floor?', answer: 'Our goal is minimal disruption. We locate the leak within inches before any excavation.' }
    ]
  },
  {
    id: 'drain-cleaning',
    title: 'Drain Cleaning',
    shortDescription: 'Clear stubborn clogs and restore flow with professional snaking and hydro-jetting.',
    fullDescription: 'Persistent clogs are often signs of deeper issues. Our team clears everything from simple kitchen clogs to complex main line obstructions using high-pressure hydro-jetting.',
    icon: 'Droplets',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c2fe6d47d06a?q=80&w=1200&auto=format&fit=crop',
    features: ['Video camera inspection', 'Hydro-jetting', 'Eco-friendly methods', 'Emergency clearing'],
    process: ['Camera inspection', 'Identifying the blockage', 'Cleaning/Jetting', 'Flow verification'],
    faqs: [
      { question: 'Is hydro-jetting safe for old pipes?', answer: 'We perform a camera inspection first to ensure your pipes can handle the pressure.' }
    ]
  },
  {
    id: 'sump-pump-services',
    title: 'Sump Pump Services',
    shortDescription: 'Reliable installation and maintenance to keep your basement dry.',
    fullDescription: 'Don\'t wait for a storm to find out your sump pump is dead. We install heavy-duty primary and battery-backup systems to prevent basement flooding.',
    icon: 'Shield',
    imageUrl: 'https://images.unsplash.com/photo-1517646281634-aae05979ee2e?q=80&w=1200&auto=format&fit=crop',
    features: ['Battery backup systems', 'Water-powered backups', 'Annual maintenance', 'Alarm installation'],
    process: ['Sump pit assessment', 'Pump selection', 'Installation', 'Testing cycles'],
    faqs: [
      { question: 'How long do sump pumps last?', answer: 'Typically 7-10 years. We recommend testing your backup system every 6 months.' }
    ]
  },
  {
    id: 'sewer-line-repair',
    title: 'Sewer Line Repair',
    shortDescription: 'Comprehensive repair and replacement for damaged or root-infested sewer lines.',
    fullDescription: 'Sewer backups are a health hazard. We offer trenchless and traditional repair methods to fix root intrusions, collapses, and bellied lines.',
    icon: 'Wrench',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=1200&auto=format&fit=crop',
    features: ['Trenchless (no-dig) options', 'Tree root removal', 'Sewer camera inspection', 'Lining technologies'],
    process: ['Video inspection', 'Cleaning', 'Spot repair or lining', 'Final inspection'],
    faqs: [
      { question: 'What is trenchless repair?', answer: 'It allows us to repair or replace pipes without digging up your yard, preserving your landscaping.' }
    ]
  },
  {
    id: 'gas-line-services',
    title: 'Gas Line Services',
    shortDescription: 'Safe installation, repair, and testing of kitchen and outdoor gas lines.',
    fullDescription: 'Gas leaks are extremely dangerous. Our certified technicians handle everything from new appliance lines to emergency leak repair and master valve installation.',
    icon: 'Flame',
    imageUrl: 'https://images.unsplash.com/photo-1521207418485-99c705420785?q=80&w=1200&auto=format&fit=crop',
    features: ['Leak detection', 'New installation', 'Code compliance', 'Pool & BBQ lines'],
    process: ['Pressure testing', 'Leak source isolation', 'Repair/Replacement', 'Inspection clearance'],
    faqs: [
      { question: 'What should I do if I smell gas?', answer: 'Leave the house immediately, don\'t use lights or phones, and call us or the gas company from outside.' }
    ]
  },
  {
    id: 'bathroom-remodeling',
    title: 'Bathroom Remodeling',
    shortDescription: 'Update fixtures, plumbing, and design for the perfect bathroom.',
    fullDescription: 'From high-end shower conversions to simple fixture upgrades, we provide the plumbing expertise to make your dream bathroom a reality.',
    icon: 'Bath',
    imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1200&auto=format&fit=crop',
    features: ['Shower conversions', 'Custom fixture installation', 'Pipe rerouting', 'Low-flow upgrades'],
    process: ['Design meeting', 'Plumbing rough-in', 'Fixture installation', 'Detail finishing'],
    faqs: [
      { question: 'Can you move my toilet?', answer: 'Yes, we can reroute drain and water lines to change your bathroom layout.' }
    ]
  },
  {
    id: 'commercial-plumbing',
    title: 'Commercial Plumbing',
    shortDescription: 'Scalable solutions for businesses, complexes, and industrial sites.',
    fullDescription: 'Businesses have unique needs. We provide large-scale installations, industrial grease trap services, and ongoing maintenance for property managers.',
    icon: 'Building',
    imageUrl: 'https://images.unsplash.com/photo-1527203561188-dae1bc1a417f?q=80&w=1200&auto=format&fit=crop',
    features: ['Grease trap services', 'Large-scale jetting', 'Preventative maintenance', 'Tenant improvements'],
    process: ['Facility audit', 'Maintenance scheduling', 'Rapid service response', 'Documentation'],
    faqs: [
      { question: 'Do you offer 24/7 commercial service?', answer: 'Yes, we understand that down-time means lost revenue for your business.' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    text: 'Innovative Plumbing saved us when our water heater burst at 2 AM. They were professional, fast, and the price was fair. Highly recommend!',
    date: 'March 2024',
    source: 'google'
  },
  {
    id: '2',
    name: 'Robert D.',
    rating: 5,
    text: 'Used them for a full bathroom remodel. The quality of work is outstanding and they stayed exactly on budget. Best plumbers in El Paso.',
    date: 'February 2024',
    source: 'google'
  },
  {
    id: '3',
    name: 'Jessica T.',
    rating: 5,
    text: 'Extremely polite and they actually cleaned up after themselves! They cleared a major drain clog that three other companies couldn\'t fix.',
    date: 'January 2024',
    source: 'yelp'
  }
];
