# Exercise 2: Robust API Response Handling

**Course topics tested:** Object typing, function typing, type inference, generics, error handling, type narrowing

## Context

You are designing an API client for a web application. Each API response should include a status code, a data payload, and (in case of error) an error message or details (object).

## Instruction

Design a type-safe structure to represent an API response, including a status code, a generic data payload, and an optional error object.

Write a function that takes a (mock) API response object as input (you will inject a test object into the function). Depending on the response:

- If the status code is 200, return an object with success status and the data.
- If the status code is 500, return an error object with the error status, the message and the code.

Your solution should make it easy to add more metadata to the response in the future.

**Example payloads to use for your tests:**

- 200 response (success):

```ts
{
  statusCode: 200,
  data: { id: 42, name: "Alice" }
}
```

- 500 response (error):

```ts
{
  statusCode: 500,
  error: { 
    message: "Internal server error", 
    code: 500,
    details: { 
      requestId: "abc123", 
      timestamp: "2025-10-22T14:00:00Z" 
    }
 }
}
```
