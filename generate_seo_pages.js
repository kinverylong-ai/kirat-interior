const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

const pages = [
  {
    slug: 'modular-kitchen-bathinda',
    title: 'Modular Kitchen Bathinda - Best Custom Kitchen Designs | Kirat Interior',
    desc: 'Top modular kitchen designers in Bathinda. Get premium L-shape, U-shape, and island custom kitchens with acrylic and laminate finishes by Handeep Singh.',
    keyword: 'modular kitchen bathinda',
    h1: 'Best Modular Kitchens in Bathinda',
    h2: 'Custom Designs for Modern Punjab Homes',
    content: `<p>Kirat Interior is the leading provider of <strong>modular kitchen in Bathinda</strong>. We specialize in high-end finishes, space-saving cabinets, and ergonomic layouts. Compare quotes with local vendors like Livspace Bathinda or Martin's Furniture and you will find our custom craftsmanship and direct manufacturer pricing unbeatable.</p><h2>Kitchen Services We Offer</h2><ul><li>Acrylic & Laminate Finishes</li><li>L-Shape and U-Shape Layouts</li><li>Island Kitchens</li><li>Granite & Quartz Countertops</li></ul>`
  },
  {
    slug: 'custom-wardrobes-bathinda',
    title: 'Custom Wardrobes Bathinda - Sliding & Built-in Closets | Kirat Interior',
    desc: 'Expert custom wardrobe manufacturers in Bathinda. Sliding wardrobes, walk-in closets, and built-in almirahs designed for maximum storage and elegance.',
    keyword: 'custom wardrobes bathinda',
    h1: 'Custom Wardrobes & Closets in Bathinda',
    h2: 'Maximize Your Bedroom Storage',
    content: `<p>Looking for a <strong>custom wardrobe in Bathinda</strong>? Our team designs and installs premium sliding door wardrobes, walk-in closets, and built-in storage solutions. Whether you need an acrylic finish or a classic wooden texture, we tailor every compartment to your specific lifestyle.</p><h2>Wardrobe Features</h2><ul><li>Sliding and Hinged Doors</li><li>Soft-Close Mechanisms</li><li>Integrated Lighting</li><li>Custom Shelving and Drawers</li></ul>`
  },
  {
    slug: 'interior-designer-punjab',
    title: 'Top Interior Designer in Punjab - Bathinda, Ludhiana, Chandigarh',
    desc: 'Kirat Interior is a top interior designer in Punjab. We provide residential and commercial interior solutions, wall panelling, and full home makeovers.',
    keyword: 'interior designer punjab',
    h1: 'Top Interior Designer in Punjab',
    h2: 'Bespoke Residential & Commercial Interiors',
    content: `<p>Handeep Singh of Kirat Interior is recognized as a leading <strong>interior designer in Punjab</strong>, serving Bathinda, Ludhiana, and beyond. We compete with the best studios like Grewal Architects and Magnifico Decors to bring you unparalleled dedication and premium material quality. We handle everything from 3D visualization to final site execution.</p><h2>Our Design Process</h2><ul><li>Initial Consultation & Space Planning</li><li>3D Rendering & Material Selection</li><li>In-house Manufacturing & Sourcing</li><li>On-site Installation & Handover</li></ul>`
  }
];

const template = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>{{TITLE}}</title>
  
  <meta name="description" content="{{DESC}}" />
  <meta name="keywords" content="{{KEYWORD}}, interior design, custom furniture, Kirat Interior" />
  <meta name="author" content="Handeep Singh" />
  <link rel="canonical" href="https://www.kiratinterior.com/{{SLUG}}.html" />
  <meta name="robots" content="index, follow" />
  
  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.kiratinterior.com/{{SLUG}}.html" />
  <meta property="og:title" content="{{TITLE}}" />
  <meta property="og:description" content="{{DESC}}" />
  <meta property="og:image" content="https://www.kiratinterior.com/handeepsingh.png" />
  <meta property="og:site_name" content="Kirat Interior" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap" rel="stylesheet"/>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "{{H1}}",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Kirat Interior",
      "image": "https://www.kiratinterior.com/handeepsingh.png",
      "@id": "https://www.kiratinterior.com/#organization",
      "url": "https://www.kiratinterior.com",
      "telephone": "+919872593096",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bathinda, Punjab",
        "addressLocality": "Bathinda",
        "addressRegion": "Punjab",
        "postalCode": "151001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 30.2110,
        "longitude": 74.9455
      }
    }
  }
  </script>

  <style>
    :root {
      --black:  #090806; --dark:   #100f0c; --card:   #141210;
      --gold:   #b8862e; --glt:    #d09e42; --cream:  #dcd0b9;
      --warm:   #a6967d; --muted:  #7a6b5a;
      --border: rgba(184,134,46,0.14); --line:   rgba(184,134,46,0.08);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--black); color: var(--warm); font-family: 'Jost', sans-serif; font-weight: 400; line-height: 1.6; }
    .ap { padding-left: 6vw; padding-right: 6vw; }
    
    /* NAV */
    nav { position: fixed; top: 0; width: 100%; height: 80px; display: flex; align-items: center; justify-content: space-between; z-index: 999; transition: background 0.4s; background: rgba(9,8,6,0.9); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
    .logo { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; color: var(--gold); text-decoration: none; }
    .logo em { color: var(--cream); font-style: italic; }
    .nav-links a { color: var(--cream); text-decoration: none; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; margin-left: 32px; transition: color 0.3s; }
    .nav-links a:hover { color: var(--gold); }

    /* HERO */
    .hero { padding-top: 160px; padding-bottom: 80px; border-bottom: 1px solid var(--line); }
    h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 400; color: var(--cream); line-height: 1.1; margin-bottom: 16px; }
    .hero-subtitle { font-size: 1rem; color: var(--gold); letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 32px; }

    /* CONTENT */
    .content-area { max-width: 800px; margin: 60px auto; font-size: 1.1rem; line-height: 1.8; }
    .content-area h2 { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; color: var(--cream); margin: 40px 0 20px; font-weight: 400; }
    .content-area h3 { font-family: 'Jost', sans-serif; font-size: 1.2rem; color: var(--gold); margin: 30px 0 15px; text-transform: uppercase; letter-spacing: 0.1em; }
    .content-area p { margin-bottom: 24px; color: var(--warm); }
    .content-area ul { margin-bottom: 24px; padding-left: 20px; }
    .content-area li { margin-bottom: 10px; }
    .content-area a { color: var(--gold); text-decoration: none; border-bottom: 1px solid var(--gold); }

    /* FOOTER */
    footer { padding: 60px 6vw 40px; border-top: 1px solid var(--line); text-align: center; }
    .foot-brand { font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: var(--gold); margin-bottom: 24px; }
    .foot-brand em { color: var(--cream); }
    .foot-socials { display: flex; justify-content: center; gap: 24px; margin-bottom: 40px; }
    .foot-soc-item { font-size: 0.65rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.2em; text-decoration: none; transition: color 0.3s; }
    .foot-soc-item:hover { color: var(--gold); }
    .seo-links { margin-top: 40px; font-size: 0.75rem; display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; border-top: 1px solid var(--line); padding-top: 24px; }
    .seo-links a { color: var(--muted); text-decoration: none; }
    .seo-links a:hover { color: var(--gold); }
  </style>
</head>
<body>

  <nav class="ap">
    <a href="/" class="logo">Kirat <em>Interior</em></a>
    <div class="nav-links">
      <a href="/#about">About</a>
      <a href="/#services">Services</a>
      <a href="/#portfolio">Portfolio</a>
      <a href="/#contact">Contact</a>
    </div>
  </nav>

  <header class="hero ap">
    <div class="hero-subtitle">{{H2}}</div>
    <h1>{{H1}}</h1>
  </header>

  <main class="content-area ap">
    {{CONTENT}}
  </main>

  <footer>
    <div class="foot-brand">Kirat <em>Interior</em></div>
    <div class="foot-socials">
      <a class="foot-soc-item" href="https://instagram.com/kiratinterior" target="_blank" rel="noopener">Instagram</a>
      <a class="foot-soc-item" href="https://linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
      <a class="foot-soc-item" href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
      <a class="foot-soc-item" href="https://www.houzz.com/professionals/interior-designers-and-decorators/c-Bathinda--Punjab" target="_blank" rel="noopener">Houzz Local</a>
    </div>
    <div style="font-size: 0.8rem; color: var(--muted); margin-bottom: 16px;">
      Verified on <a href="https://www.justdial.com/Bathinda/Interior-Designers/nct-10271701" target="_blank" style="color:var(--gold)">JustDial Bathinda</a> and <a href="https://www.sulekha.com/interior-designers/bathinda" target="_blank" style="color:var(--gold)">Sulekha</a>.
    </div>
    <div class="seo-links">
      <a href="/modular-kitchen-bathinda.html">Modular Kitchens</a>
      <a href="/custom-wardrobes-bathinda.html">Custom Wardrobes</a>
      <a href="/interior-designer-punjab.html">Interior Designer Punjab</a>
    </div>
  </footer>

</body>
</html>
`;

pages.forEach(page => {
  let html = template
    .replace(/{{TITLE}}/g, page.title)
    .replace(/{{DESC}}/g, page.desc)
    .replace(/{{KEYWORD}}/g, page.keyword)
    .replace(/{{H1}}/g, page.h1)
    .replace(/{{H2}}/g, page.h2)
    .replace(/{{SLUG}}/g, page.slug)
    .replace(/{{CONTENT}}/g, page.content);
  
  fs.writeFileSync(path.join(publicDir, page.slug + '.html'), html);
  console.log('Created ' + page.slug + '.html');
});
