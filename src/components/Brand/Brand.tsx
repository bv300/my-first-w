import styles from './Brand.module.css';

const brands = [
  {
    name: 'WARA Premium Plumbing',
    description: 'Excellence in Bathware & Plumbing Solutions',
    tagline: 'WARA is a leading provider of premium bathware and plumbing systems designed for modern homes and commercial spaces. Our commitment to quality, innovation, and customer satisfaction sets us apart in the industry.',
    features: ['PVC & uPVC Pipes', 'Premium Fittings', 'Modern Basins', 'Chrome Taps', 'Complete Bathroom Solutions']
  }
];

export default function Brands() {
  return (
    <div className={styles.container}>
      {brands.map((brand, idx) => (
        <div key={idx} className={styles.card} style={{animationDelay: `${idx * 100}ms`}}>
          <h3 className={styles.title}>{brand.name}</h3>
          <p className={styles.description}>{brand.description}</p>
          <p className={styles.tagline}>{brand.tagline}</p>
          <div className={styles.featuresWrapper}>
            {brand.features.map((feature, fIdx) => (
              <span key={fIdx} className={styles.feature} style={{transitionDelay: `${fIdx * 50}ms`}}>
                {feature}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
