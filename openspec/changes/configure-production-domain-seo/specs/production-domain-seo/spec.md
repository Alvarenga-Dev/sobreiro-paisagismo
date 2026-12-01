## Purpose

Keeps search metadata and crawler discovery URLs on the official production
domain once the site has hosting and a confirmed public domain.

## ADDED Requirements

### Requirement: Search URLs use the official production origin
When the official HTTPS domain is configured for production, the site SHALL use
that origin for canonical URLs and absolute Open Graph and Twitter image URLs.
The site SHALL use the same origin for URLs published by `robots.txt` and
`sitemap.xml`, regardless of the incoming preview or alias host.

#### Scenario: Production origin is configured
- **WHEN** a page or crawler endpoint is requested after deployment with the
  official production origin configured
- **THEN** canonical metadata, social metadata, the sitemap directive, and all
  sitemap locations use the confirmed HTTPS domain

#### Scenario: Preview or alias host receives a request
- **WHEN** a request reaches the production deployment through a preview host or
  non-canonical alias
- **THEN** search metadata and crawler URLs continue to use the configured
  official production origin

### Requirement: Sitemap contains only indexable project URLs
The sitemap SHALL include the Home, Sobre, and Projetos routes and each project
whose detail is published. It SHALL exclude draft projects and filter variants
that differ only by query parameters.

#### Scenario: Published project is added
- **WHEN** a project is marked as published in the portfolio catalog
- **THEN** its detail URL is included in the sitemap on the next production
  deployment

#### Scenario: Draft or filtered URL is encountered
- **WHEN** a project is still a draft or the listing has a category query
  parameter
- **THEN** no separate sitemap entry is emitted for that URL
