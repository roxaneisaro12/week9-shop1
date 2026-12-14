
# Week 9 - Mini-shop Data Layer

## What I learned

1. API services keep Axios requests separate from React components.
2. Custom hooks help reuse fetching logic.
3. Promise.all allows independent requests to run in parallel.
4. URL parameters make category and pagination state shareable.
5. POST requests allow users to add products.
6. DELETE requests remove products from the list.
7. Optimistic updates immediately change the UI.
8. Rollback restores the previous data when a request fails.

## Limitations of useEffect fetching

- No automatic caching.
- Duplicate requests can happen.
- No automatic retry system.
- Background refreshing requires extra code.
- Mutations require manual UI updates.
- Loading and error handling require extra code.

## Conclusion

This classwork helped me understand how to organize API requests
using Axios, React hooks, and a service layer.
