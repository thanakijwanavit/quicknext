# Quicknext Demo Website

**Guaranteed delivery. Modular output. Pay per iteration.**

Quicknext is a production system for modern digital assets. This repository contains the demo website deployed on AWS using CloudFront and S3.

## Live Demo

**Website URL:** https://d2mvh67zh2gigt.cloudfront.net

## Project Overview

Quicknext is a delivery engine for digital output that focuses on:
- **Modularity** - Clear scope per module
- **Iteration-based pricing** - Fixed price per iteration
- **Speed guarantees** - Explicit delivery timelines with accountability

### Delivery Modules

1. **Web & Platforms** - Marketing sites, SaaS, e-commerce
2. **Content & Language** - Copy, articles, SEO content
3. **Media & Distribution** - Podcasts, TikTok, YouTube
4. **Apps & Interfaces** - iOS, Android, web apps

### Speed Guarantees

| Speed | Multiplier | Description |
|-------|------------|-------------|
| 5 days | Standard | Default iteration speed |
| 48h | 1.5x | Fast delivery |
| 24h | 2.0x | Urgent priority |

**Missed deadline = that iteration is free.**

## AWS Infrastructure

This demo is deployed on AWS using the following architecture:

### Components

| Service | Resource | Details |
|---------|----------|---------|
| **S3** | `quicknext-demo-website-2026` | Static website hosting bucket |
| **CloudFront** | `EM7WB0FWMIHNT` | CDN distribution with HTTPS |
| **Origin Access Control** | `E3PL6CW1QZ59E2` | Secure S3 access |

### Architecture Diagram

```
User Request
     │
     ▼
┌─────────────────────────────────┐
│   CloudFront Distribution       │
│   d2mvh67zh2gigt.cloudfront.net │
│   - HTTPS enabled               │
│   - HTTP/2 support              │
│   - Edge caching                │
└─────────────────────────────────┘
     │
     ▼ (Origin Access Control)
┌─────────────────────────────────┐
│   S3 Bucket                     │
│   quicknext-demo-website-2026   │
│   - Private bucket              │
│   - Static assets               │
└─────────────────────────────────┘
```

### Security

- S3 bucket is **private** (no public access)
- CloudFront uses **Origin Access Control (OAC)** for secure S3 access
- All traffic redirected to **HTTPS**
- TLS 1.2+ encryption

## File Structure

```
quicknext/
├── AI_INSTRUCTION.md        # Product specification
├── README.md                # This file
├── website/
│   ├── index.html           # Main HTML page
│   ├── styles.css           # Styling
│   └── script.js            # JavaScript interactions
├── cloudfront-config.json   # CloudFront distribution config
└── bucket-policy.json       # S3 bucket policy
```

## Deployment

### Prerequisites

- AWS CLI configured with `villaai` profile
- Proper IAM permissions for S3 and CloudFront

### Deploy Updates

1. **Update website files:**
   ```bash
   aws s3 sync website/ s3://quicknext-demo-website-2026/ --profile villaai
   ```

2. **Invalidate CloudFront cache (optional):**
   ```bash
   aws cloudfront create-invalidation \
     --distribution-id EM7WB0FWMIHNT \
     --paths "/*" \
     --profile villaai
   ```

### Cleanup

To remove all AWS resources:

```bash
# Empty and delete S3 bucket
aws s3 rb s3://quicknext-demo-website-2026 --force --profile villaai

# Delete CloudFront distribution (must disable first)
aws cloudfront get-distribution-config --id EM7WB0FWMIHNT --profile villaai > dist-config.json
# Edit dist-config.json: set "Enabled": false
aws cloudfront update-distribution --id EM7WB0FWMIHNT --distribution-config file://dist-config.json --if-match <ETag> --profile villaai
# Wait for status to be "Deployed"
aws cloudfront delete-distribution --id EM7WB0FWMIHNT --if-match <ETag> --profile villaai

# Delete Origin Access Control
aws cloudfront delete-origin-access-control --id E3PL6CW1QZ59E2 --if-match <ETag> --profile villaai
```

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Web** | Next.js, Sanity, Vercel |
| **Content & Media** | Structured CMS, Asset Pipelines |
| **Apps** | React Native, Expo, Supabase |
| **Infrastructure** | AWS S3, CloudFront |

## Brand Voice

**Operational. Calm. Confident.**

- No hype. No storytelling about "passion."
- We don't promise virality. We promise delivery.

---

**Quicknext** - Guaranteed delivery. Modular output. Pay per iteration.
