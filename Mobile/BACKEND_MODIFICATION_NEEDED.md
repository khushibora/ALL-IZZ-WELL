# Backend Modification Needed for Mobile App

## Issue

The current backend authentication uses **HTTP-only cookies** for token storage, which works great for web browsers but **doesn't work for mobile apps** (React Native).

## Current Backend Behavior

In `Server/controllers/admins/auth.controller.js`, the login response:
- Sets token in HTTP-only cookie ✅ (works for web)
- Returns admin data in JSON ✅
- **Does NOT return token in response body** ❌ (needed for mobile)

## Solution

You need to modify the backend to **also return the token in the response body** for mobile clients.

### Option 1: Always Return Token (Recommended)

Modify `adminLoginController` in `Server/controllers/admins/auth.controller.js`:

```javascript
res.status(200).json({
  admin: {
    username,
    email: admin.email,
    role: admin.role
  },
  token: token  // Add this line
})
```

This way:
- Web apps can still use cookies
- Mobile apps can use the token from response body

### Option 2: Conditional Based on Request Header

Check for a custom header (e.g., `X-Client-Type: mobile`) and return token only for mobile:

```javascript
const isMobile = req.headers['x-client-type'] === 'mobile';

res.status(200).json({
  admin: {
    username,
    email: admin.email,
    role: admin.role
  },
  ...(isMobile && { token: token })  // Return token only for mobile
})
```

Then in your mobile app's `api.js`, add the header:
```javascript
headers: {
  'Content-Type': 'application/json',
  'X-Client-Type': 'mobile',
}
```

## Current Workaround

The mobile app is currently set up to handle tokens, but you'll need to modify the backend first. Until then, authentication won't work properly.

## After Backend Modification

Once you update the backend:
1. The mobile app will automatically receive the token in the login response
2. The token will be stored in AsyncStorage
3. The token will be sent in the Authorization header for subsequent requests

## Testing

After modifying the backend:
1. Test login from mobile app
2. Verify token is received in response
3. Verify token is stored in AsyncStorage
4. Verify subsequent API calls include the token in headers

