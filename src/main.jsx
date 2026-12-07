import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowLeft, ArrowUpRight, MessageCircle, Truck } from 'lucide-react';
import { catalogueCategories, delivery, whatsappUrl } from './catalog';
import './styles.css';
import './home.css';

const bakeryName = 'MJ CAKES';

function Header({ category }) {
  return <header className="site-header">
    <a className="brand" href="/" aria-label={`${bakeryName} home`}>
      <img className="brand-mark" src="/images/mj-cakes-mark.svg" alt="" width="44" height="44" />
      <span>{bakeryName}</span>
    </a>
    <nav className="nav" aria-label="Main navigation">
      <a href="/" aria-current={!category ? 'page' : undefined}>Home</a>
      {catalogueCategories.map(({ path, name }) =>
        <a key={path} href={path} aria-current={category?.path === path ? 'page' : undefined}>{name}</a>
      )}
    </nav>
    <a className="header-cta" href={whatsappUrl}>Order by WhatsApp</a>
  </header>;
}

function Hero() {
  return <section className="home-hero" aria-labelledby="home-title">
    <div className="home-hero-copy">
      <h1 id="home-title">The good <em>part.</em></h1>
      <p>Homemade cakes for birthdays, weddings, and celebrations in Kinniya.</p>
      <div className="home-actions">
        <a className="button" href="#shop-categories">Explore the menu <ArrowRight size={18} aria-hidden="true" /></a>
        <a className="button home-button-outline" href={whatsappUrl}><MessageCircle size={18} aria-hidden="true" /> Order by WhatsApp</a>
      </div>
      <p className="delivery-note"><Truck size={20} aria-hidden="true" /> {delivery}</p>
    </div>
    <picture className="home-hero-photo">
      <source media="(max-width: 760px)" srcSet="/images/home/studio-cherry-mobile.webp" width="640" height="640" />
      <img src="/images/home/studio-cherry.webp" width="1536" height="1024" fetchPriority="high"
        alt="Studio illustration of an ivory buttercream cake topped with cherries" />
    </picture>
  </section>;
}

function ShopCategories() {
  return <section className="home-menu" id="shop-categories" aria-labelledby="shop-categories-title">
    <div className="section home-menu-inner">
      <h2 id="shop-categories-title">The menu.</h2>
      <nav className="home-menu-links" aria-label="Shop by category">
        {catalogueCategories.map(({ path, name }) =>
          <a key={path} href={path}>{name}<ArrowUpRight size={28} aria-hidden="true" /></a>
        )}
      </nav>
    </div>
  </section>;
}

function CatalogueImage({ path }) {
  return <div className="category-image">
    <img data-src={`${import.meta.env.BASE_URL}images/${path}`} alt="" decoding="async" />
  </div>;
}

function CustomCakeCard({ price }) {
  const message = `Hi! I'd like to share a design idea for a ${price} cake in the size shown in your catalogue.`;
  const orderUrl = `${whatsappUrl}?text=${encodeURIComponent(message)}`;

  return <figure className="category-photo">
    <CatalogueImage path="custom-cake-design.webp" />
    <figcaption>
      <strong>Your design, same cake size</strong><br />
      Send us your design idea or a reference photo on WhatsApp. We can make it in the cake size shown here for {price}.
      <br />
      <a className="cake-order-link" href={orderUrl} aria-label={`Send a design idea for a ${price} cake on WhatsApp`}>Send your design on WhatsApp</a>
    </figcaption>
  </figure>;
}

function CakeMeasurements({ size }) {
  const { tiers, layers, approximate } = size;
  const widestTier = Math.max(...tiers);

  return <figure className="cake-measurements">
    {tiers.map((width, index) => {
      const tierName = tiers.length === 1 ? 'Cake' : index === 0 ? 'Top tier' : 'Bottom tier';
      return <div className="measurement-tier" key={tierName} style={{ width: width ? `${width / widestTier * 100}%` : '100%' }}>
        {width && <div className="measurement-width">
          <span>{tierName} · {approximate ? 'Approx. ' : ''}{width} in</span>
        </div>}
        <div className="measurement-cake" aria-hidden="true">
          {Array.from({ length: layers ?? 1 }, (_, layer) => <span key={layer} />)}
        </div>
      </div>;
    })}
    <figcaption>
      {layers && `${layers} layers${tiers.length > 1 ? ' per tier' : ''} · `}Side view
    </figcaption>
  </figure>;
}

function CatalogueGallery({ category }) {
  const { name, options } = category;
  const galleryRef = useRef(null);

  useEffect(() => {
    const images = galleryRef.current.querySelectorAll('img[data-src]:not([src])');

    if (typeof IntersectionObserver === 'undefined') {
      images.forEach((image) => {
        image.loading = 'lazy';
        image.src = image.dataset.src;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio <= 0) continue;
        target.src = target.dataset.src;
        observer.unobserve(target);
      }
    }, { threshold: [0, 0.001] });

    images.forEach((image) => observer.observe(image));
    return () => observer.disconnect();
  }, [category]);

  return <section ref={galleryRef} className="gallery section catalogue-page" id={category.path.slice(1)}>
    <a className="back-link" href="/"><ArrowLeft size={17} aria-hidden="true" /> Back to home</a>
    <div className="section-heading"><h1>{name}</h1><span className="title-ornament" aria-hidden="true" />
      {options.length === 0 && <a className="button" href={whatsappUrl}>Ask about {name} on WhatsApp</a>}
    </div>
    {options.length > 0 && <nav className="catalogue-options" aria-label={`${name} prices`}>
      {options.map((cake) => <a key={cake.id} href={`#${cake.id}`} aria-label={cake.linkLabel}><strong>{cake.price}</strong></a>)}
    </nav>}
    {options.map((cake) => <article className="category" id={cake.id} key={cake.id} aria-labelledby={`${cake.id}-title`}>
      <header className={cake.size ? 'category-header category-header-with-measurements' : 'category-header'}>
        <div>
          <h2 className="category-price" id={`${cake.id}-title`}>{cake.price}</h2>
          <p>{cake.description}</p>
          <p className="delivery-note"><Truck size={20} aria-hidden="true" /> {delivery}</p>
          <a className="cake-order-link" href={whatsappUrl}>{cake.orderLabel ?? 'Order on WhatsApp'}</a>
        </div>
        {cake.size && <CakeMeasurements size={cake.size} />}
      </header>
      <div className="cake-grid category-gallery">
        {cake.photos.map(([image, caption]) => <figure className="category-photo" key={image}>
          <CatalogueImage path={`${cake.imageFolder}/${image}.webp`} />
          <figcaption>{caption}</figcaption>
        </figure>)}
        {category.path === '/cakes' && <CustomCakeCard price={cake.price} />}
      </div>
    </article>)}
  </section>;
}

function CataloguePage({ category }) {
  return <><Header category={category} /><main><CatalogueGallery category={category} /></main><footer><span>{bakeryName}</span><span>{delivery}</span></footer></>;
}

function CustomOrders() {
  return <section className="section home-custom" id="contact" aria-labelledby="custom-orders-title">
    <figure className="home-custom-photo">
      <img src="/images/home/studio-floral.webp" width="880" height="880" loading="lazy" decoding="async"
        alt="Studio illustration of a two-tier ivory cake with soft pink sugar flowers" />
      <figcaption>Design inspiration</figcaption>
    </figure>
    <div className="home-custom-copy">
      <h2 id="custom-orders-title">A cake of <em>your own.</em></h2>
      <p>Send us your idea or a reference photo on WhatsApp. Tell us the occasion, cake size, and name you’d like to add.</p>
      <a className="home-custom-link" href={whatsappUrl}><MessageCircle size={22} aria-hidden="true" /> Send your cake idea <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
  </section>;
}

function HomePage() {
  return <div className="home-page">
    <Header />
    <main><Hero /><ShopCategories /><CustomOrders /></main>
    <footer><span>{bakeryName}</span><span>{delivery}</span></footer>
  </div>;
}
function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const category = catalogueCategories.find((entry) => entry.path === path);
  return category ? <CataloguePage category={category} /> : <HomePage />;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
