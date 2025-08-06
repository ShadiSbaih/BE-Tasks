# Node.js HTTP Modules 

### `http` Module
**Purpose:** Basic HTTP/1.1 server and client functionality without encryption.
**Use for:** Development servers, internal tools, simple APIs.

### `https` Module  
**Purpose:** Secure HTTP/1.1 with SSL/TLS encryption.
**Use for:** Production applications, secure data transmission, public APIs.

### `http2` Module
**Purpose:** HTTP/2 protocol with multiplexing and performance optimizations.
**Use for:** High-performance applications, content-heavy sites, real-time apps.

## HTTP/1.1 vs HTTP/2 Key Differences

| Feature | HTTP/1.1 | HTTP/2 |
|---------|----------|--------|
| Connections | One request per connection | Multiple streams per connection |
| Headers | Uncompressed text | HPACK compression |
| Multiplexing | Sequential (blocking) | Concurrent (non-blocking) |
| Server Push | ❌ | ✅ |
| Performance | Baseline | 30-50% faster |

## When to Use Each Module

**`http`** → Development, internal networks, learning

**`https`** → Production apps, secure data, compliance requirements  

**`http2`** → High-traffic sites, performance-critical apps, modern web apps

## Quick Decision Guide

- **Just learning Node.js?** → Start with `http`
- **Going to production?** → Use `https` minimum
- **Need maximum performance?** → Upgrade to `http2`
- **Handling sensitive data?** → Always `https` or `http2`