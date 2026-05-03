# Security Specification for Quick Pick

## Data Invariants
1. Products can only be created, updated, or deleted by authorized admins.
2. Orders can be created by anyone, but only admins can read all orders and update their status.
3. Users can only read their own private profiles (though mostly public for this app).
4. Timestamp consistency: `createdAt` must match `request.time`.

## The "Dirty Dozen" Payloads
1. Attempt to create a product as a non-admin.
2. Attempt to delete a product as a verified customer.
3. Attempt to update a product price to a negative value or string.
4. Attempt to create an order with a document ID that is 2MB long.
5. Attempt to update an order status to 'completed' as a customer.
6. Attempt to read the `admins` collection as a guest.
7. Attempt to inject a field `isAdmin: true` into a user profile.
8. Attempt to update a product name with a 1MB string.
9. Attempt to create an order referencing a non-existent product.
10. Attempt to spoof `createdAt` to a date in 2020.
11. Attempt to list all orders as a customer.
12. Attempt to delete an admin record via client SDK.

## The Test Runner
A test suite will be implemented in `firestore.rules.test.ts`.
