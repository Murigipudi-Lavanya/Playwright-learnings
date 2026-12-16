# JavaScript Object Property Shorthand

## Quick Cheat Sheet

| Situation | Syntax |
| --- | --- |
| Property and variable have the same name | `{ email }` |
| Property and variable have different names | `{ contactEmail: email }` |
| Read a property | `employee.email` |

```ts
const employee = { designation, email, country };
```

When a variable and an object property have the same name, JavaScript lets you write the name once.

```ts
const designation = 'SDET';
const email = 'luca@tta.dev';
const country = 'Italy';

console.log({ designation, email, country });
```

This is shorthand for:

```ts
console.log({
  designation: designation,
  email: email,
  country: country
});
```

In each property, the name on the left is the key in the object, and the value on the right comes from the variable.

The names do not have to match. Use `key: variable` when they differ:

```ts
const jobTitle = designation;
console.log({ designation: jobTitle });
```

The resulting object is:

```ts
{ designation: 'SDET' }
```
