# Mechanics Report 1

## Page Results

### Homepage (`/`) — FAIL
- Horizontal overflow at 320px: 16 violations
- Missing alt text: 2 images
- Console errors: 0
- Links: all valid
- Image weights: see findings below

### Product Page (`/producto`) — FAIL
- Horizontal overflow at 320px: 117 violations
- Missing alt text: 0
- Console errors: 0
- Links: all valid

### Checkout Page (`/checkout`) — PASS
- Horizontal overflow at 320px: 0
- Missing alt text: 0
- Console errors: 0
- Links: all valid

## Image Weight Findings

| File | Size | Status |
|---|---|---|
| manos.png | 969K | ok |
| plate-proceso.png | 1.6M | **OVER** |
| plate-hero.png | 898K | ok |
| pack-ground.png | 1.4M | ok |
| plate-territorio.png | 1.2M | ok |
| lineup.png | 950K | ok |
| pack-bean.png | 1.5M | ok |

## Summary

Homepage: 2 findings (overflow + missing alt). Product page: 117 overflow violations critical. Checkout: clean. Image weights: 1 file exceeds 1.5MB threshold (plate-proceso.png at 1.6M). Total findings: 3.
