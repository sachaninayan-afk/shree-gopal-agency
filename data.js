/**
 * =====================================================================================
 * Initial Data for Shree Gopal Agency
 *
 * @author      Web Design Expert
 * @version     7.0 (Multiple Images Support)
 * @description This file provides the enriched initial dataset for the application.
 * The product catalog now supports multiple images per product.
 * =====================================================================================
 */

/**
 * Returns a fresh copy of the initial application data.
 * @returns {object} The complete initial dataset for products, users, and orders.
 */
const getInitialData = () => ({
  // Array of all products available in the store
  products: [
    {
      id: 1,
      name: 'Classic Fountain Pen',
      description: 'A timeless fountain pen for a smooth writing experience.',
      long_description: 'Experience the elegance of traditional writing with our Classic Fountain Pen. Featuring a polished stainless steel nib and a balanced, ergonomic design, this pen provides an exceptionally smooth and consistent ink flow. It comes with both a piston converter and cartridge compatibility, offering versatility for any writing enthusiast. Perfect for calligraphy, journaling, or signing important documents.',
      specifications: { "Material": "Stainless Steel, Resin", "Nib Size": "Medium (0.7mm)", "Ink System": "Cartridge/Converter", "Weight": "28g", "Length": "138mm" },
      price: 250.00,
      images: [
        'assets/images/Classic-Fountain-Pen.png',
        'assets/images/Classic-Fountain-Pen2.png',
        'assets/images/Classic-Fountain-Pen3.png',
        'assets/images/Classic-Fountain-Pen4.png',
        'assets/images/Classic-Fountain-Pen5.png'

        // Add more images like: 'assets/images/Classic-Fountain-Pen2.png'
      ],
      category: 'Writing'
    },
    {
      id: 2,
      name: 'Leather Bound Journal',
      description: 'High-quality journal with 200 ruled pages for your thoughts.',
      long_description: 'Capture your thoughts, dreams, and plans in this exquisite Leather Bound Journal. The soft, genuine leather cover develops a unique patina over time. Inside, you\'ll find 200 pages of thick, acid-free, cream-colored paper that prevents ink bleed-through, making it ideal for fountain pens. An attached ribbon bookmark keeps your place.',
      specifications: { "Cover": "Genuine Leather", "Pages": "200 (100 sheets)", "Paper": "120 gsm, Acid-Free", "Size": "A5 (148 x 210 mm)", "Features": "Ribbon Bookmark, Elastic Closure" },
      price: 450.00,
      images: [
        'assets/images/Leather-Bound-Journal.png',
        'assets/images/Leather-Bound-Journal2.png',
        'assets/images/Leather-Bound-Journal3.png',
        'assets/images/Leather-Bound-Journal4.png',
        'assets/images/Leather-Bound-Journal5.png'
      ],
      category: 'Notebooks'
    },
    {
      id: 3,
      name: 'Mechanical Pencil Set',
      description: 'Precision 0.5mm mechanical pencil set with lead refills.',
      long_description: 'Achieve precision in your writing and drawing with this premium Mechanical Pencil Set. The set includes a durable metal-body pencil with a comfortable grip, an eraser, and multiple tubes of high-quality 0.5mm HB lead refills. The retractable tip prevents breakage, ensuring your pencil is always ready when inspiration strikes.',
      specifications: { "Lead Size": "0.5mm", "Hardness": "HB", "Material": "Full Metal Body", "Includes": "1 Pencil, 2 Eraser Refills, 3 Tubes of Lead (36 total)", "Features": "Ret retractable Tip, Non-slip Grip" },
      price: 180.00,
      images: [
        'assets/images/Mechanical-Pencil-Set.png',
        'assets/images/Mechanical-Pencil-Set2.png',
        'assets/images/Mechanical-Pencil-Set3.png',
        'assets/images/Mechanical-Pencil-Set4.png'
      ],
      category: 'Writing'
    },
    {
      id: 4,
      name: 'Watercolor Paint Set',
      description: 'Vibrant 24-color watercolor set for artists of all levels.',
      long_description: 'Unleash your creativity with this vibrant 24-color watercolor paint set. The high-quality pigments offer brilliant, transparent colors that blend smoothly. Housed in a sturdy, portable metal case, this set includes a watercolor brush and a mixing palette integrated into the lid, making it perfect for artists on the go.',
      specifications: { "Colors": "24 Assorted", "Case": "Metal Tin", "Includes": "1 Pointed Round Brush", "Features": "High Pigment Load, Excellent Lightfastness", "Suitability": "Beginner to Professional" },
      price: 600.00,
      images: [
        'assets/images/Watercolor-Paint-Set.png',
        'assets/images/Watercolor-Paint-Set2.png',
        'assets/images/Watercolor-Paint-Set3.png',
        'assets/images/Watercolor-Paint-Set4.png',
        'assets/images/Watercolor-Paint-Set5.png'
      ],
      category: 'Art Supplies'
    },
    {
      id: 5,
      name: 'Wooden Desktop Organizer',
      description: 'Keep your desk tidy with this stylish wooden organizer.',
      long_description: 'Bring order and style to your workspace with our Wooden Desktop Organizer. Crafted from sustainable bamboo, this organizer features multiple compartments of various sizes to hold pens, pencils, paper clips, sticky notes, and even your smartphone. Its minimalist design complements any desk setup.',
      specifications: { "Material": "100% Bamboo Wood", "Dimensions": "25cm x 15cm x 12cm", "Compartments": "6 (including phone stand)", "Finish": "Natural Varnish", "Assembly": "None required" },
      price: 750.00,
      images: [
        'assets/images/Wooden-Desktop-Organizer.png',
        'assets/images/Wooden-Desktop-Organizer2.png',
        'assets/images/Wooden-Desktop-Organizer3.png',
        'assets/images/Wooden-Desktop-Organizer4.png',
        'assets/images/Wooden-Desktop-Organizer5.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 6,
      name: 'Sticky Note Cube',
      description: 'A colorful cube of 500 sticky notes for quick reminders.',
      long_description: 'Never miss a reminder with this vibrant Sticky Note Cube. Packed with 500 sheets in five bright, alternating colors, this cube ensures you always have a note handy. The self-adhesive backing sticks securely to most surfaces and removes cleanly, making it an essential tool for home, school, or office.',
      specifications: { "Sheet Count": "500", "Colors": "Neon Pink, Yellow, Green, Orange, Blue", "Size": "3 inch x 3 inch (7.6cm x 7.6cm)", "Adhesive": "Repositionable, Clean Removal", "Dispensing": "Easy pop-up style" },
      price: 150.00,
      images: [
        'assets/images/Sticky-Note-Cube.png',
        'assets/images/Sticky-Note-Cube2.png',
        'assets/images/Sticky-Note-Cube3.png',
        'assets/images/Sticky-Note-Cube4.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 7,
      name: 'Professional Scissors',
      description: '8-inch stainless steel scissors for crisp, clean cuts.',
      long_description: 'Cut through paper, cardboard, and fabric with ease using these Professional 8-inch Scissors. The blades are crafted from high-density, rust-resistant stainless steel for long-lasting sharpness. The soft-grip, ergonomic handles are designed for both left and right-handed users, providing comfort and control for any cutting task.',
      specifications: { "Blade Material": "Hardened Stainless Steel", "Length": "8 inches (20.3cm)", "Handle": "Soft-grip, Ambidextrous", "Best For": "Paper, Cardstock, Fabric, Photos", "Feature": "Corrosion Resistant" },
      price: 220.00,
      images: [
        'assets/images/Scissors.png',
        'assets/images/Scissors2.png',
        'assets/images/Scissors3.png'
       
      ],
      category: 'Desk Accessories'
    },
    {
      id: 8,
      name: 'Highlighters - 5 Pack',
      description: 'A pack of 5 bright, chisel-tip highlighters.',
      long_description: 'Emphasize key information with this pack of 5 fluorescent highlighters. The versatile chisel tip allows for both broad highlighting and fine underlining. The quick-drying, non-toxic ink is smear-proof across most pen and marker inks, making it perfect for students and professionals who need reliable, vibrant highlighting.',
      specifications: { "Quantity": "5 Markers", "Colors": "Yellow, Pink, Green, Orange, Blue", "Tip": "Chisel", "Ink": "Smear-proof, Quick-dry", "Safety": "AP Certified Non-toxic" },
      price: 130.00,
      images: [
        'assets/images/Highlighters.png',
        'assets/images/Highlighters2.png',
        'assets/images/Highlighters3.png'
      ],
      category: 'Writing'
    },
    {
      id: 9,
      name: 'A4 Printing Paper Ream',
      description: '500 sheets of high-quality, multi-purpose A4 paper.',
      long_description: 'This ream of A4 multi-purpose paper is essential for any home or office. With a brightness of 92 and a weight of 75 gsm, it ensures crisp, clear prints for documents, reports, and flyers. Engineered to prevent jamming in both inkjet and laser printers, this acid-free paper also resists yellowing over time, making it ideal for archiving.',
      specifications: { "Sheet Count": "500", "Size": "A4 (210 x 297 mm)", "Weight": "75 gsm", "Brightness": "92", "Compatibility": "Inkjet, Laser, Copier" },
      price: 350.00,
      images: [
        'assets/images/printingpaper.png',
        'assets/images/printingpaper2.png',
        'assets/images/printingpaper3.png',
        'assets/images/printingpaper4.png'
      ],
      category: 'Paper Products'
    },
    {
      id: 10,
      name: 'Stapler with Staples',
      description: 'Durable desktop stapler with 1000 included staples.',
      long_description: 'Tackle your fastening tasks with this reliable and durable desktop stapler. It features an all-metal construction for longevity and a non-slip rubber base to protect your desk and provide stability. It can staple up to 20 sheets of paper at once. The set comes with a box of 1000 standard staples, so you can get started right away.',
      specifications: { "Capacity": "20 Sheets", "Material": "Metal and Plastic", "Staple Size": "26/6", "Includes": "Stapler, 1000 Staples", "Features": "Non-slip Base, Low-staple Indicator" },
      price: 280.00,
      images: [
        'assets/images/staplers.png',
        'assets/images/staplers2.png',
        'assets/images/staplers3.png',
        'assets/images/staplers4.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 11,
      name: 'Whiteboard Markers - 4 Pack',
      description: 'Low-odor, fine-tip dry-erase markers in assorted colors.',
      long_description: 'Perfect for brainstorming sessions and presentations, this 4-pack of dry-erase markers delivers consistent, vibrant color. The fine tip allows for precise writing, while the low-odor, non-toxic ink makes them safe for use in classrooms and offices. They erase cleanly and easily from whiteboards and other non-porous surfaces.',
      specifications: { "Quantity": "4 Markers", "Colors": "Black, Blue, Red, Green", "Tip": "Fine Point", "Ink": "Low-Odor, Non-toxic", "Erasability": "Clean Erase" },
      price: 160.00,
      images: [
        'assets/images/Markers.png',
        'assets/images/Markers2.png',
        'assets/images/Markers3.png',
        'assets/images/Markers4.png'
      ],
      category: 'Writing'
    },
    {
      id: 12,
      name: 'Spiral Notebook - 5 Subject',
      description: 'A durable 5-subject notebook with 200 college-ruled sheets.',
      long_description: 'Stay organized throughout your semester or for multiple projects with this 5-subject spiral notebook. It contains 200 college-ruled sheets, perforated for easy tearing. The four included pocket dividers are perfect for storing handouts and loose notes. A durable, water-resistant cover protects your work from spills and wear.',
      specifications: { "Subjects": "5", "Pages": "200 (100 sheets)", "Paper": "College Ruled, Perforated", "Size": "Letter (8.5 x 11 inch)", "Features": "4 Pocket Dividers, Water-resistant Cover" },
      price: 200.00,
      images: [
        'assets/images/SpiralNotebook.png',
        'assets/images/SpiralNotebook2.png',
        'assets/images/SpiralNotebook3 .png'

      ],
      category: 'Notebooks'
    },
    {
      id: 13,
      name: 'Artist Sketchbook',
      description: 'A5 sketchbook with 100 sheets of heavyweight drawing paper.',
      long_description: 'This A5 Artist Sketchbook is the perfect companion for creatives on the move. Its 100 sheets of 150 gsm paper can handle a variety of dry media like graphite, charcoal, and pastels. The durable hard cover provides a sturdy surface to draw on, and the spiral binding allows the book to lay flat for an unrestricted drawing experience.',
      specifications: { "Size": "A5 (148 x 210 mm)", "Pages": "100 sheets", "Paper": "150 gsm, Acid-Free", "Binding": "Spiral", "Cover": "Durable Hardcover" },
      price: 320.00,
      images: [
        'assets/images/artistsketchbook.png',
        'assets/images/artistsketchbook2.png',
        'assets/images/artistsketchbook3.png',
        'assets/images/artistsketchbook4.png'
      ],
      category: 'Art Supplies'
    },
    {
      id: 14,
      name: 'Paper Clips - Assorted Colors',
      description: 'Box of 250 vinyl-coated paper clips in various colors.',
      long_description: 'Organize your documents with a touch of color. This box contains 250 standard-size paper clips coated in smooth vinyl to prevent rust and protect your papers from scratches. The assorted colors are great for color-coding files, reports, and projects, making your organization system both functional and visually appealing.',
      specifications: { "Quantity": "250 Clips", "Size": "Standard (28mm)", "Material": "Steel with Vinyl Coating", "Colors": "Assorted (Red, Blue, Green, Yellow, White)", "Container": "Reusable Plastic Tub" },
      price: 90.00,
      images: [
        'assets/images/PaperClips.png',
        'assets/images/PaperClips2.png',
        'assets/images/PaperClips3.png',
        'assets/images/PaperClips4.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 15,
      name: 'Correction Tape',
      description: 'Easy-to-use, tear-proof correction tape for instant fixes.',
      long_description: 'Make instant, clean corrections with this convenient correction tape. The tape applies dry, allowing you to write over it immediately without any smudging or waiting time. Its ergonomic dispenser is comfortable to hold, and the tear-proof film ensures a smooth application every time. A must-have for error-free documents.',
      specifications: { "Tape Width": "5mm", "Tape Length": "12m", "Application": "Dry, Instant Correction", "Dispenser": "Ergonomic Side-Application", "Features": "Tear-proof Film" },
      price: 75.00,
      images: [
        'assets/images/CorrectionTape.png',
        'assets/images/CorrectionTape2.png',
        'assets/images/CorrectionTape3.png',
        'assets/images/CorrectionTape4.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 16,
      name: 'Manila File Folders',
      description: 'Pack of 25 letter-sized, 1/3-cut tab manila folders.',
      long_description: 'Keep your documents organized and protected with this pack of 25 durable manila file folders. Designed to fit standard letter-sized papers, each folder is scored for 3/4" expansion. The 1/3-cut tabs are in assorted positions, making it easy to create an efficient and easy-to-read filing system in your cabinet.',
      specifications: { "Quantity": "25 Folders", "Size": "Letter (8.5 x 11 inch)", "Tab Cut": "1/3 in Assorted Positions", "Material": "11 Pt. Manila Stock", "Expansion": "Scored for 3/4 inch" },
      price: 250.00,
      images: [
        'assets/images/FileFolders.png',
        'assets/images/FileFolders2.png',
        'assets/images/FileFolders3.png',
        'assets/images/FileFolders4.png'
      ],
      category: 'Paper Products'
    },
    {
      id: 17,
      name: 'Push Pins - 100 Pack',
      description: 'Clear push pins for cork boards and bulletin boards.',
      long_description: 'Pin up notes, photos, and reminders with this pack of 100 clear push pins. The transparent plastic heads offer a subtle, professional look that doesn\'t distract from your displayed items. The sharp steel points insert easily into cork, fabric, and foam boards, holding your documents securely in place.',
      specifications: { "Quantity": "100 Pins", "Color": "Clear", "Head Material": "Plastic", "Point Material": "Hardened Steel", "Container": "Reusable Clear Case" },
      price: 60.00,
      images: [
        'assets/images/PushPins .png',
        'assets/images/PushPins2.png',
        'assets/images/PushPins3.png',
        'assets/images/PushPins4.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 18,
      name: 'Gel Pen Set - 12 Colors',
      description: 'A vibrant set of 12 smooth-flowing 0.7mm gel pens.',
      long_description: 'Add a splash of color to your notes and journals with this set of 12 gel pens. Featuring a 0.7mm medium point, these pens deliver a consistently smooth, skip-free line. The vivid, quick-drying ink is perfect for everything from everyday writing to creative projects. Each pen has a comfortable rubber grip for extended use.',
      specifications: { "Quantity": "12 Pens", "Point Size": "0.7mm (Medium)", "Ink Type": "Gel", "Colors": "12 Assorted", "Features": "Comfortable Rubber Grip, Quick-drying" },
      price: 240.00,
      images: [
        'assets/images/GelPen.png',
        'assets/images/GelPen2.png'
       
      ],
      category: 'Writing'
    },
    {
      id: 19,
      name: 'Electric Pencil Sharpener',
      description: 'Heavy-duty electric sharpener for home, office, or school.',
      long_description: 'Get the perfect point every time with this heavy-duty electric pencil sharpener. The helical steel blade sharpens pencils quickly and evenly. It features an auto-stop function to prevent over-sharpening and prolong pencil life. The large, transparent shavings reservoir is easy to empty, making cleanup a breeze.',
      specifications: { "Power": "AC Electric", "Blade": "Hardened Helical Steel", "Features": "Auto-Stop, Thermal Overload Protection", "Reservoir": "Large Capacity, Easy to Clean", "Pencil Sizes": "Standard (8mm)" },
      price: 950.00,
      images: [
        'assets/images/ElectricPencilSharpener.png',
        // To add more images, simply add them here following the naming pattern:
        'assets/images/ElectricPencilSharpener2.png',
        'assets/images/ElectricPencilSharpener3.png'
      ],
      category: 'Desk Accessories'
    },
    {
      id: 20,
      name: 'Canvas Pencil Case',
      description: 'A stylish and durable canvas case to hold your writing tools.',
      long_description: 'Organize your pens, pencils, and other small stationery items in this durable canvas pencil case. The high-quality canvas material and sturdy zipper ensure your supplies are kept safe and secure. Its compact, rectangular shape makes it easy to slip into a backpack or tote bag, while offering surprising capacity.',
      specifications: { "Material": "Heavy-duty Canvas", "Dimensions": "20cm x 8cm x 5cm", "Closure": "Metal Zipper", "Capacity": "Approx. 25-30 pens/pencils", "Lining": "Wipe-clean Interior" },
      price: 180.00,
      images: [
        'assets/images/CanvasPencilCase.png',
        'assets/images/CanvasPencilCase2.png',
        'assets/images/CanvasPencilCase3.png'
      ],
      category: 'Desk Accessories'
    }
  ],

  // Array of users with different roles for authentication simulation
  users: [
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'adminpassword',
      role: 'admin'
    },
    {
      id: 2,
      name: 'Delivery Staff',
      email: 'delivery@example.com',
      password: 'deliverypassword',
      role: 'delivery'
    },
    {
      id: 3,
      name: 'Aarav Sharma',
      email: 'aarav@example.com',
      password: 'password123',
      role: 'customer'
    }
  ],

  // Array of dummy orders to simulate purchase history
  orders: [
    {
      id: 101,
      userId: 3,
      date: '2025-09-01',
      items: [
        { productId: 1, quantity: 1, price: 250.00 },
        { productId: 2, quantity: 1, price: 450.00 }
      ],
      total: 700.00,
      status: 'Delivered'
    }
  ]
});