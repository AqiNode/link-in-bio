import type { Product } from '../data'
import { trackOutbound } from '../lib/analytics'
import { ArrowUpRight, ProductGlyph } from './icons'

const statusLabel: Record<Product['status'], string> = {
  available: 'Available',
  building: 'On build',
  experiment: 'Experiment',
}

export function ProductCard({ product }: { product: Product }) {
  const displayUrl = product.url?.replace(/^https?:\/\//, '').replace(/\/$/, '')

  const content = (
    <>
      <span className="product-glyph" aria-hidden="true">
        <ProductGlyph name={product.icon} size={product.featured ? 28 : 22} />
      </span>

      <div className="product-body">
        <div className="product-heading">
          <h3 className="product-name">{product.name}</h3>
          <span className={`product-status product-status--${product.status}`}>
            <span className="status-dot" aria-hidden="true" />
            {statusLabel[product.status]}
          </span>
        </div>
        <p className="product-description">{product.description}</p>
        {product.featured && displayUrl ? <p className="product-url">{displayUrl}</p> : null}
      </div>

      <span
        className={`product-action${product.url ? '' : ' product-action--idle'}`}
        aria-hidden="true"
      >
        {product.url ? <ArrowUpRight /> : null}
      </span>
    </>
  )

  const featuredClass = product.featured ? ' product--featured' : ''

  if (product.url) {
    return (
      <a
        className={`product product--link${featuredClass}`}
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackOutbound(`product:${product.id}`, product.url!)}
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }

  return (
    <article
      className={`product${featuredClass}`}
      aria-label={
        product.status === 'building'
          ? `${product.name} is on build`
          : `${product.name} is an experiment`
      }
    >
      {content}
    </article>
  )
}
